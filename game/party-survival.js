// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: VETERAN'S CUT — TACTICAL PARTY SURVIVAL, ALLY TARGETING,
// PERSISTENT HP (NO AUTO-HEAL), LIMITED HEAL/REVIVE SUPPLIES &
// UNIVERSAL TWO-PHASE BOSS AWAKENINGS!
// ═══════════════════════════════════════════════════════════════════════
const PartySurvival = {
    MAX_HP: {
        moss_rabbit: 20,
        iron_boar: 22,
        star_fox: 15,
        cat_basic: 16,
        paper_mouse: 15,
        storm_owl: 13,
        plague_crow: 14,
        sewer_croc: 22,
        phantom_moth: 17
    },

    RARE_HEAL_IDS: new Set(['warmth', 'comfort', 'liquid_courage', 'probiotic_bloom', 'verdant_rootwall', 'sanctified_spin', 'royal_triage', 'soul_siphon_link']),
    HEAL_SPECIALS: new Set(['morale', 'combo', 'lcourage', 'flora_heal', 'signature_spin', 'royal_triage', 'soul_siphon_link']),
    COMMON_BLOCK_IDS: new Set(['guard_up', 'fiber_shield', 'tidal_anchor', 'mirror_mitt', 'cistern_counter', 'iron_headbutt', 'gutter_knuckle', 'surf_duck', 'rain_check', 'aegis_bulwark', 'porcelain_bastion', 'stance_waltz']),

    // Ensure persistent companion HP & finite supply belt exist on S (never auto-heals!)
    ensure(state = typeof S !== 'undefined' ? S : null) {
        if (!state) return;
        if (!state.supplies || typeof state.supplies !== 'object') {
            state.supplies = { potion: 1, phoenix: 1, aegis: 1, espresso: 0 };
        }
        if (typeof FieldKit !== 'undefined') FieldKit.ensure(state);
        if (!state.allyVitals || typeof state.allyVitals !== 'object') {
            state.allyVitals = {};
        }
        if (Array.isArray(state.companions)) {
            state.companions.forEach(c => {
                if (!c || !c.id) return;
                const baseMax = this.MAX_HP[c.id] || 15;
                if (!state.allyVitals[c.id]) {
                    state.allyVitals[c.id] = { hp: baseMax, maxHp: baseMax, ko: false };
                }
                const v = state.allyVitals[c.id];
                c.maxHp = v.maxHp;
                c.hp = v.hp;
                c.ko = !!v.ko || v.hp <= 0;
            });
        }
    },

    vital(allyId, state = S) {
        this.ensure(state);
        return state?.allyVitals?.[allyId] || null;
    },

    isKo(allyOrId, state = S) {
        const id = typeof allyOrId === 'string' ? allyOrId : allyOrId?.id;
        if (!id || state?._spin) return false;
        const v = this.vital(id, state);
        return !!(v && (v.ko || v.hp <= 0));
    },

    livingAllies(state = S) {
        this.ensure(state);
        return (state?.companions || []).filter(c => c && !this.isKo(c.id, state));
    },

    totalSupplies(state = S) {
        this.ensure(state);
        if (typeof FieldKit !== 'undefined') return FieldKit.totalSupplies(state);
        return (state?.supplies?.potion || 0) + (state?.supplies?.phoenix || 0);
    },

    // Roll who the enemy targets on this attack turn (Hero or any living Ally!)
    rollTarget(state = S) {
        this.ensure(state);
        if (state) state._interceptUsedThisTurn = false;
        if (!state || state._spin || !state.enemy || state.enemy.hp <= 0) {
            if (state) state._enemyTargetId = 'hero';
            return 'hero';
        }
        // Keep Goldie Turn 1 targeting Hero so Crown Fusion / Royal Pardon opener always aligns cleanly
        if (typeof Palace !== 'undefined' && Palace.inside(state.enemy) && state.turn <= 1) {
            state._enemyTargetId = 'hero';
            return 'hero';
        }
        const alive = this.livingAllies(state);
        if (!alive.length) {
            state._enemyTargetId = 'hero';
            return 'hero';
        }
        const phase = G.nextEnemyMove(state.enemy.hp, state.enemy);
        const strike = G.enemyStrike(phase, state);
        if (!strike) {
            state._enemyTargetId = 'hero';
            return 'hero';
        }
        // Smart Predator Targeting: ~75% chance to hunt a wounded / low-HP / equipped companion to trigger Shattered Bond!
        const scored = alive.map(c => {
            const v = this.vital(c.id, state);
            const ratio = v ? v.hp / Math.max(1, v.maxHp) : 1;
            const vuln = (ratio <= 0.65 || (v && v.hp <= 10)) ? 3 : 0;
            const gear = (state._allyEquips?.metalClaws || state._allyEquips?.porcelainPlate) ? 1 : 0;
            return { c, score: vuln + gear + (1 - ratio) };
        }).sort((a, b) => b.score - a.score);
        const topThreat = scored[0];
        const allyChance = (topThreat && topThreat.score >= 3) ? 0.75
            : ((state.enemy.phaseTwo || state.enemy.isElite) ? 0.55 : 0.45);
        if (Math.random() < allyChance) {
            const pick = (topThreat && topThreat.score >= 2) ? topThreat.c : alive[Math.floor(Math.random() * alive.length)];
            state._enemyTargetId = pick.id;
            state._predatorLock = !!(topThreat && topThreat.score >= 3 && pick.id === topThreat.c.id);
            SFX.allyTargeted?.();
            return pick.id;
        }
        state._predatorLock = false;
        state._enemyTargetId = 'hero';
        return 'hero';
    },

    setTarget(id, state = S) {
        this.ensure(state);
        if (!state) return 'hero';
        if (id && id !== 'hero' && this.livingAllies(state).some(c => c.id === id)) {
            state._enemyTargetId = id;
        } else {
            state._enemyTargetId = 'hero';
        }
        this.syncUI();
        return state._enemyTargetId;
    },

    // Returns the targeted living Ally object { id, name, hp, maxHp, ko }, or null if targeting Hero
    currentTarget(state = S) {
        this.ensure(state);
        if (!state || state._spin || !state._enemyTargetId || state._enemyTargetId === 'hero') return null;
        const ally = (state.companions || []).find(c => c.id === state._enemyTargetId);
        if (!ally || this.isKo(ally.id, state)) {
            state._enemyTargetId = 'hero';
            return null;
        }
        return ally;
    },

    // Apply unblocked damage to the targeted ally (called by Counterplay.turn on hit beats)
    setAllyHp(allyId, newHp, state = S) {
        const v = this.vital(allyId, state);
        if (!v) return;
        const wasAlive = !v.ko && v.hp > 0;
        const prevHp = v.hp;
        v.hp = Math.max(0, Math.min(v.maxHp, Math.round(newHp)));
        v.ko = v.hp <= 0;
        const ally = (state.companions || []).find(c => c.id === allyId);
        if (ally) { ally.hp = v.hp; ally.ko = v.ko; }
        if (v.hp < prevHp && state?.screen === 'fight' && !document.documentElement?.classList?.contains('user-reduced-motion')) {
            const allyEl = document.getElementById('battle-' + allyId);
            if (allyEl) {
                allyEl.classList.remove('ps-ally-hit');
                void allyEl.offsetWidth;
                allyEl.classList.add('ps-ally-hit');
                setTimeout(() => allyEl.classList.remove('ps-ally-hit'), 420);
            }
        }
        if (wasAlive && v.ko) {
            const name = ally?.name || allyId;
            G.addLog(`☠️ ${name} was KNOCKED OUT! Use a Phoenix Plunger or Rest Nook to revive!`, 'dmg');
            G.spawnFloatingText?.('hero-box', `☠️ ${name.toUpperCase()} KO!`, 'ft-damage');
            (SFX.allyKo ? SFX.allyKo() : SFX.play?.('heroHurt', 0.72));
            // Switch target back to hero cleanly
            state._enemyTargetId = 'hero';
        } else if (wasAlive && !v.ko && v.hp <= Math.floor(v.maxHp / 2) && !state._bellUsedThisFight && (state.charms || []).includes('porcelain_bell')) {
            state._bellUsedThisFight = true;
            state.block = (state.block || 0) + 8;
            G.pulseRunCharm?.('porcelain_bell');
            G.addLog(`🔔 Throne Bell: ${ally?.name || allyId} hurt — +8 Emergency Block!`, 'blk');
            G.spawnFloatingText?.('hero-box', '🔔 +8 BELL BLOCK', 'ft-block');
        }
        this.syncUI();
    },

    // Overflow healing from rare heal cards goes to most-wounded living ally!
    applyOverflowHeal(excess, state = S) {
        if (!excess || excess <= 0 || state?._spin) return 0;
        const injured = this.livingAllies(state)
            .map(c => ({ c, v: this.vital(c.id, state) }))
            .filter(x => x.v && x.v.hp < x.v.maxHp)
            .sort((a, b) => (a.v.hp / a.v.maxHp) - (b.v.hp / b.v.maxHp));
        if (!injured.length) return 0;
        const { c, v } = injured[0];
        const gain = Math.min(excess, v.maxHp - v.hp);
        v.hp += gain;
        c.hp = v.hp;
        G.addLog(`💚 Overflow Heal restored ${c.name} +${gain} HP (${v.hp}/${v.maxHp})!`, 'heal');
        G.spawnFloatingText?.('hero-box', `💚 ${c.name} +${gain}`, 'ft-heal');
        this.syncUI();
        return gain;
    },

    // ── UNIVERSAL TWO-PHASE BOSS AWAKENING (ALL Major Bosses & Elites!) ──
    isTwoPhaseFoe(foe = S?.enemy) {
        if (!foe || S?._spin) return false;
        if (foe.isBoss) return true;
        if (foe.isElite || foe.rival) return true;
        if (typeof Palace !== 'undefined' && Palace.inside(foe)) return true;
        if (typeof Duel !== 'undefined' && Duel.guardian && foe.name === Duel.guardian.name) return true;
        if (typeof Legacy !== 'undefined' && Array.isArray(Legacy.foes) && Legacy.foes.some(f => f.name === foe.name)) return true;
        return false;
    },

    phaseThreshold(foe = S?.enemy) {
        if (!foe) return 0.5;
        if (foe.isBoss) return typeof Regent !== 'undefined' ? Regent.threshold() : 0.55;
        return 0.5;
    },

    checkBossPhase(foe = S?.enemy) {
        if (!foe || foe.isBoss || foe.phaseTwo || foe.hp <= 0 || !this.isTwoPhaseFoe(foe)) return false;
        const thresh = this.phaseThreshold(foe);
        if (foe.hp > foe.maxHp * thresh) return false;

        foe.phaseTwo = true;
        foe.buffs = foe.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
        const isGoldie = typeof Palace !== 'undefined' && Palace.inside(foe);
        const isHush = typeof Duel !== 'undefined' && Duel.guardian && foe.name === Duel.guardian.name;
        const bonusBlk = isGoldie || isHush ? 12 : 10;
        const bonusStr = S.difficulty === 'panic' ? 3 : 2;
        foe.block = (foe.block || 0) + bonusBlk;
        foe.buffs.strength = (foe.buffs.strength || 0) + bonusStr;

        // Upgrade phase move names / intensity for Goldie & Elites
        if (isGoldie && Array.isArray(foe.phases)) {
            foe.phases = foe.phases.map(p => ({
                ...p,
                val: (p.val || 0) + 2,
                lbl: p.lbl.startsWith('Imperial ') ? p.lbl : `Imperial ${p.lbl}`
            }));
        }

        const title = isGoldie ? 'PHASE II · CROWNED LEVIATHAN'
            : isHush ? 'PHASE II · ABYSSAL CURTAIN'
            : foe.rival ? 'PHASE II · OVERBOILED RIVAL'
            : 'PHASE II · GUARDIAN OVERDRIVE';
        const quip = isGoldie ? 'You cracked my golden scales—now face the FULL ROYAL TIDE!!'
            : isHush ? 'The Ninth Stall seals shut. Silence intensifies!'
            : 'Enough holding back—PHASE II BEGINS!!';

        document.getElementById('s-fight')?.classList.add('boss-enraged');
        G.addLog(`🔥 ${foe.name} enters ${title}! (+${bonusBlk} Block, +${bonusStr} STR!)`, 'dmg');
        G.spawnFloatingText?.('enemy-box', `⚡ ${title}`, 'ft-damage');
        SFX.setIntensity?.(1);
        if (typeof BossPhases !== 'undefined') {
            BossPhases.trigger(foe);
        } else {
            (SFX.bossPhase2Awaken ? SFX.bossPhase2Awaken() : SFX.phaseShift?.());
            if (typeof CombatAnim !== 'undefined' && typeof CombatAnim.phaseShift === 'function') {
                CombatAnim.phaseShift(title, quip);
            }
        }
        if (typeof TacticsHUD !== 'undefined') {
            TacticsHUD.banter('lowHp');
            TacticsHUD.sync();
        }
        G.refreshVitals?.();
        G.syncEnemyIntent?.();
        return true;
    },

    // ── LIMITED HEAL / REVIVE FIELD SUPPLIES MODAL (Combat + Map!) ──
    openSupplies() {
        this.ensure(S);
        if (S.screen !== 'fight' && S.screen !== 'map') return false;
        if (S.screen === 'fight' && (S._turnEnding || S._ultimateAnimating || S._finished)) return false;
        const sup = S.supplies;
        const heroInjured = S.hero.hp < S.hero.maxHp;

        const memberRows = [
            `<div class="ps-sup-row">` +
            `<div class="ps-sup-info"><strong>🗡 Hero (You)</strong><small>HP ${S.hero.hp} / ${S.hero.maxHp}${heroInjured ? '' : ' · FULL'}</small></div>` +
            `<div class="ps-sup-btns">` +
            `<button type="button" class="pg-btn" ${sup.potion > 0 && heroInjured ? '' : 'disabled'} onclick="PartySurvival.useSupply('potion','hero')">🧪 Potion (+7 HP)</button>` +
            `<button type="button" class="pg-btn" ${sup.phoenix > 0 && heroInjured ? '' : 'disabled'} onclick="PartySurvival.useSupply('phoenix','hero')">🔥 Phoenix (+4 HP)</button>` +
            `</div></div>`
        ];

        (S.companions || []).forEach(c => {
            const v = this.vital(c.id);
            if (!v) return;
            const ko = v.ko || v.hp <= 0;
            const hurt = !ko && v.hp < v.maxHp;
            memberRows.push(
                `<div class="ps-sup-row${ko ? ' is-ko' : ''}">` +
                `<div class="ps-sup-info"><strong>${ko ? '☠️' : '🐾'} ${c.name}</strong><small>${ko ? `KNOCKED OUT (0 / ${v.maxHp})` : `HP ${v.hp} / ${v.maxHp}${hurt ? '' : ' · FULL'}`}</small></div>` +
                `<div class="ps-sup-btns">` +
                (ko
                    ? `<button type="button" class="pg-btn ps-btn-revive" ${sup.phoenix > 0 ? '' : 'disabled'} onclick="PartySurvival.useSupply('phoenix','${c.id}')">🔥 Revive (${Math.ceil(v.maxHp * 0.5)} HP)</button>`
                    : `<button type="button" class="pg-btn" ${sup.potion > 0 && hurt ? '' : 'disabled'} onclick="PartySurvival.useSupply('potion','${c.id}')">🧪 Potion (+7 HP)</button>`) +
                `</div></div>`
            );
        });

        G.popShow('🎒 Field Supplies & Party Triage',
            `<section class="ps-sup-modal">` +
            `<div class="ps-sup-banner">` +
            `<span>🧪 <b>Gut Potions: ${sup.potion}</b> (+7 HP)</span>` +
            `<span>🔥 <b>Phoenix Plungers: ${sup.phoenix}</b> (Revive 50%)</span>` +
            `<span>🛡 <b>Aegis Flasks: ${sup.aegis || 0}</b> (+10 Blk)</span>` +
            `<span>⚡ <b>Espresso: ${sup.espresso || 0}</b> (+2⚡ Draw 1)</span>` +
            `</div>` +
            `<p style="margin:0;color:#d6cbb8;font-size:11.5px">No free healing between fights! Spend supplies wisely (0 Energy in combat) or restock at Monty’s Shop &amp; Supply Caches.</p>` +
            `${typeof FieldKit !== 'undefined' ? FieldKit.combatGearHtml(S) : ''}` +
            `<div class="ps-sup-list">${memberRows.join('')}</div>` +
            `</section>`, null, S.screen === 'map' ? 'Back to Map' : 'Back to Fight');
        SFX.play?.('click');
        return true;
    },

    useSupply(kind, targetId) {
        this.ensure(S);
        if (S.screen === 'fight' && (S._turnEnding || S._ultimateAnimating || S._finished)) return false;
        const sup = S.supplies;
        if (!sup || (sup[kind] || 0) <= 0) return false;
        if (targetId === 'hero') {
            if (S.hero.hp >= S.hero.maxHp) return false;
            const amount = kind === 'potion' ? 7 : 4;
            const gain = Math.min(amount, S.hero.maxHp - S.hero.hp);
            S.hero.hp += gain;
            sup[kind]--;
            G.addLog(`🎒 Used ${kind === 'potion' ? 'Gut Potion' : 'Phoenix Plunger'} on Hero: +${gain} HP!`, 'heal');
            G.spawnFloatingText?.('hero-box', `+${gain} HP`, 'ft-heal');
            if (kind === 'phoenix') SFX.phoenixRevive?.(); else SFX.potionDrink?.();
        } else {
            const v = this.vital(targetId);
            const ally = (S.companions || []).find(c => c.id === targetId);
            if (!v || !ally) return false;
            if (kind === 'phoenix' && (v.ko || v.hp <= 0)) {
                v.ko = false;
                v.hp = Math.max(1, Math.ceil(v.maxHp * 0.5));
                ally.ko = false;
                ally.hp = v.hp;
                sup.phoenix--;
                G.addLog(`🔥 Phoenix Plunger REVIVED ${ally.name} at ${v.hp}/${v.maxHp} HP!`, 'heal');
            if (typeof TacticsHUD !== 'undefined') TacticsHUD.allyBanter?.(ally, 'revive');
                G.spawnFloatingText?.('hero-box', `🔥 ${ally.name} REVIVED!`, 'ft-heal');
                SFX.phoenixRevive?.();
                if ((S.charms || []).includes('phoenix_feather') && S.screen === 'fight') {
                    S.block = (S.block || 0) + 4;
                    G.drawCards?.(1);
                    G.pulseRunCharm?.('phoenix_feather');
                    G.addLog('🪶 Cinder Plume: Revive grants +4 Block & Draw 1!', 'blk');
                }
            } else if (kind === 'potion' && !v.ko && v.hp < v.maxHp) {
                const gain = Math.min(7, v.maxHp - v.hp);
                v.hp += gain;
                ally.hp = v.hp;
                sup.potion--;
                G.addLog(`🧪 Gut Potion healed ${ally.name} for +${gain} HP (${v.hp}/${v.maxHp})!`, 'heal');
                G.spawnFloatingText?.('hero-box', `🧪 ${ally.name} +${gain}`, 'ft-heal');
                SFX.potionDrink?.();
            } else {
                return false;
            }
        }
        if (S.screen === 'fight' && typeof FieldKit !== 'undefined') FieldKit.fx(kind, targetId);
        if (S.screen === 'fight') G.updateFightUI?.();
        if (S.screen === 'map') G.buildMap?.();
        this.syncUI();
        this.openSupplies();
        return true;
    },

    // Patch & Revive whole squad (used by Rest Nook & Monty's Shop)
    reviveAndPatchParty(healAmount = 6) {
        this.ensure(S);
        let revived = 0, healed = 0;
        (S.companions || []).forEach(c => {
            const v = this.vital(c.id);
            if (!v) return;
            if (v.ko || v.hp <= 0) {
                v.ko = false;
                v.hp = Math.max(1, Math.ceil(v.maxHp * 0.5));
                c.ko = false; c.hp = v.hp;
                revived++;
            } else if (v.hp < v.maxHp) {
                const gain = Math.min(healAmount, v.maxHp - v.hp);
                v.hp += gain;
                c.hp = v.hp;
                healed += gain;
            }
        });
        this.syncUI();
        return { revived, healed };
    },

    // ── LIVE UI SYNC (Battlefield Ally HP Bars, Target Reticle, Supplies Pill & Map Summary) ──
    syncUI() {
        if (typeof S === 'undefined' || !S) return;
        this.ensure(S);
        const target = this.currentTarget(S);
        const targetId = target?.id || null;

        // 1. Update Battlefield Ally Sprites (#battle-party .battle-ally)
        (S.companions || []).forEach(c => {
            const v = this.vital(c.id);
            if (!v) return;
            const pct = Math.max(0, Math.min(100, Math.round((v.hp / Math.max(1, v.maxHp)) * 100)));
            const ko = v.ko || v.hp <= 0;
            const targeted = !ko && targetId === c.id && S.screen === 'fight' && !S._finished && S.enemy?.hp > 0;

            const actor = document.getElementById('battle-' + c.id);
            if (actor) {
                actor.classList.toggle('ps-ko', ko);
                actor.classList.toggle('ps-targeted', targeted);
                let plate = actor.querySelector('.ps-ally-hp');
                if (!plate) {
                    plate = document.createElement('div');
                    plate.className = 'ps-ally-hp';
                    actor.append(plate);
                }
                plate.dataset.low = pct <= 35 ? '1' : '0';
                plate.innerHTML = (targeted ? `<span class="ps-tgt-tag${S._predatorLock ? ' is-predator' : ''}">${S._predatorLock ? '🎯 HUNTING!' : '🎯 TARGET'}</span>` : '') +
                    `<div class="ps-hp-track"><i style="width:${pct}%"></i></div>` +
                    `<small>${ko ? '☠️ KO' : `${c.name} ${v.hp}/${v.maxHp}`}</small>`;
            }

            // 2. Update Companion Tag-In Chip (#hero-companions [data-companion=...])
            const chip = document.querySelector(`#hero-companions .tag-button[data-companion="${c.id}"]`);
            if (chip) {
                chip.classList.toggle('ps-chip-ko', ko);
                chip.classList.toggle('ps-chip-targeted', targeted);
                let hpSpan = chip.querySelector('.ps-chip-hp');
                if (!hpSpan) {
                    hpSpan = document.createElement('em');
                    hpSpan.className = 'ps-chip-hp';
                    chip.append(hpSpan);
                }
                hpSpan.textContent = ko ? '☠️ KO' : (targeted ? `🎯 ${v.hp}/${v.maxHp}` : `♥ ${v.hp}/${v.maxHp}`);
            }
        });

        // 3. Replace any stale Target indicator onto #en-intent cleanly
        const intent = document.getElementById('en-intent');
        if (intent && S.screen === 'fight') {
            const baseIntent = intent.textContent.replace(/\s*·\s*🎯\s*[^·]+$/u, '');
            if (S.enemy?.hp > 0 && target && !S._finished) {
                intent.textContent = `${baseIntent} · 🎯 ${target.name.toUpperCase()}`;
            } else if (intent.textContent !== baseIntent) {
                intent.textContent = baseIntent;
            }
        }
        if (typeof BossPhases !== 'undefined') BossPhases.sync();

        // 4. Mount/Sync Combat Supplies Button in #s-fight .f-hud
        const hud = document.querySelector('#s-fight .f-hud');
        if (hud) {
            let sBtn = hud.querySelector('.ps-sup-btn');
            if (S.screen === 'fight' && !S._spin && S.enemy && S.enemy.hp > 0) {
                if (!sBtn) {
                    sBtn = document.createElement('button');
                    sBtn.type = 'button';
                    sBtn.className = 'ps-sup-btn';
                    sBtn.onclick = () => this.openSupplies();
                    const speedBtn = hud.querySelector('.th-speed-btn') || hud.querySelector('.combat-settings-btn');
                    if (speedBtn) speedBtn.before(sBtn); else hud.append(sBtn);
                }
                const cnt = this.totalSupplies();
                const hasKo = (S.companions || []).some(c => this.isKo(c.id));
                sBtn.classList.toggle('ps-alert', hasKo && (S.supplies.phoenix || 0) > 0);
                sBtn.textContent = `🎒 ${S.supplies.potion}🧪 ${S.supplies.phoenix}🔥`;
                sBtn.title = `Field Supplies (Shortcut: E) — ${S.supplies.potion} Gut Potions (+7 HP) & ${S.supplies.phoenix} Phoenix Plungers (Revive). Click to heal or revive!`;
                if (cnt === 0) sBtn.classList.add('empty'); else sBtn.classList.remove('empty');
            } else {
                sBtn?.remove();
            }
        }

        // 5. Mount/Sync Map Supplies Button & Party HP readout in #s-map
        const tools = document.querySelector('#s-map .route-tools');
        if (tools && S.screen === 'map') {
            let mapSup = document.getElementById('map-supplies-btn');
            if (!mapSup) {
                mapSup = document.createElement('button');
                mapSup.type = 'button';
                mapSup.id = 'map-supplies-btn';
                mapSup.className = 'map-bestiary';
                mapSup.onclick = () => this.openSupplies();
                tools.prepend(mapSup);
            }
            mapSup.textContent = `🎒 Supplies (${S.supplies.potion}🧪 ${S.supplies.phoenix}🔥)`;
            mapSup.title = 'Use limited Gut Potions or Phoenix Plungers between fights (no free auto-healing!).';

            const status = document.getElementById('map-status');
            if (status && (S.companions || []).length) {
                status.querySelector('.ps-map-party')?.remove();
                const parts = S.companions.map(c => {
                    const v = this.vital(c.id);
                    return v?.ko ? `<b style="color:#ff848c">${c.name} ☠️KO</b>` : `${c.name} ${v?.hp ?? 0}/${v?.maxHp ?? 0}`;
                });
                status.insertAdjacentHTML('beforeend', `<span class="ps-map-party"> &nbsp;·&nbsp; 🐾 ${parts.join(' · ')}</span>`);
            }
        }
        if (typeof FieldKit !== 'undefined') FieldKit.syncHud(S);
    },

    bindHotkeys() {
        if (this._bound) return;
        this._bound = true;
        document.addEventListener('keydown', (e) => {
            if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
            if (document.getElementById('game-popover')?.matches(':popover-open')) return;
            if (document.querySelector('dialog[open]')) return;
            if ((S.screen === 'fight' || S.screen === 'map') && !S._spin && !S._ultimateAnimating && !S._turnEnding && e.code === 'KeyE') {
                if (document.getElementById('victory-overlay')?.classList.contains('active')) return;
                e.preventDefault();
                this.openSupplies();
            }
        });
    }
};
window.PartySurvival = PartySurvival;
PartySurvival.bindHotkeys();
