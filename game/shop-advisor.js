// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CVIII — ACT XV)
// MONTY'S SHOP ROI & IN-RUN ECONOMY VALUE ADVISOR
// Ranks Highest-ROI ATP Purchases Based on Live Deck, Charms & Supplies!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ShopAdvisor = {
        stats: { opens: 0 },

        evaluate(state = (typeof S !== 'undefined' ? S : null)) {
            const atp = Math.max(0, Number(state?.atp) || 0);
            const mult = typeof RelicFusion !== 'undefined' ? RelicFusion.shopPriceMultiplier(state) : 1;
            const deck = typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.allCards(state) : [];
            const hasForged = deck.some(c => c.upgraded && c.rune);
            const hasBloat = deck.some(c => c.cid === 'basic_punch' || c.cid === 'slap');
            const sup = state?.supplies || { potion: 1, phoenix: 1, aegis: 1, espresso: 0 };
            const heroLow = state?.hero && (state.hero.hp / Math.max(1, state.hero.maxHp)) <= 0.6;

            // Find charms that would complete a 2-pc or 3-pc Synergy Set!
            const owned = new Set(state?.charms || []);
            const setCompleters = [];
            if (typeof CharmSynergies !== 'undefined' && CharmSynergies.SETS) {
                Object.values(CharmSynergies.SETS).forEach(s => {
                    const have = s.charms.filter(id => owned.has(id)).length;
                    if (have === 1 || have === 2) {
                        const missing = s.charms.find(id => !owned.has(id));
                        if (missing) setCompleters.push({ set: s.name, icon: s.icon, target: have + 1, charm: missing });
                    }
                });
            }

            const options = [
                {
                    id: 'clone', icon: '🧬', name: 'Black Market Card Clone', cost: 55,
                    roi: hasForged ? 98 : 74,
                    reason: hasForged ? 'You hold an Etched+Runed card — cloning preserves BOTH upgrades!' : 'Wait until you Etch + Rune a win-con card first.'
                },
                {
                    id: 'rune', icon: '💎', name: 'Elemental Rune Socket', cost: Math.round(35 * mult),
                    roi: deck.some(c => !c.rune) ? 91 : 60,
                    reason: 'Ember (+4 DMG) or Aegis (+5 Blk) pays off on every single deck cycle.'
                },
                {
                    id: 'purge', icon: '✂️', name: 'Deck Doctor Card Purge', cost: 35,
                    roi: hasBloat && deck.length > 10 ? 89 : 66,
                    reason: hasBloat ? 'Removing starter filler boosts draw consistency immediately!' : 'Deck is already fairly lean.'
                },
                {
                    id: 'triage', icon: '🧪', name: 'Supply Restock / Triage', cost: Math.round(25 * mult),
                    roi: heroLow || (sup.potion || 0) === 0 ? 94 : 52,
                    reason: heroLow ? 'Low HP with zero auto-heal — prioritize survival before Boss!' : 'Supplies look healthy for now.'
                },
                {
                    id: 'chest', icon: '🎩', name: 'Black Market Mystery Chest', cost: 40,
                    roi: setCompleters.length ? 86 : 78,
                    reason: setCompleters.length ? `High upside toward ${setCompleters[0].icon} ${setCompleters[0].set} (${setCompleters[0].target}/3)!` : 'Drops a random card + charm gamble for 40 ATP.'
                }
            ].map(o => ({ ...o, canAfford: atp >= o.cost })).sort((a, b) => b.roi - a.roi);

            return { atp, mult, options, topPick: options.find(o => o.canAfford) || options[0], setCompleters };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const ev = this.evaluate(state);
            const rows = ev.options.map((o, i) =>
                `<div class="sa-row${o.canAfford ? '' : ' is-short'}">` +
                `<div class="sa-rhead"><strong>#${i + 1} ${o.icon} ${o.name}</strong><span>${o.cost} ATP · ROI ${o.roi}/100 ${o.canAfford ? '✅' : '🔒'}</span></div>` +
                `<small>${o.reason}</small></div>`
            ).join('');

            const setTxt = ev.setCompleters.length
                ? `🎯 Watch Monty’s Shop for: ${ev.setCompleters.slice(0, 3).map(s => `${s.icon} ${s.set} (${s.target}-pc)`).join(' · ')}`
                : '💡 Buy any Run Charm to begin building toward one of the 6 Synergy Sets!';

            G.popShow('🛒 Monty’s Shop Value & Economy ROI Advisor',
                `<section class="sa-modal">` +
                `<div class="sa-top"><strong>#1 Best Spend Right Now: ${ev.topPick.icon} ${ev.topPick.name} (${ev.topPick.cost} ATP)</strong>` +
                `<span>Bank: ${ev.atp} ATP · Shop Price Mult: ${ev.mult.toFixed(2)}×</span></div>` +
                `<div class="sa-list">${rows}</div>` +
                `<div class="sa-sets">${setTxt}</div>` +
                `</section>`, null, 'Close Advisor');
            SFX.play?.('click');
            return true;
        }
    };

    window.ShopAdvisor = ShopAdvisor;
})();
