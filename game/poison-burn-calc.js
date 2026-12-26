// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLV — ACT XXIV · S2)
// 5-TURN POISON, BURN & ARMOR-BYPASS LETHAL FORECASTER (SYSTEM #97!)
// Simulates Multi-Turn DoT Ticks, Venom Rupture Burst & Exact Lethal Turn!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PoisonBurnCalc = {
        stats: { opens: 0, updates: 0 },
        cfg: { enemyHp: 140, poison: 12, burn: 6, addPoisonPerTurn: 4, rupture: true },

        set(k, v) {
            if (typeof this.cfg[k] === 'boolean') this.cfg[k] = !this.cfg[k];
            else this.cfg[k] = Number(v);
            this.stats.updates++;
            this.openModal();
        },

        simulate() {
            let hp = Math.max(10, this.cfg.enemyHp);
            const maxHp = hp;
            let psn = Math.max(0, this.cfg.poison);
            const burn = Math.max(0, this.cfg.burn);
            const addP = Math.max(0, this.cfg.addPoisonPerTurn);
            const turns = [];
            let lethalTurn = 0;

            for (let t = 1; t <= 5; t++) {
                if (t > 1) psn += addP;
                const ruptureDmg = (this.cfg.rupture && t === 2) ? Math.round(psn * 1.5) : 0;
                const tickDmg = psn + burn + ruptureDmg;
                hp = Math.max(0, hp - tickDmg);
                if (hp === 0 && !lethalTurn) lethalTurn = t;
                turns.push({ turn: t, psn, burn, ruptureDmg, tickDmg, remHp: hp, phase2: hp <= maxHp * 0.5 && hp > 0 });
                psn = Math.max(0, psn - 1);
            }
            return { maxHp, turns, lethalTurn };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const sim = this.simulate();
            const c = this.cfg;

            const rows = sim.turns.map(r => {
                const pct = Math.round((r.remHp / sim.maxHp) * 100);
                const badge = r.remHp === 0
                    ? '<span class="pbc-tag dead">💀 LETHAL!</span>'
                    : r.phase2
                        ? '<span class="pbc-tag p2">🔥 PHASE II</span>'
                        : '<span class="pbc-tag">ACTIVE</span>';
                return `<div class="pbc-row">` +
                    `<strong>Turn ${r.turn}</strong>` +
                    `<span>☠️ ${r.psn} Psn + 🔥 ${r.burn} Burn${r.ruptureDmg ? ` + 💥 ${r.ruptureDmg} Rupture` : ''} = <b>${r.tickDmg} DMG</b></span>` +
                    `<div class="pbc-hp"><b>${r.remHp}/${sim.maxHp} HP</b><div class="pbc-track"><i style="width:${pct}%"></i></div></div>` +
                    `${badge}</div>`;
            }).join('');

            const html = `<div class="pbc-shell">` +
                `<div class="pbc-top">` +
                `<div class="pbc-verdict">${sim.lethalTurn ? `💀 ARMOR-BYPASS LETHAL ON TURN ${sim.lethalTurn}!` : `⚠️ SURVIVES 5 TURNS (${sim.turns[4].remHp} HP LEFT)`}</div>` +
                `<button type="button" class="pbc-tog${c.rupture ? ' on' : ''}" onclick="PoisonBurnCalc.set('rupture')">💥 Turn-2 Venom Rupture (1.5× Psn)</button>` +
                `</div>` +
                `<div class="pbc-sliders">` +
                `<label>Enemy HP: <b>${c.enemyHp}</b><input type="range" min="40" max="320" step="10" value="${c.enemyHp}" oninput="PoisonBurnCalc.set('enemyHp',this.value)"></label>` +
                `<label>Initial Poison: <b>${c.poison}</b><input type="range" min="0" max="30" value="${c.poison}" oninput="PoisonBurnCalc.set('poison',this.value)"></label>` +
                `<label>Burn / Turn: <b>${c.burn}</b><input type="range" min="0" max="20" value="${c.burn}" oninput="PoisonBurnCalc.set('burn',this.value)"></label>` +
                `<label>+Poison / Turn: <b>${c.addPoisonPerTurn}</b><input type="range" min="0" max="12" value="${c.addPoisonPerTurn}" oninput="PoisonBurnCalc.set('addPoisonPerTurn',this.value)"></label>` +
                `</div>` +
                `<div class="pbc-table">${rows}</div>` +
                `</div>`;

            G.popShow('☠️ 5-Turn Poison, Burn & Armor-Bypass Lethal Forecaster', html, null, 'Close DoT Forecaster');
            return true;
        }
    };

    window.PoisonBurnCalc = PoisonBurnCalc;
})();
