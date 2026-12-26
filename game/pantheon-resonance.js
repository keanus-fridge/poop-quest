// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXIX)
// DUAL-SUMMON PANTHEON RESONANCE (4 SECRET TIER-9 FINISHERS!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RESONANCES = Object.freeze([
        {
            id: 'celestial_judgement',
            name: 'Celestial Judgement',
            pair: ['seraph', 'valkyrie'],
            pairLabel: 'Bidet Seraph + Plunger Valkyrie',
            icon: '✨', ink: '#ffe066',
            desc: '48 Holy DMG (4×12), shatter ALL Block, Squad +5 HP, cleanse debuffs & −3 Poise!',
            execute(st) {
                if (st.enemy) {
                    st.enemy.block = 0;
                    for (let i = 0; i < 4 && st.enemy.hp > 0; i++) G.dealDmg?.(12, { name: 'Celestial Judgement', type: 'attack' });
                }
                const hh = Math.min(5, Math.max(0, st.hero.maxHp - st.hero.hp));
                st.hero.hp += hh;
                if (st.hero?.buffs) ['weak', 'dizzy', 'stomachAche', 'vuln', 'poison'].forEach(k => { st.hero.buffs[k] = 0; });
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(st).forEach(c => {
                        const v = PartySurvival.vital(c.id, st);
                        if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 5), st);
                    });
                }
                if (typeof BreakGauge !== 'undefined') BreakGauge.shave(3, 'heavy', st);
                return '48 Holy DMG · Block Shattered · Squad +5♥ · Cleansed · −3 Poise!';
            }
        },
        {
            id: 'abyssal_cataclysm',
            name: 'Abyssal Cataclysm',
            pair: ['behemoth', 'kraken'],
            pairLabel: 'Sewer Behemoth + Drain Kraken',
            icon: '🌋', ink: '#ff6238',
            desc: '48 Molten DMG (3×16), shatter ALL Block, +5 Poison, +3 Vuln, +2 Weak & ☠️ Venom Combo!',
            execute(st) {
                if (st.enemy) {
                    st.enemy.block = 0;
                    for (let i = 0; i < 3 && st.enemy.hp > 0; i++) G.dealDmg?.(16, { name: 'Abyssal Cataclysm', type: 'attack' });
                    if (st.enemy.hp > 0 && st.enemy.buffs) {
                        st.enemy.buffs.poison = Math.min(12, (st.enemy.buffs.poison || 0) + 5);
                        st.enemy.buffs.vuln = (st.enemy.buffs.vuln || 0) + 3;
                        st.enemy.buffs.weak = (st.enemy.buffs.weak || 0) + 2;
                    }
                }
                if (typeof ComboEngine !== 'undefined') ComboEngine.arm('venom');
                if (typeof BreakGauge !== 'undefined') BreakGauge.shave(3, 'poison', st);
                return '48 Molten DMG · +5 Psn · +3 Vuln · +2 Weak · ☠️ Venom Armed!';
            }
        },
        {
            id: 'titanic_citadel',
            name: 'Titanic Citadel',
            pair: ['golem', 'hex'],
            pairLabel: 'Iron Porcelain Golem + Sir Hex',
            icon: '🛡', ink: '#6ce8ff',
            desc: '+26 Anchored Block, Squad +6 HP, −4 Stress & arm 🛡 BASTION COUNTER!',
            execute(st) {
                st.block = (st.block || 0) + 26;
                st._blockAnchored = true;
                st.stress = Math.max(0, Math.round(((st.stress || 0) - 4) * 10) / 10);
                const hh = Math.min(6, Math.max(0, st.hero.maxHp - st.hero.hp));
                st.hero.hp += hh;
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(st).forEach(c => {
                        const v = PartySurvival.vital(c.id, st);
                        if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 6), st);
                    });
                }
                if (typeof ComboEngine !== 'undefined') ComboEngine.arm('bastion');
                return '+26 Anchored Block · Squad +6♥ · −4 Stress · 🛡 Bastion Armed!';
            }
        },
        {
            id: 'imperial_inferno',
            name: 'Imperial Inferno',
            pair: ['dragon', 'phoenix'],
            pairLabel: 'Cerulean + Cinderwing',
            icon: '🔥', ink: '#ff9642',
            desc: '42 Steam-Fire DMG (3×14), shatter ALL Block, +2 Energy & Draw 2 Cards!',
            execute(st) {
                if (st.enemy) {
                    st.enemy.block = 0;
                    for (let i = 0; i < 3 && st.enemy.hp > 0; i++) G.dealDmg?.(14, { name: 'Imperial Inferno', type: 'attack' });
                }
                st.energy = (st.energy || 0) + 2;
                G.drawCards?.(2);
                if (typeof BreakGauge !== 'undefined') BreakGauge.shave(2, 'spice', st);
                return '42 Steam-Fire DMG · Block Shattered · +2⚡ Energy · Draw 2!';
            }
        }
    ]);

    const CORE_SUMMONS = new Set(['hex', 'dragon', 'phoenix']);

    const PantheonResonance = {
        RESONANCES,
        stats: { casts: 0 },

        isUnlocked(res) {
            if (!res) return false;
            return res.pair.every(id => CORE_SUMMONS.has(id) || (typeof Progression !== 'undefined' && Progression.isUnlocked('summon', id)));
        },

        unlockedList() {
            return RESONANCES.filter(r => this.isUnlocked(r));
        },

        // Render compact Tier-9 Pantheon Resonance bar inside #duel-table
        renderBar(ready) {
            const list = this.unlockedList();
            if (!list.length) return '';
            const btns = list.map(r =>
                `<button type="button" class="pr-btn" style="--pr-ink:${r.ink}" ${ready ? '' : 'disabled'} title="${r.pairLabel}: ${r.desc}" onclick="PantheonResonance.cast('${r.id}')">` +
                `<strong>${r.icon} ${r.name}</strong><small>${r.pairLabel}</small><span>${r.desc}</span></button>`
            ).join('');
            return `<section class="pr-strip" aria-label="Tier-9 Dual-Summon Pantheon Resonance">` +
                `<header><b>✦ TIER-9 PANTHEON RESONANCE</b><small>Spend your Duel (any 2 echoes) to unite two Summons!</small></header>` +
                `<div class="pr-grid">${btns}</div></section>`;
        },

        cast(id) {
            const res = RESONANCES.find(r => r.id === id);
            if (!res || !this.isUnlocked(res)) return false;
            if (typeof Duel === 'undefined' || !Duel.available() || (S.duel?.echoes?.length || 0) < 2) return false;

            if (document.getElementById('game-popover')?.matches(':popover-open')) G.popOk?.();
            S.duel.used = `res_${res.id}`;
            Duel.refresh?.();
            this.stats.casts++;

            const summary = res.execute(S);
            G.addLog?.(`${res.icon} PANTHEON RESONANCE · ${res.name.toUpperCase()}! ${summary}`, 'heal');
            G.spawnFloatingText?.('enemy-box', `${res.icon} ${res.name.toUpperCase()}!`, 'ft-damage');
            if (typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.spawnBurst('enemy', res.ink, 48, { power: 1.5, heavy: true, slash: true, dualSlash: true });
                ImpactPhysics.spawnBurst('hero', '#ffe066', 28, { power: 1.2, hex: true });
                ImpactPhysics.popNumber('enemy', `${res.icon} TIER-9 RESONANCE!`, 'crit', res.ink);
            }
            if (typeof Director !== 'undefined' && typeof Director.tone === 'function') {
                [262, 330, 392, 523, 659, 784].forEach((f, i) => Director.tone(f, f * 1.01, 0.55, 0.08, i * 0.045, 'triangle'));
            }
            SFX.play?.('ultimateImpact', 0.85);
            if (S.enemy && S.enemy.hp <= 0) G.enemyDefeated?.();
            else G.updateFightUI?.();
            return true;
        }
    };

    window.PantheonResonance = PantheonResonance;
})();
