// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLIV — ACT XXIV · S2)
// ENERGY CURVE & 0-COST TEMPO ENGINE ANALYZER (SYSTEM #96!)
// Live Mana-Bucket Histogram, 4-Card Overdrive Odds & Bottleneck Verdict!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const EnergyPlanner = {
        stats: { opens: 0 },

        analyze(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const pool = [
                ...(Array.isArray(st.deck) ? st.deck : []),
                ...(Array.isArray(st.hand) ? st.hand : []),
                ...(Array.isArray(st.discard) ? st.discard : [])
            ];
            const fallback = ['zero_cost_spark', 'stance_waltz', 'guard_up', 'basic_punch', 'poise_cleaver', 'porcelain_bastion', 'throne_breaker', 'venom_rupture', 'hot_sauce', 'overclock'];
            const items = pool.length ? pool : fallback.map(cid => ({ cid }));
            const cardsMap = (typeof CARDS !== 'undefined') ? CARDS : {};

            const buckets = { 0: 0, 1: 0, 2: 0, 3: 0 };
            let totalCost = 0;
            items.forEach(item => {
                const cid = typeof item === 'string' ? item : (item?.cid || item?.cardId || item?.id || '');
                const c = Number.isFinite(cardsMap[cid]?.cost) ? Number(cardsMap[cid].cost) : 1;
                totalCost += c;
                if (c <= 0) buckets[0]++;
                else if (c === 1) buckets[1]++;
                else if (c === 2) buckets[2]++;
                else buckets[3]++;
            });

            const total = Math.max(1, items.length);
            const avgCost = Number((totalCost / total).toFixed(2));
            const zeroPct = Math.round((buckets[0] / total) * 100);
            const heavyPct = Math.round(((buckets[2] + buckets[3]) / total) * 100);
            const maxCardsTurn = Math.min(8, Math.round(3 / Math.max(0.55, avgCost) + buckets[0] * 0.45));
            const overdriveReady = maxCardsTurn >= 4;
            const verdict = heavyPct >= 40
                ? 'HEAVY CURVE ⚠ — Draft Zero-Cost Spark, Overclock, or Espresso to avoid Turn-1 energy locks.'
                : zeroPct >= 15
                    ? 'TURBO ENGINE ✓ — Easily triggers 4-Card Overdrive & Duo Ultimates on 3⚡ turns!'
                    : 'BALANCED PRO CURVE ✓ — Clean 3-card turns; add 1 more 0-cost card for effortless 4-card chains.';

            return { total, avgCost, zeroPct, heavyPct, maxCardsTurn, overdriveReady, verdict, buckets };
        },

        openModal(state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const a = this.analyze(state);

            const rows = [
                ['0⚡ Free Tempo',  a.buckets[0]],
                ['1⚡ Core Engine', a.buckets[1]],
                ['2⚡ Heavy Impact', a.buckets[2]],
                ['3+⚡ Ultra Cost', a.buckets[3]]
            ].map(([lbl, cnt]) => {
                const pct = Math.round((cnt / a.total) * 100);
                return `<div class="ep2-bar"><div class="ep2-bhead"><span>${esc(lbl)}</span><b>${cnt} Cards (${pct}%)</b></div><div class="ep2-track"><i style="width:${pct}%"></i></div></div>`;
            }).join('');

            const html = `<div class="ep2-shell">` +
                `<div class="ep2-kpis">` +
                `<div><strong>${a.avgCost}⚡</strong><span>Average Deck Cost</span></div>` +
                `<div><strong>${a.maxCardsTurn} Cards</strong><span>Est. Cards / 3⚡ Turn</span></div>` +
                `<div class="${a.overdriveReady ? 'ok' : ''}"><strong>${a.overdriveReady ? 'READY ✓' : 'TIGHT'}</strong><span>4-Card Overdrive Odds</span></div>` +
                `<div><strong>${a.heavyPct}%</strong><span>2+ Cost Heavy Share</span></div>` +
                `</div>` +
                `<div class="ep2-box"><h4>⚡ Live Energy Bucket Histogram (${a.total} Cards)</h4><div class="ep2-bars">${rows}</div></div>` +
                `<div class="ep2-verdict"><b>Tactical Diagnosis:</b> ${esc(a.verdict)}</div>` +
                `</div>`;

            G.popShow('⚡ Energy Curve & 0-Cost Tempo Engine Analyzer', html, null, 'Close Energy Analyzer');
            return true;
        }
    };

    window.EnergyPlanner = EnergyPlanner;
})();
