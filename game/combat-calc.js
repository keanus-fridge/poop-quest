// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXX — ACT VIII)
// LIVE LETHAL & TURN-LINE OPTIMIZER ("COMBAT MATH SOLVER" [ALT+L])
// Exact Subset-Energy Solver over Live Hand · Lethal / Parry Detection
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CombatCalc = {
        stats: { opens: 0, solves: 0 },

        estimateCard(inst, state) {
            const c = typeof CARDS !== 'undefined' ? CARDS[inst?.cid] : null;
            if (!c) return { dmg: 0, blk: 0, cost: 1, name: 'Unknown', poise: 0 };
            const cost = Math.max(0, Number(c.cost) || 0);
            const strB = (Number(state?.hero?.str) || 0) * 2 + (Number(state?.hero?.buffs?.strength) || 0);
            const intB = (Number(state?.hero?.int) || 0) * 2 + (Number(state?.hero?.buffs?.strength) || 0);
            const agiB = (Number(state?.hero?.agi) || 0) * 2;
            const vuln = (state?.enemy?.buffs?.vuln || 0) > 0 ? 1.5 : 1;
            const stag = state?.enemy?._staggered ? 1.35 : 1;
            const upg = inst.upgraded ? 3 : 0;
            const runeDmg = inst.rune === 'ember' ? 4 : inst.rune === 'piercing' ? 3 : inst.rune === 'venom' ? 2 : 0;
            const runeBlk = inst.rune === 'aegis' ? 4 : 0;

            let rawDmg = 0;
            let rawBlk = 0;
            const desc = String(c.desc || '');
            const mDmg = desc.match(/(\d+)\s*(?:base\s*)?(?:dmg|damage|burn)/i);
            const mMulti = desc.match(/(\d+)\s*(?:damage|dmg)?\s*[×x]\s*(\d+)/i);
            if (mMulti) rawDmg = Number(mMulti[1]) * Number(mMulti[2]);
            else if (mDmg) rawDmg = Number(mDmg[1]);
            else if (c.type === 'attack') rawDmg = 7;

            const mBlk = desc.match(/\+?(\d+)\s*block/i);
            if (mBlk) rawBlk = Number(mBlk[1]);
            else if (c.type === 'block') rawBlk = 8;

            const scale = c.scalesWith === 'int' ? intB : strB;
            const dmg = rawDmg > 0 ? Math.round((rawDmg + scale + upg + runeDmg) * vuln * stag) : 0;
            const blk = rawBlk > 0 ? Math.round(rawBlk + agiB + (inst.upgraded ? 2 : 0) + runeBlk) : 0;
            const poise = c.type === 'attack' ? (cost >= 2 || /poise|shatter|breaker|cleaver/i.test(inst.cid) ? 2 : 1) : 0;
            return { id: inst.id, cid: inst.cid, name: c.name + (inst.upgraded ? '+' : ''), cost, type: c.type, dmg, blk, poise };
        },

        solve(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.solves++;
            const energy = Math.max(0, Number(state?.energy) || 0);
            const hand = (state?.hand || []).map(inst => this.estimateCard(inst, state)).slice(0, 10);
            const enemyHp = Number(state?.enemy?.hp) || 0;
            const enemyBlk = Number(state?.enemy?.block) || 0;
            const enemyEhp = enemyHp + enemyBlk;
            const curBlk = Number(state?.block) || 0;
            const poisonTick = Number(state?.enemy?.buffs?.poison) || 0;

            let incoming = 0;
            if (typeof IntentCoach !== 'undefined' && state?.enemy) {
                incoming = Number(IntentCoach.assess(state)?.incoming) || 0;
            } else {
                const mv = state?.enemy?.nextMove || state?.enemy?.moves?.[0];
                if (mv && mv.type === 'attack') incoming = (Number(mv.val) || 0) * (Number(mv.hits) || 1);
            }

            let bestDmg = { dmg: 0, blk: 0, cost: 0, poise: 0, seq: [] };
            let bestBlk = { dmg: 0, blk: 0, cost: 0, poise: 0, seq: [] };
            let bestBalanced = { score: -1, dmg: 0, blk: 0, cost: 0, poise: 0, seq: [] };

            const n = hand.length;
            const limit = 1 << n;
            const needBlk = Math.max(0, incoming - curBlk);
            for (let mask = 1; mask < limit; mask++) {
                let cost = 0, dmg = 0, blk = 0, poise = 0;
                const seq = [];
                for (let i = 0; i < n; i++) {
                    if (!(mask & (1 << i))) continue;
                    cost += hand[i].cost;
                    if (cost > energy) break;
                    dmg += hand[i].dmg;
                    blk += hand[i].blk;
                    poise += hand[i].poise;
                    seq.push(hand[i]);
                }
                if (cost > energy) continue;
                if (dmg > bestDmg.dmg || (dmg === bestDmg.dmg && blk > bestDmg.blk)) {
                    bestDmg = { dmg, blk, cost, poise, seq };
                }
                if (blk > bestBlk.blk || (blk === bestBlk.blk && dmg > bestBlk.dmg)) {
                    bestBlk = { dmg, blk, cost, poise, seq };
                }
                const prevented = Math.min(needBlk, blk);
                const balScore = prevented * 1.45 + dmg + poise * 2.5;
                if (balScore > bestBalanced.score) {
                    bestBalanced = { score: balScore, dmg, blk, cost, poise, seq };
                }
            }

            const totalLethalDmg = bestDmg.dmg + poisonTick;
            const hasLethal = enemyHp > 0 && totalLethalDmg >= enemyEhp;
            const canFullParry = incoming > 0 && (curBlk + bestBlk.blk) >= incoming;
            const verdict = hasLethal
                ? `💀 LETHAL LINE FOUND! (${totalLethalDmg} vs ${enemyEhp} EHP)`
                : canFullParry
                    ? `🛡 FULL PARRY AVAILABLE! (${curBlk + bestBlk.blk} Blk vs ${incoming} DMG)`
                    : incoming > 0
                        ? `⚠️ INCOMING ${incoming} DMG · Best Mitigates ${curBlk + bestBlk.blk} Blk`
                        : `✨ SETUP / BURST WINDOW · Max ${bestDmg.dmg} DMG`;

            return {
                energy, handCount: hand.length, enemyHp, enemyBlk, enemyEhp,
                incoming, curBlk, poisonTick, hasLethal, canFullParry,
                verdict, bestDmg, bestBlk, bestBalanced
            };
        },

        renderSeq(line) {
            if (!line || !line.seq?.length) return '<span class="cc-empty-seq">No playable cards at current Energy.</span>';
            return line.seq.map((c, i) =>
                `<span class="cc-step"><b>${i + 1}.</b> ${c.name} <em>(${c.cost}⚡)</em></span>`
            ).join('<span class="cc-arr">→</span>');
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.solve(state);
            const enemyName = state?.enemy?.name || 'No Active Enemy';

            G.popShow('🧮 Combat Math Solver & Lethal Line Optimizer [Alt+L]',
                `<section class="cc-modal">` +
                `<div class="cc-verdict${r.hasLethal ? ' is-lethal' : r.canFullParry ? ' is-parry' : ''}">${r.verdict}</div>` +
                `<div class="cc-kpis">` +
                `<span><b>${r.energy}⚡</b>Energy Available</span>` +
                `<span><b>${r.bestDmg.dmg}${r.poisonTick ? ` + ${r.poisonTick}☠️` : ''}</b>Max Turn Burst</span>` +
                `<span><b>${r.curBlk + r.bestBlk.blk}</b>Max Total Block</span>` +
                `<span><b>${r.enemyHp}/${r.enemyBlk}🛡</b>${enemyName}</span>` +
                `</div>` +
                `<div class="cc-lines">` +
                `<div class="cc-line"><h4>⚔️ Max Burst Line (${r.bestDmg.dmg} DMG · ${r.bestDmg.blk} Blk · ${r.bestDmg.cost}⚡)</h4><div class="cc-seq">${this.renderSeq(r.bestDmg)}</div></div>` +
                `<div class="cc-line"><h4>🛡 Max Parry Line (${r.bestBlk.blk} Blk · ${r.bestBlk.dmg} DMG · ${r.bestBlk.cost}⚡)</h4><div class="cc-seq">${this.renderSeq(r.bestBlk)}</div></div>` +
                `<div class="cc-line is-rec"><h4>✨ Recommended Optimal Line (${r.bestBalanced.dmg} DMG · ${r.bestBalanced.blk} Blk · ${r.bestBalanced.cost}⚡)</h4><div class="cc-seq">${this.renderSeq(r.bestBalanced)}</div></div>` +
                `</div>` +
                `</section>`, null, 'Close Solver');
            SFX.play?.('click');
            return true;
        }
    };

    window.CombatCalc = CombatCalc;
})();
