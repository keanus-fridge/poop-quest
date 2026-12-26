// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXI)
// 📜 VETERAN PACT & TRIAL MULTI-MUTATOR RISK CALCULATOR
// Combine Ascension 0–10 + 5 Veteran Mutators for XP & win-rate math!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const MUTATORS = Object.freeze([
        { id: 'glass_plunger',   icon: '🗡️', name: 'Glass Plunger Pact',    xp: 25, risk: 18, note: '−4 Max HP · +2 STR' },
        { id: 'vampiric_tax',    icon: '💰', name: 'Vampiric Shop Tax',     xp: 25, risk: 12, note: '+15% Shop Prices' },
        { id: 'iron_poise',      icon: '🛡️', name: 'Reinforced Boss Poise', xp: 30, risk: 22, note: '+1 Boss Poise Shield' },
        { id: 'cursed_tide',     icon: '🌊', name: 'Rising Sewer Stress',   xp: 25, risk: 16, note: '+0.35 Stress / Turn' },
        { id: 'nightmare_trial', icon: '☠️', name: 'Nightmare Trial Active', xp: 35, risk: 24, note: '+20% Foe HP & +2 ATK' }
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        asc: 5,
        active: {
            glass_plunger: true,
            vampiric_tax: false,
            iron_poise: true,
            cursed_tide: false,
            nightmare_trial: false
        }
    };

    const PactRiskCalculator = {
        MUTATORS,
        cfg,
        stats: { opens: 0, calcs: 0 },

        compute(override) {
            this.stats.calcs++;
            const asc = Math.max(0, Math.min(10, Math.round(Number(override?.asc ?? cfg.asc) || 0)));
            const activeMap = override?.active || cfg.active;

            let mutXp = 0;
            let sumRisk = 0;
            let activeCount = 0;
            MUTATORS.forEach(m => {
                if (activeMap[m.id]) {
                    mutXp += m.xp;
                    sumRisk += m.risk;
                    activeCount++;
                }
            });

            const xpBonusPct = asc * 10 + mutXp;
            const nm = !!activeMap.nightmare_trial;
            const enemyHpPct = 45 + asc * 8 + (nm ? 20 : 0);
            const enemyAtkBonus = 3 + Math.floor(asc / 2) + (nm ? 2 : 0);
            const riskScore = Math.min(100, asc * 5 + sumRisk);
            const estWinRate = Math.max(8, Math.min(95, 92 - Math.round(riskScore * 0.78)));

            let tier = 'FAVORABLE ✓';
            let cls = 'is-safe';
            if (riskScore >= 75) { tier = 'SUICIDE RUN ☠️'; cls = 'is-deadly'; }
            else if (riskScore >= 45) { tier = 'HIGH RISK ⚠️'; cls = 'is-warn'; }

            return {
                asc,
                activeCount,
                xpBonusPct,
                enemyHpPct,
                enemyAtkBonus,
                riskScore,
                estWinRate,
                tier,
                cls
            };
        },

        toggle(id) {
            if (!Object.prototype.hasOwnProperty.call(cfg.active, id)) return false;
            cfg.active[id] = !cfg.active[id];
            this.openModal();
            return true;
        },

        setAsc(val) {
            cfg.asc = Math.max(0, Math.min(10, Math.round(Number(val) || 0)));
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();

            const mutHtml = MUTATORS.map(m => {
                const on = !!cfg.active[m.id];
                return `<button type="button" class="prc-mut ${on ? 'is-on' : ''}" onclick="PactRiskCalculator.toggle('${m.id}')">` +
                    `<div class="prc-m-head"><strong>${m.icon} ${esc(m.name)}</strong><span>+${m.xp}% XP</span></div>` +
                    `<div class="prc-m-note">${esc(m.note)} · Risk +${m.risk} · ${on ? 'ACTIVE ✓' : 'OFF'}</div>` +
                    `</button>`;
            }).join('');

            const html = `<div class="prc-shell">` +
                `<div class="prc-hero">` +
                `<label class="prc-asc"><span>Ascension Tier: <b>${r.asc === 0 ? 'Normal (0)' : `Ascension ${r.asc}`}</b> (+${r.asc * 10}% XP)</span>` +
                `<input type="range" min="0" max="10" step="1" value="${r.asc}" oninput="PactRiskCalculator.setAsc(this.value)"></label>` +
                `<div class="prc-risk-head"><strong>Danger Rating: ${r.riskScore}/100</strong><span class="prc-badge ${r.cls}">${esc(r.tier)}</span></div>` +
                `<div class="prc-track"><i style="width:${r.riskScore}%"></i></div>` +
                `<div class="prc-kpis">` +
                `<span><b>XP Bonus:</b> +${r.xpBonusPct}%</span>` +
                `<span><b>Foe HP:</b> +${r.enemyHpPct}%</span>` +
                `<span><b>Foe ATK:</b> +${r.enemyAtkBonus}</span>` +
                `<span><b>Est. Win Rate:</b> ${r.estWinRate}%</span>` +
                `<span><b>Mutators:</b> ${r.activeCount}/${MUTATORS.length}</span>` +
                `</div>` +
                `</div>` +
                `<div class="prc-grid">${mutHtml}</div>` +
                `<div class="prc-actions">` +
                `<button type="button" class="prc-btn" onclick="ArmoryWing?.openModal?.()">⚒️ Open Armory Wing</button>` +
                `<button type="button" class="prc-btn is-alt" onclick="AscensionLadder?.openSelector?.()">🔥 Ascension Ladder (I–X)</button>` +
                `</div>` +
                `</div>`;

            G.popShow('📜 Veteran Pact & Trial Multi-Mutator Risk Calculator', html, null, 'Close Risk Calc');
            return true;
        }
    };

    window.PactRiskCalculator = PactRiskCalculator;
})();
