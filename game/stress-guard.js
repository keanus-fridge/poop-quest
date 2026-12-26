// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLV — ACT XXVI · S2)
// BRISTOL PRESSURE & STRESS MELTDOWN 5-TURN FORECAST LAB
// Simulates Pro Hard Passive Stress + Stance Spikes & Cleanse Cadence!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const StressGuard = {
        stats: { opens: 0, updates: 0 },
        cfg: { startStress: 5, bristol: 5.5, mode: 'hard', cleansePerTurn: 0.5 },

        set(k, v) {
            this.cfg[k] = (k === 'mode') ? String(v) : Number(v);
            this.stats.updates++;
            this.openModal();
        },

        project() {
            const c = this.cfg;
            const passive = c.mode === 'asc10' ? 1.1 : c.mode === 'hard' ? 0.6 : 0.25;
            const stanceAdd = c.bristol >= 6.5 ? 1.5 : c.bristol >= 5.0 ? 0.9 : 0.0;
            const netDelta = Number((passive + stanceAdd - c.cleansePerTurn).toFixed(2));
            let cur = c.startStress;
            let meltdownTurn = 0;
            const rows = [];
            for (let t = 1; t <= 5; t++) {
                cur = Math.max(0, Math.min(15, Number((cur + netDelta).toFixed(1))));
                if (cur >= 15 && !meltdownTurn) meltdownTurn = t;
                rows.push({ turn: t, stress: cur, pct: Math.round((cur / 15) * 100), danger: cur >= 12 });
            }
            return { passive, stanceAdd, netDelta, meltdownTurn, rows };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const pr = this.project();
            const c = this.cfg;

            const modes = [
                ['normal', 'Normal (+0.25/t)'],
                ['hard', 'Pro Hard (+0.60/t)'],
                ['asc10', 'Ascension X (+1.10/t)']
            ].map(([k, lbl]) =>
                `<button type="button" class="sg-pill${c.mode === k ? ' on' : ''}" onclick="StressGuard.set('mode','${k}')">${lbl}</button>`
            ).join('');

            const rowsHtml = pr.rows.map(r =>
                `<div class="sg-row"><strong>Turn ${r.turn}</strong>` +
                `<div class="sg-track"><i class="${r.danger ? 'red' : ''}" style="width:${r.pct}%"></i></div>` +
                `<b>${r.stress.toFixed(1)} / 15.0</b>` +
                `<span class="sg-tag${r.stress >= 15 ? ' melt' : r.danger ? ' warn' : ''}">${r.stress >= 15 ? '💥 MELTDOWN' : r.danger ? '⚠️ CRITICAL' : 'STABLE'}</span></div>`
            ).join('');

            const html = `<div class="sg-shell">` +
                `<div class="sg-top"><div class="sg-pills">${modes}</div><span class="sg-net">Net Stress/Turn: <b>${pr.netDelta >= 0 ? '+' : ''}${pr.netDelta}</b></span></div>` +
                `<div class="sg-sliders">` +
                `<label>Start Stress: <b>${c.startStress}/15</b><input type="range" min="0" max="14" step="0.5" value="${c.startStress}" oninput="StressGuard.set('startStress',this.value)"></label>` +
                `<label>Bristol Stance: <b>${c.bristol}</b><input type="range" min="1" max="7" step="0.5" value="${c.bristol}" oninput="StressGuard.set('bristol',this.value)"></label>` +
                `<label>Cleanse / Turn: <b>-${c.cleansePerTurn}</b><input type="range" min="0" max="3" step="0.5" value="${c.cleansePerTurn}" oninput="StressGuard.set('cleansePerTurn',this.value)"></label>` +
                `</div>` +
                `<div class="sg-table">${rowsHtml}</div>` +
                `</div>`;

            G.popShow('🌡️ Bristol Pressure & Stress Meltdown 5-Turn Forecast Lab', html, null, 'Close Stress Lab');
            return true;
        }
    };

    window.StressGuard = StressGuard;
})();
