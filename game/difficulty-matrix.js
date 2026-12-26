// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXIV — ACT XVI)
// DIFFICULTY, ASCENSION (I–X) & ENDLESS LOOP SCALING MATRIX
// Exact Enemy HP/ATK/Armor/Stress/XP Multipliers Across Every Difficulty!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DifficultyMatrix = {
        mode: 'hard',
        asc: 5,
        loop: 1,
        stats: { opens: 0 },

        compute(mode = this.mode, asc = this.asc, loop = this.loop) {
            const isHard = mode === 'hard';
            const a = Math.max(0, Math.min(10, Math.floor(Number(asc) || 0)));
            const lp = Math.max(1, Math.min(4, Math.floor(Number(loop) || 1)));
            const hpPct = (isHard ? 175 : 145) + a * 6 + (lp - 1) * 35;
            const atkBonus = (isHard ? 5 : 3) + Math.floor(a / 2) + (lp - 1) * 3;
            const openBlk = (isHard ? 12 : 8) + (a >= 3 ? 4 : 0) + (lp - 1) * 4;
            const stressTurn = Number(((isHard ? 0.6 : 0.25) + (a >= 6 ? 0.2 : 0) + (lp >= 3 ? 0.25 : 0)).toFixed(2));
            const phase2Pct = isHard || a >= 4 ? 70 : 60;
            const xpBonus = (isHard ? 50 : 0) + a * 10 + (lp - 1) * 25;
            const effTarget = isHard || a >= 5 ? '90–95% Pro Efficiency Required' : '75–85% Tactical Planning Required';
            return { hpPct, atkBonus, openBlk, stressTurn, phase2Pct, xpBonus, effTarget };
        },

        set(k, v) {
            this[k] = v;
            if (document.querySelector('#game-popover .dmx-modal')) this.openModal();
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const m = this.compute();
            const ascBtns = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n =>
                `<button type="button" class="dmx-chip${this.asc === n ? ' is-on' : ''}" onclick="DifficultyMatrix.set('asc', ${n})">${n === 0 ? 'Base' : `A${n}`}</button>`
            ).join('');
            const loopBtns = [1, 2, 3, 4].map(l =>
                `<button type="button" class="dmx-chip${this.loop === l ? ' is-on' : ''}" onclick="DifficultyMatrix.set('loop', ${l})">Loop ${l}</button>`
            ).join('');

            G.popShow('📊 Difficulty, Ascension (I–X) & Endless Scaling Matrix',
                `<section class="dmx-modal">` +
                `<div class="dmx-bar">` +
                `<div><button type="button" class="dmx-mode${this.mode === 'normal' ? ' is-on' : ''}" onclick="DifficultyMatrix.set('mode','normal')">⚔️ Normal</button>` +
                `<button type="button" class="dmx-mode${this.mode === 'hard' ? ' is-on' : ''}" onclick="DifficultyMatrix.set('mode','hard')">🔥 Pro Hard</button></div>` +
                `<div class="dmx-loops">${loopBtns}</div>` +
                `</div>` +
                `<div class="dmx-asc">${ascBtns}</div>` +
                `<div class="dmx-kpis">` +
                `<span><b>${m.hpPct}%</b>Enemy Max HP</span>` +
                `<span><b>+${m.atkBonus} ATK</b>Enemy Strike Bonus</span>` +
                `<span><b>+${m.openBlk}🛡</b>Opening Armor (F2+)</span>` +
                `<span><b>+${m.stressTurn}/turn</b>Ambient Stress</span>` +
                `<span><b>${m.phase2Pct}% HP</b>Boss Fury Threshold</span>` +
                `<span><b>+${m.xpBonus}% XP</b>Veteran XP Reward</span>` +
                `</div>` +
                `<div class="dmx-foot">🎯 Survival Benchmark: <b>${m.effTarget}</b> · Remember: Zero auto-heal between fights!</div>` +
                `</section>`, null, 'Close Matrix');
            SFX.play?.('click');
            return true;
        }
    };

    window.DifficultyMatrix = DifficultyMatrix;
})();
