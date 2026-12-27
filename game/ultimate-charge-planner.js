// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXVI)
// ⚡ LIMIT BREAK, DUO & SUMMON CHARGE TURN PLANNER
// Exact turn cadence for Hero Limit, 4-Card Duo, Summon & QTE Burst!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        cardsPerTurn: 4,
        openCharge: 1,
        dualAssist: true,
        qteHit: true
    };

    const UltimateChargePlanner = {
        cfg,
        stats: { opens: 0, calcs: 0 },

        compute(override) {
            this.stats.calcs++;
            const s = { ...cfg, ...(override || {}) };
            const chargePerTurn = s.cardsPerTurn + (s.dualAssist ? 1 : 0);
            const heroLimitTurns = Math.max(1, Math.ceil(Math.max(1, 8 - s.openCharge) / Math.max(1, chargePerTurn)));
            const duoTurns = s.cardsPerTurn >= 4 ? 1 : Math.ceil(4 / Math.max(1, s.cardsPerTurn));
            const summonTurns = Math.max(2, Math.ceil(Math.max(1, 12 - s.openCharge) / Math.max(1, chargePerTurn)));
            const qteBonusMult = s.qteHit ? 1.25 : 1.0;
            const peakWindowTurn = Math.max(heroLimitTurns, duoTurns);
            const projectedUltDmg = Math.round((34 + (s.dualAssist ? 8 : 0)) * qteBonusMult);

            return {
                ...s,
                chargePerTurn,
                heroLimitTurns,
                duoTurns,
                summonTurns,
                qteBonusMult,
                peakWindowTurn,
                projectedUltDmg
            };
        },

        setField(k, v) {
            if (!(k in cfg)) return false;
            if (k === 'dualAssist' || k === 'qteHit') cfg[k] = !!v;
            else cfg[k] = Number(v);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();

            const meterCard = (icon, title, turns, req, desc) => {
                const speedPct = Math.max(20, Math.min(100, Math.round((1 / turns) * 100)));
                return `<div class="ucp-meter">` +
                    `<div class="ucp-m-head"><strong>${icon} ${esc(title)}</strong><span>Turn ${turns}</span></div>` +
                    `<div class="ucp-track"><i style="width:${speedPct}%"></i></div>` +
                    `<div class="ucp-req">${esc(req)}</div>` +
                    `<div class="ucp-desc">${esc(desc)}</div>` +
                    `</div>`;
            };

            const html = `<div class="ucp-shell">` +
                `<div class="ucp-controls">` +
                `<label class="ucp-field"><span>Cards Played / Turn: <b>${r.cardsPerTurn}</b></span><input type="range" min="2" max="6" value="${r.cardsPerTurn}" oninput="UltimateChargePlanner.setField('cardsPerTurn', this.value)"></label>` +
                `<label class="ucp-field"><span>Opening Charge Bonus: <b>+${r.openCharge}</b></span><input type="range" min="0" max="3" value="${r.openCharge}" oninput="UltimateChargePlanner.setField('openCharge', this.value)"></label>` +
                `<div class="ucp-row">` +
                `<button type="button" class="ucp-chip ${r.dualAssist ? 'is-on' : ''}" onclick="UltimateChargePlanner.setField('dualAssist', ${!r.dualAssist})">🤝 Dual-Ally Assist (+1 Charge/T): ${r.dualAssist ? 'ON' : 'OFF'}</button>` +
                `<button type="button" class="ucp-chip ${r.qteHit ? 'is-on' : ''}" onclick="UltimateChargePlanner.setField('qteHit', ${!r.qteHit})">🎯 QTE Sweet-Spot (+25% &amp; +1⚡): ${r.qteHit ? 'ON' : 'OFF'}</button>` +
                `<button type="button" class="ucp-btn" onclick="PantheonCodex?.openModal?.('summons')">⚡ Pantheon Shrine</button>` +
                `</div>` +
                `</div>` +
                `<div class="ucp-banner">` +
                `<strong>🔥 Peak Burst Window: Turn ${r.peakWindowTurn} · ~${r.projectedUltDmg} DMG</strong>` +
                `<span>Charge Rate: ${r.chargePerTurn} / turn · QTE Mult: ${r.qteBonusMult}×</span>` +
                `</div>` +
                `<div class="ucp-grid">` +
                meterCard('⚔️', 'Hero Limit Break', r.heroLimitTurns, 'Requires 8 Charge', '6 armable gritty Ultimates including Cataclysmic Thronefall.') +
                meterCard('💞', '4-Card Duo Ultimate', r.duoTurns, 'Requires 4 Cards / Chain', 'Unlocks any of your 36/36 Companion Duo finishers.') +
                meterCard('🐉', 'Pantheon Summon', r.summonTurns, 'Requires 12 Charge', '8 Summons + 4 Secret Tier-9 Dual-Summon Resonances.') +
                `</div>` +
                `</div>`;

            G.popShow('⚡ Limit Break, Duo & Summon Charge Turn Planner', html, null, 'Close Charge Planner');
            return true;
        }
    };

    window.UltimateChargePlanner = UltimateChargePlanner;
})();
