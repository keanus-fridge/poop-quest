// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXV — ACT XXIX · S2)
// NO-AUTO-HEAL ATTRITION & 3-FLOOR SURVIVAL BUDGET PLANNER
// Calculates Boss-Entry HP & Campfire Smith (+) vs Rest/Triage Verdict!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const HealingBudget = {
        stats: { opens: 0, updates: 0 },
        cfg: { heroHp: 18, heroMax: 24, fightsLeft: 4, avgLoss: 4, potions: 2, phoenix: 1 },

        set(k, v) {
            this.cfg[k] = Number(v);
            this.stats.updates++;
            this.openModal();
        },

        syncLive(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            this.cfg.heroHp = Math.max(1, Number(st.hero?.hp ?? 18));
            this.cfg.heroMax = Math.max(10, Number(st.hero?.maxHp ?? 24));
            this.cfg.potions = Number(st.supplies?.potion ?? 1);
            this.cfg.phoenix = Number(st.supplies?.phoenix ?? 1);
            this.openModal();
        },

        compute() {
            const c = this.cfg;
            const projectedLoss = c.fightsLeft * c.avgLoss;
            const healPool = c.potions * 8;
            const effectiveHp = c.heroHp + healPool;
            const bossEntryHp = Math.min(c.heroMax, Math.max(0, effectiveHp - projectedLoss));
            const survivalPct = Math.round((bossEntryHp / Math.max(1, c.heroMax)) * 100);
            const safeToSmith = bossEntryHp >= Math.round(c.heroMax * 0.65);
            const verdict = safeToSmith
                ? '⚒️ SAFE TO SMITH (+) — Your HP & Gut Potion reserve comfortably covers attrition to the Boss!'
                : bossEntryHp > 0
                    ? '🩺 REST / TRIAGE RECOMMENDED — Thin HP margin! Use Campfire Triage or buy a Gut Potion before Boss.'
                    : '☠️ ATTRITION LETHAL — You will die before reaching the Boss! Prioritize Block cards & immediate Triage.';
            return { projectedLoss, healPool, bossEntryHp, survivalPct, safeToSmith, verdict };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const c = this.cfg;
            const r = this.compute();

            const html = `<div class="hb-shell">` +
                `<div class="hb-kpis">` +
                `<div class="${r.safeToSmith ? 'ok' : 'warn'}"><strong>${r.bossEntryHp}/${c.heroMax} HP</strong><span>Est. Boss-Entry HP (${r.survivalPct}%)</span></div>` +
                `<div><strong>-${r.projectedLoss} HP</strong><span>Expected Fight Attrition</span></div>` +
                `<div><strong>+${r.healPool} HP</strong><span>Finite Potion Reserve (${c.potions}🧪)</span></div>` +
                `<div><strong>${c.phoenix}🔥</strong><span>Ally Revive Plungers</span></div>` +
                `</div>` +
                `<div class="hb-sliders">` +
                `<label>Current Hero HP: <b>${c.heroHp}/${c.heroMax}</b><input type="range" min="1" max="${c.heroMax}" value="${c.heroHp}" oninput="HealingBudget.set('heroHp',this.value)"></label>` +
                `<label>Fights Before Boss: <b>${c.fightsLeft}</b><input type="range" min="1" max="8" value="${c.fightsLeft}" oninput="HealingBudget.set('fightsLeft',this.value)"></label>` +
                `<label>Avg HP Lost / Fight: <b>${c.avgLoss} HP</b><input type="range" min="0" max="10" value="${c.avgLoss}" oninput="HealingBudget.set('avgLoss',this.value)"></label>` +
                `<label>Gut Potions (+8 HP): <b>${c.potions}</b><input type="range" min="0" max="5" value="${c.potions}" oninput="HealingBudget.set('potions',this.value)"></label>` +
                `</div>` +
                `<div class="hb-verdict${r.safeToSmith ? ' ok' : ''}">${r.verdict}</div>` +
                `<div class="hb-acts">` +
                `<button type="button" onclick="HealingBudget.syncLive(S)">❤️ Sync Live Run HP & Belt</button>` +
                `<button type="button" onclick="TriagePlanner?.openModal?.(S)">🩺 Open Field Triage Commander</button>` +
                `</div></div>`;

            G.popShow('❤️ No-Auto-Heal Attrition & Campfire Survival Budget Planner', html, null, 'Close Survival Budget');
            return true;
        }
    };

    window.HealingBudget = HealingBudget;
})();
