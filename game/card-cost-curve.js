// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXIX)
// ⚖️ MANA CURVE, 0-COST RATIO & TURN-3 ENERGY EFFICIENCY LAB
// Exact 0/1/2/3+ histogram + hypergeometric Turn-1 brick probability!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FALLBACK_DECK = Object.freeze([
        'basic_punch', 'basic_punch', 'guard_up', 'guard_up', 'visual_analysis',
        'poise_cleaver', 'porcelain_bastion', 'zero_spark', 'stance_waltz',
        'throne_breaker', 'hot_sauce', 'venom_rupture', 'pyro_catalyst', 'momentum_feint'
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardId(c) {
        return typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '');
    }

    function comb(n, k) {
        if (k < 0 || k > n) return 0;
        if (k === 0 || k === n) return 1;
        let res = 1;
        const m = Math.min(k, n - k);
        for (let i = 1; i <= m; i++) res = (res * (n - m + i)) / i;
        return res;
    }

    const CardCostCurve = {
        FALLBACK_DECK,
        stats: { opens: 0, analyses: 0 },

        analyze(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.analyses++;
            const raw = (state && Array.isArray(state.deck) && state.deck.length) ? state.deck : FALLBACK_DECK;
            const usingFallback = !(state && Array.isArray(state.deck) && state.deck.length);

            const buckets = [0, 0, 0, 0];
            let sumCost = 0;

            raw.forEach(c => {
                const id = cardId(c);
                const def = (typeof CARDS !== 'undefined' && CARDS[id]) ? CARDS[id] : null;
                const cost = Math.max(0, Number.isFinite(Number(def?.cost)) ? Number(def.cost) : 1);
                sumCost += cost;
                buckets[Math.min(3, cost)]++;
            });

            const deckSize = raw.length;
            const avgCost = +(sumCost / Math.max(1, deckSize)).toFixed(2);
            const zeroRatioPct = Math.round((buckets[0] / Math.max(1, deckSize)) * 100);
            const heavyCount = buckets[2] + buckets[3];

            const handSize = Math.min(5, deckSize);
            const totalComb = comb(deckSize, handSize);
            let brickProb = 0;
            if (totalComb > 0) {
                for (let k = 3; k <= Math.min(handSize, heavyCount); k++) {
                    brickProb += (comb(heavyCount, k) * comb(deckSize - heavyCount, handSize - k)) / totalComb;
                }
            }
            const brickRiskPct = +(brickProb * 100).toFixed(1);
            const playablePerTurn = +Math.min(5, 3 / Math.max(0.6, avgCost) + (buckets[0] / Math.max(1, deckSize)) * 1.5).toFixed(1);

            let verdict = 'BALANCED CURVE ✓';
            let advice = `Healthy Pro Hard cadence! Average cost ${avgCost}⚡ with ${brickRiskPct}% Turn-1 heavy brick risk.`;
            if (zeroRatioPct >= 15 && avgCost <= 1.25) {
                verdict = 'OVERDRIVE READY ✓';
                advice = `Prime 4-Card Overdrive engine! ${zeroRatioPct}% 0-cost cards let you routinely chain ${playablePerTurn} cards per 3⚡ turn.`;
            } else if (avgCost > 1.45 || brickRiskPct >= 20) {
                verdict = 'HEAVY CURVE ⚠️';
                advice = `Brick warning (${brickRiskPct}% chance of 3+ heavy cards T1)! Cut a 2+⚡ finisher or draft 0-cost Spark/Feint cards.`;
            }

            return {
                deckSize,
                usingFallback,
                buckets,
                avgCost,
                zeroRatioPct,
                brickRiskPct,
                playablePerTurn,
                verdict,
                advice
            };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.analyze(state);
            const labels = ['0⚡ Free / Tempo', '1⚡ Core Plays', '2⚡ Heavy Strikes', '3+⚡ Finishers'];
            const maxB = Math.max(1, ...r.buckets);

            const rowsHtml = r.buckets.map((count, i) => {
                const pct = Math.round((count / maxB) * 100);
                const share = Math.round((count / Math.max(1, r.deckSize)) * 100);
                return `<div class="ccc-row">` +
                    `<div class="ccc-lbl"><strong>${labels[i]}</strong><span>${count} (${share}%)</span></div>` +
                    `<div class="ccc-track"><i style="width:${pct}%"></i></div>` +
                    `</div>`;
            }).join('');

            const vCls = r.verdict.startsWith('HEAVY') ? 'is-heavy' : r.verdict.startsWith('OVERDRIVE') ? 'is-over' : 'is-bal';
            const html = `<div class="ccc-shell">` +
                `<div class="ccc-banner">` +
                `<div class="ccc-kpis">` +
                `<span><b>Avg Cost:</b> ${r.avgCost}⚡</span>` +
                `<span><b>0⚡ Ratio:</b> ${r.zeroRatioPct}%</span>` +
                `<span><b>Cards / 3⚡ Turn:</b> ${r.playablePerTurn}</span>` +
                `<span><b>T1 Brick Risk:</b> ${r.brickRiskPct}%</span>` +
                `</div>` +
                `<span class="ccc-badge ${vCls}">${esc(r.verdict)}</span>` +
                `</div>` +
                `<div class="ccc-chart">${rowsHtml}</div>` +
                `<div class="ccc-foot">` +
                `<p class="ccc-advice">${esc(r.advice)}</p>` +
                `<button type="button" class="ccc-btn" onclick="EnergyPlanner?.openModal?.(S)">⚡ Open Energy Planner</button>` +
                `</div>` +
                `</div>`;

            G.popShow('⚖️ Mana Curve, 0-Cost Ratio & Turn-3 Energy Efficiency Lab', html, null, 'Close Curve Lab');
            return true;
        }
    };

    window.CardCostCurve = CardCostCurve;
})();
