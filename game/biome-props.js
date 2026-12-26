// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXVIII)
// INTERACTIVE ARENA BIOME PROPS & ENVIRONMENTAL HAZARDS (1×/FIGHT · [B])
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PROPS = Object.freeze({
        palace: {
            id: 'palace', icon: '🎏', name: 'Koi Blessing Fountain', ink: '#ffcf74',
            desc: 'Heal Hero & ALL living Allies +4 HP & +1 Limit Charge!',
            use(st) {
                const hh = Math.min(4, Math.max(0, st.hero.maxHp - st.hero.hp));
                st.hero.hp += hh;
                st.pounceCharge = Math.min(4, (st.pounceCharge || 0) + 1);
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(st).forEach(c => {
                        const v = PartySurvival.vital(c.id, st);
                        if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 4), st);
                    });
                }
                return { side: 'hero', msg: `Koi Fountain blessed the squad: +${hh} Hero HP, Allies +4 HP & +1 Limit!` };
            }
        },
        throne: {
            id: 'throne', icon: '👑', name: 'Loose Throne Valve', ink: '#ff9642',
            desc: 'Blast foe for 14 True DMG & strip 10 Block (+1.5 Stress)!',
            use(st) {
                if (st.enemy) {
                    st.enemy.block = Math.max(0, (st.enemy.block || 0) - 10);
                    st.enemy.hp = Math.max(0, st.enemy.hp - 14);
                }
                st.stress = Math.min(15, (st.stress || 0) + 1.5);
                return { side: 'enemy', msg: 'Loose Throne Valve erupted: −10 Enemy Block & 14 True DMG!' };
            }
        },
        gurgleworks: {
            id: 'gurgleworks', icon: '⚙️', name: 'Pressurized Steam Valve', ink: '#ff6e38',
            desc: 'Scald foe for 12 DMG, +2 Weak & arm 🔥 OIL & SPARK!',
            use(st) {
                if (st.enemy && st.enemy.hp > 0) {
                    G.dealDmg?.(12, { name: 'Steam Valve', type: 'skill' });
                    st.enemy.buffs.weak = (st.enemy.buffs.weak || 0) + 2;
                }
                if (typeof ComboEngine !== 'undefined') ComboEngine.arm('oil');
                return { side: 'enemy', msg: 'Steam Valve blasted 12 DMG, +2 Weak & armed 🔥 OIL & SPARK!' };
            }
        },
        baths: {
            id: 'baths', icon: '🫧', name: 'Static Suds Condenser', ink: '#5ee8ff',
            desc: '+10 Block, cleanse Weak/Dizzy & arm 🛡 BASTION COUNTER!',
            use(st) {
                st.block = (st.block || 0) + 10;
                if (st.hero?.buffs) { st.hero.buffs.weak = 0; st.hero.buffs.dizzy = 0; }
                if (typeof ComboEngine !== 'undefined') ComboEngine.arm('bastion');
                return { side: 'hero', msg: 'Suds Condenser granted +10 Block, cleansed debuffs & armed 🛡 BASTION COUNTER!' };
            }
        },
        hush: {
            id: 'hush', icon: '🕯️', name: 'Abyssal Censer', ink: '#c87cff',
            desc: 'Inflict +4 Poison & +2 Vulnerable & arm ☠️ VENOM DETONATION!',
            use(st) {
                if (st.enemy?.buffs) {
                    st.enemy.buffs.poison = Math.min(12, (st.enemy.buffs.poison || 0) + 4);
                    st.enemy.buffs.vuln = (st.enemy.buffs.vuln || 0) + 2;
                }
                if (typeof ComboEngine !== 'undefined') ComboEngine.arm('venom');
                return { side: 'enemy', msg: 'Abyssal Censer cursed foe with +4 Poison, +2 Vuln & armed ☠️ VENOM DETONATION!' };
            }
        },
        train: {
            id: 'train', icon: '🔔', name: 'Emergency Brake Lever', ink: '#78e6d8',
            desc: 'Shave −2 Enemy Poise (can STAGGER!) & Draw 1 Card!',
            use(st) {
                if (typeof BreakGauge !== 'undefined') BreakGauge.shave(2, 'heavy', st);
                G.drawCards?.(1);
                return { side: 'enemy', msg: 'Emergency Brake jolted the car: −2 Enemy Poise & Draw 1 Card!' };
            }
        },
        catacombs: {
            id: 'catacombs', icon: '☠️', name: 'Obsidian Blood Altar', ink: '#ff4868',
            desc: 'Pay 3 HP → +2 Energy, +2 STR & +1 Limit Charge!',
            use(st) {
                st.hero.hp = Math.max(1, st.hero.hp - 3);
                st.energy = (st.energy || 0) + 2;
                st.hero.buffs.strength = (st.hero.buffs.strength || 0) + 2;
                st.pounceCharge = Math.min(4, (st.pounceCharge || 0) + 1);
                return { side: 'hero', msg: 'Blood Altar surged: −3 HP → +2⚡ Energy, +2 STR & +1 Limit!' };
            }
        },
        default: {
            id: 'default', icon: '🌿', name: 'Herbal Cistern Sprig', ink: '#7ef8b0',
            desc: '+7 Block, −2.0 Stress & Draw 1 Card!',
            use(st) {
                st.block = (st.block || 0) + 7;
                st.stress = Math.max(0, Math.round(((st.stress || 0) - 2) * 10) / 10);
                G.drawCards?.(1);
                return { side: 'hero', msg: 'Herbal Sprig refreshed you: +7 Block, −2.0 Stress & Draw 1!' };
            }
        }
    });

    const BiomeProps = {
        PROPS,
        used: false,
        activeKey: 'default',
        stats: { triggered: 0 },

        resetFight() {
            this.used = false;
            const biome = typeof Ambiance !== 'undefined' ? Ambiance.detectBiome('fight') : 'default';
            this.activeKey = PROPS[biome] ? biome : 'default';
            this.render();
        },

        current() {
            return PROPS[this.activeKey] || PROPS.default;
        },

        trigger(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || state.screen !== 'fight' || state._turnEnding || state._ultimateAnimating || state._finished) return false;
            if (this.used || !state.enemy || state.enemy.hp <= 0) return false;
            this.used = true;
            this.stats.triggered++;
            const prop = this.current();
            const res = prop.use(state) || { side: 'hero', msg: `${prop.name} triggered!` };
            G.addLog?.(`${prop.icon} ARENA PROP · ${res.msg}`, res.side === 'enemy' ? 'dmg' : 'heal');
            G.spawnFloatingText?.(res.side === 'enemy' ? 'enemy-box' : 'hero-box', `${prop.icon} ${prop.name.toUpperCase()}!`, res.side === 'enemy' ? 'ft-damage' : 'ft-heal');
            if (typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.spawnBurst(res.side, prop.ink, 22, { power: 1.15, heavy: true, slash: res.side === 'enemy' });
            }
            SFX.play?.('loot');
            if (state.enemy.hp <= 0) G.enemyDefeated?.();
            else G.updateFightUI?.();
            this.render();
            return true;
        },

        render() {
            const arena = document.querySelector('#s-fight .f-arena');
            let btn = document.getElementById('bp-arena-prop');
            const inFight = typeof S !== 'undefined' && S?.screen === 'fight' && !S._spin && !S._finished && S.enemy?.hp > 0;
            if (!inFight || !arena) {
                btn?.remove();
                return;
            }
            const prop = this.current();
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'bp-arena-prop';
                btn.onclick = () => this.trigger();
                arena.append(btn);
            }
            btn.disabled = this.used;
            btn.classList.toggle('is-used', this.used);
            btn.style.setProperty('--bp-ink', prop.ink);
            btn.title = this.used
                ? `${prop.name} already used this fight.`
                : `${prop.icon} ${prop.name} [B]: ${prop.desc} (1×/fight, 0 Energy!)`;
            btn.innerHTML = this.used
                ? `<span>✓ ${prop.name}</span>`
                : `<span>${prop.icon} ${prop.name}</span><kbd>B</kbd>`;
        }
    };

    window.BiomeProps = BiomeProps;
})();
