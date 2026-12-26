// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXI — ACT XVIII)
// LIVE OPENING HAND ANALYZER, 1-2-3 PLAY ORDER & 100-DEAL MULLIGAN LAB
// Scores Your Live Combat Hand or Monte-Carlo Simulates 100 Deck Openers!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardInfo(item) {
        const id = typeof item === 'string' ? item : (item?.cid || item?.cardId || item?.id || '');
        const def = (typeof CARDS !== 'undefined' && CARDS[id]) ? CARDS[id] : {};
        return {
            id,
            name: def.name || id || 'Card',
            type: String(def.type || 'attack').toLowerCase(),
            cost: Number.isFinite(def.cost) ? def.cost : 1,
            dmg: Number(def.dmg || def.val || 0),
            blk: Number(def.block || def.blk || (def.type === 'block' ? (def.val || 6) : 0)),
            desc: def.desc || ''
        };
    }

    const TurnCoach = {
        stats: { opens: 0, sims: 0 },
        _sampleHand: null,

        analyzeHand(hand, energy, incomingDmg) {
            const list = (Array.isArray(hand) ? hand : []).map(cardInfo);
            const eMax = Math.max(1, Number(energy) || 3);
            const inc = Math.max(0, Number(incomingDmg) || 0);

            // Rank optimal 1-2-3 play sequence under energy budget:
            // Priority: 0-cost tempo/power -> setup/skill -> block if incoming > 0 -> highest dmg/cost attacks
            const scored = list.map(c => {
                let prio = 0;
                if (c.cost === 0) prio += 30;
                if (c.type === 'power' || c.type === 'skill') prio += 22;
                if (c.type === 'block' && inc > 0) prio += 26 + c.blk;
                if (c.type === 'attack') prio += 14 + (c.dmg / Math.max(0.5, c.cost));
                return { ...c, prio };
            }).sort((a, b) => b.prio - a.prio);

            let rem = eMax;
            const line = [];
            let totDmg = 0;
            let totBlk = 0;
            for (const c of scored) {
                if (c.cost <= rem) {
                    rem -= c.cost;
                    line.push(c);
                    if (c.type === 'attack') totDmg += Math.max(4, c.dmg || 6);
                    if (c.type === 'block') totBlk += Math.max(5, c.blk || 7);
                }
            }

            const effPct = Math.round(((eMax - rem) / eMax) * 100);
            const hasBlock = list.some(c => c.type === 'block');
            const hasSetup = list.some(c => c.type === 'skill' || c.type === 'power');
            const hasAtk = list.some(c => c.type === 'attack');
            const fullParry = inc > 0 ? totBlk >= inc : hasBlock;

            let score = effPct * 0.45 + (hasAtk ? 18 : 0) + (hasBlock ? 18 : 0) + (hasSetup ? 12 : 0) + (fullParry ? 12 : 0);
            let grade = 'C';
            if (score >= 92) grade = 'S+';
            else if (score >= 82) grade = 'S';
            else if (score >= 70) grade = 'A';
            else if (score >= 55) grade = 'B';

            return { grade, effPct, energyUsed: eMax - rem, energyMax: eMax, totDmg, totBlk, incomingDmg: inc, fullParry, line, handSize: list.length };
        },

        simulateDeck(state, trials = 100) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const pool = [
                ...(Array.isArray(st.deck) ? st.deck : []),
                ...(Array.isArray(st.hand) ? st.hand : []),
                ...(Array.isArray(st.discard) ? st.discard : [])
            ];
            const fallback = ['basic_punch', 'guard_up', 'visual_analysis', 'jitter_strike', 'porcelain_bastion', 'poise_cleaver', 'stance_waltz', 'throne_breaker', 'zero_cost_spark', 'guard_up'];
            const cards = (pool.length >= 5 ? pool : fallback).map(cardInfo);
            this.stats.sims++;

            let blockHits = 0, comboHits = 0, zeroHits = 0, bricks = 0, avgCost = 0;
            let lastDraw = [];
            for (let t = 0; t < trials; t++) {
                const copy = cards.slice();
                const hand = [];
                for (let k = 0; k < Math.min(5, copy.length); k++) {
                    const pick = Math.floor(Math.random() * copy.length);
                    hand.push(copy.splice(pick, 1)[0]);
                }
                if (t === trials - 1) lastDraw = hand;
                const hasBlk = hand.some(c => c.type === 'block');
                const hasSetup = hand.some(c => c.type === 'skill' || c.type === 'power');
                const hasAtk = hand.some(c => c.type === 'attack');
                const hasZero = hand.some(c => c.cost === 0);
                const playable = hand.some(c => c.cost <= 3);
                if (hasBlk) blockHits++;
                if (hasSetup && hasAtk) comboHits++;
                if (hasZero) zeroHits++;
                if (!playable) bricks++;
                avgCost += hand.reduce((s, c) => s + c.cost, 0) / Math.max(1, hand.length);
            }
            this._sampleHand = lastDraw;
            return {
                trials,
                deckSize: cards.length,
                t1BlockPct: Math.round((blockHits / trials) * 100),
                t1ComboPct: Math.round((comboHits / trials) * 100),
                t1ZeroPct: Math.round((zeroHits / trials) * 100),
                brickPct: Math.round((bricks / trials) * 100),
                avgCost: (avgCost / trials).toFixed(2),
                sampleHand: lastDraw
            };
        },

        redeal() {
            this.simulateDeck(typeof S !== 'undefined' ? S : {}, 100);
            this.openModal(typeof S !== 'undefined' ? S : {});
        },

        openModal(state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const st = state || (typeof S !== 'undefined' ? S : {});
            const sim = this.simulateDeck(st, 100);
            const liveHand = (st.screen === 'fight' && Array.isArray(st.hand) && st.hand.length) ? st.hand : sim.sampleHand;
            const incoming = Number(st.enemy?.intent?.val || 0) * Math.max(1, Number(st.enemy?.intent?.hits || 1));
            const rep = this.analyzeHand(liveHand, st.energy || 3, incoming);
            const modeLabel = (st.screen === 'fight' && st.hand?.length) ? 'LIVE COMBAT HAND' : 'SAMPLE 5-CARD OPENER';

            const lineHtml = rep.line.length
                ? rep.line.map((c, i) => `<div class="tc-step"><span class="tc-num">${i + 1}</span><b>${esc(c.name)}</b><span class="tc-tag">${c.cost}⚡ · ${esc(c.type.toUpperCase())}</span></div>`).join('')
                : `<div class="tc-step">No playable cards under current energy budget.</div>`;

            const html = `<div class="tc-shell">` +
                `<div class="tc-hero">` +
                `<div class="tc-grade g-${rep.grade.replace('+', 'p')}"><span>${rep.grade}</span><small>${modeLabel}</small></div>` +
                `<div class="tc-metrics">` +
                `<div><strong>${rep.effPct}%</strong><span>Energy Efficiency (${rep.energyUsed}/${rep.energyMax}⚡)</span></div>` +
                `<div><strong>${rep.totDmg}</strong><span>Projected Line DMG</span></div>` +
                `<div><strong>${rep.totBlk}</strong><span>Projected Line Block</span></div>` +
                `<div><strong>${rep.fullParry ? 'SAFE ✓' : 'EXPOSED'}</strong><span>Defense Check</span></div>` +
                `</div></div>` +
                `<div class="tc-cols">` +
                `<section class="tc-box"><h4>🎯 Recommended 1-2-3 Play Order</h4><div class="tc-steps">${lineHtml}</div></section>` +
                `<section class="tc-box"><h4>🎲 100-Deal Opening Hand Monte Carlo (${sim.deckSize} Cards)</h4>` +
                `<div class="tc-bars">` +
                `<div class="tc-brow"><div class="tc-bhead"><span>Turn-1 Block Drawn</span><b>${sim.t1BlockPct}%</b></div><div class="tc-track"><i style="width:${sim.t1BlockPct}%"></i></div></div>` +
                `<div class="tc-brow"><div class="tc-bhead"><span>Turn-1 Setup + Attack</span><b>${sim.t1ComboPct}%</b></div><div class="tc-track"><i style="width:${sim.t1ComboPct}%"></i></div></div>` +
                `<div class="tc-brow"><div class="tc-bhead"><span>Turn-1 0-Cost Tempo</span><b>${sim.t1ZeroPct}%</b></div><div class="tc-track"><i style="width:${sim.t1ZeroPct}%"></i></div></div>` +
                `<div class="tc-brow"><div class="tc-bhead"><span>Opening Brick Rate</span><b>${sim.brickPct}%</b></div><div class="tc-track"><i class="warn" style="width:${sim.brickPct}%"></i></div></div>` +
                `</div>` +
                `<div class="tc-sfoot"><span>Avg Hand Cost: <b>${sim.avgCost}⚡</b></span><button type="button" class="tc-redeal" onclick="TurnCoach.redeal()">🎲 Deal Fresh Sample Hand</button></div>` +
                `</section></div></div>`;

            G.popShow('🧠 Opening Hand Analyzer & 100-Deal Mulligan Coach', html, null, 'Close Turn Coach');
            return true;
        }
    };

    window.TurnCoach = TurnCoach;
})();
