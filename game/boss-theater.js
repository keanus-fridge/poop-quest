// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXIII — ACT VIII)
// GRAND PORCELAIN BOSS THEATER · 16-BOSS MASTERY & ZERO-RISK PRACTICE DUEL
// Rehearse ANY of the 15 Two-Phase Bosses + Emperor Clog with 0 Run Risk!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const EMPEROR_ENTRY = {
        name: 'Emperor Clog', hp: 310, sheet: 'assets/sprites/regent.webp', frames: 4, atk: 24, isBoss: true, phases: 3,
        tier: 'FLOOR IV SUPERBOSS'
    };

    const BossTheater = {
        stats: { opens: 0, rehearsals: 0 },

        roster() {
            const base = (typeof BossRush !== 'undefined' && Array.isArray(BossRush.ROSTER))
                ? BossRush.ROSTER.map(b => ({ ...b, phases: 2, tier: b.isBoss ? 'THRONE BOSS' : 'TWO-PHASE ELITE' }))
                : [];
            return [...base, EMPEROR_ENTRY];
        },

        killsMap() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            return d.records?.kills || {};
        },

        sparBoss(idx) {
            const list = this.roster();
            const b = list[Number(idx)];
            if (!b || typeof S === 'undefined' || typeof G === 'undefined') return false;
            document.getElementById('game-popover')?.hidePopover?.();
            document.getElementById('pq-homecoming')?.close?.();
            if (typeof TrainingDummy !== 'undefined' && !TrainingDummy.active) {
                TrainingDummy._snapshot = {
                    screen: S.screen, heroHp: S.hero?.hp, heroMaxHp: S.hero?.maxHp,
                    stress: S.stress, atp: S.atp, mapCurrent: S.mapCurrent
                };
                TrainingDummy.active = true;
            }
            this.stats.rehearsals++;
            const base = (typeof ENEMIES !== 'undefined' && ENEMIES[0]) ? ENEMIES[0] : {};
            S._practiceDummy = true;
            S._corridorEnemy = {
                ...base,
                name: b.name,
                maxHp: b.hp,
                hp: b.hp,
                sheet: b.sheet,
                frames: b.frames || 4,
                isBoss: !!b.isBoss,
                isElite: !b.isBoss,
                intro: `Boss Theater Practice (${b.phases}-Phase) · Zero campaign risk!`,
                moves: [
                    { name: `${b.name} Assault`, type: 'attack', val: b.atk || 14 },
                    { name: 'Porcelain Bastion', type: 'block', val: 14 },
                    { name: 'Phase Barrage', type: 'attack', val: Math.max(8, Math.round((b.atk || 14) * 0.65)), hits: 2 }
                ]
            };
            if (!S.deck?.length && typeof G.quickAutoPrep === 'function') G.quickAutoPrep();
            G.startFight(!!b.isBoss, 'boss-theater');
            if (S.enemy) {
                S.enemy.name = b.name;
                S.enemy.maxHp = b.hp;
                S.enemy.hp = b.hp;
                S.enemy._poise = b.phases >= 3 ? 6 : 4;
                S.enemy._maxPoise = b.phases >= 3 ? 6 : 4;
            }
            if (typeof TrainingDummy !== 'undefined') TrainingDummy._mountExitButton?.();
            G.updateFightUI?.();
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('BOSS THEATER REHEARSAL!', `Sparring ${b.name} (${b.hp} HP · ${b.phases} Phases) — Zero run risk!`, '🏟️', '#ff9268');
            }
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.roster();
            const kills = this.killsMap();
            const defeatedTypes = list.filter(b => (kills[b.name] || 0) > 0).length;
            const totalKills = list.reduce((s, b) => s + (Number(kills[b.name]) || 0), 0);

            const cards = list.map((b, i) => {
                const k = Number(kills[b.name]) || 0;
                return `<article class="bt-card${k > 0 ? ' is-slain' : ''}">` +
                    `<div class="bt-chead"><strong>${b.name}</strong><span>${b.phases}P · ${b.hp} HP</span></div>` +
                    `<div class="bt-cmeta"><span>${b.tier}</span><b>${k > 0 ? `☠️ ${k} Kills` : 'Undefeated'}</b></div>` +
                    `<button type="button" class="bt-spar" onclick="BossTheater.sparBoss(${i})">⚔️ Spar (0 Risk)</button>` +
                    `</article>`;
            }).join('');

            G.popShow('🏟️ Grand Porcelain Boss Theater · 16-Boss Mastery & Practice',
                `<section class="bt-modal">` +
                `<div class="bt-kpis">` +
                `<span><b>${list.length}</b>Theater Bosses</span>` +
                `<span><b>${defeatedTypes}/${list.length}</b>Species Mastered</span>` +
                `<span><b>${totalKills}</b>Career Boss Kills</span>` +
                `<span><b>0 Risk</b>Safe Rehearsal</span>` +
                `</div>` +
                `<div class="bt-grid">${cards}</div>` +
                `</section>`, null, 'Close Theater');
            SFX.play?.('click');
            return true;
        }
    };

    window.BossTheater = BossTheater;
})();
