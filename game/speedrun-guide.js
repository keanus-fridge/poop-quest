// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLX [160!] — ACT XXVII)
// SUB-5-MINUTE PRO SPEEDRUN ROUTING & GOLD SPLIT TARGETS BIBLE
// Exact Gold Splits, Turbo Controls & Live Personal Best Comparison!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SPLITS = [
        { seg: 'Floor I Clear',      gold: '01:05.0', tip: 'Enable [S] 1.5× Turbo + [Space] Corridor Dash; skip non-essential detours.' },
        { seg: 'Floor II Clear',     gold: '02:15.0', tip: 'Purge Basic Punch at Campfire; socket Ember/Piercing on your 2-cost nuke.' },
        { seg: 'Floor III Clear',    gold: '03:35.0', tip: 'Keep hand under 12 cards for guaranteed Turn-1 Combo + Poise Break!' },
        { seg: 'Mega Cat Phase II',  gold: '04:30.0', tip: 'Use Espresso Shot (+2⚡) right on Phase II entry for a 1-turn execution!' },
        { seg: 'Emperor Clog (F4)',  gold: '05:45.0', tip: 'Optional True Ending category — pack Poise Cleaver + Venom Rupture.' }
    ];

    function fmtMs(ms) {
        const n = Number(ms) || 0;
        if (n <= 0) return '--:--.-';
        const m = Math.floor(n / 60000);
        const s = ((n % 60000) / 1000).toFixed(1).padStart(4, '0');
        return `${String(m).padStart(2, '0')}:${s}`;
    }

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const SpeedrunGuide = {
        SPLITS,
        stats: { opens: 0 },

        pbMs() {
            const d = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? Progression.read() : {};
            return Number(d.speedSplits?.pbTotalMs || 0);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const pb = fmtMs(this.pbMs());

            const rows = SPLITS.map(x =>
                `<div class="sg160-row"><strong>${esc(x.seg)}</strong><b>★ ${esc(x.gold)}</b><span>${esc(x.tip)}</span></div>`
            ).join('');

            const html = `<div class="sg160-shell">` +
                `<div class="sg160-hero">` +
                `<div><strong>⏱️ SUB-5-MINUTE PRO SPEEDRUN ROUTING BIBLE (WAVE 160!)</strong><span>Your Live Personal Best: <b>${esc(pb)}</b> · Target Any% Gold: <b>04:30.0</b></span></div>` +
                `<div class="sg160-btns"><button type="button" onclick="SpeedrunSplits?.openModal?.()">⏱️ Open LiveSplit HUD</button><button type="button" onclick="CombatShortcuts?.openModal?.()">⌨️ Keybind Sheet</button></div>` +
                `</div>` +
                `<div class="sg160-list">${rows}</div>` +
                `<div class="sg160-rules">` +
                `<span>⚡ <b>Rule 1:</b> Lock [S] 1.5× Turbo + [1–9]/[E] keyboard-only play.</span>` +
                `<span>🗡️ <b>Rule 2:</b> Toilet Brush or Toxic Waste win fastest early rooms.</span>` +
                `</div></div>`;

            G.popShow('⏱️ Wave 160 · Sub-5-Minute Pro Speedrun Routing & Gold Splits', html, null, 'Close Speedrun Guide');
            return true;
        }
    };

    window.SpeedrunGuide = SpeedrunGuide;
})();
