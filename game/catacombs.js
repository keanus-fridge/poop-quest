// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXIV)
// FLOOR IV SECRET POST-THRONE BIOME: THE ABYSSAL SEPTIC CATACOMBS
// 2 Floor-4 Abyssal Elites + 3-Phase True Final Superboss: EMPEROR CLOG
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const STAGES = [
        {
            stage: 1,
            tag: 'FLOOR IV · STAGE 1/3 · ABYSSAL CRYPT',
            name: 'Cryptic Pipe Lich',
            thumb: 'assets/sprites/boss_cryptic_pipe_lich.png',
            hpNormal: 185, hpHard: 225,
            sheet: 'assets/sprites/oracle-phase2.webp',
            sheetFrames: 6,
            painted: true,
            isElite: true,
            intro: 'Shattered porcelain glass whispers from the deep septic crypt…',
            banter: 'The throne above was a nursery. Welcome to the real drain.',
            phases: [
                { type: 'atk', val: 15, lbl: 'CRYPTIC SHARD — 15 dmg' },
                { type: 'multi', val: 8, hits: 2, lbl: 'SOUL SIPHON — 8 × 2' },
                { type: 'def', val: 14, lbl: 'MIRROR CRYPT WALL — +14 Block' },
                { type: 'atk', val: 18, weak: 1, lbl: 'ABYSSAL HEX — 18 dmg + Weak' }
            ]
        },
        {
            stage: 2,
            tag: 'FLOOR IV · STAGE 2/3 · SUMP ABYSS',
            name: 'Dread Sump Sovereign',
            hpNormal: 210, hpHard: 255,
            sheet: 'assets/sprites/sump-phase2.webp',
            sheetFrames: 6,
            painted: true,
            isElite: true,
            intro: 'Three hydra heads erupt from boiling obsidian sludge!',
            banter: 'No hero has passed the Sump Gate in ten thousand flushes!',
            phases: [
                { type: 'multi', val: 9, hits: 2, lbl: 'HYDRA FANGS — 9 × 2' },
                { type: 'atk', val: 19, strip: true, lbl: 'ABYSSAL UNDERTOW — Strips Block + 19 dmg' },
                { type: 'def', val: 16, lbl: 'IRON SLUDGE CARAPACE — +16 Block' },
                { type: 'multi', val: 8, hits: 3, lbl: 'TRIPLE SUMP MAELSTROM — 8 × 3' }
            ]
        },
        {
            stage: 3,
            tag: 'FLOOR IV · FINAL SUPERBOSS · 3 PHASES',
            name: 'Emperor Clog',
            thumb: 'assets/sprites/boss_emperor_clog.png',
            hpNormal: 260, hpHard: 320,
            sheet: 'assets/sprites/regent.webp',
            sheetFrames: 4,
            painted: true,
            isBoss: true,
            isElite: true,
            _catacombBoss: true,
            intro: 'THE ETERNAL SOVEREIGN OF THE SEPTIC CATACOMBS AWAKENS!',
            banter: 'You slew my gilded puppet upstairs. Now face the Eternal Clog!',
            phases: [
                { type: 'atk', val: 16, lbl: 'IMPERIAL DECREE — 16 dmg' },
                { type: 'multi', val: 9, hits: 2, lbl: 'OBSIDIAN PLUNGE — 9 × 2' },
                { type: 'def', val: 14, lbl: 'SEPTIC FORTRESS — +14 Block' },
                { type: 'atk', val: 20, weak: 1, lbl: 'SOVEREIGN CRUSH — 20 dmg + Weak' }
            ]
        }
    ];

    const EMPEROR_PHASES = {
        2: {
            title: 'EMPEROR CLOG · MOLTEN IRON USURPER',
            subtitle: 'PHASE II (≤66% HP) · +12 BLOCK · +2 STR · MOLTEN HAMMERS',
            ink: '#ff6e38',
            sheet: 'assets/sprites/suds-phase2.webp',
            sheetFrames: 6,
            block: 12,
            str: 2,
            banter: 'ENOUGH! Behold the Molten Iron Usurper of the Deep Pipes!',
            moves: [
                { type: 'multi', val: 11, hits: 2, lbl: 'MOLTEN TWIN HAMMERS — 11 × 2' },
                { type: 'atk', val: 21, lbl: 'BOILING DRAIN SLAM — 21 dmg' },
                { type: 'def', val: 16, lbl: 'FORGED SLAG BARRIER — +16 Block' },
                { type: 'multi', val: 12, hits: 2, weak: 1, lbl: 'SUPERHEATED FLURRY — 12 × 2 + Weak' }
            ]
        },
        3: {
            title: 'EMPEROR CLOG · ETERNAL ABYSSAL SOVEREIGN',
            subtitle: 'PHASE III (≤33% HP) · +15 BLOCK · +3 STR · POISE RESTORED',
            ink: '#d066ff',
            sheet: 'assets/sprites/hush-phase2.webp',
            sheetFrames: 4,
            block: 15,
            str: 3,
            banter: 'THE ABYSS ITSELF BOWS TO ME! WITNESS ETERNAL OBLITERATION!',
            moves: [
                { type: 'multi', val: 10, hits: 3, lbl: 'ABYSSAL OBLITERATION — 10 × 3' },
                { type: 'atk', val: 25, strip: true, lbl: 'VOID DRAIN CATACLYSM — Strips Block + 25 dmg' },
                { type: 'multi', val: 12, hits: 2, dizzy: 1, lbl: 'SOVEREIGN ECLIPSE — 12 × 2 + Dizzy' },
                { type: 'def', val: 18, lbl: 'ETERNAL OBELISK — +18 Block' }
            ]
        }
    };

    const Catacombs = {
        STAGES,
        EMPEROR_PHASES,
        stats: { runsEntered: 0, phase2Triggers: 0, phase3Triggers: 0, clears: 0 },

        // Unlockable in-run with 3+ Throne Keys OR S / S+ Tactical Rank against The Mega Cat!
        isUnlocked(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return false;
            const keys = typeof Progression !== 'undefined' ? Progression.throneKeys(state) : 0;
            const grade = typeof TacticsHUD !== 'undefined' ? TacticsHUD.stats?.lastGrade : null;
            return keys >= 3 || grade === 'S' || grade === 'S+';
        },

        unlockReason(state = (typeof S !== 'undefined' ? S : null)) {
            const keys = typeof Progression !== 'undefined' ? Progression.throneKeys(state) : 0;
            const grade = typeof TacticsHUD !== 'undefined' ? TacticsHUD.stats?.lastGrade : null;
            if (keys >= 3) return `${keys} Throne Keys Collected`;
            if (grade === 'S' || grade === 'S+') return `${grade} Tactical Rank Achieved`;
            return `Need 3+ Keys (${keys}/3) or S-Rank Mega Cat`;
        },

        // Mount Secret Floor IV Portal button on Result Screen after defeating The Mega Cat
        enhanceResult(btns) {
            if (!btns || typeof S === 'undefined') return;
            btns.querySelector('.cat-portal-btn')?.remove();
            if (S?.result?.mode !== 'boss_win') return;

            if (S._catacombCleared) {
                const badge = document.createElement('div');
                badge.className = 'cat-portal-btn cat-true-crown';
                badge.textContent = '👑 TRUE SOVEREIGN ENDING · EMPEROR CLOG VANQUISHED!';
                btns.prepend(badge);
                return;
            }

            const ok = this.isUnlocked(S);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cat-portal-btn${ok ? ' is-open' : ' is-locked'}`;
            btn.disabled = !ok;
            btn.innerHTML = ok
                ? `☠️ BREACH FLOOR IV · ABYSSAL CATACOMBS <small>3-Stage Secret Gauntlet · 3-Phase Superboss (${this.unlockReason(S)})</small>`
                : `🔒 FLOOR IV · ABYSSAL CATACOMBS SEALED <small>${this.unlockReason(S)}</small>`;
            if (ok) btn.onclick = () => this.openSanctum(1);
            btns.prepend(btn);
        },

        // Open the Floor IV Catacomb Descent Sanctum (Stage 1, 2, or 3)
        openSanctum(stageNum = 1) {
            if (typeof S === 'undefined' || typeof G === 'undefined') return false;
            const stg = STAGES[Math.max(0, Math.min(STAGES.length - 1, stageNum - 1))];
            S._catacombStage = stg.stage;
            S._finished = false;
            if (stg.stage === 1) this.stats.runsEntered++;

            // Between stages (2 & 3), grant a Catacomb Triage Supply Crate so the player can prep!
            let crateNote = 'Your deck, charms, runes, and squad carry directly into the Abyss.';
            if (stg.stage >= 2) {
                const heroHeal = Math.min(8, Math.max(0, S.hero.maxHp - S.hero.hp));
                S.hero.hp += heroHeal;
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.ensure(S);
                    S.supplies.potion = (S.supplies.potion || 0) + 1;
                    S.supplies.aegis = (S.supplies.aegis || 0) + 1;
                    PartySurvival.livingAllies(S).forEach(c => {
                        const v = PartySurvival.vital(c.id, S);
                        if (v && v.hp < v.maxHp) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 6), S);
                    });
                }
                crateNote = `Abyssal Supply Crate claimed: +${heroHeal} Hero HP, Living Allies +6 HP, +1🧪 Gut Potion & +1🛡 Aegis Flask!`;
            }

            const cardsHtml = STAGES.map(st => {
                const done = st.stage < stg.stage;
                const cur = st.stage === stg.stage;
                return `<article class="cat-stage-card${done ? ' is-done' : cur ? ' is-now' : ''}">` +
                    `<small>${st.tag}</small>` +
                    `<strong>${st.thumb ? `<img class="cat-boss-thumb" src="${st.thumb}" alt="${st.name}"> ` : ''}${done ? '✓ ' : cur ? '▶ ' : '🔒 '}${st.name}</strong>` +
                    `<span>${S.difficulty === 'panic' ? st.hpHard : st.hpNormal} HP${st._catacombBoss ? ' · 3 PHASES' : ' · ELITE'}</span>` +
                    `</article>`;
            }).join('');

            G.popShow('☠️ FLOOR IV · THE ABYSSAL SEPTIC CATACOMBS',
                `<section class="cat-sanctum">` +
                `<p class="cat-intro">${crateNote}</p>` +
                `<div class="cat-stages">${cardsHtml}</div>` +
                `<div class="cat-next-box">` +
                `<small>${stg.tag}</small><strong>${stg.name}</strong><em>“${stg.banter}”</em>` +
                `<button type="button" class="cat-launch-btn" onclick="Catacombs.launchStage(${stg.stage})">⚔️ ENTER STAGE ${stg.stage}/3 · ${stg.name.toUpperCase()} →</button>` +
                `</div></section>`, null, 'Retreat');
            SFX.play?.('click');
            return true;
        },

        // Launch a Floor IV Catacomb battle directly with full squad, deck, runes & charms!
        launchStage(stageNum = 1) {
            const stg = STAGES[Math.max(0, Math.min(STAGES.length - 1, stageNum - 1))];
            document.getElementById('game-popover')?.hidePopover?.();
            S._catacombStage = stg.stage;
            S._finished = false;
            S._rewardVictoryOpenedForFight = false;

            // Reshuffle full deck cleanly before each Floor IV stage
            S.deck.push(...(S.hand || []), ...(S.discard || []));
            S.hand = [];
            S.discard = [];
            G.shuffle?.(S.deck);

            const hp = S.difficulty === 'panic' ? stg.hpHard : stg.hpNormal;
            const foe = {
                name: stg.name,
                hp, maxHp: hp, block: 0,
                sheet: stg.sheet,
                sheetFrames: stg.sheetFrames,
                painted: true,
                isElite: true,
                isBoss: !!stg.isBoss,
                _catacombBoss: !!stg._catacombBoss,
                _catacombPhase: 1,
                intro: stg.intro,
                phaseIdx: 0,
                phases: stg.phases.map(m => ({ ...m })),
                buffs: { poison: 0, weak: 0, vuln: 0, strength: 0 }
            };

            S._corridorEnemy = foe;
            S.mapCurrent = 'n15';
            G.startFight(false, `catacomb-${stg.stage}`);
            // Enforce exact Floor IV foe stats & boss flag cleanly after startFight
            S.enemy.name = foe.name;
            S.enemy.hp = hp;
            S.enemy.maxHp = hp;
            S.enemy.isBoss = !!stg.isBoss;
            S.enemy._catacombBoss = !!stg._catacombBoss;
            S.enemy._catacombPhase = 1;
            S.enemy.phases = foe.phases;
            S.enemy.sheet = foe.sheet;
            S.enemy.sheetFrames = foe.sheetFrames;

            const fightEl = document.getElementById('s-fight');
            if (fightEl) {
                fightEl.classList.add('catacomb-fight');
                fightEl.dataset.catStage = String(stg.stage);
            }
            const nameEl = document.getElementById('en-name') || document.querySelector('#enemy-box .fbox-name');
            if (nameEl) nameEl.textContent = stg._catacombBoss ? `👑 ${stg.name} · Phase I` : `☠️ ${stg.name}`;
            if (typeof BreakGauge !== 'undefined') BreakGauge.initEnemy(S.enemy);
            G.syncEnemyIntent?.();
            G.updateFightUI?.();
            return true;
        },

        // Check 3-Phase Superboss transitions for Emperor Clog (Phase II @ <=66% HP, Phase III @ <=33% HP!)
        checkSuperbossPhase(enemy) {
            if (!enemy || !enemy._catacombBoss || enemy.hp <= 0) return false;
            const curPhase = enemy._catacombPhase || 1;
            const pct = enemy.hp / Math.max(1, enemy.maxHp);
            let targetPhase = curPhase;
            if (curPhase < 3 && pct <= 0.335) targetPhase = 3;
            else if (curPhase < 2 && pct <= 0.665) targetPhase = 2;
            if (targetPhase === curPhase) return false;

            const cfg = EMPEROR_PHASES[targetPhase];
            enemy._catacombPhase = targetPhase;
            enemy.phaseTwo = true;
            enemy.phaseIdx = 0;
            enemy.phases = cfg.moves.map(m => ({ ...m }));
            enemy.block = (enemy.block || 0) + cfg.block;
            enemy.buffs = enemy.buffs || { poison: 0, weak: 0, vuln: 0, strength: 0 };
            enemy.buffs.strength = (enemy.buffs.strength || 0) + cfg.str;
            enemy.sheet = cfg.sheet;
            enemy.sheetFrames = cfg.sheetFrames;

            if (targetPhase === 2) this.stats.phase2Triggers++;
            if (targetPhase === 3) {
                this.stats.phase3Triggers++;
                // Phase III restores full 6/6 Poise!
                if (typeof BreakGauge !== 'undefined') {
                    enemy._maxPoise = 6;
                    enemy._poise = 6;
                    enemy._staggered = false;
                    BreakGauge.render();
                }
            }

            // Swap live enemy sprite sheet immediately!
            const spr = document.getElementById('enemy-fight-sprite');
            if (spr) {
                spr.style.setProperty('--enemy-sheet-image', `url('${new URL(cfg.sheet, document.baseURI).href}')`);
                spr.classList.toggle('enemy-sheet-four', cfg.sheetFrames === 4);
                spr.classList.add(`cat-emperor-p${targetPhase}`);
            }
            const nameEl = document.getElementById('en-name') || document.querySelector('#enemy-box .fbox-name');
            if (nameEl) nameEl.textContent = `👑 ${cfg.title}`;

            G.addLog?.(`🔥 ${cfg.title}! (+${cfg.block} Block · +${cfg.str} STR!)`, 'dmg');
            if (typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.spawnBurst('enemy', cfg.ink, 42, { power: 1.45, heavy: true, dualSlash: true, slash: true });
                ImpactPhysics.popNumber('enemy', `PHASE ${targetPhase === 3 ? 'III' : 'II'}!!`, 'crit', cfg.ink);
            }
            this._showPhaseCutIn(cfg);
            G.syncEnemyIntent?.();
            try { window.DuelLegends?.syncBattleHUD?.(); } catch (_) {}
            return true;
        },

        _showPhaseCutIn(cfg) {
            if (typeof Director !== 'undefined' && Director.reduced()) return;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return;
            arena.querySelector('.cat-cutin')?.remove();
            const el = document.createElement('div');
            el.className = 'cat-cutin';
            el.setAttribute('aria-hidden', 'true');
            el.style.setProperty('--cat-ink', cfg.ink);
            el.innerHTML = `<small>${cfg.subtitle}</small><strong>${cfg.title}</strong><em>“${cfg.banter}”</em>`;
            arena.append(el);
            setTimeout(() => el.remove(), 2200);
        },

        // Called from G.closeVictory() when clearing a Floor IV stage!
        advanceStage() {
            const cur = S._catacombStage || 0;
            const fightEl = document.getElementById('s-fight');
            fightEl?.classList.remove('catacomb-fight');
            if (cur < 3) {
                this.openSanctum(cur + 1);
                return;
            }
            // Stage 3 Cleared -> TRUE SOVEREIGN ENDING!!
            S._catacombStage = 0;
            S._catacombCleared = true;
            this.stats.clears++;
            if (typeof Progression !== 'undefined') {
                Progression.awardXp(350, 'Floor IV Abyssal Catacombs True Ending', { win: true, boss: 'Emperor Clog' });
            }
            S._royalSealsEarned = (S._royalSealsEarned || 0) + 5;
            G.addLog?.('👑 TRUE ENDING! EMPEROR CLOG VANQUISHED! (+350 Veteran XP · +5 Royal Seals!)', 'heal');
            G.calcResult('boss_win');
        }
    };

    window.Catacombs = Catacombs;
})();
