// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXIV — ACT XXI · S2)
// PRO SPEEDRUNNER & KEYBOARD-ONLY CHEAT-SHEET OVERLAY ([ALT+H])
// Complete Reference for Combat, Arena, Speedrun & Command Hub Hotkeys!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const GROUPS = [
        {
            title: '⚔️ Combat & Squad Controls',
            keys: [
                ['1 – 9', 'Play Card 1–9 from Hand'],
                ['E / 0', 'End Turn'],
                ['Z / X', 'Tag-In Companion 1 / Companion 2'],
                ['M', 'Swap Tactical Squad Formation'],
                ['B', 'Activate Arena Biome Prop (1×/Fight)'],
                ['U', 'Compare Hero Limits & Ultimates'],
                ['Space', 'Hit QTE Overdrive Sweet-Spot / Corridor Dash'],
                ['I', 'Inspect Live Enemy Dossier & Phase II Moves']
            ]
        },
        {
            title: '⚡ Veteran Hub, Speedrun & Analytics',
            keys: [
                ['K / Ctrl+K', 'Open Universal Command Hub (87 Systems!)'],
                ['Y', 'Open Interactive Deck Synergy Web'],
                ['J', 'Open Royal Chapel FF9 Jukebox'],
                ['H', 'Open Veteran Combat Field Manual'],
                ['S', 'Toggle 1.5× Turbo Cinema Speed'],
                ['Alt + L', 'Open Live Lethal & Parry Turn Solver'],
                ['Alt + O', 'Open Hypergeometric Draw Odds Forecaster'],
                ['Alt + T / P / H', 'LiveSplit HUD · Photo Studio · This Sheet']
            ]
        }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const CombatShortcuts = {
        GROUPS,
        _bound: false,
        stats: { opens: 0 },

        bindHotkey() {
            if (this._bound) return;
            this._bound = true;
            window.addEventListener('keydown', (e) => {
                if (e.altKey && (e.key === 'h' || e.key === 'H')) {
                    const tag = (e.target?.tagName || '').toLowerCase();
                    if (tag === 'input' || tag === 'textarea') return;
                    e.preventDefault();
                    this.openModal();
                }
            });
        },

        totalBindings() {
            return GROUPS.reduce((s, g) => s + g.keys.length, 0);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cols = GROUPS.map(g => {
                const rows = g.keys.map(([k, d]) =>
                    `<div class="cs2-row"><kbd>${esc(k)}</kbd><span>${esc(d)}</span></div>`
                ).join('');
                return `<section class="cs2-col"><h4>${esc(g.title)}</h4><div class="cs2-list">${rows}</div></section>`;
            }).join('');

            const html = `<div class="cs2-shell">` +
                `<div class="cs2-cols">${cols}</div>` +
                `<div class="cs2-foot">` +
                `<span>💡 Pro Tip: Combine <b>[S] Turbo</b> + <b>[1–9]</b> + <b>[E]</b> + <b>[Alt+T] LiveSplit</b> for sub-5-minute runs!</span>` +
                `<button type="button" class="cs2-remap" onclick="HotkeyRemapper?.openModal?.()">⌨️ Open Hotkey Remapper</button>` +
                `</div></div>`;

            G.popShow('⌨️ Pro Speedrunner & Keyboard-Only Cheat-Sheet ([Alt+H])', html, null, 'Close Cheat-Sheet');
            return true;
        }
    };

    CombatShortcuts.bindHotkey();
    window.CombatShortcuts = CombatShortcuts;
})();
