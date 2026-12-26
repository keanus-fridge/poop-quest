// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXVIII)
// 🐾 ALLY INTERCEPT, TARGET SPLIT & REVIVE CALCULATOR
// Simulate incoming boss damage, +2 Squad Intercept, Formations & Revives!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FORMATIONS = Object.freeze({
        phalanx: { label: 'Phalanx +4', bonus: 4 },
        blitz:   { label: 'Blitz +0',   bonus: 0 },
        tempo:   { label: 'Tempo +2',   bonus: 2 }
    });

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        incomingDmg: 24,
        blockPlayed: 12,
        intercept: true,
        formation: 'phalanx',
        ally1Hp: 18,
        ally2Hp: 22,
        heroHp: 26
    };

    const AllySurvivalCalc = {
        FORMATIONS,
        cfg,
        stats: { opens: 0, calcs: 0 },

        syncLive(state = (typeof S !== 'undefined' ? S : null)) {
            if (state?.hero?.hp > 0) cfg.heroHp = Math.min(60, Math.round(state.hero.hp));
            if (Array.isArray(state?.companions)) {
                if (state.companions[0]?.hp > 0) cfg.ally1Hp = Math.min(50, Math.round(state.companions[0].hp));
                if (state.companions[1]?.hp > 0) cfg.ally2Hp = Math.min(50, Math.round(state.companions[1].hp));
            }
            this.openModal(state);
            return true;
        },

        compute(override) {
            this.stats.calcs++;
            const s = { ...cfg, ...(override || {}) };
            const formBonus = FORMATIONS[s.formation]?.bonus ?? 4;
            const effectiveBlock = s.blockPlayed + formBonus + (s.intercept ? 2 : 0);
            const blockNoIntercept = s.blockPlayed + formBonus;

            const allyDmg = Math.max(0, s.incomingDmg - effectiveBlock);
            const allyDmgNoInt = Math.max(0, s.incomingDmg - blockNoIntercept);
            const heroSplash = Math.max(0, Math.round(s.incomingDmg * 0.45) - Math.round(effectiveBlock * 0.5));

            const ally1After = Math.max(0, s.ally1Hp - allyDmg);
            const ally1AfterNoInt = Math.max(0, s.ally1Hp - allyDmgNoInt);
            const ally2After = Math.max(0, s.ally2Hp - Math.round(allyDmg * 0.5));
            const heroAfter = Math.max(0, s.heroHp - heroSplash);

            const revivesNeeded = (ally1After === 0 ? 1 : 0) + (ally2After === 0 ? 1 : 0);
            let status = 'ALL_SAFE';
            let advice = `Squad survives intact! Effective Block ${effectiveBlock} reduces target hit to ${allyDmg} DMG & Hero splash to ${heroSplash} DMG.`;

            if (revivesNeeded > 0 || heroAfter === 0) {
                status = 'REVIVE_RISK';
                advice = `Lethal risk detected (${revivesNeeded} ally revive(s) needed)! Stack more Block, swap to Phalanx (+4), or spend a Porcelain Aegis Flask.`;
            } else if (s.intercept && ally1After > 0 && ally1AfterNoInt <= 0) {
                status = 'INTERCEPT_SAVED';
                advice = `Clutch +2 Squad Intercept! Your targeted ally survives at ${ally1After} HP instead of dropping to 0 HP.`;
            }

            return {
                ...s,
                formBonus,
                effectiveBlock,
                allyDmg,
                heroSplash,
                ally1After,
                ally2After,
                heroAfter,
                revivesNeeded,
                status,
                advice
            };
        },

        setField(k, v) {
            if (!(k in cfg)) return false;
            if (k === 'intercept') cfg.intercept = !!v;
            else if (k === 'formation') cfg.formation = FORMATIONS[v] ? v : 'phalanx';
            else cfg[k] = Number(v);
            this.openModal();
            return true;
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();
            const ally1Name = state?.companions?.[0]?.name || 'Ally #1 (Targeted)';
            const ally2Name = state?.companions?.[1]?.name || 'Ally #2 (Splash)';

            const formBtns = Object.entries(FORMATIONS).map(([k, f]) =>
                `<button type="button" class="asc-chip ${r.formation === k ? 'is-on' : ''}" onclick="AllySurvivalCalc.setField('formation', '${k}')">${esc(f.label)}</button>`
            ).join('');

            const unitCard = (icon, name, before, after, role, dmgTaken) => {
                const maxRef = Math.max(20, before);
                const pct = Math.round((after / maxRef) * 100);
                const ko = after <= 0;
                return `<div class="asc-unit ${ko ? 'is-ko' : ''}">` +
                    `<div class="asc-u-head"><strong>${icon} ${esc(name)}</strong><span>${ko ? 'KO / REVIVE!' : `-${dmgTaken} HP`}</span></div>` +
                    `<div class="asc-role">${esc(role)}</div>` +
                    `<div class="asc-track"><i style="width:${pct}%"></i></div>` +
                    `<div class="asc-hp">${before} HP → <b>${after} HP</b></div>` +
                    `</div>`;
            };

            const badgeLbl = r.status === 'REVIVE_RISK' ? '⚠️ REVIVE RISK' : r.status === 'INTERCEPT_SAVED' ? '🛡️ INTERCEPT SAVED!' : '✅ ALL SAFE';
            const badgeCls = r.status === 'REVIVE_RISK' ? 'is-risk' : r.status === 'INTERCEPT_SAVED' ? 'is-save' : 'is-safe';

            const html = `<div class="asc-shell">` +
                `<div class="asc-controls">` +
                `<label class="asc-field"><span>Incoming Enemy DMG: <b>${r.incomingDmg}</b></span><input type="range" min="6" max="50" value="${r.incomingDmg}" oninput="AllySurvivalCalc.setField('incomingDmg', this.value)"></label>` +
                `<label class="asc-field"><span>Block Played: <b>${r.blockPlayed}</b> (+${r.formBonus} Form${r.intercept ? ' +2 Int' : ''} = <b>${r.effectiveBlock}</b>)</span><input type="range" min="0" max="35" value="${r.blockPlayed}" oninput="AllySurvivalCalc.setField('blockPlayed', this.value)"></label>` +
                `<div class="asc-row">` +
                `<button type="button" class="asc-chip ${r.intercept ? 'is-on' : ''}" onclick="AllySurvivalCalc.setField('intercept', ${!r.intercept})">🛡️ Squad Intercept (+2 BLK): ${r.intercept ? 'ON' : 'OFF'}</button>` +
                `<div class="asc-forms">${formBtns}</div>` +
                `<button type="button" class="asc-btn" onclick="AllySurvivalCalc.syncLive(S)">📋 Sync Live Squad</button>` +
                `<button type="button" class="asc-btn is-alt" onclick="TriagePlanner?.openModal?.(S)">🩺 Field Triage</button>` +
                `</div>` +
                `</div>` +
                `<div class="asc-verdict"><span class="asc-badge ${badgeCls}">${badgeLbl}</span> <span>${esc(r.advice)}</span></div>` +
                `<div class="asc-units">` +
                unitCard('🐱', 'Veteran Hero', r.heroHp, r.heroAfter, 'Splash Tank (45% leak)', r.heroHp - r.heroAfter) +
                unitCard('🎯', ally1Name, r.ally1Hp, r.ally1After, 'Primary Target', r.ally1Hp - r.ally1After) +
                unitCard('🐾', ally2Name, r.ally2Hp, r.ally2After, 'Secondary Splash (50%)', r.ally2Hp - r.ally2After) +
                `</div>` +
                `</div>`;

            G.popShow('🐾 Ally Intercept, Target Split & Revive Calculator', html, null, 'Close Squad Calc');
            return true;
        }
    };

    window.AllySurvivalCalc = AllySurvivalCalc;
})();
