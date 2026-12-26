// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLIV — ACT XXVI · S2)
// 7-WEAPON TIER & ASCENSION X MATCHUP COMPARATOR
// Side-by-Side Safety, Burst, Poise & Asc X Viability Across All 7 Weapons!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const WEAPONS = [
        { id: 'w_plunger', icon: '🪠', name: 'Rusty Plunger',       tier: 'S',  safety: 92, burst: 76, poise: 78, ascX: 90, note: '+2 Block on first attack each turn — rock-solid Pro Hard starter.' },
        { id: 'w_wrench',  icon: '🔧', name: 'Steam Pipe Wrench',   tier: 'S+', safety: 80, burst: 94, poise: 96, ascX: 95, note: 'King of Poise Shattering & 2-cost Phase II Boss executions.' },
        { id: 'w_toxic',   icon: '☣️', name: 'Toxic Waste',         tier: 'S+', safety: 78, burst: 88, poise: 72, ascX: 96, note: 'Free Poison every turn bypasses Ascension X Opening Armor!' },
        { id: 'w_ladle',   icon: '🥄', name: 'Volcanic Spice Ladle', tier: 'S', safety: 70, burst: 96, poise: 86, ascX: 88, note: 'Explosive Scoville Burn burst; watch Stress in Spastic/Deluge.' },
        { id: 'w_scepter', icon: '👑', name: 'Porcelain Scepter',   tier: 'S',  safety: 88, burst: 82, poise: 76, ascX: 92, note: 'Supercharges Dual-Ally Assist Chains & Squad Vanguard setups.' },
        { id: 'w_brush',   icon: '🪥', name: 'Toilet Brush',        tier: 'A',  safety: 74, burst: 85, poise: 70, ascX: 82, note: 'Fast 0-cost tempo aggro; shines once upgraded to ✦ ASCENDED.' },
        { id: 'w_bidet',   icon: '🚿', name: 'Bidet Hose',          tier: 'A',  safety: 94, burst: 64, poise: 68, ascX: 85, note: 'Cleanses -1 Stress on first Skill/Block — ultimate control weapon.' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const WeaponMatchups = {
        WEAPONS,
        stats: { opens: 0 },
        _sort: 'ascX',

        setSort(key) {
            this._sort = key || 'ascX';
            this.openModal(this._sort);
        },

        openModal(sortKey) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (sortKey) this._sort = sortKey;
            const list = WEAPONS.slice().sort((a, b) => (b[this._sort] || 0) - (a[this._sort] || 0));

            const pills = [
                ['ascX', 'Sort: Asc X Viability'],
                ['safety', 'Sort: Floor I Safety'],
                ['burst', 'Sort: Boss Burst'],
                ['poise', 'Sort: Poise Break']
            ].map(([k, lbl]) =>
                `<button type="button" class="wm7-pill${this._sort === k ? ' on' : ''}" onclick="WeaponMatchups.setSort('${k}')">${lbl}</button>`
            ).join('');

            const rows = list.map(w =>
                `<article class="wm7-card">` +
                `<div class="wm7-head"><strong>${w.icon} ${esc(w.name)}</strong><span class="wm7-tier t-${w.tier.replace('+', 'p')}">${w.tier}</span></div>` +
                `<div class="wm7-bars">` +
                `<div><span>Safety</span><div class="wm7-track"><i style="width:${w.safety}%"></i></div><b>${w.safety}</b></div>` +
                `<div><span>Burst</span><div class="wm7-track"><i style="width:${w.burst}%"></i></div><b>${w.burst}</b></div>` +
                `<div><span>Poise</span><div class="wm7-track"><i style="width:${w.poise}%"></i></div><b>${w.poise}</b></div>` +
                `<div><span>Asc X</span><div class="wm7-track"><i style="width:${w.ascX}%"></i></div><b>${w.ascX}</b></div>` +
                `</div><p>${esc(w.note)}</p></article>`
            ).join('');

            const html = `<div class="wm7-shell">` +
                `<div class="wm7-bar"><div class="wm7-pills">${pills}</div><button type="button" class="wm7-evo" onclick="WeaponEvolution?.openModal?.()">⚔️ Weapon Evolution Tree</button></div>` +
                `<div class="wm7-grid">${rows}</div>` +
                `</div>`;

            G.popShow('🗡️ 7-Weapon Tier & Ascension X Matchup Comparator', html, null, 'Close Weapon Tiers');
            return true;
        }
    };

    window.WeaponMatchups = WeaponMatchups;
})();
