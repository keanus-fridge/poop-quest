/* Grand Overhaul Phase 14 — "DUEL OF THE SACRED SEWER"
 * Original Yu-Gi-Oh! × Final Fantasy IX × Bathroom Expansion:
 * 1. Five-Seal Forbidden Sovereign (Thronexis) — Exodia-style instant Obliteration win!
 * 2. Companion Equips (Metal Claws / Porcelain Plate), Sewer Reborn & Polymerization Flush Fusion!
 * 3. High-Stakes Companion Bond (Shattered Bond) & Smart Predator Enemy AI synergy!
 * 4. Enemy Minion Summons (Drain Whelp), Enemy Self-Equip, Dark Polymerization, Dark Reborn,
 *    Pissed-Off Regular Monster Phase II & 3-Phase Boss Awakening (Hydradrain, Triple-Headed Sewer Dragon)! */
(() => {
    'use strict';

    const SEAL_IDS = [
        'seal_crown',
        'seal_left_plunger',
        'seal_right_brush',
        'seal_left_bidet',
        'seal_right_pipe'
    ];

    const SEAL_ICONS = ['👑', '🪠', '🪥', '🚿', '🔧'];
    const SEAL_NAMES = ['Crown', 'Left Plunger', 'Right Brush', 'Left Bidet', 'Right Pipe'];

    const DUEL_PACK_IDS = [
        ...SEAL_IDS,
        'equip_metal_claws',
        'equip_porcelain_plate',
        'equip_golden_plunger',
        'spell_sewer_reborn',
        'spell_poly_flush',
        'trap_mirror_flush',
        'trap_clog_hole',
        'trap_royal_flush_negate',
        'spell_seal_tutor',
        'field_royal_bathhouse',
        'field_abyssal_sewer',
        'spell_pot_of_two_ply',
        'spell_change_of_drain',
        'spell_fusion_overdrive'
    ];

    const DUEL_PRESETS = {
        exodia_turbo: {
            name: 'Thronexis Exodia Turbo',
            icon: '👑',
            cards: [...SEAL_IDS, 'spell_seal_tutor', 'spell_pot_of_two_ply', 'field_abyssal_sewer']
        },
        fusion_beatdown: {
            name: 'Polymerization Beast Beatdown',
            icon: '🌀',
            cards: ['spell_poly_flush', 'equip_metal_claws', 'equip_golden_plunger', 'equip_porcelain_plate', 'spell_sewer_reborn', 'spell_fusion_overdrive', 'spell_pot_of_two_ply']
        },
        trap_control: {
            name: 'Trap & Counter-Control',
            icon: '🪞',
            cards: ['trap_mirror_flush', 'trap_clog_hole', 'trap_royal_flush_negate', 'field_royal_bathhouse', 'spell_change_of_drain', 'spell_pot_of_two_ply']
        }
    };

    const HYDRADRAIN_NAME = 'Hydradrain, Triple-Headed Sewer Dragon';
    const MORVEX_NAME = 'Arch-Plumber Morvex, Dark Cistern Sorcerer';
    const OBELUSK_NAME = 'Obelusk, Iron Porcelain Titan';
    const GAUNTLET_ORDER = [HYDRADRAIN_NAME, MORVEX_NAME, OBELUSK_NAME];
    const ARCANE_ALLY_IDS = new Set(['star_fox', 'paper_mouse', 'plague_crow', 'phantom_moth', 'storm_owl']);

    const DuelLegends = {
        _hooked: false,
        _bannerTimer: 0,
        _oblitTimer: 0,
        _rebornLock: false,
        _launchingGauntletBout: false,
        stats: {
            sealsPlayed: 0,
            sealResonances: 0,
            seal4Surges: 0,
            obliterations: 0,
            equipsCast: 0,
            royalArsenalAwakenings: 0,
            rebornsCast: 0,
            phoenixReborns: 0,
            fusionsCast: 0,
            fusionSynergyProcs: 0,
            fusionSaves: 0,
            fusionClashes: 0,
            fusionEvolutions: 0,
            counterChainProcs: 0,
            minionSummons: 0,
            minionKills: 0,
            rebornSlays: 0,
            enemyFusions: 0,
            enemyReborns: 0,
            enemyEquips: 0,
            phase3Awakenings: 0,
            pissedMorphs: 0,
            shatteredBonds: 0,
            avengerResolves: 0,
            unbrokenBonds: 0,
            aegisReflections: 0,
            thornProcs: 0,
            plateSaves: 0,
            predatorTaunts: 0,
            domainResonances: 0,
            tripleSynergies: 0,
            emergencyGuards: 0,
            comebackSurges: 0,
            trapsSet: 0,
            trapsTriggered: 0,
            trapFortressProcs: 0,
            trapCutinsPlayed: 0,
            sealSearches: 0,
            destinyDraws: 0,
            fieldSpellsCast: 0,
            fieldProcs: 0,
            potsDrawn: 0,
            fieldPots: 0,
            mindControls: 0,
            rebornHijacks: 0,
            centennialCasts: 0,
            centennialOverchains: 0,
            chainLinksTriggered: 0,
            maxChainLink: 0,
            maxChainsFired: 0,
            sovereignChainsFired: 0,
            bossReactions: 0,
            grimoireOpens: 0,
            bestiaryOpens: 0,
            codexOpens: 0,
            gauntletsStarted: 0,
            gauntletBoutsCleared: 0,
            gauntletsCompleted: 0,
            presetsLoaded: 0,
            bossCutinsPlayed: 0,
            apexWins: 0,
            perfectBondWins: 0
        },

        SEAL_IDS,
        DUEL_PACK_IDS,

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        ensureState(s = window.S) {
            if (!s) return null;
            if (!Array.isArray(s._duelSeals)) s._duelSeals = [];
            if (!s._allyEquips || typeof s._allyEquips !== 'object') {
                s._allyEquips = { metalClaws: false, porcelainPlate: false, goldenPlunger: false };
            }
            if (!Array.isArray(s._setTraps)) s._setTraps = [];
            if (typeof s._activeField === 'undefined') s._activeField = null;
            if (typeof s._duelChain !== 'number') s._duelChain = 0;
            if (typeof s._duelChain3Paid !== 'boolean') s._duelChain3Paid = false;
            if (typeof s._duelChain4Paid !== 'boolean') s._duelChain4Paid = false;
            if (typeof s._duelChain5Paid !== 'boolean') s._duelChain5Paid = false;
            if (typeof s._seal3ResonancePaid !== 'boolean') s._seal3ResonancePaid = false;
            if (typeof s._seal4SurgePaid !== 'boolean') s._seal4SurgePaid = false;
            if (typeof s._dlComebackPaid !== 'boolean') s._dlComebackPaid = false;
            if (typeof s._avengerPaid !== 'boolean') s._avengerPaid = false;
            return s;
        },

        resetFightState() {
            const s = window.S;
            if (!s) return;
            s._duelSeals = [];
            s._allyEquips = { metalClaws: false, porcelainPlate: false, goldenPlunger: false };
            s._royalArsenalAwakened = false;
            s._fusedBeast = null;
            s._activeField = null;
            s._enemyMinion = null;
            s._enemyHasClaws = false;
            s._enemyDarkFused = false;
            s._enemyDarkRebornUsed = false;
            s._enemyMinionSlain = false;
            s._enemyPissedMorph = false;
            s._enemyPhase3 = false;
            s._shatteredBond = false;
            s._predatorLock = false;
            s._thronexisFired = false;
            s._dlPerfectAwarded = false;
            s._setTraps = [];
            s._duelChain = 0;
            s._duelChain3Paid = false;
            s._duelChain4Paid = false;
            s._duelChain5Paid = false;
            s._seal3ResonancePaid = false;
            s._seal4SurgePaid = false;
            s._dlComebackPaid = false;
            s._avengerPaid = false;
            if (!this._launchingGauntletBout) s._duelGauntlet = null;
            this.clearOverlays();
            this.syncBattleHUD();
        },

        clearOverlays() {
            clearTimeout(this._bannerTimer);
            clearTimeout(this._oblitTimer);
            document.querySelectorAll('#dl-obliterate-cutin, #dl-fusion-cutin, #dl-trap-cutin, #dl-event-banner, #dl-chain-badge, #dl-boss-cutin').forEach(n => n.remove());
        },

        playBossPhase3CutIn(foe, p3Title, phase = 3) {
            const host = document.getElementById('s-fight') || document.querySelector('#s-fight .f-arena');
            if (!host) return false;
            document.querySelectorAll('#dl-boss-cutin').forEach(n => n.remove());
            const art = foe?.name === HYDRADRAIN_NAME ? 'assets/sprites/boss_hydradrain_3head.png'
                : foe?.name === MORVEX_NAME ? 'assets/sprites/boss_dark_plumber_sorcerer.png'
                : foe?.name === OBELUSK_NAME ? 'assets/sprites/boss_porcelain_titan.png'
                : (foe?.sprite || '');
            const band = document.createElement('div');
            band.id = 'dl-boss-cutin';
            band.className = 'dl-boss-cutin' + (phase === 2 ? ' is-phase2' : '');
            band.setAttribute('role', 'status');
            band.innerHTML =
                `<div class="dl-boss-cutin-copy">` +
                `<small>✦ ${foe?.name || 'APEX BOSS'} AWAKENS ✦</small>` +
                `<strong>${p3Title}</strong>` +
                `</div>` +
                (art ? `<img class="dl-boss-cutin-art" src="${art}" alt="${foe?.name || 'Boss'}">` : '');
            host.appendChild(band);
            this.stats.bossCutinsPlayed++;
            setTimeout(() => band.remove(), 2000);
            return true;
        },

        openDuelCombosGuide() {
            if (typeof window.G?.popShow !== 'function') return false;
            window.G.popShow(
                '📖 Duelist Master Combo Cheat Sheet',
                `<div class="dl-combos-modal">` +
                `<div class="dl-combo-row"><strong>👑 5-Seal Obliteration (Thronexis)</strong><small>Millennium Plunger Search → Pot of Two-Ply → Shadow Drain Realm → Assemble or play all 5 Seals for 9999 UNBLOCKABLE DMG!</small></div>` +
                `<div class="dl-combo-row"><strong>🛡️ Double-Thorn Fortress</strong><small>Metal Claws + Golden Plunger + Porcelain Plate → −35% incoming ally DMG, 2× (6!) Thorn retaliation &amp; +9 end-turn ally smash!</small></div>` +
                `<div class="dl-combo-row"><strong>🌀 Dual Polymerization</strong><small>Vanguard allies fuse into Cyber-Plunger Chimera (+10 DMG/+4 Blk); Arcane allies fuse into Astral Bidet Seraph-Wolf (+9 DMG/+6 Blk/+1 PSN)!</small></div>` +
                `<div class="dl-combo-row"><strong>🧠 Minion Uno-Reverse</strong><small>Hold Mind Drain Control when a boss summons a Minion → Hijack for 2× HP piercing boss DMG &amp; instant wipe!</small></div>` +
                `<div class="dl-combo-row"><strong>⛓️ Overchain 3+ → Card #100</strong><small>Play 3 Duel actions in one turn (+6 Blk/+1⚡/Draw 1) → Drop Ultimate Centennial Flush for massive scaled finisher DMG!</small></div>` +
                `<div class="dl-combo-row"><strong>👑 Golden Fusion + Max Chain 4+</strong><small>Equip Golden Plunger alongside any Fused Beast for +4 DMG/turn, and push to Chain Link 4+ for 8 free piercing lightning DMG!</small></div>` +
                `<div class="dl-combo-row"><strong>♾️ Domain Resonance + Sovereign Chain 5+</strong><small>Pair any Field Spell with a Fused Beast for end-turn Resonance, and push to Chain Link 5+ for 12 radiant pierce DMG, +1⚡ &amp; +3 HP!</small></div>` +
                `<div class="dl-combo-row"><strong>🌀 3/5 Seal Resonance + Fusion Guard + Counter-Chain</strong><small>Play 3/5 Seals for mid-ritual Resonance (+6 Blk · +1⚡ · +1 STR), keep a Fused Beast guarding &lt;25% HP hits, and flip Traps at Chain 2+ for bonus Limit!</small></div>` +
                `<div class="dl-combo-row"><strong>🔥 Phoenix Reborn + Apex Evolution + Triple Synergy</strong><small>Revive a KO’d ally for 10 Radiant DMG, recast Polymerization to ascend your Beast (+4 ATK / +3 BLK), and stack Field + Fusion + 2 Equips for +5 pierce DMG / +3 Blk / +1 Limit/turn!</small></div>` +
                `<div class="dl-combo-row"><strong>🛡️ Comeback Surge + Destiny Draw + Aegis Bond</strong><small>At ≤35% HP rally for +6 Blk/+1⚡/+1 Lim; cast Millennium Search at 3+ Seals for Destiny Draw (+4 Blk/+1 Lim); pair Porcelain Plate + Unbroken Bond for 5 counter DMG &amp; +3 Blk/turn!</small></div>` +
                `<div style="margin-top:6px;text-align:center"><button type="button" class="dl-hub-btn is-gold" onclick="DuelLegends.openDuelHub();">👑 Back to Duel Hub</button></div>` +
                `</div>`,
                null,
                'Close'
            );
            return true;
        },

        openDuelBestiary() {
            if (typeof window.G?.popShow !== 'function') return false;
            this.stats.bestiaryOpens++;
            const entries = [
                {
                    name: HYDRADRAIN_NAME,
                    sprite: 'assets/sprites/boss_hydradrain_3head.png',
                    epithet: 'Three-Headed Sovereign of the Abyssal Pipe',
                    phases: 'P2 ≤66%: Triple-Headed Flush Breath · P3 ≤33%: Apex Abyssal Reborn + Obsidian Claws',
                    minion: 'Drain Whelp',
                    mSprite: 'assets/sprites/enemy_sewer_whelp.png',
                    mTrait: '🐉 +3 Blk',
                    btnCls: 'is-boss',
                    launch: 'DuelLegends.launchHydradrainDuel();'
                },
                {
                    name: MORVEX_NAME,
                    sprite: 'assets/sprites/boss_dark_plumber_sorcerer.png',
                    epithet: 'Grand Warlock of the Forbidden Drain',
                    phases: 'P2 ≤66%: Dark Cistern Polymerization · P3 ≤33%: Forbidden Drain Eclipse + Obsidian Claws',
                    minion: 'Arcane Pipe Gargoyle',
                    mSprite: 'assets/sprites/enemy_pipe_gargoyle.png',
                    mTrait: '🔮 +1 Stress',
                    btnCls: 'is-morvex',
                    launch: 'DuelLegends.launchMorvexDuel();'
                },
                {
                    name: OBELUSK_NAME,
                    sprite: 'assets/sprites/boss_porcelain_titan.png',
                    epithet: 'Tormentor of the Cast-Iron Main',
                    phases: 'P2 ≤66%: Tormentor Steam Overdrive · P3 ≤33%: Fist of Sacred Plumbing + Obsidian Claws',
                    minion: 'Cast-Iron Drain Golem',
                    mSprite: 'assets/sprites/enemy_drain_golem.png',
                    mTrait: '🗿 +6 Blk',
                    btnCls: 'is-obelusk',
                    launch: 'DuelLegends.launchObeluskDuel();'
                }
            ];
            const cards = entries.map(e =>
                `<div class="dl-bestiary-card">` +
                `<img class="dl-bestiary-art" src="${e.sprite}" alt="${e.name}">` +
                `<div class="dl-bestiary-info">` +
                `<strong>${e.name}</strong>` +
                `<em>${e.epithet}</em>` +
                `<small>${e.phases}</small>` +
                `<div class="dl-bestiary-minion"><img src="${e.mSprite}" alt="${e.minion}"><span>${e.minion} · <b>${e.mTrait}</b></span></div>` +
                `</div>` +
                `<button type="button" class="dl-hub-btn ${e.btnCls} dl-bestiary-btn" onclick="${e.launch}">⚔️ Duel</button>` +
                `</div>`
            ).join('');
            window.G.popShow(
                '🐉 3-Boss Duel Bestiary Codex',
                `<div class="dl-bestiary-modal">${cards}` +
                `<div class="dl-bestiary-secret">` +
                `<img class="dl-bestiary-art" src="assets/sprites/boss_emperor_clog.png" alt="Emperor Clog">` +
                `<div class="dl-bestiary-info"><strong>☠️ Secret Floor IV · Emperor Clog, Eternal Sovereign</strong><em>Unlock Floor IV via 3+ Throne Keys or S/S+ Rank vs The Mega Cat</em><small>3-Phase Post-Throne Superboss: Imperial Decree → Molten Iron Usurper → Eternal Abyssal Sovereign</small></div>` +
                `<button type="button" class="dl-hub-btn is-morvex dl-bestiary-btn" onclick="DuelLegends.launchEmperorClogDuel();">⚔️ Duel</button>` +
                `</div>` +
                `<div style="margin-top:8px;display:flex;gap:8px;justify-content:center">` +
                `<button type="button" class="dl-hub-btn is-gold" onclick="DuelLegends.openDuelHub();">👑 Back to Duel Hub</button>` +
                `<button type="button" class="dl-hub-btn" onclick="DuelLegends.openDuelCombosGuide();">📖 Combos</button>` +
                `</div></div>`,
                null,
                'Close'
            );
            return true;
        },

        openDuelCodex() {
            if (typeof window.G?.popShow !== 'function') return false;
            this.stats.codexOpens++;
            const owned = new Set((window.S?.deck || []).map(c => c?.cid));
            const rows = DUEL_PACK_IDS.map(cid => {
                const def = (typeof CARDS !== 'undefined' && CARDS[cid]) ? CARDS[cid] : {};
                const has = owned.has(cid);
                const tLbl = (def.type || 'skill').toUpperCase();
                const costLbl = Number.isFinite(def.cost) ? `${def.cost}⚡` : '0⚡';
                return `<div class="dl-codex-row${has ? ' is-owned' : ''}">` +
                    `<strong>${def.name || cid} <small>${costLbl} · ${tLbl}</small></strong>` +
                    `<span>${def.desc || 'Legendary Sacred Sewer card.'}</span>` +
                    `<em>${has ? '✓ In Deck' : '○ Not Loaded'}</em>` +
                    `</div>`;
            }).join('');
            window.G.popShow(
                '🃏 19-Card Centennial Duel Codex',
                `<div class="dl-codex-modal">` +
                `<div class="dl-codex-grid">${rows}</div>` +
                `<div style="margin-top:8px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">` +
                `<button type="button" class="dl-hub-btn is-gold" onclick="DuelLegends.grantStarterDuelDeck();DuelLegends.openDuelCodex();">👑 Load All 19</button>` +
                `<button type="button" class="dl-hub-btn" onclick="DuelLegends.openDuelHub();">👑 Back to Duel Hub</button>` +
                `</div></div>`,
                null,
                'Close'
            );
            return true;
        },

        advanceChain(label = 'DUEL ACTION') {
            const s = this.ensureState();
            if (!s) return 0;
            s._duelChain = (s._duelChain || 0) + 1;
            this.stats.maxChainLink = Math.max(this.stats.maxChainLink, s._duelChain);
            if (s._duelChain === 2) {
                this.stats.chainLinksTriggered++;
                s.block = (s.block || 0) + 4;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                window.G?.addLog?.(`⛓️ CHAIN LINK 2 (${label})! +4 Block & +1 Limit!`, 'sys');
            } else if (s._duelChain >= 3) {
                this.stats.chainLinksTriggered++;
                if (!s._duelChain3Paid) {
                    s._duelChain3Paid = true;
                    s.block = (s.block || 0) + 6;
                    s.energy = (s.energy || 0) + 1;
                    window.G?.drawCards?.(1);
                    this._playChord([329.63, 440, 587.33, 659.25], 0.45, 0.08);
                    window.G?.addLog?.(`⛓️ CHAIN LINK ${s._duelChain} OVERCHAIN (${label})! +6 Block, +1⚡ & Draw 1!`, 'sys');
                    this.bossReact('overchain');
                }
                if (s._duelChain >= 4 && !s._duelChain4Paid) {
                    s._duelChain4Paid = true;
                    this.stats.maxChainsFired++;
                    if (s.enemy && s.enemy.hp > 0) {
                        s.enemy.hp = Math.max(0, s.enemy.hp - 8);
                        window.G?.spawnFloatingText?.('enemy-box', '⛓️ -8 MAX CHAIN!', 'ft-damage');
                        try {
                            window.FFAttackChoreo?.spawnSpeedlines?.('#ff7cf0');
                            window.FFAttackChoreo?.spawnImpactSparks?.(document.getElementById('enemy-sprite-wrap'), '#ff7cf0', 8);
                        } catch (_) {}
                        try { window.G?.refreshVitals?.(); } catch (_) {}
                    }
                    this._playChord([392, 523.25, 659.25, 783.99], 0.52, 0.09);
                    window.G?.addLog?.(`⛓️⚡ CHAIN LINK ${s._duelChain} MAX CHAIN (${label})! 8 piercing lightning DMG!`, 'dmg');
                }
                if (s._duelChain >= 5 && !s._duelChain5Paid) {
                    s._duelChain5Paid = true;
                    this.stats.sovereignChainsFired++;
                    if (s.enemy && s.enemy.hp > 0) {
                        s.enemy.hp = Math.max(0, s.enemy.hp - 12);
                        window.G?.spawnFloatingText?.('enemy-box', '👑 -12 SOVEREIGN!', 'ft-damage');
                    }
                    s.energy = (s.energy || 0) + 1;
                    if (s.hero) s.hero.hp = Math.min(s.hero.maxHp || 20, (s.hero.hp || 15) + 3);
                    try {
                        window.FFAttackChoreo?.spawnHeavyFlash?.('#ffe46b');
                        window.FFAttackChoreo?.spawnSpeedlines?.('#7cf8ff');
                        window.FFAttackChoreo?.spawnImpactSparks?.(document.getElementById('enemy-sprite-wrap'), '#ffe46b', 12);
                    } catch (_) {}
                    try { window.G?.refreshVitals?.(); } catch (_) {}
                    this._playChord([392, 523.25, 659.25, 783.99, 1046.5], 0.65, 0.09);
                    window.G?.addLog?.(`👑⚡ CHAIN LINK ${s._duelChain} SOVEREIGN!! (${label}) 12 radiant pierce DMG, +1⚡ & +3 HP!`, 'dmg');
                }
            }
            this.syncBattleHUD();
            return s._duelChain;
        },

        bossReact(eventKind) {
            const s = this.ensureState();
            const name = s?.enemy?.name || '';
            const REACTIONS = {
                [HYDRADRAIN_NAME]: {
                    overchain: '🐉 Hydradrain (All 3 Heads): “STOP CHAINING! My triple pipes can’t vent that fast!”',
                    fusion: '🐉 Hydradrain: “A Fused Beast?! Good—three heads eat twice as well!”',
                    trap: '🐉 Hydradrain: “HISS!! You flipped that blasted porcelain mirror on US?!”',
                    predator: '🐉 Hydradrain (All 3 Heads): “Fresh blood! Focus that weakened companion and shatter their bond!”'
                },
                [MORVEX_NAME]: {
                    overchain: '🔮 Arch-Plumber Morvex: “Impossible! Your Chain Link shatters my cistern ward!”',
                    fusion: '🔮 Arch-Plumber Morvex: “Polymerization?! Amateur alchemy—my dark drain answers!”',
                    trap: '🔮 Arch-Plumber Morvex: “Curse that face-down card! My spell rebounds!”',
                    predator: '🔮 Arch-Plumber Morvex: “Your ally falters! One dark hex and your party collapses!”'
                },
                [OBELUSK_NAME]: {
                    overchain: '🗿 Obelusk: “ALERT: OVERCHAIN DETECTED. BRACING IRON PORCELAIN PLATING.”',
                    fusion: '🗿 Obelusk: “FUSION SIGNATURE LOGGED. ESCALATING STEAM OUTPUT.”',
                    trap: '🗿 Obelusk: “COUNTER-TRAP IMPACT. INTEGRITY HOLD... RECALIBRATING.”',
                    predator: '🗿 Obelusk: “WEAK LINK DETECTED. LOCKING PISTON TARGET ON DAMAGED ALLY.”'
                }
            };
            const line = REACTIONS[name]?.[eventKind] || null;
            if (!line) return null;
            this.stats.bossReactions++;
            if (eventKind === 'predator') this.stats.predatorTaunts++;
            window.G?.addLog?.(line, 'dmg');
            return line;
        },

        recommendedPlay(s = window.S) {
            if (!s) return 'Enter a duel to inspect live tactical advice.';
            const seals = s._duelSeals?.length || 0;
            const eq = s._allyEquips || {};
            const eqCount = (eq.metalClaws ? 1 : 0) + (eq.porcelainPlate ? 1 : 0) + (eq.goldenPlunger ? 1 : 0);
            if (seals >= 4) return '👑 4/5 SEALS LIT! Cast Millennium Plunger Search or drop your 5th Seal for 9999 OBLITERATION!';
            if (s._shatteredBond) return '✨ SHATTERED BOND ACTIVE! Cast Sewer Reborn immediately to revive your ally & gain +2 STR!';
            if (s._enemyMinion && s._enemyMinion.hp > 0) return `🧠 ${s._enemyMinion.name} IS LIVE! Hold Mind Drain Control for ${Math.round(s._enemyMinion.hp * 2)} piercing boss DMG & instant wipe!`;
            if (eqCount === 2) return '⚔️ 2/3 SACRED EQUIPS ACTIVE! Equip your 3rd gear card to awaken ROYAL ARSENAL RESONANCE (+8 Blk · +1⚡ · +1 STR)!';
            if (!s._fusedBeast) return '🌀 Cast Polymerization Flush to fuse companions into a relentless end-turn guardian!';
            if (!s._fusedBeast.evolved) return '🌀 Recast Polymerization Flush to ASCEND your Beast (+4 ATK / +3 BLK) or stack Field + 2 Equips for 💎 TRIPLE SYNERGY!';
            return '⛓️ Chain 3–4 Duel actions for Overchain/Max Chain, then drop Card #100 Ultimate Centennial Flush!';
        },

        openDuelStatusModal() {
            if (typeof window.G?.popShow !== 'function') return false;
            const s = this.ensureState() || {};
            this.stats.grimoireOpens++;
            const handIds = new Set((s.hand || []).map(c => c?.cid));
            const deckIds = new Set((s.deck || []).map(c => c?.cid));
            const discIds = new Set((s.discard || []).map(c => c?.cid));
            const sealRows = SEAL_IDS.map((id, i) => {
                const status = s._duelSeals?.includes(i) ? '✅ PLAYED'
                    : handIds.has(id) ? '💠 IN HAND'
                    : deckIds.has(id) ? '📚 IN DECK'
                    : discIds.has(id) ? '♻️ DISCARD'
                    : '— NOT IN DECK';
                const cls = s._duelSeals?.includes(i) ? 'is-played'
                    : handIds.has(id) ? 'is-hand' : '';
                return `<div class="dl-grim-seal ${cls}"><span>${SEAL_ICONS[i]} ${SEAL_NAMES[i]}</span><b>${status}</b></div>`;
            }).join('');
            const eq = [];
            if (s._allyEquips?.metalClaws) eq.push('🔩 Metal Claws');
            if (s._allyEquips?.porcelainPlate) eq.push('🛡 Porcelain Plate');
            if (s._allyEquips?.goldenPlunger) eq.push('👑 Golden Plunger');
            const fullArsenal = !!(s._allyEquips?.metalClaws && s._allyEquips?.porcelainPlate && s._allyEquips?.goldenPlunger);
            const rank = this.duelistRank();
            const fieldLbl = s._activeField === 'bathhouse' ? '♨️ Royal Steam Bathhouse'
                : s._activeField === 'shadow' ? '🌑 Shadow Drain Realm' : 'None';
            const traps = (s._setTraps || []).length
                ? s._setTraps.map(k => k === 'mirror_flush' ? 'Mirror Flush' : k === 'solemn_flush' ? 'Solemn Flush' : 'Drain Hole').join(' · ')
                : 'None armed';
            const mTr = (s._enemyMinion && s._enemyMinion.hp > 0) ? this.minionTraitFor(s._enemyMinion.name) : null;
            const minionLine = mTr
                ? `${mTr.icon} ${s._enemyMinion.name} (${s._enemyMinion.hp}/${s._enemyMinion.maxHp} HP — ${mTr.tag} · Mind Drain = 2× HP!)`
                : 'None';
            window.G.popShow(
                '📜 Live Duel Field Grimoire',
                `<div class="dl-grimoire-modal">` +
                `<div class="dl-grim-seals">${sealRows}</div>` +
                `<p><strong>Duelist Rank:</strong> ${rank.title} (${rank.score} pts)</p>` +
                `<p><strong>🎯 Tactical Next Move:</strong> ${this.recommendedPlay(s)}</p>` +
                `<p><strong>Field Spell:</strong> ${fieldLbl}</p>` +
                `<p><strong>Armed Traps:</strong> ${traps}</p>` +
                `<p><strong>Enemy Minion:</strong> ${minionLine}</p>` +
                `<p><strong>Fused Beast:</strong> ${s._fusedBeast ? `${s._fusedBeast.name} (+${s._fusedBeast.atk} DMG / +${s._fusedBeast.blk} Blk)` : 'None'}</p>` +
                `<p><strong>Ally Equips:</strong> ${eq.length ? eq.join(' · ') : 'None'}${fullArsenal ? ' · <b>✨ ROYAL ARSENAL RESONANCE (3/3)</b>' : ''}</p>` +
                `<p><strong>Current Chain Link:</strong> ${s._duelChain || 0} <em>(Link 2: +4 Blk / +1 Limit · Link 3+: +6 Blk / +1⚡ / Draw 1 · Link 4+: 8 Pierce DMG! · Link 5+: 12 Radiant DMG + 1⚡ + 3 HP!)</em></p>` +
                `<p><strong>Card #100 Synergy Bonus:</strong> +${this.calcCentennialFlushBonus(s)} Bonus DMG</p>` +
                `<p><strong>Session Duel Engine:</strong> Field Procs: ${this.stats.fieldProcs} · Fusion Overdrives: ${this.stats.fusionSynergyProcs} · Reborn Slays: ${this.stats.rebornSlays} · Reborn Hijacks: ${this.stats.rebornHijacks} · Destiny Draws: ${this.stats.destinyDraws} · Comeback Surges: ${this.stats.comebackSurges} · Aegis Bonds: ${this.stats.aegisReflections} · Field Pots: ${this.stats.fieldPots} · Centennial Overchains: ${this.stats.centennialOverchains} · Avenger Resolves: ${this.stats.avengerResolves} · Max Chains: ${this.stats.maxChainsFired} · Sovereign Chains: ${this.stats.sovereignChainsFired} · Seal Resonances: ${this.stats.sealResonances} · Seal 4/5 Surges: ${this.stats.seal4Surges} · Fusion Clashes: ${this.stats.fusionClashes} · Phoenix Reborns: ${this.stats.phoenixReborns} · Apex Evolutions: ${this.stats.fusionEvolutions} · Triple Synergies: ${this.stats.tripleSynergies} · Royal Arsenals: ${this.stats.royalArsenalAwakenings} · Plate Saves: ${this.stats.plateSaves} · Trap Fortresses: ${this.stats.trapFortressProcs} · Domain Resonances: ${this.stats.domainResonances} · Emergency Guards: ${this.stats.emergencyGuards} · Unbroken Bonds: ${this.stats.unbrokenBonds} · Fusion Saves: ${this.stats.fusionSaves} · Counter-Chains: ${this.stats.counterChainProcs}</p>` +
                `<p><strong>3-Boss Gauntlet Record:</strong> ${this.stats.gauntletBoutsCleared} Bouts Cleared · ${this.stats.gauntletsCompleted} Championships · Perfect Bonds: ${this.stats.perfectBondWins} · Apex Wins: ${this.stats.apexWins}</p>` +
                `<p style="opacity:.82"><strong>⌨️ Combat Hotkeys:</strong> [V] Live Grimoire · [B] Biome Prop · [P] Perf Monitor · [SPACE] Overdrive QTE</p>` +
                `<div style="margin-top:6px;text-align:center"><button type="button" class="dl-hub-btn is-gold" onclick="DuelLegends.openDuelCombosGuide();">📖 Duelist Combos</button></div>` +
                `</div>`,
                null,
                'Close'
            );
            return true;
        },

        hasUnbrokenBond(s = window.S) {
            if (!s || s._shatteredBond || typeof PartySurvival === 'undefined') return false;
            const comps = Array.isArray(s.companions) ? s.companions.filter(Boolean) : [];
            if (comps.length < 2) return false;
            return comps.every(c => {
                if (PartySurvival.isKo(c.id, s)) return false;
                const v = PartySurvival.vital(c.id, s);
                return !!(v && v.hp > 0 && (v.hp / Math.max(1, v.maxHp)) >= 0.5);
            });
        },

        duelistRank() {
            const st = this.stats;
            const score = (st.obliterations * 4) + (st.gauntletsCompleted * 4) + (st.apexWins * 5)
                + (st.fusionsCast * 2) + st.trapsTriggered + (st.maxChainsFired * 2)
                + (st.sovereignChainsFired * 3) + (st.sealResonances * 2) + (st.seal4Surges * 2) + st.fusionClashes + (st.phoenixReborns * 2) + (st.fusionEvolutions * 2) + (st.rebornHijacks * 2) + (st.destinyDraws * 2) + (st.comebackSurges * 2) + (st.aegisReflections * 2) + st.fieldPots + (st.centennialOverchains * 3) + (st.avengerResolves * 2) + st.domainResonances + (st.tripleSynergies * 2) + st.unbrokenBonds
                + (st.fusionSaves * 2) + st.counterChainProcs
                + (st.royalArsenalAwakenings * 2) + (st.perfectBondWins * 3);
            if (score >= 28) return { tier: 6, title: '💎 Golden Jubilee Sovereign', score };
            if (score >= 18) return { tier: 5, title: '👑 Apex Sovereign', score };
            if (score >= 12) return { tier: 4, title: '⚔️ Sacred Duelist', score };
            if (score >= 7) return { tier: 3, title: '🔮 Cistern Tactician', score };
            if (score >= 3) return { tier: 2, title: '🛡️ Plumber Knight', score };
            return { tier: 1, title: '🪠 Apprentice Duelist', score };
        },

        summary() {
            const s = this.ensureState();
            return {
                sealsCount: s?._duelSeals?.length || 0,
                duelistRank: this.duelistRank(),
                seals: [...(s?._duelSeals || [])],
                equips: { ...(s?._allyEquips || {}) },
                fusedActive: !!s?._fusedBeast,
                fusedName: s?._fusedBeast?.name || '',
                minionActive: !!(s?._enemyMinion && s._enemyMinion.hp > 0),
                minionName: s?._enemyMinion?.name || '',
                enemyHasClaws: !!s?._enemyHasClaws,
                enemyDarkFused: !!s?._enemyDarkFused,
                enemyPhase3: !!s?._enemyPhase3,
                shatteredBond: !!s?._shatteredBond,
                setTraps: [...(s?._setTraps || [])],
                activeField: s?._activeField || null,
                duelChain: s?._duelChain || 0,
                gauntlet: s?._duelGauntlet ? { ...s._duelGauntlet } : null,
                stats: { ...this.stats }
            };
        },

        _playChord(freqs = [220, 329.63, 440, 554.37], dur = 0.55, vol = 0.08) {
            try {
                if (typeof Director !== 'undefined' && typeof Director.tone === 'function') {
                    freqs.forEach((hz, i) => Director.tone(hz, hz * 1.01, dur + i * 0.08, vol / (1 + i * 0.25)));
                }
            } catch (_) {}
        },

        showBanner(title, sub = '', tone = 'gold', art = null, ms = 1850) {
            const arena = document.querySelector('#s-fight .f-arena') || document.getElementById('s-fight');
            if (!arena) return false;
            arena.querySelectorAll('#dl-event-banner').forEach(n => n.remove());
            const el = document.createElement('div');
            el.id = 'dl-event-banner';
            el.className = `dl-event-banner is-${tone}`;
            el.setAttribute('role', 'status');
            el.innerHTML =
                (art ? `<span class="dl-banner-art" style="background-image:url('${art}')" aria-hidden="true"></span>` : '') +
                `<span class="dl-banner-copy"><strong>${title}</strong>${sub ? `<small>${sub}</small>` : ''}</span>`;
            arena.appendChild(el);
            clearTimeout(this._bannerTimer);
            this._bannerTimer = setTimeout(() => el.remove(), ms);
            return true;
        },

        // ── 1. FIVE-SEAL FORBIDDEN SOVEREIGN (THRONEXIS) ──
        checkHandExodia() {
            const s = this.ensureState();
            if (!s || s.screen !== 'fight' || !s.enemy || s.enemy.hp <= 0 || s._thronexisFired) return false;
            const handIds = new Set((s.hand || []).map(c => c?.cid).filter(Boolean));
            const allInHand = SEAL_IDS.every(id => handIds.has(id));
            if (allInHand) {
                s._duelSeals = [0, 1, 2, 3, 4];
                return this.triggerThronexisObliteration('ALL 5 SEALS ASSEMBLED IN HAND');
            }
            return false;
        },

        onSealPlayed(sealIdx, card) {
            const s = this.ensureState();
            if (!s || s.screen !== 'fight' || s._thronexisFired) return false;
            const idx = Number(sealIdx);
            if (!Number.isInteger(idx) || idx < 0 || idx > 4) return false;
            if (!s._duelSeals.includes(idx)) {
                s._duelSeals.push(idx);
                s._duelSeals.sort((a, b) => a - b);
            }
            this.stats.sealsPlayed++;
            const count = s._duelSeals.length;
            this._playChord([261.63 + count * 48, 392 + count * 60], 0.34, 0.08);
            window.G?.addLog?.(`👑 Thronexis Seal ${count}/5 Awakened (${SEAL_NAMES[idx]})!`, 'sys');
            this.showBanner(`👑 SEAL ${count}/5 · ${SEAL_NAMES[idx].toUpperCase()}`, count < 5 ? `${5 - count} more seal${5 - count === 1 ? '' : 's'} to OBLITERATE!` : 'THRONEXIS UNCHAINED!!', 'gold');
            if (count >= 3 && count < 5 && !s._seal3ResonancePaid) {
                s._seal3ResonancePaid = true;
                this.stats.sealResonances++;
                s.block = (s.block || 0) + 6;
                s.energy = (s.energy || 0) + 1;
                if (s.hero) {
                    s.hero.buffs = s.hero.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    s.hero.buffs.strength = (s.hero.buffs.strength || 0) + 1;
                }
                try { window.FFAttackChoreo?.spawnSpeedlines?.('#ffe46b'); } catch (_) {}
                try { window.G?.refreshVitals?.(); } catch (_) {}
                this.showBanner('👑✨ 3/5 SEAL RESONANCE!!', '+6 Block · +1⚡ · +1 STR — Thronexis stirs!', 'gold', null, 2200);
                window.G?.addLog?.('👑✨ 3/5 SEAL RESONANCE! Thronexis grants +6 Block, +1⚡ & +1 STR!', 'sys');
            }
            if (count === 4 && !s._seal4SurgePaid) {
                s._seal4SurgePaid = true;
                this.stats.seal4Surges++;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                if (Array.isArray(s.deck) && s.deck.length > 0) window.G?.drawCards?.(1);
                try { window.FFAttackChoreo?.spawnHeavyFlash?.('#ffe46b'); } catch (_) {}
                try { window.G?.refreshVitals?.(); } catch (_) {}
                this.showBanner('👑⚡ 4/5 ONE SEAL REMAINS!!', '+1 Draw · +1 Limit — Thronexis reaches for the throne!', 'gold', null, 2300);
                window.G?.addLog?.('👑⚡ 4/5 FINAL SEAL SURGE! Drew 1 card & gained +1 Limit Charge!', 'sys');
            }
            this.advanceChain(`Seal ${SEAL_NAMES[idx]}`);
            this.syncBattleHUD();
            if (s._activeField === 'shadow' && typeof window.G?.drawCards === 'function') {
                window.G.drawCards(1);
                window.G?.addLog?.('🌑 Shadow Drain Realm: Seal bonus Draw 1!', 'sys');
            }
            if (count >= 5) {
                return this.triggerThronexisObliteration('FIVE-SEAL RITUAL COMPLETE');
            }
            return true;
        },

        triggerThronexisObliteration(reason = 'FIVE-SEAL RITUAL COMPLETE') {
            const s = this.ensureState();
            if (!s || s._thronexisFired) return false;
            s._thronexisFired = true;
            this.stats.obliterations++;
            this._playChord([110, 164.81, 220, 329.63, 440, 659.25], 1.15, 0.1);

            const fight = document.getElementById('s-fight') || document.body;
            document.querySelectorAll('#dl-obliterate-cutin, #dl-fusion-cutin, #dl-trap-cutin, #dl-event-banner').forEach(n => n.remove());
            const ov = document.createElement('div');
            ov.id = 'dl-obliterate-cutin';
            ov.className = 'dl-obliterate-cutin';
            ov.innerHTML =
                `<div class="dl-oblit-bg" style="background-image:url('assets/sprites/thronexis_sealed_sovereign.png')"></div>` +
                `<div class="dl-oblit-beam" aria-hidden="true"></div>` +
                `<div class="dl-oblit-seals" aria-hidden="true">${SEAL_ICONS.map(ic => `<span>${ic}</span>`).join('')}</div>` +
                `<div class="dl-oblit-copy">` +
                `<small>✦ ${reason} ✦</small>` +
                `<strong>THRONEXIS AWAKENS</strong>` +
                `<em>SACRED FLUSH OBLITERATION — 9999 DMG!</em>` +
                `</div>`;
            fight.appendChild(ov);
            clearTimeout(this._oblitTimer);
            this._oblitTimer = setTimeout(() => ov.remove(), 3400);

            if (s.enemy) {
                s.enemy.block = 0;
                s.enemy.hp = 0;
                window.G?.spawnFloatingText?.('enemy-box', '9999!! OBLITERATE!', 'ft-damage');
                window.G?.addLog?.('👑💥 THRONEXIS, THE FIVE-SEALED SOVEREIGN deals 9999 UNBLOCKABLE DAMAGE!!', 'dmg');
                window.G?.refreshVitals?.();
                setTimeout(() => {
                    if (window.S?.enemy && window.S.enemy.hp <= 0 && !window.S._finished) {
                        window.G?.enemyDefeated?.();
                    }
                }, 420);
            }
            this.syncBattleHUD();
            return true;
        },

        // ── 2. COMPANION EQUIPS, SEWER REBORN & POLYMERIZATION FLUSH ──
        equipAllies(kind) {
            const s = this.ensureState();
            if (!s) return false;
            this.stats.equipsCast++;
            if (kind === 'metal_claws') {
                const firstTime = !s._allyEquips.metalClaws;
                s._allyEquips.metalClaws = true;
                if (firstTime && typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(s).forEach(c => {
                        const v = PartySurvival.vital(c.id, s);
                        if (v) {
                            v.maxHp += 4;
                            v.hp += 4;
                            c.maxHp = v.maxHp;
                            c.hp = v.hp;
                        }
                    });
                }
                this.showBanner('🔩 METAL CLAWS EQUIPPED!', 'Allies +4 Max HP · +4 End-Turn Slash · +3 Thorn!', 'gold');
                window.G?.addLog?.('🔩 Metal Claws equipped! Living Allies gain +4 Max HP, +4 end-turn claw slash & +3 Thorn!', 'sys');
            } else if (kind === 'porcelain_plate') {
                s._allyEquips.porcelainPlate = true;
                let savedCount = 0;
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(s).forEach(c => {
                        const v = PartySurvival.vital(c.id, s);
                        if (v && v.hp > 0 && (v.hp / Math.max(1, v.maxHp)) <= 0.4) {
                            v.hp = Math.min(v.maxHp, v.hp + 3);
                            c.hp = v.hp;
                            savedCount++;
                        }
                    });
                }
                if (savedCount > 0) {
                    this.stats.emergencyGuards++;
                    s.block = (s.block || 0) + 4;
                    this.showBanner('🛡️ EMERGENCY GUARD!!', `Porcelain Plate saved ${savedCount} endangered all${savedCount === 1 ? 'y' : 'ies'} (+3 HP · +4 Bonus Blk)!`, 'aqua');
                    window.G?.addLog?.(`🛡️ EMERGENCY GUARD! Porcelain Plate braced ${savedCount} endangered ally (+3 HP · +4 Block)!`, 'blk');
                } else {
                    this.showBanner('🛡️ PORCELAIN PLATE EQUIPPED!', 'Allies −35% Incoming DMG · +6 Hero Block!', 'aqua');
                    window.G?.addLog?.('🛡️ Porcelain Plate Mail equipped! Companions take −35% incoming damage!', 'blk');
                }
            } else if (kind === 'golden_plunger') {
                s._allyEquips.goldenPlunger = true;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                this.showBanner('👑 GOLDEN PLUNGER EQUIPPED!', '+5 End-Turn Smash · +1 Limit/turn · 2× Thorn w/ Claws!', 'gold');
                window.G?.addLog?.('👑 Golden Plunger of Legend equipped! +5 end-turn smash, +1 Limit/turn & 2× Thorn!', 'sys');
            }
            try { PartySurvival?.syncUI?.(); } catch (_) {}
            const fullArsenal = !!(s._allyEquips.metalClaws && s._allyEquips.porcelainPlate && s._allyEquips.goldenPlunger);
            if (fullArsenal && !s._royalArsenalAwakened) {
                s._royalArsenalAwakened = true;
                this.stats.royalArsenalAwakenings++;
                s.block = (s.block || 0) + 8;
                s.energy = (s.energy || 0) + 1;
                s.hero.buffs = s.hero.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                s.hero.buffs.strength = (s.hero.buffs.strength || 0) + 1;
                try {
                    window.FFAttackChoreo?.spawnSpeedlines?.('#ffe46b');
                    window.FFAttackChoreo?.spawnHeavyFlash?.('#ffe46b');
                } catch (_) {}
                this.showBanner('👑⚔️ ROYAL ARSENAL RESONANCE (3/3)!!', '+8 Block · +1⚡ · +1 STR — Full Sacred Gear Set!', 'gold', null, 2300);
                window.G?.addLog?.('👑⚔️ ROYAL ARSENAL RESONANCE (3/3)! Claws + Plate + Golden Plunger awakened (+8 Block · +1⚡ · +1 STR)!', 'sys');
                try { window.G?.refreshVitals?.(); } catch (_) {}
                this._playChord([261.63, 329.63, 392, 523.25, 659.25], 0.65, 0.09);
            }
            this.advanceChain(`Equip ${kind}`);
            this.syncBattleHUD();
            this._playChord([329.63, 493.88, 659.25], 0.4, 0.08);
            return true;
        },

        castSewerReborn() {
            const s = this.ensureState();
            if (!s) return false;
            this.stats.rebornsCast++;
            const comps = Array.isArray(s.companions) ? s.companions : [];
            const koAlly = comps.find(c => c && typeof PartySurvival !== 'undefined' && PartySurvival.isKo(c.id, s));

            if (koAlly) {
                const v = PartySurvival.vital(koAlly.id, s);
                if (v) {
                    const revHp = Math.max(1, Math.ceil(v.maxHp * 0.75));
                    v.ko = false;
                    v.hp = revHp;
                    koAlly.ko = false;
                    koAlly.hp = revHp;
                }
                s._shatteredBond = false;
                s._avengerPaid = false;
                s.block = (s.block || 0) + 5;
                s.hero.buffs = s.hero.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                s.hero.buffs.strength = (s.hero.buffs.strength || 0) + 2;
                this.stats.phoenixReborns++;
                if (s.enemy && s.enemy.hp > 0) {
                    s.enemy.hp = Math.max(0, s.enemy.hp - 10);
                    window.G?.spawnFloatingText?.('enemy-box', '✨ -10 PHOENIX REBORN!', 'ft-damage');
                    try {
                        window.FFAttackChoreo?.spawnSpeedlines?.('#ffe46b');
                        window.FFAttackChoreo?.spawnImpactSparks?.(document.getElementById('enemy-sprite-wrap'), '#ffe46b', 10);
                    } catch (_) {}
                }
                this.showBanner(`✨ PHOENIX REBORN · ${koAlly.name.toUpperCase()}!`, 'Revived at 75% HP · +2 STR · +5 Block · 10 Radiant DMG!', 'gold');
                window.G?.addLog?.(`✨ Phoenix Sewer Reborn resurrected ${koAlly.name} at 75% HP, cleared Shattered Bond, +2 STR, +5 Block & 10 Radiant DMG!`, 'heal');
            } else {
                const hurt = comps
                    .map(c => ({ c, v: PartySurvival?.vital?.(c.id, s) }))
                    .filter(x => x.v && !x.v.ko)
                    .sort((a, b) => (a.v.hp / a.v.maxHp) - (b.v.hp / b.v.maxHp))[0];
                if (hurt) {
                    PartySurvival.setAllyHp(hurt.c.id, Math.min(hurt.v.maxHp, hurt.v.hp + 8), s);
                    this.showBanner(`✨ SEWER REBORN · ${hurt.c.name.toUpperCase()}!`, '+8 HP Restored · +6 Block!', 'aqua');
                    window.G?.addLog?.(`✨ Sewer Reborn healed ${hurt.c.name} +8 HP & +6 Block!`, 'heal');
                }
                s.block = (s.block || 0) + 6;
                s._shatteredBond = false;
                s._avengerPaid = false;
            }
            this._playChord([293.66, 440, 587.33], 0.55, 0.08);
            try { PartySurvival?.syncUI?.(); window.G?.refreshVitals?.(); } catch (_) {}
            this.advanceChain('Sewer Reborn');
            this.syncBattleHUD();
            return true;
        },

        // ── 2c. FIELD SPELLS (ROYAL STEAM BATHHOUSE / SHADOW DRAIN REALM) ──
        activateFieldSpell(kind) {
            const s = this.ensureState();
            if (!s || !['bathhouse', 'shadow'].includes(kind)) return false;
            s._activeField = kind;
            this.stats.fieldSpellsCast++;
            if (kind === 'bathhouse') {
                s.block = (s.block || 0) + 3;
                this.showBanner('♨️ FIELD: ROYAL STEAM BATHHOUSE!', 'Hero & Allies +2 HP / +3 Blk turn · Traps +4 DMG!', 'aqua');
                window.G?.addLog?.('♨️ Field Spell active: Royal Steam Bathhouse!', 'blk');
            } else {
                if (s.enemy) {
                    s.enemy.buffs = s.enemy.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    s.enemy.buffs.poison = Math.min(18, (s.enemy.buffs.poison || 0) + 2);
                }
                this.showBanner('🌑 FIELD: SHADOW DRAIN REALM!', '+4 DMG & +2 Poison/turn · Seals Draw +1!', 'violet');
                window.G?.addLog?.('🌑 Field Spell active: Shadow Drain Realm!', 'dmg');
            }
            this._playChord(kind === 'bathhouse' ? [261.63, 392, 523.25] : [146.83, 220, 311.13], 0.55, 0.08);
            this.advanceChain(`Field ${kind}`);
            try { window.FFCombatPolish?.ensureBackdrop?.(); } catch (_) {}
            this.syncBattleHUD();
            return true;
        },

        // ── 2b. FACE-DOWN TRAP CARDS & MILLENNIUM PLUNGER SEARCH ──
        setTrap(kind) {
            const s = this.ensureState();
            if (!s || !['mirror_flush', 'clog_hole', 'solemn_flush'].includes(kind)) return false;
            if (!s._setTraps.includes(kind)) s._setTraps.push(kind);
            this.stats.trapsSet++;
            const lbl = kind === 'mirror_flush' ? 'Mirror Flush Force'
                : kind === 'solemn_flush' ? 'Solemn Flush Judgment'
                : 'Bottomless Drain Hole';
            const fortress = s._setTraps.length >= 2;
            if (fortress) {
                this.stats.trapFortressProcs++;
                s.block = (s.block || 0) + 4;
                this.showBanner('🃏🏰 DOUBLE TRAP FORTRESS!', `${lbl} armed · +4 Bonus Block!`, 'gold');
                window.G?.addLog?.(`🏰 DOUBLE TRAP FORTRESS (${s._setTraps.length} traps armed)! +4 Block!`, 'blk');
            } else {
                this.showBanner('🃏 FACE-DOWN TRAP SET!', `${lbl} awaits enemy triggers!`, 'violet');
                window.G?.addLog?.(`🃏 Set face-down Trap Card: ${lbl}!`, 'sys');
            }
            this._playChord([220, 293.66, 392], 0.28, 0.07);
            this.advanceChain(`Set ${lbl}`);
            this.syncBattleHUD();
            return true;
        },

        playTrapCutIn(artPath, kicker, title, sub, toneClass = '') {
            const fight = document.getElementById('s-fight') || document.body;
            document.querySelectorAll('#dl-trap-cutin').forEach(n => n.remove());
            const cut = document.createElement('div');
            cut.id = 'dl-trap-cutin';
            cut.className = `dl-trap-cutin${toneClass ? ' ' + toneClass : ''}`;
            cut.innerHTML =
                `<div class="dl-trap-bg" style="background-image:url('${artPath}')"></div>` +
                `<div class="dl-trap-copy">` +
                `<small>${kicker}</small>` +
                `<strong>${title}</strong>` +
                `<em>${sub}</em>` +
                `</div>`;
            fight.appendChild(cut);
            this.stats.trapCutinsPlayed++;
            setTimeout(() => cut.remove(), 2200);
            return true;
        },

        triggerTrap(kind) {
            const s = this.ensureState();
            if (!s) return false;
            const idx = s._setTraps.indexOf(kind);
            if (idx === -1) return false;
            s._setTraps.splice(idx, 1);
            this.stats.trapsTriggered++;
            this._playChord([196, 293.66, 440, 587.33], 0.65, 0.09);

            const bathBonus = s._activeField === 'bathhouse' ? 4 : 0;
            if (kind === 'mirror_flush') {
                const dmg = 12 + bathBonus;
                s.block = (s.block || 0) + 12;
                if (s.enemy && s.enemy.hp > 0) {
                    s.enemy.hp = Math.max(0, s.enemy.hp - dmg);
                    window.G?.spawnFloatingText?.('enemy-box', `🪞 -${dmg} MIRROR FLUSH!`, 'ft-damage');
                }
                const wiped = s._enemyMinion ? s._enemyMinion.name : null;
                if (s._enemyMinion) {
                    s._enemyMinion = null;
                    s._enemyMinionSlain = true;
                }
                this.playTrapCutIn(
                    'assets/sprites/trap_mirror_flush_cutin.png',
                    '✦ YOU ACTIVATED MY TRAP CARD!! ✦',
                    'MIRROR FLUSH FORCE',
                    `+12 BLOCK · ${dmg} REFLECT DMG${wiped ? ` · ${wiped.toUpperCase()} WIPED!` : '!'}`,
                    'is-mirror'
                );
                window.G?.addLog?.(`🪞 TRAP FLIPPED: MIRROR FLUSH FORCE! +12 Block, ${dmg} DMG reflected${wiped ? ` & wiped ${wiped}` : ''}!`, 'sys');
            } else if (kind === 'clog_hole') {
                if (s.enemy) {
                    s.enemy.block = Math.max(0, (s.enemy.block || 0) - 10);
                    s.enemy.buffs = s.enemy.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    s.enemy.buffs.vuln = (s.enemy.buffs.vuln || 0) + 2;
                    s.enemy.buffs.poison = Math.min(18, (s.enemy.buffs.poison || 0) + 3);
                }
                if (s._enemyMinion && s._enemyMinion.hp > 0) {
                    s._enemyMinion.hp = Math.max(1, Math.ceil(s._enemyMinion.hp * 0.5));
                }
                this.playTrapCutIn(
                    'assets/sprites/trap_clog_hole_cutin.png',
                    '✦ YOU TRIGGERED MY TRAP HOLE!! ✦',
                    'BOTTOMLESS DRAIN HOLE',
                    '−10 ENEMY BLK · +2 VULN · +3 POISON · MINION HALVED!',
                    'is-clog'
                );
                this.showBanner('🕳️ BOTTOMLESS DRAIN HOLE!!', '−10 Enemy Blk · +2 Vuln · +3 Poison · Minion Halved!', 'violet');
                window.G?.addLog?.('🕳️ TRAP FLIPPED: BOTTOMLESS DRAIN HOLE! Stripped 10 Blk, +2 Vuln, +3 Poison & halved Minion HP!', 'sys');
            } else if (kind === 'solemn_flush') {
                const dmg = 10 + bathBonus;
                if (s.enemy) {
                    s.enemy.block = Math.max(0, (s.enemy.block || 0) - 12);
                    s.enemy.buffs = s.enemy.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    s.enemy.buffs.strength = Math.max(0, (s.enemy.buffs.strength || 0) - 2);
                    s.enemy.hp = Math.max(0, s.enemy.hp - dmg);
                    window.G?.spawnFloatingText?.('enemy-box', `⚖️ -${dmg} JUDGMENT!`, 'ft-damage');
                }
                s.hero.hp = Math.min(s.hero.maxHp || 20, (s.hero.hp || 15) + 4);
                this.playTrapCutIn(
                    'assets/sprites/trap_solemn_flush_cutin.png',
                    '✦ COUNTER-TRAP ACTIVATED!! ✦',
                    'SOLEMN FLUSH JUDGMENT',
                    `BUFF NEGATED · −12 BLK · −2 STR · ${dmg} DMG · +4 HP!`,
                    'is-solemn'
                );
                this.showBanner('⚖️ SOLEMN FLUSH JUDGMENT!!', `BUFF NEGATED · −12 Blk · −2 STR · ${dmg} DMG · +4 HP!`, 'gold');
                window.G?.addLog?.(`⚖️ COUNTER-TRAP: SOLEMN FLUSH JUDGMENT! Negated buff, −12 Blk, −2 STR, ${dmg} DMG & +4 HP!`, 'sys');
            }
            try { window.G?.refreshVitals?.(); } catch (_) {}
            this.bossReact('trap');
            if ((s._duelChain || 0) >= 2 || this.hasUnbrokenBond(s)) {
                this.stats.counterChainProcs++;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                if (kind === 'solemn_flush') s.energy = (s.energy || 0) + 1;
                else s.block = (s.block || 0) + 3;
                window.G?.addLog?.(`⛓️ COUNTER-CHAIN (${kind})! +1 Limit & ${kind === 'solemn_flush' ? '+1⚡' : '+3 Block'}!`, 'sys');
            }
            this.advanceChain(`Trap ${kind}`);
            this.syncBattleHUD();
            return true;
        },

        castSealTutor() {
            const s = this.ensureState();
            if (!s) return false;
            this.stats.sealSearches++;
            const handIds = new Set((s.hand || []).map(c => c?.cid));
            const needed = SEAL_IDS.filter((id, idx) => !s._duelSeals.includes(idx) && !handIds.has(id));
            let found = null;
            let fromPile = null;
            for (const pile of [s.deck, s.discard]) {
                if (!Array.isArray(pile)) continue;
                const pos = pile.findIndex(c => c && needed.includes(c.cid));
                if (pos !== -1) {
                    found = pile.splice(pos, 1)[0];
                    fromPile = pile;
                    break;
                }
            }
            if (found) {
                s.hand.push(found);
                const label = (typeof CARDS !== 'undefined' && CARDS[found.cid]?.name) || found.cid;
                const isDestiny = (s._duelSeals?.length || 0) >= 3;
                if (isDestiny) {
                    this.stats.destinyDraws++;
                    s.block = (s.block || 0) + 4;
                    s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                    try { window.FFAttackChoreo?.spawnSpeedlines?.('#ffe46b'); } catch (_) {}
                    this.showBanner('🔺⚡ MILLENNIUM DESTINY DRAW!!', `Pulled ${label} · +4 Block · +1 Limit!`, 'gold');
                    window.G?.addLog?.(`🔺⚡ MILLENNIUM DESTINY DRAW pulled ${label} into hand (+4 Block · +1 Limit)!`, 'sys');
                } else {
                    this.showBanner('🔺 MILLENNIUM SEARCH!', `Pulled ${label} straight to hand!`, 'gold');
                    window.G?.addLog?.(`🔺 Millennium Plunger Search pulled ${label} directly into your hand!`, 'sys');
                }
                this._playChord([329.63, 440, 587.33], 0.42, 0.08);
                try { window.G?.updateFightUI?.(); } catch (_) {}
                this.advanceChain(isDestiny ? 'Millennium Destiny Draw' : 'Millennium Search');
                this.syncBattleHUD();
                this.checkHandExodia();
                return true;
            }
            s.energy = (s.energy || 0) + 1;
            window.G?.drawCards?.(2);
            this.showBanner('🔺 ALL SEALS FOUND!', 'Bonus: +1⚡ & Draw 2!', 'gold');
            this.syncBattleHUD();
            return false;
        },

        // ── 2d. CENTENNIAL 100/100 SPELLS (POT OF TWO-PLY, MIND DRAIN CONTROL & CARD #100 FINISHER!) ──
        castPotOfTwoPly() {
            const s = this.ensureState();
            if (!s) return { drew: 0, bonusEnergy: 0 };
            this.stats.potsDrawn++;
            window.G?.drawCards?.(2);
            s.stress = Math.max(0, (s.stress || 0) - 1);
            const bonus = !!(s._fusedBeast || (s._setTraps && s._setTraps.length));
            if (bonus) s.energy = (s.energy || 0) + 1;
            const fieldRes = !!s._activeField;
            if (fieldRes) {
                this.stats.fieldPots++;
                s.block = (s.block || 0) + 4;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
            }
            this._playChord([329.63, 440, 523.25, 659.25], 0.42, 0.08);
            this.showBanner(
                fieldRes ? '🏺✨ FIELD POT RESONANCE!' : '🏺 POT OF TWO-PLY!',
                `Draw 2 · −1 Stress${bonus ? ' · +1⚡ BONUS!' : '!'}${fieldRes ? ' · +4 Blk/+1 Lim!' : ''}`,
                'gold'
            );
            window.G?.addLog?.(`🏺 Pot of Two-Ply! Drew 2 cards, −1 Stress${bonus ? ' & +1⚡ bonus' : ''}${fieldRes ? ' + Field Resonance (+4 Blk/+1 Lim)' : ''}!`, 'sys');
            try { window.G?.refreshVitals?.(); } catch (_) {}
            this.advanceChain(fieldRes ? 'Field Pot Resonance' : 'Pot of Two-Ply');
            this.syncBattleHUD();
            return { drew: 2, bonusEnergy: bonus ? 1 : 0, fieldResonance: fieldRes };
        },

        castMindDrainControl() {
            const s = this.ensureState();
            if (!s) return { hijacked: false, stolenBlock: 0 };
            this.stats.mindControls++;
            if (s._enemyMinion && s._enemyMinion.hp > 0) {
                const name = s._enemyMinion.name || 'Sewer Minion';
                const isReborn = /reborn/i.test(name);
                const dmg = Math.max(2, Math.round(s._enemyMinion.hp * 2));
                s._enemyMinion = null;
                s._enemyMinionSlain = true;
                if (s.enemy) {
                    s.enemy.hp = Math.max(0, s.enemy.hp - dmg);
                    window.G?.spawnFloatingText?.('enemy-box', isReborn ? `🧠💀 -${dmg} OVERLOAD!` : `🧠 -${dmg} MIND DRAIN!`, 'ft-damage');
                }
                if (isReborn) {
                    this.stats.rebornHijacks++;
                    s.energy = (s.energy || 0) + 1;
                    s.block = (s.block || 0) + 6;
                    s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                    try { window.FFAttackChoreo?.spawnSpeedlines?.('#ffe46b'); } catch (_) {}
                }
                this._playChord([196, 261.63, 392, 523.25], 0.55, 0.09);
                if (isReborn) {
                    this.showBanner('🧠💀 REBORN HIJACK OVERLOAD!!', `Hijacked ${name} → ${dmg} PIERCE · +1⚡ · +6 Blk · +1 Lim!`, 'gold');
                    window.G?.addLog?.(`🧠💀 REBORN HIJACK OVERLOAD! Hijacked ${name} for ${dmg} piercing DMG, +1⚡, +6 Block & +1 Limit!`, 'dmg');
                } else {
                    this.showBanner('🧠 MIND DRAIN CONTROL!!', `Hijacked ${name} → ${dmg} PIERCE DMG & WIPED!`, 'violet');
                    window.G?.addLog?.(`🧠 Mind Drain Control hijacked ${name} for ${dmg} piercing DMG & wiped it!`, 'dmg');
                }
                try { window.G?.refreshVitals?.(); } catch (_) {}
                this.advanceChain(isReborn ? 'Reborn Hijack Overload' : 'Mind Drain Control');
                this.syncBattleHUD();
                try { this.checkThreePhase(s.enemy); } catch (_) {}
                return { hijacked: true, dmg, minionName: name, rebornOverload: isReborn };
            }
            const steal = Math.min(8, s.enemy?.block || 0);
            if (s.enemy) {
                s.enemy.block = Math.max(0, (s.enemy.block || 0) - steal);
                s.enemy.buffs = s.enemy.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                s.enemy.buffs.weak = (s.enemy.buffs.weak || 0) + 2;
            }
            s.block = (s.block || 0) + 8;
            this._playChord([196, 293.66, 392], 0.4, 0.08);
            this.showBanner('🧠 MIND DRAIN SIPHON!', `Stole ${steal} Blk · +8 Hero Blk · +2 Weak!`, 'violet');
            window.G?.addLog?.(`🧠 Mind Drain Control siphoned ${steal} Block, granted +8 Block & +2 Weak!`, 'blk');
            try { window.G?.refreshVitals?.(); } catch (_) {}
            this.advanceChain('Mind Drain Siphon');
            this.syncBattleHUD();
            return { hijacked: false, stolenBlock: steal };
        },

        calcCentennialFlushBonus(s = window.S) {
            if (!s) return 0;
            const seals = (s._duelSeals?.length || 0) * 6;
            const fused = s._fusedBeast ? 8 : 0;
            const field = s._activeField ? 6 : 0;
            const eq = ((s._allyEquips?.metalClaws ? 5 : 0)
                + (s._allyEquips?.porcelainPlate ? 5 : 0)
                + (s._allyEquips?.goldenPlunger ? 5 : 0));
            return seals + fused + field + eq;
        },

        onCentennialFlushCast(totalDmg, bonus) {
            this.stats.centennialCasts++;
            const s = this.ensureState();
            let effDmg = totalDmg;
            const overchain = !!(s && (s._duelChain || 0) >= 3);
            if (overchain) {
                this.stats.centennialOverchains++;
                if (s.enemy && s.enemy.hp > 0) {
                    const extra = Math.min(10, s.enemy.hp);
                    s.enemy.hp = Math.max(0, s.enemy.hp - extra);
                    effDmg += extra;
                }
                s.block = (s.block || 0) + 6;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                try { window.G?.refreshVitals?.(); } catch (_) {}
            }
            this._playChord([130.81, 196, 261.63, 329.63, 392, 523.25], 0.85, 0.1);
            try {
                window.FFAttackChoreo?.spawnSpeedlines?.(overchain ? '#7cf8ff' : '#ffe46b');
                window.FFAttackChoreo?.spawnHeavyFlash?.('#ffe46b');
                window.FFAttackChoreo?.spawnImpactSparks?.(document.getElementById('enemy-sprite-wrap'), overchain ? '#7cf8ff' : '#ffe46b', overchain ? 14 : 10);
            } catch (_) {}
            this.showBanner(
                overchain ? '💯⛓️ CENTENNIAL OVERCHAIN FINISHER!!' : '💯 CARD #100 · CENTENNIAL FLUSH!!',
                `TOTAL ${effDmg} DMG (+${bonus} DUEL SYNERGY${overchain ? ' · +10 OVERCHAIN · +6 BLK · +1 LIM' : ''})!`,
                'gold',
                null,
                2400
            );
            window.G?.addLog?.(
                `💯 ULTIMATE CENTENNIAL FLUSH (Card #100) deals ${effDmg} DMG (+${bonus} Duel synergy${overchain ? ' · +10 Overchain Finisher · +6 Blk · +1 Limit' : ''})!`,
                'dmg'
            );
            this.advanceChain(overchain ? 'Centennial Overchain Finisher' : 'Card #100 Centennial Flush');
            this.syncBattleHUD();
            return true;
        },

        castPolymerization() {
            const s = this.ensureState();
            if (!s) return false;
            this.stats.fusionsCast++;
            if (s._fusedBeast && !s._fusedBeast.evolved) {
                s._fusedBeast.evolved = true;
                s._fusedBeast.name = '✦ APEX ' + s._fusedBeast.name;
                s._fusedBeast.atk += 4;
                s._fusedBeast.blk += 3;
                s._fusedBeast.maxHp += 10;
                s._fusedBeast.hp += 10;
                s.block = (s.block || 0) + 8;
                this.stats.fusionEvolutions++;
                this._playChord([196, 293.66, 392, 523.25, 659.25], 0.85, 0.09);
                try {
                    window.FFAttackChoreo?.spawnHeavyFlash?.('#ffe46b');
                    window.FFAttackChoreo?.spawnSpeedlines?.('#7cf8ff');
                } catch (_) {}
                const arena = document.querySelector('#s-fight .f-arena');
                if (arena) {
                    document.querySelectorAll('#dl-fusion-cutin').forEach(n => n.remove());
                    const cut = document.createElement('div');
                    cut.id = 'dl-fusion-cutin';
                    cut.className = 'dl-fusion-cutin';
                    const artSrc = s._fusedBeast.sprite || (s._fusedBeast.fusionKey === 'seraph'
                        ? 'assets/sprites/fusion_seraph_hydra_ally.png'
                        : 'assets/sprites/fusion_chimera_ally.png');
                    cut.innerHTML =
                        `<div class="dl-fusion-vortex" aria-hidden="true"></div>` +
                        `<img class="dl-fusion-art" src="${artSrc}" alt="${s._fusedBeast.name}">` +
                        `<div class="dl-fusion-copy"><small>✦ APEX EVOLUTION ✦</small><strong>${s._fusedBeast.name.toUpperCase()}</strong><em>ASCENDED! +${s._fusedBeast.atk} DMG &amp; +${s._fusedBeast.blk} BLK${s._fusedBeast.poison ? ' +1 PSN' : ''} / TURN (+8 BLK!)</em></div>`;
                    arena.appendChild(cut);
                    setTimeout(() => cut.remove(), 2200);
                }
                window.G?.addLog?.(`🌀⚡ APEX FUSION EVOLUTION! ${s._fusedBeast.name} ascended (+4 ATK · +3 BLK · +10 HP · +8 Block)!`, 'sys');
                this.advanceChain('Apex Fusion Evolution');
                this.syncBattleHUD();
                return true;
            }
            const alive = typeof PartySurvival !== 'undefined' ? PartySurvival.livingAllies(s) : [];
            const sumHp = alive.reduce((acc, c) => acc + (PartySurvival.vital(c.id, s)?.hp || 12), 0);
            const names = alive.length >= 2 ? `${alive[0].name} × ${alive[1].name}` : (alive[0] ? `${alive[0].name} × Phantom` : 'Veteran Echo');
            const isArcane = alive.length > 0 && ARCANE_ALLY_IDS.has(alive[0].id);

            s._fusedBeast = isArcane
                ? {
                    fusionKey: 'seraph',
                    name: 'Astral Bidet Seraph-Wolf',
                    sprite: 'assets/sprites/fusion_seraph_hydra_ally.png',
                    materials: names,
                    hp: Math.max(26, sumHp + 10),
                    maxHp: Math.max(26, sumHp + 10),
                    atk: 9,
                    blk: 6,
                    poison: 1
                }
                : {
                    fusionKey: 'chimera',
                    name: 'Cyber-Plunger Chimera',
                    sprite: 'assets/sprites/fusion_chimera_ally.png',
                    materials: names,
                    hp: Math.max(26, sumHp + 10),
                    maxHp: Math.max(26, sumHp + 10),
                    atk: 10,
                    blk: 4,
                    poison: 0
                };
            s.block = (s.block || 0) + 6;
            this._playChord([146.83, 220, 293.66, 369.99, 440], 0.78, 0.09);

            const arena = document.querySelector('#s-fight .f-arena');
            if (arena) {
                document.querySelectorAll('#dl-fusion-cutin').forEach(n => n.remove());
                const cut = document.createElement('div');
                cut.id = 'dl-fusion-cutin';
                cut.className = 'dl-fusion-cutin';
                cut.innerHTML =
                    `<div class="dl-fusion-vortex" aria-hidden="true"></div>` +
                    `<img class="dl-fusion-art" src="${s._fusedBeast.sprite}" alt="${s._fusedBeast.name}">` +
                    `<div class="dl-fusion-copy"><small>✦ POLYMERIZATION FLUSH ✦</small><strong>${s._fusedBeast.name.toUpperCase()}</strong><em>${names} FUSED! +${s._fusedBeast.atk} DMG &amp; +${s._fusedBeast.blk} BLK${s._fusedBeast.poison ? ' +1 PSN' : ''} / TURN</em></div>`;
                arena.appendChild(cut);
                setTimeout(() => cut.remove(), 2200);
            }
            window.G?.addLog?.(`🌀 POLYMERIZATION FLUSH! ${names} fused into ${s._fusedBeast.name.toUpperCase()} (+${s._fusedBeast.atk} DMG & +${s._fusedBeast.blk} Block/turn)!`, 'sys');
            this.bossReact('fusion');
            this.advanceChain('Polymerization Flush');
            this.syncBattleHUD();
            return true;
        },

        // ── 3. ENEMY MINION, SELF-EQUIP, DARK POLYMERIZATION, DARK REBORN & 3-PHASE BOSS ──
        summonEnemyMinion(name = 'Drain Whelp', hp = 24) {
            const s = this.ensureState();
            if (!s || !s.enemy || s.enemy.hp <= 0) return false;
            s._enemyMinion = { name, hp, maxHp: hp, atk: 4 };
            this.stats.minionSummons++;
            this.showBanner(`🐉 ${name.toUpperCase()} SUMMONED!`, `Enemy backup (${hp} HP) — Attacks cleave 50% onto it!`, 'crimson');
            window.G?.addLog?.(`🐉 ${s.enemy.name} summoned a companion minion: ${name} (${hp} HP)!`, 'dmg');
            this._playChord([130.81, 155.56, 196], 0.45, 0.08);
            if (s._setTraps.includes('clog_hole')) this.triggerTrap('clog_hole');
            this.syncBattleHUD();
            return true;
        },

        damageMinion(dmg) {
            const s = this.ensureState();
            const m = s?._enemyMinion;
            if (!m || m.hp <= 0 || dmg <= 0) return 0;
            m.hp = Math.max(0, m.hp - dmg);
            if (m.hp <= 0) {
                s._enemyMinion = null;
                s._enemyMinionSlain = true;
                s.energy = (s.energy || 0) + 1;
                this.stats.minionKills++;
                if (/reborn/i.test(m.name || '')) {
                    this.stats.rebornSlays++;
                    s.atp = (s.atp || 0) + 20;
                    window.G?.drawCards?.(1);
                    this.showBanner(`💀 REBORN SHATTERED!!`, '+1⚡ · +20 ATP · Draw 1 Card!', 'violet');
                    window.G?.addLog?.(`💀 Slain ${m.name} (Reborn Bounty)! +1⚡, +20 ATP & Draw 1!`, 'sys');
                } else {
                    s.atp = (s.atp || 0) + 10;
                    this.showBanner(`💥 ${m.name.toUpperCase()} DEFEATED!`, '+1⚡ Energy & +10 ATP Bonus!', 'gold');
                    window.G?.addLog?.(`💥 Slain ${m.name}! +1 Energy & +10 ATP!`, 'sys');
                }
            }
            this.syncBattleHUD();
            return dmg;
        },

        checkThreePhase(foe = window.S?.enemy, allowPissedMorph = false) {
            const s = this.ensureState();
            if (!s || !foe || foe.hp <= 0 || foe._catacombBoss) return false;
            const ratio = foe.hp / Math.max(1, foe.maxHp || 1);
            const isCustomThreePhase = !!(foe.threePhase || foe.name === HYDRADRAIN_NAME || foe.name === MORVEX_NAME || foe.name === OBELUSK_NAME);

            if (isCustomThreePhase || foe.isBoss) {
                // Phase II at <= 66% HP: only for custom threePhase bosses (Hydradrain / Morvex / Obelusk); let Mega Cat keep its native Regent Phase II!
                if (isCustomThreePhase && !foe.phaseTwo && ratio <= 0.66) {
                    foe.phaseTwo = true;
                    foe.buffs = foe.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    foe.block = (foe.block || 0) + 12;
                    foe.buffs.strength = (foe.buffs.strength || 0) + 2;
                    if (foe.name === HYDRADRAIN_NAME && Array.isArray(foe.phases)) {
                        foe.phases = [
                            { type: 'multi', val: 6, hits: 3, lbl: 'Triple-Headed Flush Breath — 6 × 3', cls: 'int-atk' },
                            { type: 'def', val: 14, lbl: 'Porcelain Hydra Scale — +14 block', cls: 'int-def' },
                            { type: 'weakHit', val: 12, weak: 2, lbl: 'Venom Bidet Fang — 12 + 2 Weak', cls: 'int-atk' }
                        ];
                    } else if (foe.name === MORVEX_NAME && Array.isArray(foe.phases)) {
                        foe.phases = [
                            { type: 'multi', val: 7, hits: 2, lbl: 'Twin Drain Hex — 7 × 2', cls: 'int-atk' },
                            { type: 'def', val: 14, lbl: 'Obsidian Cistern Barrier — +14 block', cls: 'int-def' },
                            { type: 'weakHit', val: 11, weak: 2, lbl: 'Void Plunger Lash — 11 + 2 Weak', cls: 'int-atk' }
                        ];
                    } else if (foe.name === OBELUSK_NAME && Array.isArray(foe.phases)) {
                        foe.phases = [
                            { type: 'multi', val: 8, hits: 2, lbl: 'Double Piston Hammer — 8 × 2', cls: 'int-atk' },
                            { type: 'def', val: 18, lbl: 'Cast-Iron Overplate — +18 block', cls: 'int-def' },
                            { type: 'atk', val: 19, lbl: 'Steam-Core Impact — 19 dmg', cls: 'int-atk' }
                        ];
                    }
                    this.stats.enemyFusions++;
                    s._enemyDarkFused = true;
                    const p2Title = foe.name === MORVEX_NAME ? 'DARK CISTERN POLYMERIZATION!'
                        : foe.name === OBELUSK_NAME ? 'TORMENTOR STEAM OVERDRIVE!'
                        : 'TRIPLE-HEADED POLYMERIZATION!';
                    this.showBanner(`🌀 PHASE II · ${foe.name.toUpperCase()}`, `${p2Title} +12 BLK · +2 STR!`, 'violet', foe.sprite || null, 2400);
                    this.playBossPhase3CutIn(foe, `PHASE II · ${p2Title}`, 2);
                    window.G?.addLog?.(`🌀 ${foe.name} erupts into PHASE II: ${p2Title} (+12 Block, +2 STR!)`, 'dmg');
                    document.getElementById('s-fight')?.classList.add('boss-enraged');
                    this._playChord([110, 146.83, 196, 233.08], 0.72, 0.09);
                    if (s._setTraps.includes('solemn_flush')) this.triggerTrap('solemn_flush');
                    else if (s._setTraps.includes('clog_hole')) this.triggerTrap('clog_hole');
                    try { window.G?.syncEnemyIntent?.(); window.G?.refreshVitals?.(); } catch (_) {}
                    this.syncBattleHUD();
                    return true;
                }
                // Phase III at <= 33% HP: immediate for custom 3-phase bosses; on enemy turn for Mega Cat so player lethal hits never get blocked mid-card!
                if ((isCustomThreePhase || allowPissedMorph) && foe.phaseTwo && !s._enemyPhase3 && ratio <= 0.33) {
                    s._enemyPhase3 = true;
                    foe.phaseThree = true;
                    foe.buffs = foe.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    foe.block = (foe.block || 0) + 14;
                    foe.buffs.strength = (foe.buffs.strength || 0) + 3;
                    s._enemyHasClaws = true;
                    this.stats.phase3Awakenings++;
                    this.stats.enemyEquips++;
                    const minName = foe.name === MORVEX_NAME ? 'Arcane Pipe Gargoyle'
                        : foe.name === OBELUSK_NAME ? 'Cast-Iron Drain Golem'
                        : 'Apex Drain Whelp';
                    this.summonEnemyMinion(minName, 28);
                    const p3Title = foe.name === MORVEX_NAME ? 'PHASE III · FORBIDDEN DRAIN ECLIPSE!'
                        : foe.name === OBELUSK_NAME ? 'PHASE III · FIST OF SACRED PLUMBING!'
                        : 'PHASE III · APEX ABYSSAL REBORN!';
                    this.showBanner(`🔥 ${p3Title}`, 'OBSIDIAN CLAWS +3 STR · +14 BLK · MINION SUMMONED!', 'crimson', foe.sprite || null, 2600);
                    this.playBossPhase3CutIn(foe, p3Title);
                    window.G?.addLog?.(`🔥 ${foe.name} awakens ${p3Title} (+14 Block, +3 STR, Obsidian Claws & Minion!)`, 'dmg');
                    document.getElementById('s-fight')?.classList.add('dl-phase3-stage');
                    this._playChord([82.41, 123.47, 164.81, 207.65, 261.63], 0.95, 0.1);
                    if (s._setTraps.includes('solemn_flush')) this.triggerTrap('solemn_flush');
                    else if (s._setTraps.includes('clog_hole')) this.triggerTrap('clog_hole');
                    try { window.G?.syncEnemyIntent?.(); window.G?.refreshVitals?.(); } catch (_) {}
                    this.syncBattleHUD();
                    return true;
                }
            }

            // Regular monster pissed-off Phase II morph (<= 45% HP) — fires cleanly on enemy turn so player strip math stays deterministic!
            if (allowPissedMorph && !isCustomThreePhase && !foe.isBoss && !foe.isElite && !foe.phaseTwo && !s._enemyPissedMorph && ratio <= 0.45) {
                s._enemyPissedMorph = true;
                foe.phaseTwo = true;
                foe.buffs = foe.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                foe.block = (foe.block || 0) + 6;
                foe.buffs.strength = (foe.buffs.strength || 0) + 2;
                this.stats.pissedMorphs++;
                this.showBanner(`💢 ${foe.name.toUpperCase()} GOT PISSED!`, 'PHASE II MORPH · +6 BLK · +2 STR!', 'crimson');
                window.G?.addLog?.(`💢 ${foe.name} snapped and entered PISSED PHASE II! (+6 Block, +2 STR!)`, 'dmg');
                window.G?.addLog?.(`💢 ${foe.name}: “ENOUGH!! You’re not flushing ME today!”`, 'dmg');
                this.syncBattleHUD();
                return true;
            }
            return false;
        },

        onEnemyTurnTick() {
            const s = this.ensureState();
            const en = s?.enemy;
            if (!s || !en || en.hp <= 0) return;

            // Player side: Field Spells, Metal Claws, Golden Plunger & Fused Chimera auto-assault before enemy acts!
            if (s._activeField === 'bathhouse') {
                this.stats.fieldProcs++;
                s.hero.hp = Math.min(s.hero.maxHp || 20, (s.hero.hp || 15) + 2);
                s.block = (s.block || 0) + 3;
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(s).forEach(c => {
                        const v = PartySurvival.vital(c.id, s);
                        if (v && v.hp < v.maxHp) { v.hp = Math.min(v.maxHp, v.hp + 2); c.hp = v.hp; }
                    });
                }
            } else if (s._activeField === 'shadow' && en.hp > 0) {
                this.stats.fieldProcs++;
                en.hp = Math.max(0, en.hp - 4);
                en.buffs = en.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                en.buffs.poison = Math.min(18, (en.buffs.poison || 0) + 2);
            }
            if (s._allyEquips?.goldenPlunger && typeof PartySurvival !== 'undefined' && en.hp > 0) {
                const cnt = PartySurvival.livingAllies(s).length;
                if (cnt) {
                    const pDmg = cnt * 5;
                    en.hp = Math.max(0, en.hp - pDmg);
                    s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                    window.G?.spawnFloatingText?.('enemy-box', `👑 -${pDmg} PLUNGER`, 'ft-damage');
                }
            }
            if (s._allyEquips?.metalClaws && typeof PartySurvival !== 'undefined') {
                const clawAllies = PartySurvival.livingAllies(s);
                if (clawAllies.length) {
                    const clawDmg = clawAllies.length * 4;
                    en.hp = Math.max(0, en.hp - clawDmg);
                    window.G?.spawnFloatingText?.('enemy-box', `🔩 -${clawDmg} CLAWS`, 'ft-damage');
                    window.G?.addLog?.(`🔩 Metal Claws (${clawAllies.length} allies) slashed for ${clawDmg} DMG!`, 'dmg');
                }
            }
            if (s._fusedBeast && en.hp > 0) {
                const gilded = !!s._allyEquips?.goldenPlunger;
                const fDmg = s._fusedBeast.atk + (gilded ? 4 : 0);
                if (gilded) this.stats.fusionSynergyProcs++;
                en.hp = Math.max(0, en.hp - fDmg);
                s.block = (s.block || 0) + s._fusedBeast.blk;
                if (s._fusedBeast.poison) {
                    en.buffs = en.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    en.buffs.poison = Math.min(18, (en.buffs.poison || 0) + s._fusedBeast.poison);
                }
                window.G?.spawnFloatingText?.('enemy-box', `🌀 -${fDmg}${gilded ? ' 👑FUSION' : ' FUSION'}`, 'ft-damage');
                window.G?.addLog?.(`🌀 ${s._fusedBeast.name} struck for ${fDmg} DMG${gilded ? ' (👑 +4 Plunger Synergy!)' : ''} & granted +${s._fusedBeast.blk} Block${s._fusedBeast.poison ? ' +1 Poison' : ''}!`, 'sys');
                if (s._activeField && en.hp > 0) {
                    this.stats.domainResonances++;
                    if (s._activeField === 'bathhouse') {
                        s.block = (s.block || 0) + 3;
                        if (typeof PartySurvival !== 'undefined') {
                            PartySurvival.livingAllies(s).forEach(c => {
                                const v = PartySurvival.vital(c.id, s);
                                if (v && v.hp < v.maxHp) { v.hp = Math.min(v.maxHp, v.hp + 1); c.hp = v.hp; }
                            });
                        }
                        window.G?.addLog?.('♨️🌀 DOMAIN RESONANCE (Bathhouse × Fusion)! +3 Bonus Block & Allies +1 HP!', 'blk');
                    } else if (s._activeField === 'shadow') {
                        en.hp = Math.max(0, en.hp - 4);
                        en.buffs = en.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                        en.buffs.poison = Math.min(18, (en.buffs.poison || 0) + 1);
                        window.G?.spawnFloatingText?.('enemy-box', '🌑 -4 RESONANCE!', 'ft-damage');
                        window.G?.addLog?.('🌑🌀 DOMAIN RESONANCE (Shadow × Fusion)! +4 Dark Pierce DMG & +1 Poison!', 'dmg');
                    }
                }
                if (s._enemyMinion && s._enemyMinion.hp > 0) {
                    const mName = s._enemyMinion.name || 'Sewer Minion';
                    this.stats.fusionClashes++;
                    this.damageMinion(6);
                    try {
                        const targetEl = document.getElementById('dl-enemy-minion') || document.getElementById('enemy-sprite-wrap');
                        window.FFAttackChoreo?.spawnImpactSparks?.(targetEl, '#7cf8ff', 8);
                    } catch (_) {}
                    window.G?.spawnFloatingText?.('enemy-box', '⚔️ -6 FUSION CLASH!', 'ft-damage');
                    window.G?.addLog?.(`⚔️ FUSION CLASH! ${s._fusedBeast.name} hammered ${mName} for 6 bonus clash DMG!`, 'dmg');
                }
                const eqCnt = (s._allyEquips?.metalClaws ? 1 : 0) + (s._allyEquips?.porcelainPlate ? 1 : 0) + (s._allyEquips?.goldenPlunger ? 1 : 0);
                if (s._activeField && eqCnt >= 2 && en.hp > 0) {
                    this.stats.tripleSynergies++;
                    en.hp = Math.max(0, en.hp - 5);
                    s.block = (s.block || 0) + 3;
                    s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                    window.G?.spawnFloatingText?.('enemy-box', '💎 -5 TRIPLE SYNERGY!', 'ft-damage');
                    window.G?.addLog?.('👑💎 TRIPLE SYNERGY OVERDRIVE (Field × Fusion × 2+ Equips)! +5 Pierce DMG · +3 Block · +1 Limit!', 'dmg');
                }
            }
            if (s._setTraps.includes('mirror_flush') && en.hp > 0) {
                this.triggerTrap('mirror_flush');
            }
            if (this.hasUnbrokenBond(s)) {
                this.stats.unbrokenBonds++;
                s.block = (s.block || 0) + 2;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                window.G?.addLog?.('🤝 UNBROKEN BOND AURA! All allies healthy (≥50% HP) → +2 Block & +1 Limit!', 'blk');
                if (s._allyEquips?.porcelainPlate && en.hp > 0) {
                    this.stats.aegisReflections++;
                    en.hp = Math.max(0, en.hp - 5);
                    s.block = (s.block || 0) + 3;
                    window.G?.spawnFloatingText?.('enemy-box', '🛡️ -5 AEGIS BOND!', 'ft-damage');
                    window.G?.addLog?.('🛡️✨ AEGIS BOND REFLECT (Porcelain Plate × Unbroken Bond)! 5 radiant counter DMG & +3 Block!', 'dmg');
                }
            }
            if (s.hero && s.hero.hp > 0 && (s.hero.hp / Math.max(1, s.hero.maxHp || 20)) <= 0.35 && !s._dlComebackPaid) {
                s._dlComebackPaid = true;
                this.stats.comebackSurges++;
                s.block = (s.block || 0) + 6;
                s.energy = (s.energy || 0) + 1;
                s.pounceCharge = Math.min(4, (s.pounceCharge || 0) + 1);
                try { window.FFAttackChoreo?.spawnSpeedlines?.('#ffe46b'); } catch (_) {}
                this.showBanner('🔥⚡ DUELIST COMEBACK SURGE!!', '≤35% HP! +6 Block · +1⚡ · +1 Limit — Heart of the Plunger!', 'gold', null, 2200);
                window.G?.addLog?.('🔥⚡ DUELIST COMEBACK SURGE! Hero rallied at ≤35% HP (+6 Block · +1⚡ · +1 Limit)!', 'blk');
            }
            if (s._shatteredBond && !s._avengerPaid && s.hero && s.hero.hp > 0) {
                s._avengerPaid = true;
                this.stats.avengerResolves++;
                s.energy = (s.energy || 0) + 1;
                s.hero.buffs = s.hero.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                s.hero.buffs.strength = (s.hero.buffs.strength || 0) + 1;
                try { window.FFAttackChoreo?.spawnSpeedlines?.('#ff5f7e'); } catch (_) {}
                this.showBanner("💔⚡ AVENGER'S RESOLVE!!", 'Fallen ally fuels your fury! +1⚡ · +1 STR!', 'crimson', null, 2200);
                window.G?.addLog?.("💔⚡ AVENGER'S RESOLVE! Shattered Bond fuels the Hero (+1⚡ · +1 STR)!", 'dmg');
            }
            s._duelChain = 0;
            s._duelChain3Paid = false;
            s._duelChain4Paid = false;
            s._duelChain5Paid = false;
            if (en.hp <= 0) {
                window.G?.enemyDefeated?.();
                return;
            }

            // Enemy surprises: Minion Summon / Dark Polymerization / Dark Reborn / Rusted Claws
            if (s._enemyMinion && s._enemyMinion.hp > 0) {
                const m = s._enemyMinion;
                if (en.hp <= en.maxHp * 0.65 && !s._enemyDarkFused && (en.isElite || en.isBoss || en.threePhase)) {
                    s._enemyDarkFused = true;
                    en.block = (en.block || 0) + 10;
                    en.buffs = en.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                    en.buffs.strength = (en.buffs.strength || 0) + 2;
                    en.hp = Math.min(en.maxHp, en.hp + Math.round(m.hp * 0.5));
                    s._enemyMinion = null;
                    this.stats.enemyFusions++;
                    this.showBanner('🟣 DARK POLYMERIZATION!', `${en.name} fused with ${m.name}! +10 BLK · +2 STR!`, 'violet');
                    window.G?.addLog?.(`🟣 ${en.name} executed DARK POLYMERIZATION with ${m.name}!`, 'dmg');
                } else {
                    if (/gargoyle/i.test(m.name || '')) {
                        s.hero.hp = Math.max(1, s.hero.hp - (s.block >= m.atk ? 0 : m.atk - s.block));
                        s.stress = Math.min(15, (s.stress || 0) + 1);
                        window.G?.addLog?.(`🔮 ${m.name} hexes for ${m.atk} DMG & +1 Stress!`, 'dmg');
                    } else if (/golem/i.test(m.name || '')) {
                        const gAtk = Math.max(1, m.atk - 1);
                        s.hero.hp = Math.max(1, s.hero.hp - (s.block >= gAtk ? 0 : gAtk - s.block));
                        en.block = (en.block || 0) + 6;
                        window.G?.addLog?.(`🗿 ${m.name} reinforces ${en.name} (+6 Block) & slams for ${gAtk} DMG!`, 'dmg');
                    } else {
                        s.hero.hp = Math.max(1, s.hero.hp - (s.block >= m.atk ? 0 : m.atk - s.block));
                        en.block = (en.block || 0) + 3;
                        window.G?.addLog?.(`🐉 ${m.name} nibbles for ${m.atk} DMG & bolsters +3 Block!`, 'dmg');
                    }
                }
            } else if (s._enemyMinionSlain && !s._enemyDarkRebornUsed && (en.isElite || en.isBoss || en.threePhase)) {
                s._enemyDarkRebornUsed = true;
                this.stats.enemyReborns++;
                const sig = this.signatureMinionName(en.name);
                this.summonEnemyMinion('Reborn ' + sig, 18);
                this.showBanner('☠️ DARK SEWER REBORN!', `${en.name} resurrected its ${sig}!`, 'violet');
            } else if ((s.turn || 1) >= 2 && !s._enemyMinion && !s._enemyMinionSlain && (en.threePhase || en.isElite || en.isBoss)) {
                this.summonEnemyMinion(this.signatureMinionName(en.name), 22);
            } else if (!s._enemyHasClaws && en.hp <= en.maxHp * 0.75 && (en.isElite || en.isBoss || en.threePhase)) {
                s._enemyHasClaws = true;
                en.buffs = en.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                en.buffs.strength = (en.buffs.strength || 0) + 2;
                this.stats.enemyEquips++;
                this.showBanner('🔩 ENEMY RUSTED CLAWS!', `${en.name} equipped Metal Claws (+2 STR)!`, 'crimson');
                window.G?.addLog?.(`🔩 ${en.name} equipped Rusted Metal Claws (+2 STR)!`, 'dmg');
            }

            this.checkThreePhase(en, true);
            this.syncBattleHUD();
        },

        signatureMinionName(enemyName = '') {
            if (enemyName === MORVEX_NAME) return 'Arcane Pipe Gargoyle';
            if (enemyName === OBELUSK_NAME) return 'Cast-Iron Drain Golem';
            if (enemyName === HYDRADRAIN_NAME) return 'Drain Whelp';
            return 'Pipe Gargoyle';
        },

        minionSpriteFor(name = '') {
            if (/gargoyle/i.test(name)) return 'assets/sprites/enemy_pipe_gargoyle.png';
            if (/golem/i.test(name)) return 'assets/sprites/enemy_drain_golem.png';
            return 'assets/sprites/enemy_sewer_whelp.png';
        },

        minionTraitFor(name = '') {
            if (/gargoyle/i.test(name)) {
                return { icon: '🔮', tag: '+1 STRESS', desc: 'Hexes Hero +1 Stress & deals ATK each turn!' };
            }
            if (/golem/i.test(name)) {
                return { icon: '🗿', tag: '+6 BLK', desc: 'Reinforces Boss +6 Block & slams each turn!' };
            }
            return { icon: '🐉', tag: '+3 BLK', desc: 'Nibbles Hero & bolsters Boss +3 Block each turn!' };
        },

        // ── 4. LIVE BATTLE HUD (5-Seal Tracker, Chimera Guardian, Minion Sprite, Bond/Equip Badges) ──
        syncBattleHUD() {
            const s = this.ensureState();
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena || !s) return;

            // A. 5-Seal Forbidden Sovereign HUD (shows once you hold or play any seal!)
            const hasSealInDeckOrHand = (s._duelSeals.length > 0)
                || [...(s.hand || []), ...(s.deck || []), ...(s.discard || [])].some(c => SEAL_IDS.includes(c?.cid));
            let sealHud = document.getElementById('dl-seal-hud');
            if (hasSealInDeckOrHand) {
                if (!sealHud) {
                    sealHud = document.createElement('div');
                    sealHud.id = 'dl-seal-hud';
                    sealHud.className = 'dl-seal-hud';
                    sealHud.setAttribute('aria-label', 'Thronexis Five-Seal Progress — Click to inspect Grimoire');
                    sealHud.title = 'Click or press [V] to open Live Duel Field Grimoire';
                    sealHud.onclick = () => this.openDuelStatusModal();
                    arena.appendChild(sealHud);
                }
                const handIds = new Set((s.hand || []).map(c => c?.cid));
                const inHandCount = SEAL_IDS.filter((id, i) => !s._duelSeals.includes(i) && handIds.has(id)).length;
                const imminent = (s._duelSeals.length >= 4) || (s._duelSeals.length + inHandCount >= 4);
                sealHud.classList.toggle('is-imminent', imminent);
                sealHud.title = imminent
                    ? 'ONE SEAL AWAY FROM 9999 THRONEXIS OBLITERATION!! Click or press [V] to inspect Grimoire'
                    : 'Click or press [V] to open Live Duel Field Grimoire';
                sealHud.innerHTML = `<span class="dl-seal-lbl">👑 SEALS ${s._duelSeals.length}/5${inHandCount ? ` (+${inHandCount} HAND)` : ''}</span>` +
                    SEAL_ICONS.map((ic, i) => {
                        const played = s._duelSeals.includes(i);
                        const inHand = !played && handIds.has(SEAL_IDS[i]);
                        return `<i class="dl-seal-gem${played ? ' is-lit' : ''}${inHand ? ' is-in-hand' : ''}" title="${SEAL_NAMES[i]}${played ? ' (Played)' : inHand ? ' (In Hand)' : ''}">${ic}</i>`;
                    }).join('');
            } else {
                sealHud?.remove();
            }

            // A2. Yu-Gi-Oh! Chain-Link Combo Badge (stacked cleanly above #dl-seal-hud!)
            let chainEl = document.getElementById('dl-chain-badge');
            if ((s._duelChain || 0) >= 2) {
                if (!chainEl) {
                    chainEl = document.createElement('div');
                    chainEl.id = 'dl-chain-badge';
                    chainEl.className = 'dl-chain-badge';
                    chainEl.title = 'Click or press [V] to open Live Duel Field Grimoire';
                    chainEl.onclick = () => this.openDuelStatusModal();
                    arena.appendChild(chainEl);
                }
                chainEl.classList.toggle('is-overchain', s._duelChain >= 3);
                chainEl.classList.toggle('is-maxchain', s._duelChain >= 4);
                chainEl.classList.toggle('is-sovereign', s._duelChain >= 5);
                chainEl.textContent = `⛓️ CHAIN LINK ${s._duelChain}${s._duelChain >= 5 ? ' · SOVEREIGN!!' : s._duelChain >= 4 ? ' · MAX CHAIN!!' : s._duelChain >= 3 ? ' · OVERCHAIN!' : ' · +4 BLK'}`;
            } else {
                chainEl?.remove();
            }

            // B. Fused Companion Beast Sprite (Interactive — click to inspect!)
            let chimEl = document.getElementById('dl-fusion-beast');
            if (s._fusedBeast) {
                if (!chimEl) {
                    chimEl = document.createElement('button');
                    chimEl.type = 'button';
                    chimEl.id = 'dl-fusion-beast';
                    chimEl.className = 'dl-fusion-beast';
                    chimEl.title = 'Click to inspect your Fused Beast stats & materials!';
                    arena.appendChild(chimEl);
                }
                const fKey = s._fusedBeast.fusionKey === 'seraph' ? 'seraph' : 'chimera';
                chimEl.classList.toggle('is-seraph', fKey === 'seraph');
                chimEl.classList.toggle('is-chimera', fKey === 'chimera');
                chimEl.classList.toggle('is-apex', !!s._fusedBeast.evolved);
                chimEl.onclick = () => {
                    const fb = window.S?._fusedBeast;
                    if (!fb) return;
                    this.showBanner(
                        `🌀 ${fb.name.toUpperCase()}`,
                        `Materials: ${fb.materials} · +${fb.atk} DMG / +${fb.blk} BLK${fb.poison ? ' / +1 PSN' : ''} turn · +8 Card #100 Bonus!`,
                        fb.fusionKey === 'seraph' ? 'aqua' : 'violet'
                    );
                };
                const gilded = !!s._allyEquips?.goldenPlunger;
                const effAtk = s._fusedBeast.atk + (gilded ? 4 : 0);
                chimEl.innerHTML =
                    `<img src="${s._fusedBeast.sprite || 'assets/sprites/fusion_chimera_ally.png'}" alt="${s._fusedBeast.name}">` +
                    `<span class="dl-unit-plate is-ally">🌀 ${s._fusedBeast.name}${gilded ? ' 👑' : ''}<br><small>+${effAtk} DMG · +${s._fusedBeast.blk} BLK${s._fusedBeast.poison ? ' · +1 PSN' : ''}</small></span>`;
            } else {
                chimEl?.remove();
            }

            // B2. Face-Down Trap Card Slot
            let trapEl = document.getElementById('dl-trap-slot');
            if (s._setTraps.length > 0) {
                if (!trapEl) {
                    trapEl = document.createElement('div');
                    trapEl.id = 'dl-trap-slot';
                    trapEl.className = 'dl-trap-slot';
                    trapEl.title = 'Face-down Trap Card armed — click to inspect Live Duel Field Grimoire!';
                    trapEl.onclick = () => this.openDuelStatusModal();
                    arena.appendChild(trapEl);
                }
                trapEl.classList.toggle('is-fortress', s._setTraps.length >= 2);
                trapEl.innerHTML = `<span>🃏 TRAP SET ×${s._setTraps.length}${s._setTraps.length >= 2 ? ' 🏰' : ''}</span><small>${s._setTraps.map(k => k === 'mirror_flush' ? 'Mirror Flush' : k === 'solemn_flush' ? 'Solemn Flush' : 'Drain Hole').join(' · ')}</small>`;
            } else {
                trapEl?.remove();
            }

            // B2b. Unbroken Bond Aura Badge (all allies >= 50% HP!)
            let bondEl = document.getElementById('dl-bond-badge');
            if (this.hasUnbrokenBond(s)) {
                if (!bondEl) {
                    bondEl = document.createElement('div');
                    bondEl.id = 'dl-bond-badge';
                    bondEl.className = 'dl-bond-badge';
                    bondEl.title = 'Keep all companions ≥50% HP for +2 Block & +1 Limit every turn! Click or press [V] for Grimoire';
                    bondEl.onclick = () => this.openDuelStatusModal();
                    arena.appendChild(bondEl);
                }
                bondEl.textContent = '🤝 UNBROKEN BOND · +2 BLK / +1 LIM';
            } else {
                bondEl?.remove();
            }

            // B3. Active Field Spell Pill (clickable -> Grimoire)
            let fieldEl = document.getElementById('dl-field-badge');
            if (s._activeField) {
                if (!fieldEl) {
                    fieldEl = document.createElement('div');
                    fieldEl.id = 'dl-field-badge';
                    fieldEl.className = 'dl-field-badge';
                    fieldEl.title = 'Click to open Live Duel Field Grimoire';
                    fieldEl.onclick = () => this.openDuelStatusModal();
                    arena.appendChild(fieldEl);
                }
                fieldEl.dataset.field = s._activeField;
                fieldEl.textContent = (s._activeField === 'bathhouse'
                    ? '♨️ FIELD: ROYAL BATHHOUSE (+2 HP / +3 Blk / Traps +4)'
                    : '🌑 FIELD: SHADOW DRAIN (+4 DMG / +2 PSN / Seals Draw +1)') + (s._fusedBeast ? ' · 🌀 RESONANCE' : '');
            } else {
                fieldEl?.remove();
            }

            // B4. 3-Boss Duel Gauntlet Badge
            let gauntEl = document.getElementById('dl-gauntlet-badge');
            if (s._duelGauntlet?.active) {
                if (!gauntEl) {
                    gauntEl = document.createElement('div');
                    gauntEl.id = 'dl-gauntlet-badge';
                    gauntEl.className = 'dl-gauntlet-badge';
                    gauntEl.title = 'Click to open Live Duel Field Grimoire';
                    gauntEl.onclick = () => this.openDuelStatusModal();
                    arena.appendChild(gauntEl);
                }
                gauntEl.classList.toggle('is-apex', !!s._duelApexMode);
                const gPips = [1, 2, 3].map(n => n <= s._duelGauntlet.bout ? '●' : '○').join('');
                gauntEl.textContent = `${s._duelApexMode ? '🔥 APEX GAUNTLET' : '🏆 GAUNTLET'} BOUT ${s._duelGauntlet.bout}/${s._duelGauntlet.total} ${gPips}`;
            } else {
                gauntEl?.remove();
            }

            // C. Enemy Companion Minion Sprite (Drain Whelp / Gargoyle / Golem!)
            let minEl = document.getElementById('dl-enemy-minion');
            if (s._enemyMinion && s._enemyMinion.hp > 0) {
                const tr = this.minionTraitFor(s._enemyMinion.name);
                if (!minEl) {
                    minEl = document.createElement('button');
                    minEl.type = 'button';
                    minEl.id = 'dl-enemy-minion';
                    minEl.className = 'dl-enemy-minion';
                    arena.appendChild(minEl);
                }
                minEl.title = `${s._enemyMinion.name} (${s._enemyMinion.hp}/${s._enemyMinion.maxHp} HP) — Attacks cleave 50% onto it · Mind Drain Control = ${Math.max(2, Math.round(s._enemyMinion.hp * 2))} piercing DMG!`;
                minEl.onclick = () => {
                    const mn = window.S?._enemyMinion;
                    if (!mn) return;
                    const t2 = this.minionTraitFor(mn.name);
                    this.showBanner(`${t2.icon} ${mn.name}`, `${mn.hp}/${mn.maxHp} HP · ${t2.desc} · Slay for +1⚡/+10 ATP (Mind Drain = 2× HP!)`, 'crimson');
                };
                const pct = Math.max(0, Math.min(100, Math.round((s._enemyMinion.hp / Math.max(1, s._enemyMinion.maxHp)) * 100)));
                const mSprite = this.minionSpriteFor(s._enemyMinion.name);
                minEl.innerHTML =
                    `<img src="${mSprite}" alt="${s._enemyMinion.name}">` +
                    `<span class="dl-unit-plate is-foe">${s._enemyMinion.name} · ${s._enemyMinion.hp}/${s._enemyMinion.maxHp}<small class="dl-minion-trait">${tr.icon} ${tr.tag}</small><i style="width:${pct}%"></i></span>`;
            } else {
                minEl?.remove();
            }

            // D. Ally Equipment Badges (on sprites) & Low-HP Protect Warning (on Tag-In Chips — 100% unclipped!)
            const fullArsenal = !!(s._allyEquips?.metalClaws && s._allyEquips?.porcelainPlate && s._allyEquips?.goldenPlunger);
            document.querySelectorAll('#battle-party .battle-ally').forEach(el => {
                el.querySelector('.dl-equip-tags')?.remove();
                el.querySelector('.dl-protect-chip')?.remove();
                const allyId = el.dataset.companion || [...el.classList].find(c => c.startsWith('companion-art-'))?.replace('companion-art-', '');
                const v = (typeof PartySurvival !== 'undefined' && allyId) ? PartySurvival.vital(allyId, s) : null;
                const danger = !!(v && !v.ko && v.hp > 0 && (v.hp / Math.max(1, v.maxHp)) <= 0.4);
                el.classList.toggle('dl-ally-danger', danger);
                el.classList.toggle('dl-royal-arsenal', fullArsenal);
                const tags = [];
                if (s._allyEquips?.metalClaws) tags.push('🔩 Claws');
                if (s._allyEquips?.porcelainPlate) tags.push('🛡 Plate');
                if (s._allyEquips?.goldenPlunger) tags.push('👑 Plunger');
                if (tags.length) {
                    const b = document.createElement('span');
                    b.className = 'dl-equip-tags' + (fullArsenal ? ' is-royal' : '');
                    b.textContent = fullArsenal ? '👑 3/3 ARSENAL' : tags.join(' ');
                    el.appendChild(b);
                }
            });
            document.querySelectorAll('#hero-companions .tag-button[data-companion]').forEach(chip => {
                chip.querySelector('.dl-protect-chip')?.remove();
                const allyId = chip.dataset.companion;
                const v = (typeof PartySurvival !== 'undefined' && allyId) ? PartySurvival.vital(allyId, s) : null;
                const danger = !!(v && !v.ko && v.hp > 0 && (v.hp / Math.max(1, v.maxHp)) <= 0.4);
                chip.classList.toggle('dl-chip-danger', danger);
                if (danger) {
                    const warn = document.createElement('span');
                    warn.className = 'dl-protect-chip';
                    warn.textContent = '⚠️ PROTECT!';
                    chip.appendChild(warn);
                }
            });

            const fightEl = document.getElementById('s-fight');
            if (fightEl) {
                fightEl.classList.toggle('dl-shattered-bond', !!s._shatteredBond);
                fightEl.classList.toggle('dl-enemy-claws', !!s._enemyHasClaws);
                fightEl.classList.toggle('dl-phase3-stage', !!s._enemyPhase3);
                fightEl.classList.toggle('dl-field-bathhouse', s._activeField === 'bathhouse');
                fightEl.classList.toggle('dl-field-shadow', s._activeField === 'shadow');
            }

            const ew = document.getElementById('enemy-sprite-wrap');
            const eSpr = document.getElementById('enemy-fight-sprite');
            const customBossArt = s.enemy?.name === HYDRADRAIN_NAME ? 'assets/sprites/boss_hydradrain_3head.png'
                : s.enemy?.name === MORVEX_NAME ? 'assets/sprites/boss_dark_plumber_sorcerer.png'
                : s.enemy?.name === OBELUSK_NAME ? 'assets/sprites/boss_porcelain_titan.png'
                : s.enemy?.name === 'Emperor Clog' ? 'assets/sprites/boss_emperor_clog.png'
                : s.enemy?.name === 'Cryptic Pipe Lich' ? 'assets/sprites/boss_cryptic_pipe_lich.png'
                : null;
            if (eSpr && customBossArt) {
                if (eSpr.innerHTML) eSpr.innerHTML = '';
                eSpr.style.backgroundImage = `url('${customBossArt}')`;
                eSpr.style.backgroundSize = 'contain';
                eSpr.style.backgroundPosition = 'center bottom';
                eSpr.style.backgroundRepeat = 'no-repeat';
                eSpr.classList.add('dl-hydradrain-sprite');
            } else if (eSpr) {
                eSpr.classList.remove('dl-hydradrain-sprite');
            }
            if (ew) {
                ew.classList.toggle('dl-enemy-pissed', !!s._enemyPissedMorph);
                let eTag = document.getElementById('dl-enemy-equip-tag');
                const badges = [];
                let curPhase = 0;
                if (customBossArt) {
                    const isDuelBoss = [HYDRADRAIN_NAME, MORVEX_NAME, OBELUSK_NAME].includes(s.enemy?.name);
                    if (isDuelBoss || s.enemy?.name === 'Emperor Clog') {
                        curPhase = isDuelBoss ? (s._enemyPhase3 ? 3 : (s.enemy?.phaseTwo ? 2 : 1)) : (s.enemy?._catacombPhase || 1);
                        const pips = [1, 2, 3].map(n => n <= curPhase ? '●' : '○').join('');
                        badges.push(`👑 P${curPhase}/3 ${pips}`);
                    } else {
                        badges.push('☠️ FLOOR IV ELITE');
                    }
                }
                if (s._enemyHasClaws) badges.push('🔩 CLAWS');
                if (s._enemyDarkFused) badges.push('🌀 FUSED');
                if (s._enemyPhase3) badges.push('🔥 PHASE III');
                if (badges.length) {
                    if (!eTag) {
                        eTag = document.createElement('span');
                        eTag.id = 'dl-enemy-equip-tag';
                        eTag.className = 'dl-enemy-equip-tag';
                        ew.appendChild(eTag);
                    }
                    if (curPhase) eTag.dataset.phase = String(curPhase);
                    else delete eTag.dataset.phase;
                    eTag.textContent = badges.join(' · ');
                } else {
                    eTag?.remove();
                }
            }
        },

        // ── 5. STARTER DUEL PACK & ONE-CLICK HYDRADRAIN 3-PHASE BOSS DUEL ──
        grantStarterDuelDeck() {
            const s = window.S;
            if (!s || typeof mkInst !== 'function') return 0;
            s.deck = Array.isArray(s.deck) ? s.deck : [];
            let added = 0;
            DUEL_PACK_IDS.forEach(cid => {
                if (typeof CARDS !== 'undefined' && CARDS[cid] && !s.deck.some(c => c.cid === cid)) {
                    s.deck.push(mkInst(cid));
                    added++;
                }
            });
            try { window.G?.popShow && window.G?.updateHouseSidebar?.(); } catch (_) {}
            this.showBanner('👑 19-CARD CENTENNIAL DUEL PACK!', `${added} cards loaded (100/100 Collection Complete)!`, 'gold');
            return added;
        },

        launchHydradrainDuel() {
            const s = window.S;
            if (!s || typeof ENEMIES === 'undefined') return false;
            const hydra = ENEMIES.find(e => e.name === HYDRADRAIN_NAME);
            if (!hydra) return false;
            this.grantStarterDuelDeck();
            if (!Array.isArray(s.companions) || s.companions.length < 2) {
                try { window.G?.quickAutoPrep?.(); } catch (_) {}
            }
            s.mapCurrent = 'n14';
            s._corridorEnemy = hydra;
            s._corridorIsBoss = false;
            s.hand = [];
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            window.G?.startFight?.(false, 'n14');
            this._applyApexBoostIfEnabled();
            setTimeout(() => {
                if (window.S?.enemy?.name === HYDRADRAIN_NAME) {
                    this.summonEnemyMinion('Drain Whelp', 24);
                }
            }, 350);
            return true;
        },

        launchMorvexDuel() {
            const s = window.S;
            if (!s || typeof ENEMIES === 'undefined') return false;
            const morvex = ENEMIES.find(e => e.name === MORVEX_NAME);
            if (!morvex) return false;
            this.grantStarterDuelDeck();
            if (!Array.isArray(s.companions) || s.companions.length < 2) {
                try { window.G?.quickAutoPrep?.(); } catch (_) {}
            }
            s.mapCurrent = 'n14';
            s._corridorEnemy = morvex;
            s._corridorIsBoss = false;
            s.hand = [];
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            window.G?.startFight?.(false, 'n14');
            this._applyApexBoostIfEnabled();
            setTimeout(() => {
                if (window.S?.enemy?.name === MORVEX_NAME) {
                    this.summonEnemyMinion('Arcane Pipe Gargoyle', 24);
                }
            }, 350);
            return true;
        },

        launchObeluskDuel() {
            const s = window.S;
            if (!s || typeof ENEMIES === 'undefined') return false;
            const ob = ENEMIES.find(e => e.name === OBELUSK_NAME);
            if (!ob) return false;
            this.grantStarterDuelDeck();
            if (!Array.isArray(s.companions) || s.companions.length < 2) {
                try { window.G?.quickAutoPrep?.(); } catch (_) {}
            }
            s.mapCurrent = 'n14';
            s._corridorEnemy = ob;
            s._corridorIsBoss = false;
            s.hand = [];
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            window.G?.startFight?.(false, 'n14');
            this._applyApexBoostIfEnabled();
            setTimeout(() => {
                if (window.S?.enemy?.name === OBELUSK_NAME) {
                    this.summonEnemyMinion('Cast-Iron Drain Golem', 26);
                }
            }, 350);
            return true;
        },

        launchEmperorClogDuel() {
            const s = window.S;
            if (!s || typeof Catacombs === 'undefined' || typeof Catacombs.launchStage !== 'function') return false;
            this.grantStarterDuelDeck();
            if (!Array.isArray(s.companions) || s.companions.length < 2) {
                try { window.G?.quickAutoPrep?.(); } catch (_) {}
            }
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            const ok = !!Catacombs.launchStage(3);
            if (ok) this.syncBattleHUD();
            return ok;
        },

        awardPerfectBondIfEarned() {
            const s = window.S;
            if (!s || s._dlPerfectAwarded || s._shatteredBond) return false;
            const enName = s.enemy?.name || '';
            if (![HYDRADRAIN_NAME, MORVEX_NAME, OBELUSK_NAME].includes(enName)) return false;
            const living = typeof PartySurvival !== 'undefined' ? PartySurvival.livingAllies(s).length : 0;
            if (living < 1) return false;
            s._dlPerfectAwarded = true;
            this.stats.perfectBondWins++;
            s.atp = (s.atp || 0) + 40;
            s._royalSealsEarned = (s._royalSealsEarned || 0) + 1;
            window.G?.addLog?.(`🤝 PERFECT BOND VICTORY! Kept every ally alive vs ${enName}! (+40 ATP · +1 Seal)`, 'sys');
            this.showBanner('🤝 PERFECT BOND VICTORY!', '+40 ATP · +1 Royal Seal (Zero Ally KOs)!', 'gold', null, 2400);
            return true;
        },

        toggleApexMode() {
            const s = window.S;
            if (!s) return false;
            s._duelApexMode = !s._duelApexMode;
            return s._duelApexMode;
        },

        _applyApexBoostIfEnabled() {
            const s = window.S;
            const en = s?.enemy;
            if (!s?._duelApexMode || !en) return false;
            en.maxHp = Math.round((en.maxHp || 160) * 1.25);
            en.hp = en.maxHp;
            en.block = (en.block || 0) + 10;
            en.buffs = en.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
            en.buffs.strength = (en.buffs.strength || 0) + 1;
            window.G?.addLog?.(`🔥 APEX DUELIST MODE: ${en.name} empowered (+25% HP, +10 Blk, +1 STR)!`, 'dmg');
            try { window.G?.refreshVitals?.(); } catch (_) {}
            return true;
        },

        loadDuelPreset(presetKey) {
            const s = window.S;
            const preset = DUEL_PRESETS[presetKey];
            if (!s || !preset || typeof mkInst !== 'function') return null;
            s.deck = Array.isArray(s.deck) ? s.deck : [];
            let added = 0;
            preset.cards.forEach(cid => {
                if (typeof CARDS !== 'undefined' && CARDS[cid] && !s.deck.some(c => c.cid === cid)) {
                    s.deck.push(mkInst(cid));
                    added++;
                }
            });
            this.stats.presetsLoaded++;
            try { window.G?.updateHouseSidebar?.(); } catch (_) {}
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            this.showBanner(`${preset.icon} PRESET: ${preset.name.toUpperCase()}!`, `Loaded ${added} cards into your deck!`, 'gold');
            return { key: presetKey, added, totalPresetCards: preset.cards.length };
        },

        launchDuelGauntlet() {
            const s = window.S;
            if (!s) return false;
            this.stats.gauntletsStarted++;
            this._launchingGauntletBout = true;
            s._duelGauntlet = { active: true, bout: 1, total: GAUNTLET_ORDER.length };
            const ok = this.launchHydradrainDuel();
            this._launchingGauntletBout = false;
            if (!ok) return false;
            s._duelGauntlet = { active: true, bout: 1, total: GAUNTLET_ORDER.length };
            this.syncBattleHUD();
            this.showBanner('🏆 3-BOSS DUEL GAUNTLET — BOUT 1/3!', 'Hydradrain → Morvex → Obelusk!', 'gold', null, 2200);
            return true;
        },

        nextGauntletBout() {
            const s = window.S;
            const g = s?._duelGauntlet;
            if (!s || !g || !g.active) return false;
            this.stats.gauntletBoutsCleared++;
            s.atp = (s.atp || 0) + 50;
            if (g.bout >= g.total) {
                g.active = false;
                this.stats.gauntletsCompleted++;
                const isApex = !!s._duelApexMode;
                if (isApex) {
                    this.stats.apexWins++;
                    s.atp = (s.atp || 0) + 300;
                    s._royalSealsEarned = (s._royalSealsEarned || 0) + 4;
                    this.showBanner('👑🔥 APEX DUELIST GRAND CHAMPION!!', '3/3 APEX GAUNTLET · +300 ATP · +4 SEALS!', 'gold', null, 2800);
                    window.G?.addLog?.('👑🔥 APEX DUELIST GRAND CHAMPION! Cleared the 3-Boss Apex Gauntlet (+300 ATP · +4 Seals)!', 'sys');
                } else {
                    s.atp = (s.atp || 0) + 150;
                    s._royalSealsEarned = (s._royalSealsEarned || 0) + 2;
                    this.showBanner('👑 SACRED DUELIST GRAND CHAMPION!!', '3/3 GAUNTLET CLEARED · +150 ATP · +2 SEALS!', 'gold', null, 2800);
                    window.G?.addLog?.('👑 SACRED DUELIST GRAND CHAMPION! Cleared the 3-Boss Duel Gauntlet (+150 ATP · +2 Seals)!', 'sys');
                }
                this.syncBattleHUD();
                return { completed: true, bout: g.total, apex: isApex };
            }
            const nextBout = g.bout + 1;
            s.hero.hp = Math.min(s.hero.maxHp || 20, (s.hero.hp || 15) + 8);
            s._shatteredBond = false;
            if (typeof PartySurvival !== 'undefined' && Array.isArray(s.companions)) {
                s.companions.forEach(c => {
                    const v = PartySurvival.vital(c.id, s);
                    if (v && v.ko) {
                        v.ko = false;
                        v.hp = Math.max(1, Math.ceil(v.maxHp * 0.5));
                        c.ko = false;
                        c.hp = v.hp;
                    }
                });
            }
            this._launchingGauntletBout = true;
            const ok = nextBout === 2 ? this.launchMorvexDuel() : this.launchObeluskDuel();
            this._launchingGauntletBout = false;
            if (!ok) return false;
            s._duelGauntlet = { active: true, bout: nextBout, total: GAUNTLET_ORDER.length };
            this.syncBattleHUD();
            this.showBanner(`🏆 GAUNTLET BOUT ${nextBout}/${GAUNTLET_ORDER.length}!`, `${GAUNTLET_ORDER[nextBout - 1]} awaits! (+8 HP · +50 ATP)`, 'gold', null, 2200);
            return { completed: false, bout: nextBout };
        },

        openDuelHub() {
            if (typeof window.G?.popShow !== 'function') return false;
            const sum = this.summary();
            const rank = this.duelistRank();
            window.G.popShow(
                '👑 Duel of the Sacred Sewer — Legendary Expansion',
                `<div class="dl-hub-modal">` +
                `<div style="margin-bottom:6px;display:flex;flex-wrap:wrap;gap:6px"><span class="dl-centennial-badge">💯 100/100 UNIQUE CARDS</span><span class="dl-jubilee-badge is-gold50">👑 50/50 GOLDEN JUBILEE</span><span class="dl-rank-badge" title="Live Duelist Mastery Rank (${rank.score} pts)">${rank.title}</span></div>` +
                `<p><strong>Five-Seal Forbidden Sovereign (Thronexis):</strong> Assemble all 5 <b>seal_*</b> cards in hand OR play them across the duel to trigger <b>9999 UNBLOCKABLE OBLITERATION!</b></p>` +
                `<p><strong>Field Spells, Traps, Equips &amp; Dual Fusions:</strong> Cast <b>Royal Steam Bathhouse</b> / <b>Shadow Drain Realm</b>, <b>Pot of Two-Ply</b>, <b>Mind Drain Control</b> &amp; <b>Card #100 Ultimate Centennial Flush</b>, arm <b>Golden Plunger</b>, <b>Metal Claws</b> &amp; <b>Porcelain Plate</b>, and set <b>Mirror Flush Force</b>, <b>Bottomless Drain Hole</b> &amp; <b>Solemn Flush Judgment</b>!</p>` +
                `<p style="opacity:.82">Seals: <b>${sum.sealsCount}/5</b> · Field: <b>${sum.activeField || 'None'}</b> · Traps: ${sum.stats.trapsTriggered} · Trap Cut-Ins: ${sum.stats.trapCutinsPlayed} · Max Chains: ${sum.stats.maxChainsFired} · Obliterations: ${sum.stats.obliterations} · Fusions: ${sum.stats.fusionsCast} · Perfect Bonds: ${sum.stats.perfectBondWins} · Apex Wins: ${sum.stats.apexWins}</p>` +
                `<div class="dl-trophy-row" aria-label="Duelist Mastery Trophies">` +
                `<span class="dl-trophy-chip${sum.stats.obliterations > 0 ? ' is-earned' : ''}">👑 Exodia Sovereign</span>` +
                `<span class="dl-trophy-chip${sum.stats.fusionsCast > 0 ? ' is-earned' : ''}">🌀 Fusion Alchemist</span>` +
                `<span class="dl-trophy-chip${sum.stats.trapsTriggered >= 3 ? ' is-earned' : ''}">🪞 Trap Master</span>` +
                `<span class="dl-trophy-chip${sum.stats.gauntletsCompleted > 0 ? ' is-earned' : ''}">🏆 Gauntlet Champion</span>` +
                `<span class="dl-trophy-chip${sum.stats.royalArsenalAwakenings > 0 ? ' is-earned' : ''}">⚔️ Royal Arsenal</span>` +
                `<span class="dl-trophy-chip${sum.stats.plateSaves > 0 ? ' is-earned' : ''}">🛡️ Plate Guardian</span>` +
                `<span class="dl-trophy-chip${sum.stats.unbrokenBonds > 0 ? ' is-earned' : ''}">🤝 Unbroken Bond</span>` +
                `<span class="dl-trophy-chip${sum.stats.fusionSaves > 0 ? ' is-earned' : ''}">🌀 Fusion Guardian</span>` +
                `<span class="dl-trophy-chip${sum.stats.sealResonances > 0 ? ' is-earned' : ''}">👑 Seal Resonator</span>` +
                `<span class="dl-trophy-chip${(sum.stats.phoenixReborns > 0 || sum.stats.fusionEvolutions > 0 || sum.stats.fusionClashes > 0) ? ' is-earned' : ''}">🔥 Phoenix Duelist</span>` +
                `</div>` +
                `<div class="dl-hub-actions">` +
                `<button type="button" class="dl-hub-btn is-gold" onclick="DuelLegends.grantStarterDuelDeck();document.getElementById('game-popover')?.hidePopover?.();">👑 Load 19-Card Centennial Pack</button>` +
                `<button type="button" class="dl-hub-btn is-boss" onclick="DuelLegends.launchHydradrainDuel();">🐉 Hydradrain (3-Phase)</button>` +
                `<button type="button" class="dl-hub-btn is-morvex" onclick="DuelLegends.launchMorvexDuel();">🔮 Morvex (3-Phase)</button>` +
                `<button type="button" class="dl-hub-btn is-obelusk" onclick="DuelLegends.launchObeluskDuel();">🗿 Obelusk (3-Phase)</button>` +
                `<button type="button" class="dl-hub-btn is-gauntlet" onclick="DuelLegends.launchDuelGauntlet();">🏆 3-Boss Gauntlet</button>` +
                `</div>` +
                `<div class="dl-preset-lbl">⚡ Instant Duelist Presets</div>` +
                `<div class="dl-preset-row">` +
                `<button type="button" class="dl-preset-btn" onclick="DuelLegends.loadDuelPreset('exodia_turbo');">👑 Exodia Turbo</button>` +
                `<button type="button" class="dl-preset-btn" onclick="DuelLegends.loadDuelPreset('fusion_beatdown');">🌀 Fusion Beatdown</button>` +
                `<button type="button" class="dl-preset-btn" onclick="DuelLegends.loadDuelPreset('trap_control');">🪞 Trap Control</button>` +
                `<button type="button" class="dl-preset-btn is-combos" onclick="DuelLegends.openDuelCombosGuide();">📖 Duelist Combos</button>` +
                `<button type="button" class="dl-preset-btn is-combos is-bestiary" onclick="DuelLegends.openDuelBestiary();">🐉 3-Boss Bestiary</button>` +
                `<button type="button" class="dl-preset-btn is-combos is-codex" onclick="DuelLegends.openDuelCodex();">🃏 19-Card Codex</button>` +
                `<button type="button" class="dl-preset-btn is-apex-toggle${window.S?._duelApexMode ? ' is-apex-on' : ''}" onclick="DuelLegends.toggleApexMode();DuelLegends.openDuelHub();">${window.S?._duelApexMode ? '🔥 Apex: ON (+25% HP · 2× Loot)' : '🔥 Apex Mode: OFF'}</button>` +
                `</div></div>`,
                null,
                'Close'
            );
            return true;
        },

        installHooks() {
            if (this._hooked) return;
            this._hooked = true;
            if (!this._keyBound) {
                this._keyBound = true;
                document.addEventListener('keydown', (e) => {
                    if (e.key !== 'v' && e.key !== 'V') return;
                    if (e.ctrlKey || e.metaKey || e.altKey) return;
                    const tag = (e.target?.tagName || '').toLowerCase();
                    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
                    if (!document.getElementById('s-fight')?.classList.contains('active')) return;
                    if (document.getElementById('game-popover')?.matches?.(':popover-open')) return;
                    this.openDuelStatusModal();
                });
            }

            if (window.G && typeof window.G === 'object') {
                const origStart = window.G.startFight;
                if (typeof origStart === 'function') {
                    window.G.startFight = function (...args) {
                        const res = origStart.apply(this, args);
                        try {
                            DuelLegends.resetFightState();
                            DuelLegends.checkHandExodia();
                        } catch (_) {}
                        return res;
                    };
                }

                const origDraw = window.G.drawCards;
                if (typeof origDraw === 'function') {
                    window.G.drawCards = function (...args) {
                        const res = origDraw.apply(this, args);
                        try {
                            DuelLegends.syncBattleHUD();
                            DuelLegends.checkHandExodia();
                        } catch (_) {}
                        return res;
                    };
                }

                const origUI = window.G.updateFightUI;
                if (typeof origUI === 'function') {
                    window.G.updateFightUI = function (...args) {
                        const res = origUI.apply(this, args);
                        try {
                            DuelLegends.syncBattleHUD();
                            DuelLegends.checkHandExodia();
                        } catch (_) {}
                        return res;
                    };
                }

                const origPhase = window.G.checkBossPhaseTransition;
                if (typeof origPhase === 'function') {
                    window.G.checkBossPhaseTransition = function (...args) {
                        try {
                            if (DuelLegends.checkThreePhase(window.S?.enemy)) return true;
                        } catch (_) {}
                        return origPhase.apply(this, args);
                    };
                }

                const origDeal = window.G.dealDmg;
                if (typeof origDeal === 'function') {
                    window.G.dealDmg = function (amt, ...rest) {
                        const res = origDeal.call(this, amt, ...rest);
                        try {
                            if (window.S?._enemyMinion && window.S._enemyMinion.hp > 0 && Number(amt) > 0) {
                                DuelLegends.damageMinion(Math.max(1, Math.round(Number(amt) * 0.5)));
                            }
                            DuelLegends.checkThreePhase(window.S?.enemy);
                        } catch (_) {}
                        return res;
                    };
                }

                const origEnd = window.G.endTurn;
                if (typeof origEnd === 'function') {
                    window.G.endTurn = function (...args) {
                        try { DuelLegends.onEnemyTurnTick(); } catch (_) {}
                        return origEnd.apply(this, args);
                    };
                }

                const origDefeated = window.G.enemyDefeated;
                if (typeof origDefeated === 'function') {
                    window.G.enemyDefeated = function (...args) {
                        const res = origDefeated.apply(this, args);
                        try {
                            DuelLegends.awardPerfectBondIfEarned();
                            const g = window.S?._duelGauntlet;
                            if (g?.active) {
                                if (g.bout >= g.total) {
                                    DuelLegends.nextGauntletBout();
                                } else {
                                    setTimeout(() => {
                                        const vo = document.getElementById('victory-overlay');
                                        if (!vo || document.getElementById('dl-next-bout-btn')) return;
                                        const btn = document.createElement('button');
                                        btn.type = 'button';
                                        btn.id = 'dl-next-bout-btn';
                                        btn.className = 'dl-hub-btn is-gauntlet';
                                        btn.style.marginTop = '10px';
                                        btn.textContent = `⚔️ Next Gauntlet Bout (${g.bout + 1}/${g.total})`;
                                        btn.onclick = () => DuelLegends.nextGauntletBout();
                                        vo.appendChild(btn);
                                    }, 180);
                                }
                            }
                        } catch (_) {}
                        return res;
                    };
                }
            }

            // Hook PartySurvival.setAllyHp for Porcelain Plate mitigation, Metal Claws Thorn & Shattered Bond!
            if (typeof window.PartySurvival === 'object' && window.PartySurvival && !window.PartySurvival._dlHooked) {
                window.PartySurvival._dlHooked = true;
                const origSet = window.PartySurvival.setAllyHp;
                window.PartySurvival.setAllyHp = function (allyId, newHp, state = window.S) {
                    const s = state || window.S;
                    const v = this.vital(allyId, s);
                    const prevHp = v ? v.hp : newHp;
                    let adjusted = newHp;
                    let plateSaved = false;
                    let fusionSaved = false;
                    if (s && v && newHp < prevHp && !DuelLegends._rebornLock) {
                        const rawLoss = prevHp - newHp;
                        if (s._allyEquips?.porcelainPlate) {
                            const mitigated = Math.max(1, Math.round(rawLoss * 0.65));
                            adjusted = Math.max(0, prevHp - mitigated);
                            if (newHp <= 0 && adjusted > 0) plateSaved = true;
                        }
                        if (s._fusedBeast && (adjusted <= 0 || (v.maxHp > 0 && (adjusted / v.maxHp) < 0.25))) {
                            const fMit = Math.max(1, Math.round((prevHp - adjusted) * 0.3));
                            adjusted = Math.min(prevHp - 1, Math.max(1, adjusted + fMit));
                            fusionSaved = true;
                        }
                    }
                    const res = origSet.call(this, allyId, adjusted, s);
                    try {
                        if (s && v && adjusted < prevHp) {
                            if (plateSaved) {
                                DuelLegends.stats.plateSaves++;
                                s.block = (s.block || 0) + 2;
                                const allyObj = (s.companions || []).find(c => c && c.id === allyId);
                                const aName = allyObj?.name || 'Companion';
                                try { window.FFAttackChoreo?.spawnImpactSparks?.(document.getElementById('hero-sprite-wrap'), '#9fffe9', 8); } catch (_) {}
                                DuelLegends.showBanner('🛡️ PORCELAIN PLATE SAVE!!', `${aName} survived lethal blow (${adjusted} HP) · +2 Hero Blk!`, 'aqua');
                                window.G?.addLog?.(`🛡️ PORCELAIN PLATE SAVE! ${aName} survived a fatal strike at ${adjusted} HP (+2 Block)!`, 'blk');
                            }
                            if (fusionSaved) {
                                DuelLegends.stats.fusionSaves++;
                                const allyObj = (s.companions || []).find(c => c && c.id === allyId);
                                const aName = allyObj?.name || 'Companion';
                                try { window.FFAttackChoreo?.spawnImpactSparks?.(document.getElementById('hero-sprite-wrap'), '#7cf8ff', 8); } catch (_) {}
                                DuelLegends.showBanner('🌀 FUSION GUARD!!', `${s._fusedBeast.name} shielded ${aName} (${adjusted} HP)!`, 'violet');
                                window.G?.addLog?.(`🌀 FUSION GUARD! ${s._fusedBeast.name} intercepted damage for ${aName} (${adjusted} HP)!`, 'blk');
                            }
                            if (adjusted > 0 && v.maxHp > 0 && (adjusted / v.maxHp) <= 0.4 && (prevHp / v.maxHp) > 0.4) {
                                DuelLegends.bossReact('predator');
                            }
                            if (s._allyEquips?.metalClaws && s.enemy && s.enemy.hp > 0) {
                                const tDmg = s._allyEquips?.goldenPlunger ? 6 : 3;
                                DuelLegends.stats.thornProcs++;
                                s.enemy.hp = Math.max(0, s.enemy.hp - tDmg);
                                window.G?.spawnFloatingText?.('enemy-box', `🔩 -${tDmg} THORN`, 'ft-damage');
                            }
                            if (adjusted <= 0 && prevHp > 0 && !s._shatteredBond) {
                                s._shatteredBond = true;
                                DuelLegends.stats.shatteredBonds++;
                                s.stress = Math.min(15, (s.stress || 0) + 2);
                                if (s.enemy) {
                                    s.enemy.buffs = s.enemy.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
                                    s.enemy.buffs.strength = (s.enemy.buffs.strength || 0) + 2;
                                }
                                DuelLegends.showBanner('💔 SHATTERED BOND!', 'Ally KO! +2 Stress & Enemy +2 STR — Cast Sewer Reborn!', 'crimson');
                                window.G?.addLog?.('💔 SHATTERED BOND! Falling ally enrages the foe (+2 STR) & rattles Hero (+2 Stress)!', 'dmg');
                            }
                        }
                        DuelLegends.syncBattleHUD();
                    } catch (_) {}
                    return res;
                };
            }
        },

        boot() {
            const tryHook = () => {
                if (window.G && typeof window.G.startFight === 'function' && typeof window.PartySurvival !== 'undefined') {
                    this.installHooks();
                } else {
                    setTimeout(tryHook, 120);
                }
            };
            tryHook();
        }
    };

    window.DuelLegends = DuelLegends;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DuelLegends.boot(), { once: true });
    } else {
        DuelLegends.boot();
    }
})();
