// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLIX — ACT XXVII · S2)
// 18-NODE HERO CONSTELLATION PRESET BUILD PLANNER
// Optimal 6-Star & 12-Star Tree Routes + Live Star Budget From Your XP!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PRESETS = [
        {
            id: 'warlord', icon: '⚔️', name: 'Plunger Warlord (6/0/0)', stars: 6,
            branch: 'Plunger Warlord Tree',
            nodes: ['Iron Grip (+2 Base ATK)', 'Poise Crusher (+1 Heavy Poise)', 'Overdrive Apex (+20% Finisher)'],
            bestFor: 'Steam Pipe Wrench · Boss Phase II Speed-Breaks & S+ Ranks'
        },
        {
            id: 'alchemist', icon: '⚗️', name: 'Gastro-Alchemist (0/6/0)', stars: 6,
            branch: 'Gastro-Alchemist Tree',
            nodes: ['Scoville Mastery (+3 Burn)', 'Venom Potency (+2 Poison)', 'Zen Digestion (-0.5 Stress/Turn)'],
            bestFor: 'Toxic Waste / Volcanic Spice Ladle · Ascension X Armor Bypass'
        },
        {
            id: 'commander', icon: '🐾', name: 'Squad Commander (0/0/6)', stars: 6,
            branch: 'Squad Commander Tree',
            nodes: ['Squad Intercept+ (+4 Ally Blk)', 'Assist Chain Surge (+4 Assist DMG)', 'Triage Quartermaster (+1 Supply)'],
            bestFor: 'Porcelain Scepter · Tank + Bramble Zero-Casualty Runs'
        },
        {
            id: 'sovereign', icon: '👑', name: 'Sovereign Hybrid (2/2/2)', stars: 6,
            branch: 'Balanced 3-Branch Split',
            nodes: ['Iron Grip (+2 ATK)', 'Zen Digestion (-0.5 Stress)', 'Squad Intercept+ (+4 Ally Blk)'],
            bestFor: 'All-Round Pro Hard & Floor IV Emperor Clog Consistency!'
        }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const ConstellationBuilds = {
        PRESETS,
        stats: { opens: 0 },

        starBudget() {
            const d = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? Progression.read() : {};
            const xp = Number(d.xp || 0);
            const totalStars = Math.min(18, Math.floor(xp / 100));
            const spent = Array.isArray(d.constellation) ? d.constellation.length : 0;
            return { xp, totalStars, spent, available: Math.max(0, totalStars - spent) };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const b = this.starBudget();

            const cards = PRESETS.map(p => {
                const canAfford = b.totalStars >= p.stars;
                const li = p.nodes.map(n => `<li>${esc(n)}</li>`).join('');
                return `<article class="cb18-card${canAfford ? ' ok' : ''}">` +
                    `<div class="cb18-head"><strong>${p.icon} ${esc(p.name)}</strong><span>${canAfford ? '✓ AFFORDABLE' : `Needs ${p.stars}★`}</span></div>` +
                    `<div class="cb18-sub">${esc(p.branch)}</div>` +
                    `<ul>${li}</ul>` +
                    `<p>🎯 ${esc(p.bestFor)}</p>` +
                    `</article>`;
            }).join('');

            const html = `<div class="cb18-shell">` +
                `<div class="cb18-bar">` +
                `<div class="cb18-kpis"><span>✨ ${b.totalStars}/18 Total Stars (${b.xp} XP)</span><span>🌟 ${b.spent} Allocated</span><span>🆓 Free Respec Anytime</span></div>` +
                `<button type="button" class="cb18-open" onclick="Constellation?.openModal?.()">✨ Open Live Star-Chart</button>` +
                `</div>` +
                `<div class="cb18-grid">${cards}</div>` +
                `</div>`;

            G.popShow('✨ 18-Node Hero Constellation Preset Build Planner', html, null, 'Close Star Builds');
            return true;
        }
    };

    window.ConstellationBuilds = ConstellationBuilds;
})();
