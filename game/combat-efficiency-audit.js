// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXIV)
// 📊 PRO HARD 95% EFFICIENCY & WASTE-LEAK TELEMETRY AUDIT
// Act XXXIII · 33 Complete Acts · 155 Giga-Waves · 136 Live Systems!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        energyPct: 92,
        overblockAvg: 3,
        missedCombos: 1,
        unguardedPenalties: 0,
        poiseBreaks: 2
    };

    const CombatEfficiencyAudit = {
        cfg,
        stats: { opens: 0, audits: 0 },

        syncLive(state = (typeof S !== 'undefined' ? S : null)) {
            if (state && typeof state.cardsPlayed === 'number' && state.cardsPlayed > 0) {
                cfg.energyPct = Math.min(100, Math.max(70, 82 + Math.min(18, state.cardsPlayed)));
            }
            this.openModal();
            return true;
        },

        compute(override) {
            this.stats.audits++;
            const s = { ...cfg, ...(override || {}) };
            const base = Number(s.energyPct) || 92;
            const obLoss = +(Number(s.overblockAvg) * 1.4).toFixed(1);
            const cbLoss = Number(s.missedCombos) * 4;
            const penLoss = Number(s.unguardedPenalties) * 7;
            const engLoss = Math.max(0, 100 - base);
            const bonus = Math.min(10, Number(s.poiseBreaks) * 3);
            const efficiency = Math.max(15, Math.min(100, Math.round(base - obLoss - cbLoss - penLoss + bonus)));

            let rank = 'C';
            if (efficiency >= 95) rank = 'S+';
            else if (efficiency >= 90) rank = 'S';
            else if (efficiency >= 80) rank = 'A';
            else if (efficiency >= 68) rank = 'B';

            const leaks = [
                { label: 'Unspent Energy', val: engLoss, tip: 'Add 0-cost Spark/Feint cards or draw engines to burn all 3⚡.' },
                { label: 'Overblock Waste', val: obLoss, tip: 'Shift surplus Block into attacks or Vanguard Blitz.' },
                { label: 'Missed Combos', val: cbLoss, tip: 'Check Live Deck Combo Scanner for armed Setup → Finisher pairs.' },
                { label: '3-Card Penalties', val: penLoss, tip: 'Play at least 1 Block card early to prevent +2/+4 unguarded hits.' }
            ].sort((a, b) => b.val - a.val);

            const biggestLeak = leaks[0].val > 0 ? leaks[0] : { label: 'Zero Major Leaks!', val: 0, tip: 'Textbook Pro Hard execution — keep it up!' };
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS)) ? CommandHub.ACTIONS.length : 136;

            return {
                ...s,
                efficiency,
                rank,
                bonus,
                biggestLeak,
                acts: 33,
                gigaWaves: 155,
                tools
            };
        },

        setField(k, v) {
            if (!(k in cfg)) return false;
            cfg[k] = Number(v);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();
            const rCls = r.efficiency >= 95 ? 'is-sp' : r.efficiency >= 88 ? 'is-s' : 'is-warn';

            const html = `<div class="cea-shell">` +
                `<div class="cea-hero">` +
                `<div class="cea-top">` +
                `<strong>📊 Net Efficiency: ${r.efficiency}% · Rank <span class="cea-rank ${rCls}">${r.rank}</span></strong>` +
                `<span class="cea-mile">Act ${r.acts} · ${r.gigaWaves} Waves · ${r.tools} Tools</span>` +
                `</div>` +
                `<div class="cea-track"><i style="width:${r.efficiency}%"></i></div>` +
                `<div class="cea-leak"><b>#1 Efficiency Leak:</b> ${esc(r.biggestLeak.label)} (−${r.biggestLeak.val}%) — ${esc(r.biggestLeak.tip)}</div>` +
                `</div>` +
                `<div class="cea-controls">` +
                `<label class="cea-field"><span>Energy Utilization: <b>${r.energyPct}%</b></span><input type="range" min="40" max="100" value="${r.energyPct}" oninput="CombatEfficiencyAudit.setField('energyPct', this.value)"></label>` +
                `<label class="cea-field"><span>Avg Overblock / Turn: <b>${r.overblockAvg}</b></span><input type="range" min="0" max="12" value="${r.overblockAvg}" oninput="CombatEfficiencyAudit.setField('overblockAvg', this.value)"></label>` +
                `<label class="cea-field"><span>Missed Combos: <b>${r.missedCombos}</b></span><input type="range" min="0" max="6" value="${r.missedCombos}" oninput="CombatEfficiencyAudit.setField('missedCombos', this.value)"></label>` +
                `<label class="cea-field"><span>Unguarded 3-Card Penalties: <b>${r.unguardedPenalties}</b></span><input type="range" min="0" max="4" value="${r.unguardedPenalties}" oninput="CombatEfficiencyAudit.setField('unguardedPenalties', this.value)"></label>` +
                `<label class="cea-field cea-wide"><span>Poise Breaks Landed (+3% each, cap +10%): <b>${r.poiseBreaks}</b> (+${r.bonus}%)</span><input type="range" min="0" max="5" value="${r.poiseBreaks}" oninput="CombatEfficiencyAudit.setField('poiseBreaks', this.value)"></label>` +
                `</div>` +
                `<div class="cea-actions">` +
                `<button type="button" class="cea-btn" onclick="CombatEfficiencyAudit.syncLive(S)">📋 Sync Live Fight</button>` +
                `<button type="button" class="cea-btn is-alt" onclick="SRankCoach?.openModal?.()">🏆 Open S+ Coach</button>` +
                `</div>` +
                `</div>`;

            G.popShow('📊 Pro Hard 95% Efficiency & Waste-Leak Audit (Act XXXIII · 155 Waves)', html, null, 'Close Efficiency Audit');
            return true;
        }
    };

    window.CombatEfficiencyAudit = CombatEfficiencyAudit;
})();
