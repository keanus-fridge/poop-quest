// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXVII)
// IN-RUN COLOSSEUM PORTAL: 15-BOSS TWO-PHASE ENDLESS RUSH!
// All 15 Painted Two-Phase Bosses & Elites · Resupply Crates · Leaderboard
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ROSTER = [
        { name: 'Cat Ninja',              hp: 105, sheet: 'assets/sprites/cat-ninja-phase2.webp',   frames: 6, atk: 11 },
        { name: 'Admiral Quack',          hp: 115, sheet: 'assets/sprites/bath-admiral-phase2.webp',frames: 4, atk: 12 },
        { name: 'Madame Mousse',          hp: 120, sheet: 'assets/sprites/bath-mousse-phase2.webp', frames: 4, atk: 12 },
        { name: 'Count Lintula',          hp: 125, sheet: 'assets/sprites/bath-lint-phase2.webp',   frames: 4, atk: 13 },
        { name: 'Inspector Rinse',        hp: 135, sheet: 'assets/sprites/inspector-phase2.webp',   frames: 6, atk: 13 },
        { name: 'Duchess Downpour',       hp: 140, sheet: 'assets/sprites/duchess-phase2.webp',     frames: 6, atk: 14 },
        { name: 'Porcelain Paladin',      hp: 150, sheet: 'assets/sprites/paladin-phase2.webp',     frames: 6, atk: 14 },
        { name: 'Suds Colossus',          hp: 160, sheet: 'assets/sprites/suds-phase2.webp',        frames: 6, atk: 15 },
        { name: 'Cistern Warden',         hp: 165, sheet: 'assets/sprites/warden-phase2.webp',      frames: 6, atk: 15 },
        { name: 'Mireglass Oracle',       hp: 170, sheet: 'assets/sprites/oracle-phase2.webp',      frames: 6, atk: 16 },
        { name: 'Sump Leviathan',         hp: 180, sheet: 'assets/sprites/sump-phase2.webp',        frames: 6, atk: 16 },
        { name: 'Three-Ply Trickster',    hp: 185, sheet: 'assets/sprites/trickster-phase2.webp',   frames: 4, atk: 17 },
        { name: 'Goldie the Unflushable', hp: 205, sheet: 'assets/sprites/goldie-phase2.webp',      frames: 6, atk: 18 },
        { name: 'The Hush',               hp: 215, sheet: 'assets/sprites/hush-phase2.webp',        frames: 4, atk: 19 },
        { name: 'The Mega Cat',           hp: 245, sheet: 'assets/sprites/regent.webp',             frames: 4, atk: 20, isBoss: true }
    ];

    const BossRush = {
        ROSTER,
        stats: { runs: 0, boutsWon: 0, championships: 0 },

        bestStreak() {
            if (typeof Progression === 'undefined') return 0;
            return Math.max(0, Math.min(15, Number(Progression.read().records?.colosseumBest) || 0));
        },

        _saveBest(n) {
            if (typeof Progression === 'undefined') return;
            const d = Progression.read();
            const prev = Number(d.records?.colosseumBest) || 0;
            if (n > prev) {
                d.records = { ...(d.records || {}), colosseumBest: Math.min(15, n) };
                Progression.write(d);
            }
        },

        // Open the In-Run 15-Boss Colosseum Portal Modal from #s-map
        openPortal() {
            if (typeof S === 'undefined' || typeof G === 'undefined') return false;
            const best = this.bestStreak();
            const cur = S._colosseumBout || 0;
            const nextIdx = Math.min(ROSTER.length - 1, cur);
            const nextFoe = ROSTER[nextIdx];

            const ladderHtml = ROSTER.map((b, i) => {
                const done = i < cur;
                const now = i === cur;
                return `<div class="br-chip${done ? ' is-done' : now ? ' is-now' : ''}"><span>${i + 1}.</span><b>${b.name}</b></div>`;
            }).join('');

            G.popShow('🏛️ In-Run Colosseum · 15-Boss Rush',
                `<section class="br-modal">` +
                `<div class="br-banner">` +
                `<span>Challenge all <b>15 Painted Two-Phase Bosses</b> back-to-back with your live deck &amp; squad!</span>` +
                `<span class="br-best">🏆 Best Streak: <b>${best}/15</b></span>` +
                `</div>` +
                `<div class="br-grid">${ladderHtml}</div>` +
                `<div class="br-foot">` +
                `<div><small>NEXT BOUT ${nextIdx + 1}/15 · RESUPPLY AFTER EVERY WIN (+6 HP, Allies +5 HP, +25 ATP)</small><strong>${nextFoe.name} (${nextFoe.hp} HP)</strong></div>` +
                `<button type="button" class="br-go-btn" onclick="BossRush.startBout(${nextIdx})">⚔️ ENTER COLOSSEUM BOUT ${nextIdx + 1}/15 →</button>` +
                `</div></section>`, null, 'Back to Map');
            SFX.play?.('click');
            return true;
        },

        startBout(idx = 0) {
            const safeIdx = Math.max(0, Math.min(ROSTER.length - 1, idx));
            const cfg = ROSTER[safeIdx];
            document.getElementById('game-popover')?.hidePopover?.();
            if (safeIdx === 0) this.stats.runs++;
            S._colosseumActive = true;
            S._colosseumBout = safeIdx;
            S._finished = false;
            S._rewardVictoryOpenedForFight = false;

            // Reshuffle full deck cleanly
            S.deck.push(...(S.hand || []), ...(S.discard || []));
            S.hand = [];
            S.discard = [];
            G.shuffle?.(S.deck);

            const hp = S.difficulty === 'panic' ? Math.round(cfg.hp * 1.2) : cfg.hp;
            const foe = {
                name: cfg.name,
                hp, maxHp: hp, block: 0,
                sheet: cfg.sheet,
                sheetFrames: cfg.frames,
                painted: true,
                isElite: true,
                isBoss: !!cfg.isBoss,
                intro: `COLOSSEUM BOUT ${safeIdx + 1}/15 — ${cfg.name.toUpperCase()}!`,
                phaseIdx: 0,
                phases: [
                    { type: 'atk', val: cfg.atk, lbl: `COLOSSEUM STRIKE — ${cfg.atk} dmg` },
                    { type: 'multi', val: Math.max(5, Math.floor(cfg.atk * 0.55)), hits: 2, lbl: `ARENA FLURRY — ${Math.max(5, Math.floor(cfg.atk * 0.55))} × 2` },
                    { type: 'def', val: 10 + Math.floor(safeIdx * 0.5), lbl: `IRON GUARD — +${10 + Math.floor(safeIdx * 0.5)} Block` },
                    { type: 'atk', val: cfg.atk + 4, weak: 1, lbl: `CHAMPION CRUSH — ${cfg.atk + 4} dmg + Weak` }
                ],
                buffs: { poison: 0, weak: 0, vuln: 0, strength: 0 }
            };

            S._corridorEnemy = foe;
            G.startFight(false, `colosseum-${safeIdx + 1}`);
            S.enemy.name = foe.name;
            S.enemy.hp = hp;
            S.enemy.maxHp = hp;
            S.enemy.phases = foe.phases;
            S.enemy.sheet = foe.sheet;
            S.enemy.sheetFrames = foe.frames;
            if (typeof BreakGauge !== 'undefined') BreakGauge.initEnemy(S.enemy);
            G.syncEnemyIntent?.();
            G.updateFightUI?.();
            return true;
        },

        // Called from G.closeVictory() when winning a Colosseum bout!
        advanceBout() {
            const cleared = (S._colosseumBout || 0) + 1;
            this.stats.boutsWon++;
            this._saveBest(cleared);

            // Resupply crate between every bout!
            const hGain = Math.min(6, Math.max(0, S.hero.maxHp - S.hero.hp));
            S.hero.hp += hGain;
            S.atp = (S.atp || 0) + 25;
            if (typeof PartySurvival !== 'undefined') {
                PartySurvival.ensure(S);
                PartySurvival.livingAllies(S).forEach(c => {
                    const v = PartySurvival.vital(c.id, S);
                    if (v && v.hp < v.maxHp) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 5), S);
                });
                if (cleared % 3 === 0) {
                    S.supplies.potion = (S.supplies.potion || 0) + 1;
                    S.supplies.aegis = (S.supplies.aegis || 0) + 1;
                }
            }
            if (typeof Progression !== 'undefined') Progression.awardXp(35, `Colosseum Bout ${cleared}/15`);

            if (cleared >= ROSTER.length) {
                // 15/15 COLOSSEUM CHAMPION!!
                S._colosseumActive = false;
                S._colosseumBout = 15;
                this.stats.championships++;
                if (typeof Progression !== 'undefined') Progression.awardXp(400, 'Colosseum 15/15 Emperor!');
                G.show('map');
                G.buildMap?.();
                G.popShow('🏛️ COLOSSEUM EMPEROR · 15/15 CONQUERED!',
                    `<p style="color:#ffe8ad;line-height:1.5;font-size:.95rem">Unbelievable! You vanquished all <b>15 Painted Two-Phase Bosses</b> back-to-back!<br>Earned <b>+400 Veteran XP</b> &amp; permanent <b>15/15 Colosseum Champion</b> status!</p>`,
                    null, 'Return to Map');
                return true;
            }

            S._colosseumBout = cleared;
            G.show('map');
            G.buildMap?.();
            this.openPortal();
            return true;
        },

        // Mount Colosseum button cleanly inside #s-map header tools
        syncMapButton(tools) {
            if (!tools || typeof S === 'undefined') return;
            let btn = document.getElementById('map-colosseum-btn');
            const best = this.bestStreak();
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'map-colosseum-btn';
                btn.className = 'map-bestiary br-map-btn';
                btn.setAttribute('aria-haspopup', 'dialog');
                btn.setAttribute('aria-controls', 'game-popover');
                btn.onclick = () => this.openPortal();
                const mystBtn = document.getElementById('map-mystery-btn');
                if (mystBtn) mystBtn.after(btn); else tools.append(btn);
            }
            btn.textContent = `🏛️ Colosseum (${best}/15)`;
            btn.title = 'In-Run Colosseum Portal: Challenge all 15 Painted Two-Phase Bosses back-to-back for massive XP & Supply Crates!';
            if (typeof BountyBoard !== 'undefined') BountyBoard.syncMapButton(S, tools);
        }
    };

    window.BossRush = BossRush;
})();
