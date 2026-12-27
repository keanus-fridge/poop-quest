/* Wave CCXXI — Full-Screen Anime / FF9 Dark-Fantasy Slash Cut-In & Hit-Zoom Camera Engine */
(() => {
    'use strict';

    const STYLES = {
        gold: { label: 'FF9 Gold', accent: '#ffd978', glow: 'rgba(255, 206, 94, 0.78)', bg: 'linear-gradient(108deg, rgba(20, 14, 34, 0.94), rgba(54, 36, 12, 0.92), rgba(20, 14, 34, 0.94))' },
        crimson: { label: 'Abyssal Crimson', accent: '#ff7a6b', glow: 'rgba(255, 76, 68, 0.82)', bg: 'linear-gradient(108deg, rgba(22, 8, 18, 0.95), rgba(78, 16, 26, 0.92), rgba(22, 8, 18, 0.95))' },
        cyan: { label: 'Astral Cyan', accent: '#7ceeff', glow: 'rgba(92, 232, 255, 0.78)', bg: 'linear-gradient(108deg, rgba(10, 18, 34, 0.94), rgba(14, 52, 74, 0.92), rgba(10, 18, 34, 0.94))' },
        ember: { label: 'Ember Overdrive', accent: '#ffa352', glow: 'rgba(255, 132, 46, 0.82)', bg: 'linear-gradient(108deg, rgba(24, 10, 12, 0.95), rgba(74, 30, 12, 0.92), rgba(24, 10, 12, 0.95))' }
    };

    const CALLOUTS = {
        overdrive: { tag: 'OVERDRIVE FINISHER', title: 'SACRED LIMIT BREAK', style: 'gold' },
        poise: { tag: 'POISE SHATTERED', title: 'GUARD BREAKER!', style: 'cyan' },
        combo: { tag: 'MOMENTUM CHAIN ×3+', title: 'SYNERGY FINISHER!', style: 'ember' },
        execute: { tag: 'EXECUTION STRIKE', title: 'FATAL JUDGMENT!', style: 'crimson' }
    };

    const ComboFinisherCinema = {
        STYLES,
        CALLOUTS,
        _enabled: true,
        _style: 'gold',
        _hookedFloat: false,
        _hookedPounce: false,
        _lastAt: 0,
        _timers: [],
        stats: {
            cutins: 0,
            lastKind: null
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        setStyle(key) {
            if (STYLES[key]) this._style = key;
            return this._style;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            while (this._timers.length) clearTimeout(this._timers.pop());
            document.getElementById('cfc-cutin-fx')?.remove();
            document.querySelector('#s-fight .f-arena')?.classList.remove('cfc-hit-zoom');
        },

        triggerCutIn(kind = 'overdrive', dmgValue = 0) {
            const preset = CALLOUTS[kind] || CALLOUTS.overdrive;
            const styleKey = STYLES[preset.style] ? preset.style : this._style;
            const pal = STYLES[styleKey] || STYLES.gold;
            this.stats.cutins++;
            this.stats.lastKind = kind;

            if (!this._enabled || this.reducedMotion()) return true;

            const fight = document.getElementById('s-fight');
            const arena = fight?.querySelector('.f-arena');
            if (!fight) return false;

            this.clear();

            if (arena) {
                arena.classList.remove('cfc-hit-zoom');
                void arena.offsetWidth;
                arena.classList.add('cfc-hit-zoom');
                this._timers.push(setTimeout(() => arena.classList.remove('cfc-hit-zoom'), 340));
            }

            const fx = document.createElement('div');
            fx.id = 'cfc-cutin-fx';
            fx.className = 'cfc-cutin-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.style.setProperty('--cfc-accent', pal.accent);
            fx.style.setProperty('--cfc-glow', pal.glow);
            fx.style.setProperty('--cfc-bg', pal.bg);

            const dmgChip = dmgValue > 0 ? `<span class="cfc-dmg">−${Math.round(dmgValue)} DMG</span>` : '';
            fx.innerHTML =
                '<div class="cfc-speed-lines"></div>' +
                '<div class="cfc-banner">' +
                `  <div class="cfc-tag">${preset.tag}</div>` +
                `  <div class="cfc-title">${preset.title} ${dmgChip}</div>` +
                '</div>' +
                '<svg class="cfc-slash-svg" viewBox="0 0 1200 320" preserveAspectRatio="none">' +
                `  <path class="cfc-slash-main" d="M 40 280 Q 560 120 1160 36" stroke="${pal.accent}"/>` +
                '  <path class="cfc-slash-core" d="M 40 280 Q 560 120 1160 36" stroke="#ffffff"/>' +
                '</svg>';

            fight.appendChild(fx);
            this._timers.push(setTimeout(() => fx.remove(), 800));
            return true;
        },

        installHooks() {
            if (!this._hookedPounce && typeof G !== 'undefined' && typeof G.pounce === 'function') {
                const origPounce = G.pounce.bind(G);
                G.pounce = function () {
                    const res = origPounce();
                    try {
                        ComboFinisherCinema.triggerCutIn('overdrive', 0);
                    } catch (_) {}
                    return res;
                };
                this._hookedPounce = true;
            }

            if (!this._hookedFloat && typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                const origFloat = G.spawnFloatingText.bind(G);
                G.spawnFloatingText = function (targetId, text, cls) {
                    const res = origFloat(targetId, text, cls);
                    try {
                        if (targetId === 'enemy-box') {
                            const raw = String(text || '');
                            const now = Date.now();
                            if (now - ComboFinisherCinema._lastAt > 900) {
                                const m = raw.match(/(\d+)/);
                                const dmg = m ? Number(m[1]) : 0;
                                if (/stagger|poise|break/i.test(raw)) {
                                    ComboFinisherCinema._lastAt = now;
                                    ComboFinisherCinema.triggerCutIn('poise', dmg);
                                } else if (/overkill|execute|crit/i.test(raw) || (cls === 'ft-damage' && dmg >= 18)) {
                                    ComboFinisherCinema._lastAt = now;
                                    ComboFinisherCinema.triggerCutIn(dmg >= 24 ? 'execute' : 'combo', dmg);
                                }
                            }
                        }
                    } catch (_) {}
                    return res;
                };
                this._hookedFloat = true;
            }
            return this._hookedPounce && this._hookedFloat;
        },

        boot() {
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHooks() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.ComboFinisherCinema = ComboFinisherCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ComboFinisherCinema.boot(), { once: true });
    } else {
        ComboFinisherCinema.boot();
    }
})();
