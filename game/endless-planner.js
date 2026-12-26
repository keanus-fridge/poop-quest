// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXVIII — ACT XXII · S2)
// ENDLESS LOOP (I → V) & 15-BOSS COLOSSEUM SURVIVAL PLANNER
// Simulates Loop Curses, Scaling Thresholds & Live Deck Readiness Verdict!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const LOOPS = [
        { num: 1, name: 'Loop I · Standard Campaign', hpMult: 1.00, atkAdd: 0, blkNeed: 14, curse: 'No Endless Curse — Baseline Pro Hard rules.' },
        { num: 2, name: 'Loop II · Porcelain Overpressure', hpMult: 1.45, atkAdd: 4, blkNeed: 20, curse: 'Enemies gain +45% HP, +4 ATK & +4 Opening Armor every fight.' },
        { num: 3, name: 'Loop III · Septic Singularity', hpMult: 1.95, atkAdd: 8, blkNeed: 26, curse: '+95% HP, +8 ATK, +0.4 Stress/turn & Boss Phase II triggers at 60% HP.' },
        { num: 4, name: 'Loop IV · Sovereign Abyss', hpMult: 2.55, atkAdd: 12, blkNeed: 32, curse: '+155% HP, +12 ATK, Shop +25% cost & Elites spawn with +1 Poise shield.' },
        { num: 5, name: 'Loop V · Eternal Flush Apex', hpMult: 3.25, atkAdd: 16, blkNeed: 38, curse: '+225% HP, +16 ATK — Requires 1.50× Overdrive, Runed Deck & Mythic Hybrid.' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const EndlessPlanner = {
        LOOPS,
        stats: { opens: 0 },
        _loop: 3,

        evaluate(loopNum, state) {
            const lp = LOOPS.find(x => x.num === Number(loopNum)) || LOOPS[2];
            const st = state || (typeof S !== 'undefined' ? S : {});
            const pool = [
                ...(Array.isArray(st.deck) ? st.deck : []),
                ...(Array.isArray(st.hand) ? st.hand : []),
                ...(Array.isArray(st.discard) ? st.discard : [])
            ];
            const charms = Array.isArray(st.charms) ? st.charms.length : 0;
            const runed = pool.filter(c => c && c.rune).length;
            const blkCards = pool.filter(c => {
                const cid = typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '');
                return CARDS?.[cid]?.type === 'block';
            }).length;

            const powerScore = Math.min(100, 35 + blkCards * 12 + charms * 11 + runed * 10);
            const targetScore = 40 + lp.num * 12;
            const ready = powerScore >= targetScore;
            return { loop: lp, powerScore, targetScore, ready, blkCards, charms, runed, deckLen: pool.length };
        },

        select(num) {
            this._loop = Number(num);
            this.openModal(this._loop, typeof S !== 'undefined' ? S : {});
        },

        openModal(loopNum, state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (loopNum) this._loop = Number(loopNum);
            const rep = this.evaluate(this._loop, state);
            const lp = rep.loop;

            const pills = LOOPS.map(x =>
                `<button type="button" class="ep-pill${x.num === lp.num ? ' on' : ''}" onclick="EndlessPlanner.select(${x.num})">Loop ${x.num}</button>`
            ).join('');

            const html = `<div class="ep-shell">` +
                `<div class="ep-bar"><div class="ep-pills">${pills}</div><button type="button" class="ep-rush" onclick="BossRush?.openModal?.()">🏟️ Enter 15-Boss Colosseum</button></div>` +
                `<div class="ep-hero">` +
                `<div class="ep-verdict ${rep.ready ? 'ok' : 'warn'}"><strong>${rep.ready ? 'READY ✓' : 'RISKY ⚠'}</strong><span>Power ${rep.powerScore} / ${rep.targetScore}</span></div>` +
                `<div class="ep-kpis">` +
                `<div><strong>${Math.round(lp.hpMult * 100)}%</strong><span>Enemy HP Scaling</span></div>` +
                `<div><strong>+${lp.atkAdd} ATK</strong><span>Flat Damage Escalation</span></div>` +
                `<div><strong>${lp.blkNeed}+ BLK</strong><span>Recommended Turn Block</span></div>` +
                `<div><strong>${rep.blkCards} Blk · ${rep.charms} Relics</strong><span>Your Active Run Kit</span></div>` +
                `</div></div>` +
                `<div class="ep-curse"><h4>☠️ ${esc(lp.name)} — Active Loop Curse</h4><p>${esc(lp.curse)}</p></div>` +
                `<div class="ep-col">` +
                `<h4>🏟️ 15-Boss Two-Phase Colosseum Checkpoint Cadence</h4>` +
                `<div class="ep-steps">` +
                `<span>Bouts 1–5: Floor I–II Guardians · Supply Crate after Bout 5</span>` +
                `<span>Bouts 6–10: Steam Court & Floor III Elites · Full Triage Crate after Bout 10</span>` +
                `<span>Bouts 11–15: Goldie, Hush, Mega Cat Gauntlet · Sovereign Hall Record!</span>` +
                `</div></div></div>`;

            G.popShow('♾️ Endless Loop (I–V) & 15-Boss Colosseum Survival Planner', html, null, 'Close Endless Planner');
            return true;
        }
    };

    window.EndlessPlanner = EndlessPlanner;
})();
