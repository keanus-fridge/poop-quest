// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLI — ACT XXIII · S2)
// ECONOMY, DRAFT RARITY, SHOP PRICING & BOSS CRATE DROP-RATE ALMANAC
// Complete Transparent Odds & Pro Hard Resource Budgeting Reference!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SECTIONS = [
        {
            icon: '🃏', title: 'Draft Card Pool & Rarity Weights',
            rows: [
                ['Block & Mitigation Cards', '42%', 'Most common — mandatory for Pro Hard no-auto-heal survival'],
                ['Synergy Attacks & Poise',  '36%', 'Spice, Poison, Heavy 2-cost & Combo Finisher staples'],
                ['Setup Skills & Powers',    '16%', '0-cost tempo, Overclock, Stance & Squad scaling'],
                ['Rare Healing / Triage',    '6%',  'Intentionally scarce — rely on Block, Parries & Field Kit']
            ]
        },
        {
            icon: '🛒', title: 'Monty’s Shop & Black Market Rates',
            rows: [
                ['Elemental Rune Socket', '35–40 ATP', 'Highest raw DPS/Block ROI — FREE at Campfires!'],
                ['Card Purge (Thin Deck)', '35 ATP',   'Cut Basic Punch early to spike opening-hand quality'],
                ['Run Charm (Set Piece)', '55–75 ATP', 'Prioritize 2/3 & 3/3 Charm Set completions'],
                ['Black Market Clone',    '65 ATP',    'Duplicates an Etched (+) & Runed flagship card!']
            ]
        },
        {
            icon: '📦', title: 'Boss Crate Supply Drops & Floor IV Gate',
            rows: [
                ['🧪 Gut Potion / 🛡 Aegis', 'Guaranteed', 'Refills finite Field Kit Belt after every Boss kill'],
                ['🔥 Phoenix Plunger',       '35% / Shop', 'Revives a KO’d Companion at 50% HP in or out of battle'],
                ['⚡ Espresso Shot (+2⚡)',   '40% Drop',   'Save for Boss Phase II turn-break bursts!'],
                ['🌋 Floor IV Catacombs',    '3 Keys / S+', 'Unlocks 3-Phase Superboss Emperor Clog after Mega Cat']
            ]
        }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const LootOdds = {
        SECTIONS,
        stats: { opens: 0 },

        totalRows() {
            return SECTIONS.reduce((s, sec) => s + sec.rows.length, 0);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const blocks = SECTIONS.map(sec => {
                const trs = sec.rows.map(([k, v, n]) =>
                    `<div class="lo-row"><strong>${esc(k)}</strong><b>${esc(v)}</b><span>${esc(n)}</span></div>`
                ).join('');
                return `<section class="lo-box"><h4>${sec.icon} ${esc(sec.title)}</h4><div class="lo-list">${trs}</div></section>`;
            }).join('');

            const html = `<div class="lo-shell">${blocks}</div>`;
            G.popShow('📦 Economy, Draft Weights & Boss Crate Drop-Rate Almanac', html, null, 'Close Drop Almanac');
            return true;
        }
    };

    window.LootOdds = LootOdds;
})();
