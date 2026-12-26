// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXIV — ACT VI)
// CUSTOM HOTKEY REMAPPER & ACCESSIBILITY CONTROL DECK
// Zero new localStorage keys — persisted cleanly inside Progression.read()
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DEFAULTS = [
        { id: 'hub',       label: '⚡ Universal Command Hub',     def: 'KeyK',       run: () => CommandHub?.openModal?.() },
        { id: 'synergy',   label: '🕸️ Deck Synergy Web',         def: 'KeyY',       run: () => SynergyWeb?.openModal?.() },
        { id: 'splits',    label: '⏱️ Speedrun LiveSplit HUD',   def: 'Alt+KeyT',   run: () => SpeedrunSplits?.toggle?.() },
        { id: 'dps',       label: '📈 Live Damage Meter',        def: 'KeyV',       run: () => DamageMeter?.openModal?.() },
        { id: 'manual',    label: '📘 Combat Field Manual',      def: 'KeyH',       run: () => FieldManual?.openModal?.() },
        { id: 'jukebox',   label: '🎵 FF9 Chapel Jukebox',       def: 'KeyJ',       run: () => Jukebox?.openModal?.() },
        { id: 'calc',      label: '🧮 Lethal & Turn Solver',     def: 'Alt+KeyL',   run: () => CombatCalc?.openModal?.() },
        { id: 'photo',     label: '📸 Cinematic Photo Studio',   def: 'Alt+KeyP',   run: () => PhotoMode?.openModal?.() },
        { id: 'odds',      label: '🎲 Live Draw Odds',           def: 'Alt+KeyO',   run: () => DrawOdds?.openModal?.(S) },
        { id: 'codex',     label: '📚 81-Card Encyclopedia',     def: 'KeyC',       run: () => CardCodex?.openModal?.() },
        { id: 'sparring',  label: '🥊 Sparring Arena Dummy',     def: 'F9',         run: () => TrainingDummy?.enter?.() }
    ];

    const HotkeyRemapper = {
        DEFAULTS,
        _bound: false,
        _capturing: null,
        stats: { opens: 0, rebinds: 0 },

        formatCombo(e) {
            const parts = [];
            if (e.ctrlKey) parts.push('Ctrl');
            if (e.altKey) parts.push('Alt');
            if (e.shiftKey) parts.push('Shift');
            parts.push(e.code || e.key);
            return parts.join('+');
        },

        pretty(combo) {
            return String(combo || '—')
                .replace(/Key([A-Z])/g, '$1')
                .replace(/Digit(\d)/g, '$1');
        },

        getBindings() {
            const saved = (typeof Progression !== 'undefined' ? Progression.read().keybinds : null) || {};
            const map = {};
            DEFAULTS.forEach(d => { map[d.id] = saved[d.id] || d.def; });
            return map;
        },

        getA11y() {
            const saved = (typeof Progression !== 'undefined' ? Progression.read().a11y : null) || {};
            return {
                highContrastIntent: !!saved.highContrastIntent,
                reducedShake: !!saved.reducedShake
            };
        },

        applyA11y() {
            const a = this.getA11y();
            document.documentElement.classList.toggle('a11y-hi-intent', a.highContrastIntent);
            document.documentElement.classList.toggle('a11y-no-shake', a.reducedShake);
            return a;
        },

        toggleA11y(key) {
            if (typeof Progression === 'undefined') return false;
            const cur = Progression.read();
            const a = { highContrastIntent: false, reducedShake: false, ...(cur.a11y || {}) };
            if (!(key in a)) return false;
            a[key] = !a[key];
            cur.a11y = a;
            Progression.write(cur);
            this.applyA11y();
            SFX.play?.('click');
            if (document.querySelector('#game-popover .hk-modal')) this.openModal();
            return a[key];
        },

        setBinding(id, combo) {
            if (!DEFAULTS.some(d => d.id === id) || !combo || typeof Progression === 'undefined') return false;
            const cur = Progression.read();
            const next = { ...(cur.keybinds || {}) };
            // Clear duplicate combo if another action held it
            Object.keys(next).forEach(k => { if (k !== id && next[k] === combo) delete next[k]; });
            next[id] = combo;
            cur.keybinds = next;
            Progression.write(cur);
            this.stats.rebinds++;
            return true;
        },

        resetAll() {
            if (typeof Progression !== 'undefined') {
                const cur = Progression.read();
                cur.keybinds = {};
                cur.a11y = { highContrastIntent: false, reducedShake: false };
                Progression.write(cur);
            }
            this._capturing = null;
            this.applyA11y();
            SFX.play?.('click');
            if (document.querySelector('#game-popover .hk-modal')) this.openModal();
            return true;
        },

        startCapture(id) {
            this._capturing = id;
            const btn = document.querySelector(`#game-popover .hk-bind-btn[data-id="${id}"]`);
            if (btn) {
                btn.classList.add('is-wait');
                btn.textContent = 'Press key… (Esc cancels)';
            }
        },

        bindGlobal() {
            if (this._bound) return;
            this._bound = true;
            this.applyA11y();
            window.addEventListener('keydown', (e) => {
                if (this._capturing) {
                    if (['ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'].includes(e.code)) return;
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.code === 'Escape') {
                        this._capturing = null;
                        this.openModal();
                        return;
                    }
                    const combo = this.formatCombo(e);
                    const target = this._capturing;
                    this._capturing = null;
                    this.setBinding(target, combo);
                    this.openModal();
                    return;
                }
                const tag = (e.target?.tagName || '').toLowerCase();
                if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
                if (document.getElementById('game-popover')?.matches(':popover-open')) return;
                const combo = this.formatCombo(e);
                const binds = this.getBindings();
                const hit = DEFAULTS.find(d => binds[d.id] === combo && d.id !== 'hub');
                if (hit) {
                    e.preventDefault();
                    try { hit.run(); } catch (_) {}
                }
            }, true);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            this._capturing = null;
            const binds = this.getBindings();
            const a = this.getA11y();
            const turbo = typeof TacticsHUD !== 'undefined' && TacticsHUD.isTurbo?.();

            const rows = DEFAULTS.map(d => {
                const cur = binds[d.id];
                const isCustom = cur !== d.def;
                return `<div class="hk-row"><span>${d.label}${isCustom ? ' <em>(Custom)</em>' : ''}</span>` +
                    `<button type="button" class="hk-bind-btn" data-id="${d.id}" onclick="HotkeyRemapper.startCapture('${d.id}')">${this.pretty(cur)}</button></div>`;
            }).join('');

            G.popShow('⌨️ Hotkey Studio & Accessibility Control Deck',
                `<section class="hk-modal">` +
                `<div class="hk-section"><h4>🎛️ Combat Feel &amp; Accessibility</h4><div class="hk-toggles">` +
                `<button type="button" class="hk-tog${turbo ? ' is-on' : ''}" onclick="TacticsHUD?.toggleSpeed?.();HotkeyRemapper.openModal()">⚡ Card Cinema Speed: <b>${turbo ? '1.5× TURBO' : '1.0× STANDARD'}</b></button>` +
                `<button type="button" class="hk-tog${a.highContrastIntent ? ' is-on' : ''}" onclick="HotkeyRemapper.toggleA11y('highContrastIntent')">👁️ High-Contrast Threat Intent: <b>${a.highContrastIntent ? 'ON' : 'OFF'}</b></button>` +
                `<button type="button" class="hk-tog${a.reducedShake ? ' is-on' : ''}" onclick="HotkeyRemapper.toggleA11y('reducedShake')">🧘 Reduced Screen-Shake: <b>${a.reducedShake ? 'ON' : 'OFF'}</b></button>` +
                `</div></div>` +
                `<div class="hk-section"><h4>⌨️ Custom Tool &amp; Overlay Keybinds (Click any badge to rebind)</h4><div class="hk-list">${rows}</div></div>` +
                `<div class="hk-foot"><small>Core hand play stays on <b>1–9 / 0</b>, End Turn on <b>E</b>, Duel on <b>D</b>, Limits on <b>U</b>.</small>` +
                `<button type="button" class="hk-reset-btn" onclick="HotkeyRemapper.resetAll()">↺ Reset Defaults</button></div>` +
                `</section>`, null, 'Close Controls');
            SFX.play?.('click');
            return true;
        }
    };

    window.HotkeyRemapper = HotkeyRemapper;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HotkeyRemapper.bindGlobal(), { once: true });
    } else {
        HotkeyRemapper.bindGlobal();
    }
})();
