// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXX)
// TACTICAL CHARM SET SYNERGIES & RELIC RESONANCE (6 SETS · 19/19 CHARMS)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SPICE_RE = /hot_sauce|spicy|capsaicin|grease/i;

    const SETS = Object.freeze({
        iron_bastion: {
            id: 'iron_bastion',
            icon: '🛡',
            name: 'Iron Bastion',
            ink: '#5ee8ff',
            charms: ['padded_paw', 'bismuth_crystal', 'fiber_funnel', 'porcelain_bell'],
            p2: { name: 'Iron Wall', desc: '+5 Opening Block every fight & Block cards grant +1 extra Block.' },
            p3: { name: 'Immovable Throne', desc: 'Turn-1 Block is Anchored & Perfect Parries deal +6 Counter-Damage.' }
        },
        spice_pyro: {
            id: 'spice_pyro',
            icon: '🔥',
            name: 'Spice Pyromancer',
            ink: '#ff6e38',
            charms: ['scoville_talisman', 'probiotic_flask', 'flask_of_fury'],
            p2: { name: 'Scorched Gut', desc: '+2 Starting STR every fight & Heat/Spice cards deal +3 bonus damage.' },
            p3: { name: 'Supernova Scoville', desc: 'Turn 1 pre-arms 🔥 OIL & SPARK & every Setup Combo inflicts +2 Poison.' }
        },
        astral_tempo: {
            id: 'astral_tempo',
            icon: '⚡',
            name: 'Astral Tempo',
            ink: '#c87cff',
            charms: ['lucky_lint', 'espresso_slug', 'emergency_roll'],
            p2: { name: 'Flow State', desc: '+1 Energy & +1 extra Card Draw on Turn 1 of every fight.' },
            p3: { name: 'Perpetual Overclock', desc: 'Your 3rd card each turn refunds +1 Energy & clears −1 Stress.' }
        },
        plague_brawler: {
            id: 'plague_brawler',
            icon: '☠️',
            name: 'Gutter Syndicate',
            ink: '#7dff66',
            charms: ['rusty_knuckles', 'squeaky_decoy', 'phase_breaker'],
            p2: { name: 'Rusted Shivs', desc: 'Start every fight inflicting +2 Poison & +1 Vulnerable on the enemy.' },
            p3: { name: 'Apex Executioner', desc: 'Attacks vs afflicted foes pierce +4 extra Block & deal +3 bonus damage.' }
        },
        squad_vanguard: {
            id: 'squad_vanguard',
            icon: '🐾',
            name: 'Squad Vanguard',
            ink: '#ffe066',
            charms: ['phoenix_feather', 'victory_mint', 'bidet_nozzle'],
            p2: { name: 'Field Medics', desc: 'Winning any fight heals EVERY living Ally +2 HP & clears −1 Stress.' },
            p3: { name: 'Unbreakable Bond', desc: 'Start every fight with +1 Limit Charge & 🐾 SQUAD ALLEY-OOP armed.' }
        },
        royal_plunger: {
            id: 'royal_plunger',
            icon: '👑',
            name: 'Royal Plunger',
            ink: '#ffd266',
            charms: ['golden_plunger', 'golden_spatula', 'skull_plunger'],
            p2: { name: 'Monarch’s Tithe', desc: '+25% Bonus ATP every victory & +1 Starting STR every fight.' },
            p3: { name: 'Sovereign Decree', desc: 'Start every fight with +2 Limit Charge & 1st Attack/turn deals +6 True DMG.' }
        }
    });

    const CharmSynergies = {
        SETS,
        stats: { activations: 0, parryCounters: 0, tempoRefunds: 0, royalStrikes: 0 },

        setForCharm(charmId) {
            if (!charmId) return null;
            return Object.values(SETS).find(s => s.charms.includes(charmId)) || null;
        },

        // Returns full status of all 6 sets for the current (or provided) charm list
        evaluate(state = (typeof S !== 'undefined' ? S : null)) {
            const owned = new Set(Array.isArray(state?.charms) ? state.charms : []);
            return Object.values(SETS).map(set => {
                const have = set.charms.filter(id => owned.has(id));
                const count = have.length;
                const tier = count >= 3 ? 3 : count >= 2 ? 2 : 0;
                return { set, have, count, tier, max: Math.min(3, set.charms.length) };
            });
        },

        activeSets(state = (typeof S !== 'undefined' ? S : null)) {
            return this.evaluate(state).filter(entry => entry.tier >= 2);
        },

        tier(setId, state = (typeof S !== 'undefined' ? S : null)) {
            const set = SETS[setId];
            if (!set || !Array.isArray(state?.charms)) return 0;
            const n = set.charms.filter(id => state.charms.includes(id)).length;
            return n >= 3 ? 3 : n >= 2 ? 2 : 0;
        },

        // Extra armor pierce from Gutter Syndicate 3-pc vs afflicted enemy
        extraPierce(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || this.tier('plague_brawler', state) < 3) return 0;
            const b = state.enemy?.buffs;
            const afflicted = !!b && ((b.poison || 0) > 0 || (b.weak || 0) > 0 || (b.vuln || 0) > 0);
            return afflicted ? 4 : 0;
        },

        // Fight-start triggers (invoked cleanly from G.startFight after initial setup)
        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return [];
            const active = this.activeSets(state);
            if (!active.length) return [];
            const log = (m, cls = 'heal') => typeof G !== 'undefined' && G.addLog?.(m, cls);
            const fired = [];

            for (const { set, tier } of active) {
                this.stats.activations++;
                fired.push(`${set.id}:${tier}`);
                if (set.id === 'iron_bastion') {
                    state.block = (state.block || 0) + 5;
                    if (tier >= 3) state._blockAnchored = true;
                    log(`🛡 Iron Bastion (${tier}/3): +5 Opening Block${tier >= 3 ? ' (Anchored!)' : ''}!`, 'blk');
                } else if (set.id === 'spice_pyro') {
                    state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 2;
                    if (tier >= 3 && typeof ComboEngine !== 'undefined') ComboEngine.arm('oil');
                    log(`🔥 Spice Pyromancer (${tier}/3): +2 STR${tier >= 3 ? ' & 🔥 OIL & SPARK armed!' : '!'}`, 'heal');
                } else if (set.id === 'astral_tempo') {
                    state.energy = (state.energy || 0) + 1;
                    if (typeof G !== 'undefined') G.drawCards?.(1);
                    log(`⚡ Astral Tempo (${tier}/3): +1 Turn-1 Energy & +1 Draw!`, 'heal');
                } else if (set.id === 'plague_brawler' && state.enemy?.buffs) {
                    state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 2);
                    state.enemy.buffs.vuln = (state.enemy.buffs.vuln || 0) + 1;
                    log(`☠️ Gutter Syndicate (${tier}/3): Enemy starts with +2 Poison & +1 Vulnerable!`, 'sys');
                } else if (set.id === 'squad_vanguard' && tier >= 3) {
                    state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 1);
                    if (typeof ComboEngine !== 'undefined') ComboEngine.arm('alleyoop');
                    log('🐾 Squad Vanguard (3/3): +1 Limit Charge & 🐾 SQUAD ALLEY-OOP armed!', 'heal');
                } else if (set.id === 'royal_plunger') {
                    state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 1;
                    if (tier >= 3) state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 2);
                    log(`👑 Royal Plunger (${tier}/3): +1 STR${tier >= 3 ? ' & +2 Limit Charge!' : '!'}`, 'heal');
                }
            }
            return fired;
        },

        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return;
            state._csTempo3Used = false;
            state._csRoyalStrikeUsed = false;
        },

        // Per-card live resolution (never runs during Folio preview unless preview-safe)
        onAfterCard(card, ctx) {
            const st = ctx?.S || (typeof S !== 'undefined' ? S : null);
            if (!st || st._spin || !card) return;
            const live = !ctx?.preview;

            // Iron Bastion 2-pc: Block cards grant +1 extra Block
            if (card.type === 'block' && this.tier('iron_bastion', st) >= 2) {
                st.block = (st.block || 0) + 1;
                if (live) G.spawnFloatingText?.('hero-box', '+1🛡 BASTION SET', 'ft-block');
            }

            // Spice Pyromancer 2-pc: Spice/Heat cards deal +3 bonus damage
            if (card.type === 'attack' && this.tier('spice_pyro', st) >= 2 && (SPICE_RE.test(card.sp || '') || SPICE_RE.test(card.id || '') || /spicy|pepper|hot|capsaicin/i.test(card.name || ''))) {
                if (st.enemy?.hp > 0) {
                    if (live && typeof G !== 'undefined') {
                        G.dealDmg(3, { ...card, name: 'Scorched Gut' });
                        G.addLog('🔥 Scorched Gut Set: +3 bonus Spice damage!', 'dmg');
                    } else if (st.enemy) {
                        st.enemy.hp = Math.max(0, st.enemy.hp - 3);
                    }
                }
            }

            // Gutter Syndicate 3-pc: +3 bonus dmg vs afflicted enemy
            if (card.type === 'attack' && this.tier('plague_brawler', st) >= 3 && st.enemy?.hp > 0) {
                const b = st.enemy.buffs;
                if (b && ((b.poison || 0) > 0 || (b.weak || 0) > 0 || (b.vuln || 0) > 0)) {
                    if (live && typeof G !== 'undefined') {
                        G.dealDmg(3, { ...card, name: 'Apex Executioner' });
                    } else {
                        st.enemy.hp = Math.max(0, st.enemy.hp - 3);
                    }
                }
            }

            // Royal Plunger 3-pc: 1st Attack/turn deals +6 Royal True Damage
            if (live && card.type === 'attack' && !st._csRoyalStrikeUsed && this.tier('royal_plunger', st) >= 3 && st.enemy?.hp > 0) {
                st._csRoyalStrikeUsed = true;
                this.stats.royalStrikes++;
                st.enemy.hp = Math.max(0, st.enemy.hp - 6);
                G.addLog('👑 Sovereign Decree (3/3): +6 Royal True Damage!', 'dmg');
                G.spawnFloatingText?.('enemy-box', '👑 −6 ROYAL TRUE', 'ft-damage');
                if (typeof ImpactPhysics !== 'undefined') ImpactPhysics.popNumber('enemy', '👑 −6 TRUE!', 'crit', '#ffd266');
            }

            // Astral Tempo 3-pc: 3rd card each turn refunds +1 Energy & −1 Stress
            if (live && !st._csTempo3Used && (st.cardsPlayedThisTurn || 0) >= 3 && this.tier('astral_tempo', st) >= 3) {
                st._csTempo3Used = true;
                this.stats.tempoRefunds++;
                st.energy = (st.energy || 0) + 1;
                st.stress = Math.max(0, Math.round(((st.stress || 0) - 1) * 10) / 10);
                G.addLog('⚡ Perpetual Overclock (3/3): 3rd card refunded +1⚡ & −1 Stress!', 'heal');
                G.spawnFloatingText?.('hero-box', '⚡ +1⚡ −1🧠 SET', 'ft-heal');
            }
        },

        // Iron Bastion 3-pc: Perfect Parry deals +6 Counter-Damage!
        onParry(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || this.tier('iron_bastion', state) < 3 || !state.enemy || state.enemy.hp <= 0) return 0;
            this.stats.parryCounters++;
            const pre = state.enemy.hp;
            if (typeof G !== 'undefined') {
                G.dealDmg(6, { name: 'Immovable Throne', type: 'attack' });
                G.addLog('🛡 Immovable Throne (3/3): Perfect Parry dealt +6 Counter-Damage!', 'dmg');
                G.spawnFloatingText?.('enemy-box', '🛡 −6 COUNTER!', 'ft-damage');
            } else {
                state.enemy.hp = Math.max(0, state.enemy.hp - 6);
            }
            return pre - state.enemy.hp;
        },

        // Spice Pyromancer 3-pc: Setup → Finisher Combo inflicts +2 Poison!
        onComboFired(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || this.tier('spice_pyro', state) < 3 || !state.enemy || state.enemy.hp <= 0) return 0;
            state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 2);
            if (typeof G !== 'undefined') G.addLog('🔥 Supernova Scoville (3/3): Combo inflicted +2 Poison!', 'sys');
            return 2;
        },

        // Victory hook: Squad Vanguard 2-pc heals living Allies +2 HP & −1 Stress; Royal Plunger 2-pc +25% ATP!
        onFightWon(state = (typeof S !== 'undefined' ? S : null), baseAtp = 0) {
            if (!state || state._spin) return { bonusAtp: 0, alliesHealed: 0 };
            let bonusAtp = 0, alliesHealed = 0;
            if (this.tier('squad_vanguard', state) >= 2) {
                state.stress = Math.max(0, Math.round(((state.stress || 0) - 1) * 10) / 10);
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(state).forEach(c => {
                        const v = PartySurvival.vital(c.id, state);
                        if (v && v.hp < v.maxHp) {
                            PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 2), state);
                            alliesHealed++;
                        }
                    });
                }
                G.addLog?.('🐾 Field Medics (2/3): Living Allies healed +2 HP & −1 Stress!', 'heal');
            }
            if (this.tier('royal_plunger', state) >= 2 && baseAtp > 0) {
                bonusAtp = Math.max(3, Math.round(baseAtp * 0.25));
                state.atp = (state.atp || 0) + bonusAtp;
                G.addLog?.(`👑 Monarch’s Tithe (2/3): +${bonusAtp} Bonus ATP!`, 'sys');
            }
            return { bonusAtp, alliesHealed };
        },

        // Render compact active set pills inside #hero-companions
        hudHtml(state = (typeof S !== 'undefined' ? S : null)) {
            const active = this.activeSets(state);
            if (!active.length) return '';
            const pills = active.map(({ set, count, tier }) => {
                const desc = tier >= 3 ? `${set.p2.name} + ${set.p3.name}: ${set.p3.desc}` : `${set.p2.name}: ${set.p2.desc}`;
                return `<button type="button" class="cs-set-pill${tier >= 3 ? ' is-full' : ''}" style="--cs-ink:${set.ink}" title="${set.name} (${count}/3) — ${desc} Click to inspect all Charm Sets." onclick="CharmSynergies.openCodex()">${set.icon} ${set.name} <b>${tier}/3${tier >= 3 ? '★' : ''}</b></button>`;
            }).join('');
            return `<span class="cs-set-row" aria-label="Active Charm Set Synergies">${pills}</span>`;
        },

        // Shop badge helper: returns badge text if buying this charm activates/upgrades a set!
        shopBadgeFor(charmId, state = (typeof S !== 'undefined' ? S : null)) {
            const set = this.setForCharm(charmId);
            if (!set) return null;
            const owned = new Set(Array.isArray(state?.charms) ? state.charms : []);
            if (owned.has(charmId)) return null;
            const cur = set.charms.filter(id => owned.has(id)).length;
            const next = cur + 1;
            if (next >= 3) return { set, label: `★ ${set.icon} SET 3/3!`, strong: true };
            if (next === 2) return { set, label: `✦ ${set.icon} SET 2/3!`, strong: true };
            return { set, label: `${set.icon} ${set.name}`, strong: false };
        },

        // Interactive 6-Set Charm Synergy Codex Popover
        openCodex(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const evals = this.evaluate(state);
            const cards = evals.map(({ set, have, count, tier }) => {
                const chips = set.charms.map(cid => {
                    const name = (typeof RUN_CHARMS !== 'undefined' && RUN_CHARMS[cid]?.name) || cid;
                    const own = have.includes(cid);
                    return `<span class="cs-charm-chip${own ? ' owned' : ''}">${own ? '✓ ' : ''}${name}</span>`;
                }).join('');
                return `<article class="cs-codex-card${tier >= 3 ? ' tier3' : tier >= 2 ? ' tier2' : ''}" style="--cs-ink:${set.ink}">` +
                    `<header><strong>${set.icon} ${set.name}</strong><span class="cs-count">${count}/3${tier >= 3 ? ' ★ MAX' : tier >= 2 ? ' · ACTIVE' : ''}</span></header>` +
                    `<div class="cs-charm-list">${chips}</div>` +
                    `<div class="cs-tier${tier >= 2 ? ' on' : ''}"><b>2-PC · ${set.p2.name}:</b> ${set.p2.desc}</div>` +
                    `<div class="cs-tier${tier >= 3 ? ' on' : ''}"><b>3-PC · ${set.p3.name}:</b> ${set.p3.desc}</div>` +
                    `</article>`;
            }).join('');
            G.popShow('✨ Tactical Charm Set Synergies (6 Relic Sets)',
                `<section class="cs-codex-modal"><p class="cs-codex-intro">Collect <b>2</b> or <b>3</b> Run Charms from the same set to unlock permanent combat resonance. Monty’s Shop highlights charms that complete your sets!</p><div class="cs-codex-grid">${cards}</div></section>`,
                null, 'Close');
            SFX.play?.('click');
            return true;
        }
    };

    window.CharmSynergies = CharmSynergies;
})();
