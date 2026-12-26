// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXIX — ACT X)
// LIVE CARD DRAW PROBABILITY & HYPERGEOMETRIC DECK-CYCLE FORECASTER
// Exact Combinatorics P(draw >= 1 in next 5 cards) · Hotkey [Alt+O]
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function probAtLeastOne(N, K, n) {
        if (N <= 0 || K <= 0 || n <= 0) return 0;
        if (K >= N || n > N - K) return 100;
        let miss = 1;
        for (let i = 0; i < n; i++) {
            miss *= (N - K - i) / (N - i);
        }
        return Math.round((1 - miss) * 100);
    }

    const DrawOdds = {
        probAtLeastOne,
        stats: { opens: 0 },

        compute(state = (typeof S !== 'undefined' ? S : null), drawN = 5) {
            const drawPile = (state?.deck || []).filter(inst => inst && typeof CARDS !== 'undefined' && CARDS[inst.cid]);
            const discardPile = (state?.discard || []).filter(inst => inst && typeof CARDS !== 'undefined' && CARDS[inst.cid]);
            const pool = drawPile.length ? drawPile : discardPile;
            const N = pool.length;
            const n = Math.min(drawN, Math.max(0, N));

            let blkCnt = 0, poiseCnt = 0, statusCnt = 0, zeroCnt = 0;
            const byCid = {};
            pool.forEach(inst => {
                const c = CARDS[inst.cid];
                const txt = `${inst.cid} ${c.desc || ''}`.toLowerCase();
                if (c.type === 'block' || /block/.test(txt)) blkCnt++;
                if ((Number(c.cost) >= 2 && c.type === 'attack') || /poise|shatter|breaker|cleaver/.test(txt)) poiseCnt++;
                if (/poison|venom|spice|hot|capsaicin|pyro|miasma/.test(txt)) statusCnt++;
                if (Number(c.cost) === 0) zeroCnt++;
                if (!byCid[inst.cid]) byCid[inst.cid] = { cid: inst.cid, name: c.name, type: c.type, cost: Number(c.cost) || 0, copies: 0 };
                byCid[inst.cid].copies++;
            });

            const rows = Object.values(byCid).map(r => ({
                ...r,
                pct: probAtLeastOne(N, r.copies, n)
            })).sort((a, b) => b.pct - a.pct || a.name.localeCompare(b.name));

            return {
                drawCount: drawPile.length,
                discardCount: discardPile.length,
                usingDiscard: !drawPile.length && discardPile.length > 0,
                turnsToReshuffle: drawPile.length ? Math.ceil(drawPile.length / drawN) : 0,
                blockPct: probAtLeastOne(N, blkCnt, n),
                poisePct: probAtLeastOne(N, poiseCnt, n),
                statusPct: probAtLeastOne(N, statusCnt, n),
                zeroPct: probAtLeastOne(N, zeroCnt, n),
                rows
            };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const o = this.compute(state, 5);
            const rowHtml = o.rows.slice(0, 12).map(r =>
                `<div class="do-row"><div class="do-rhead"><strong>${r.name} <em>(×${r.copies} · ${r.cost}⚡)</em></strong><span>${r.pct}%</span></div>` +
                `<div class="do-bar"><i style="width:${r.pct}%"></i></div></div>`
            ).join('') || `<p class="do-empty">Draw pile is empty — enter combat or load a deck to compute live hypergeometric draw odds!</p>`;

            G.popShow('🎲 Live Draw Probability & Deck-Cycle Forecaster [Alt+O]',
                `<section class="do-modal">` +
                `<div class="do-kpis">` +
                `<span><b>${o.blockPct}%</b>Draw ≥1 Block</span>` +
                `<span><b>${o.poisePct}%</b>Draw ≥1 Poise</span>` +
                `<span><b>${o.statusPct}%</b>Spice / Poison</span>` +
                `<span><b>${o.turnsToReshuffle} Turn${o.turnsToReshuffle === 1 ? '' : 's'}</b>Until Reshuffle</span>` +
                `</div>` +
                `<div class="do-sub">Exact hypergeometric probability for your next <b>5-card hand</b> from ${o.usingDiscard ? `<b>${o.discardCount}</b> cards after reshuffle` : `<b>${o.drawCount}</b> remaining Draw Pile cards`} (${o.discardCount} in Discard).</div>` +
                `<div class="do-list">${rowHtml}</div>` +
                `</section>`, null, 'Close Forecaster');
            SFX.play?.('click');
            return true;
        }
    };

    window.DrawOdds = DrawOdds;
})();
