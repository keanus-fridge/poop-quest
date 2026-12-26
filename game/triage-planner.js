// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CV — ACT XIV)
// FIELD TRIAGE & EMERGENCY KIT COMMANDER (OUT-OF-COMBAT HEAL & REVIVE)
// Manages Finite Supplies (S.supplies) Across Hero & Living/KO Allies!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TriagePlanner = {
        stats: { opens: 0, heals: 0, revives: 0 },

        supplies(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return { potion: 0, phoenix: 0, aegis: 0, espresso: 0 };
            if (typeof PartySurvival !== 'undefined') PartySurvival.ensure?.(state);
            state.supplies = state.supplies || { potion: 1, phoenix: 1, aegis: 1, espresso: 0 };
            return state.supplies;
        },

        status(state = (typeof S !== 'undefined' ? S : null)) {
            const sup = this.supplies(state);
            const heroHp = Number(state?.hero?.hp) || 0;
            const heroMax = Math.max(1, Number(state?.hero?.maxHp) || 20);
            const allies = (state?.companions || []).map(c => {
                const v = typeof PartySurvival !== 'undefined' ? PartySurvival.vital?.(c.id, state) : null;
                const hp = v ? Number(v.hp) : 18;
                const maxHp = v ? Math.max(1, Number(v.maxHp)) : 18;
                return { id: c.id, name: c.name, em: c.em, hp, maxHp, ko: hp <= 0, pct: Math.round((hp / maxHp) * 100) };
            });
            const heroPct = Math.round((heroHp / heroMax) * 100);
            const koCount = allies.filter(a => a.ko).length;
            const minPct = Math.min(heroPct, ...allies.map(a => a.pct));
            const risk = koCount > 0 || minPct <= 35 ? { lbl: '🔴 CRITICAL TRIAGE NEEDED', cls: 'is-crit' }
                : minPct <= 65 ? { lbl: '🟡 CAUTION · TOP UP BEFORE BOSS', cls: 'is-warn' }
                    : { lbl: '🟢 PARTY HEALTHY & COMBAT-READY', cls: 'is-ok' };
            return { sup, heroHp, heroMax, heroPct, allies, koCount, recoverCap: (sup.potion || 0) * 7, risk };
        },

        healHero(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state.screen === 'fight') return { ok: false, msg: 'Use Field Belt directly during combat.' };
            const sup = this.supplies(state);
            if ((sup.potion || 0) <= 0) return { ok: false, msg: 'No 🧪 Gut Potions remaining!' };
            if (state.hero.hp >= state.hero.maxHp) return { ok: false, msg: 'Hero is already at full HP!' };
            sup.potion--;
            const gain = Math.min(7, state.hero.maxHp - state.hero.hp);
            state.hero.hp += gain;
            this.stats.heals++;
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .tp-modal')) this.openModal(state, `🧪 Restored +${gain} HP to Hero!`);
            return { ok: true, gain };
        },

        healAlly(allyId, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state.screen === 'fight' || typeof PartySurvival === 'undefined') return { ok: false, msg: 'Unavailable.' };
            const sup = this.supplies(state);
            const v = PartySurvival.vital?.(allyId, state);
            if (!v) return { ok: false, msg: 'Ally not found.' };
            if (v.hp <= 0) {
                if ((sup.phoenix || 0) <= 0) return { ok: false, msg: 'No 🔥 Phoenix Plungers left to revive!' };
                sup.phoenix--;
                const revHp = Math.max(1, Math.round(v.maxHp * 0.5));
                PartySurvival.setAllyHp(allyId, revHp, state);
                this.stats.revives++;
                SFX.play?.('loot');
                if (document.querySelector('#game-popover .tp-modal')) this.openModal(state, `🔥 Revived ally at ${revHp}/${v.maxHp} HP!`);
                return { ok: true, revHp };
            }
            if ((sup.potion || 0) <= 0) return { ok: false, msg: 'No 🧪 Gut Potions remaining!' };
            if (v.hp >= v.maxHp) return { ok: false, msg: 'Ally is already at full HP!' };
            sup.potion--;
            const nextHp = Math.min(v.maxHp, v.hp + 7);
            const gain = nextHp - v.hp;
            PartySurvival.setAllyHp(allyId, nextHp, state);
            this.stats.heals++;
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .tp-modal')) this.openModal(state, `🧪 Restored +${gain} HP to Ally!`);
            return { ok: true, gain };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null), notice = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const st = this.status(state);
            const outOfCombat = !state || state.screen !== 'fight';

            const heroRow = `<div class="tp-unit"><div><strong>🗡️ Hero</strong><span>${st.heroHp}/${st.heroMax} HP (${st.heroPct}%)</span></div>` +
                `<div class="tp-bar"><i style="width:${st.heroPct}%"></i></div>` +
                (outOfCombat && st.heroHp < st.heroMax && st.sup.potion > 0
                    ? `<button type="button" class="tp-btn" onclick="TriagePlanner.healHero()">🧪 Heal +7 HP</button>`
                    : `<span class="tp-tag">${st.heroHp >= st.heroMax ? '✓ FULL' : 'NO POTION'}</span>`) +
                `</div>`;

            const allyRows = st.allies.map(a =>
                `<div class="tp-unit${a.ko ? ' is-ko' : ''}"><div><strong>${a.em} ${a.name}</strong><span>${a.ko ? '💀 KO' : `${a.hp}/${a.maxHp} HP (${a.pct}%)`}</span></div>` +
                `<div class="tp-bar"><i style="width:${a.pct}%"></i></div>` +
                (outOfCombat && a.ko && st.sup.phoenix > 0
                    ? `<button type="button" class="tp-btn is-rev" onclick="TriagePlanner.healAlly('${a.id}')">🔥 Revive (50%)</button>`
                    : outOfCombat && !a.ko && a.hp < a.maxHp && st.sup.potion > 0
                        ? `<button type="button" class="tp-btn" onclick="TriagePlanner.healAlly('${a.id}')">🧪 Heal +7 HP</button>`
                        : `<span class="tp-tag">${a.ko ? 'NEED PHOENIX' : a.hp >= a.maxHp ? '✓ FULL' : 'IN COMBAT'}</span>`) +
                `</div>`
            ).join('');

            G.popShow('🩺 Field Triage & Emergency Supply Commander',
                `<section class="tp-modal">` +
                `<div class="tp-risk ${st.risk.cls}"><strong>${st.risk.lbl}</strong><span>${notice || `Recoverable HP Pool: +${st.recoverCap} HP · Remember: zero free auto-heal between fights!`}</span></div>` +
                `<div class="tp-belt">` +
                `<span><b>🧪 ${st.sup.potion || 0}</b>Gut Potions (+7 HP)</span>` +
                `<span><b>🔥 ${st.sup.phoenix || 0}</b>Phoenix Plungers</span>` +
                `<span><b>🛡 ${st.sup.aegis || 0}</b>Aegis Flasks (+10 Blk)</span>` +
                `<span><b>⚡ ${st.sup.espresso || 0}</b>Espresso (+2⚡)</span>` +
                `</div>` +
                `<div class="tp-units">${heroRow}${allyRows}</div>` +
                `</section>`, null, 'Close Triage');
            SFX.play?.('click');
            return true;
        }
    };

    window.TriagePlanner = TriagePlanner;
})();
