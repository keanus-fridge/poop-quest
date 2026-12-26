// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LVI — ACT II)
// CURSED RELICS & RELIC FUSION FORGE (2 RUN CHARMS → 1 MYTHIC HYBRID!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const HYBRIDS = Object.freeze([
        {
            id: 'abyssal_crown', icon: '👑', name: 'Abyssal Porcelain Crown', ink: '#ff6e54',
            boon: '+2 Permanent STR & +4 Opening Block every fight.',
            curse: 'Curse: −2 Hero Max HP on forge.'
        },
        {
            id: 'plague_furnace', icon: '🔥', name: 'Molten Plague Furnace', ink: '#7dff66',
            boon: 'Every Attack inflicts +1 Poison & grants +1 Combo Momentum on Turn 1.',
            curse: 'Curse: +0.5 Stress at the start of Turn 2+.'
        },
        {
            id: 'vampiric_plunger', icon: '🩸', name: 'Vampiric Throne Plunger', ink: '#ff5278',
            boon: '+2 Armor Pierce & winning heals Hero +5 HP and living Allies +3 HP.',
            curse: 'Curse: Monty’s Shop prices +15%.'
        },
        {
            id: 'chronos_cistern', icon: '⏳', name: 'Chronos Cistern Core', ink: '#68dcff',
            boon: '+1 Bonus Energy & Draw +1 extra card on Turn 1 of every fight.',
            curse: 'Curse: Enemies start every fight with +4 Opening Block.'
        }
    ]);

    const RelicFusion = {
        HYBRIDS,
        _selCharms: [],
        stats: { fusions: 0 },

        list(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || !Array.isArray(state.fusedRelics)) return [];
            return state.fusedRelics.filter(id => HYBRIDS.some(h => h.id === id));
        },

        has(id, state = (typeof S !== 'undefined' ? S : null)) {
            return this.list(state).includes(id);
        },

        extraPierce(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 0;
            return this.has('vampiric_plunger', state) ? 2 : 0;
        },

        shopPriceMultiplier(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 1;
            return this.has('vampiric_plunger', state) ? 1.15 : 1;
        },

        fuse(charmA, charmB, hybridId, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !Array.isArray(state.charms)) return false;
            if (!charmA || !charmB || charmA === charmB) return false;
            if (!state.charms.includes(charmA) || !state.charms.includes(charmB)) return false;
            const hyb = HYBRIDS.find(h => h.id === hybridId);
            if (!hyb || this.has(hybridId, state)) return false;

            state.charms = state.charms.filter(c => c !== charmA && c !== charmB);
            if (!Array.isArray(state.fusedRelics)) state.fusedRelics = [];
            state.fusedRelics.push(hybridId);
            this.stats.fusions++;
            this._selCharms = [];

            if (hybridId === 'abyssal_crown') {
                state.hero.maxHp = Math.max(10, state.hero.maxHp - 2);
                state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
            }
            G.addLog?.(`⚗️ RELIC FUSION · Forged ${hyb.icon} ${hyb.name}! (${hyb.boon} · ${hyb.curse})`, 'heal');
            SFX.play?.('loot');
            return true;
        },

        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.has('abyssal_crown', state)) {
                state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 2;
                state.block = (state.block || 0) + 4;
            }
            if (this.has('plague_furnace', state) && typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.addMomentum(1);
            }
            if (this.has('chronos_cistern', state)) {
                state.energy = (state.energy || 0) + 1;
                G.drawCards?.(1);
                if (state.enemy) state.enemy.block = (state.enemy.block || 0) + 4;
            }
        },

        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.has('plague_furnace', state) && (state.turn || 1) > 1) {
                state.stress = Math.min(15, Math.round(((state.stress || 0) + 0.5) * 10) / 10);
            }
        },

        onAfterCard(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card) return;
            if (this.has('plague_furnace', state) && card.type === 'attack' && state.enemy?.hp > 0) {
                state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 1);
            }
        },

        onFightWon(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.has('vampiric_plunger', state)) {
                state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 5);
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(state).forEach(c => {
                        const v = PartySurvival.vital(c.id, state);
                        if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 3), state);
                    });
                }
            }
        },

        toggleCharm(cid) {
            const idx = this._selCharms.indexOf(cid);
            if (idx >= 0) this._selCharms.splice(idx, 1);
            else if (this._selCharms.length < 2) this._selCharms.push(cid);
            this.openModal();
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function' || !state) return false;
            const owned = (state.charms || []).slice();
            this._selCharms = this._selCharms.filter(c => owned.includes(c)).slice(0, 2);
            const fused = this.list(state);

            const charmBtns = owned.length ? owned.map(cid => {
                const ch = typeof RUN_CHARMS !== 'undefined' ? RUN_CHARMS[cid] : { name: cid, em: '✨' };
                const on = this._selCharms.includes(cid);
                return `<button type="button" class="rf-charm${on ? ' is-on' : ''}" onclick="RelicFusion.toggleCharm('${cid}')">${ch.em || '✨'} ${ch.name}</button>`;
            }).join('') : `<p class="rf-empty">Collect at least 2 Run Charms from fights or Monty’s Shop to forge a Mythic Cursed Relic!</p>`;

            const canForge = this._selCharms.length === 2;
            const hybHtml = HYBRIDS.map(h => {
                const already = fused.includes(h.id);
                return `<article class="rf-hyb${already ? ' is-owned' : ''}" style="--rf-ink:${h.ink}">` +
                    `<strong>${h.icon} ${h.name}${already ? ' · FORGED ✓' : ''}</strong>` +
                    `<small class="rf-boon">✦ ${h.boon}</small>` +
                    `<small class="rf-curse">☠️ ${h.curse}</small>` +
                    `<button type="button" class="rf-forge-btn" ${(!canForge || already) ? 'disabled' : ''} onclick="RelicFusion.fuse('${this._selCharms[0] || ''}','${this._selCharms[1] || ''}','${h.id}',S);RelicFusion.openModal(S)">${already ? 'Equipped' : canForge ? '⚗️ Fuse 2 Charms' : 'Select 2 Charms'}</button>` +
                    `</article>`;
            }).join('');

            G.popShow('⚗️ Cursed Relic Fusion Forge (2 Charms → 1 Mythic Hybrid)',
                `<section class="rf-modal">` +
                `<div class="rf-step"><h4>1. Select 2 Run Charms to Sacrifice (${this._selCharms.length}/2)</h4><div class="rf-charms">${charmBtns}</div></div>` +
                `<div class="rf-step"><h4>2. Forge a Mythic Cursed Relic</h4><div class="rf-hybs">${hybHtml}</div></div>` +
                `</section>`, null, 'Close Forge');
            SFX.play?.('click');
            return true;
        }
    };

    window.RelicFusion = RelicFusion;
})();
