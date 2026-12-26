// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXIV — ACT XXVIII · S2)
// DAILY SEEDED MUTATOR COUNTERPLAY & BRIEFING ROOM
// Highlights Today's Live Daily Seed, Mutator Breakdown & Best Counter-Kit!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const COUNTERS = {
        glass_plunger:     'Pick Rusty Plunger + Porcelain Phalanx to protect your -4 Max HP while cashing in +3 STR & +1⚡!',
        iron_counter:      'Stack Guard Up / Porcelain Bastion to farm Riposte Parries (+3 HP & +1 Limit) every turn!',
        scoville_overdrive:'Run Toxic Waste or Volcanic Spice Ladle + Bidet/Cleanse to capitalize on +4 Spice/Poison DMG safely.',
        hyper_tempo:       'Draft Zero-Cost Spark & Stance Waltz — every 0-cost card gives +2 Block while fueling 4-Card Overdrive!',
        monarchs_tax:      'Spend your +100 ATP immediately at Monty’s Shop on Rune Sockets & Set-Completing Charms!'
    };

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const DailyPrep = {
        stats: { opens: 0 },

        todayInfo() {
            const seed = (typeof Progression !== 'undefined' && typeof Progression.dailySeedKey === 'function')
                ? Progression.dailySeedKey() : 'DAILY-2026';
            const muts = (typeof Progression !== 'undefined' && Array.isArray(Progression.DAILY_MUTATORS))
                ? Progression.DAILY_MUTATORS : [];
            let hash = 0;
            for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
            const active = muts.length ? muts[hash % muts.length] : { id: 'glass_plunger', em: '🩸', name: 'Glass Plunger', desc: '+3 STR & +1⚡, -4 Max HP' };
            return { seed, muts, active, tip: COUNTERS[active.id] || 'Play tight 90%+ Energy efficiency and guard Boss Phase II!' };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const info = this.todayInfo();

            const list = info.muts.map(m => {
                const isToday = m.id === info.active.id;
                return `<article class="dp-card${isToday ? ' today' : ''}">` +
                    `<div class="dp-head"><strong>${m.em || '📅'} ${esc(m.name)}</strong>${isToday ? '<span>★ TODAY ACTIVE</span>' : ''}</div>` +
                    `<p>${esc(m.desc)}</p>` +
                    `<div class="dp-tip">💡 ${esc(COUNTERS[m.id] || 'Optimize Block & Poise breaks.')}</div>` +
                    `</article>`;
            }).join('');

            const html = `<div class="dp-shell">` +
                `<div class="dp-hero">` +
                `<div><strong>📅 DAILY BRIEFING · SEED ${esc(info.seed)}</strong><span>Today’s Mutator: <b>${info.active.em || '🔥'} ${esc(info.active.name)}</b></span></div>` +
                `<button type="button" class="dp-go" onclick="WeeklySpire?.openModal?.()">📅 Open Weekly & Daily Spire</button>` +
                `</div>` +
                `<div class="dp-grid">${list}</div>` +
                `</div>`;

            G.popShow('📅 Daily Seeded Mutator Counterplay & Briefing Room', html, null, 'Close Daily Briefing');
            return true;
        }
    };

    window.DailyPrep = DailyPrep;
})();
