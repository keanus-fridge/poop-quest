// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXII — ACT III)
// ENDLESS SPIRE BOSS AFFIX RANDOMIZER & WEEKLY COMMUNITY CHALLENGE SEEDS
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const AFFIXES = Object.freeze([
        { id: 'thorns',    icon: '🌵', name: 'Thorns Plating',  ink: '#7dff66', desc: 'Reflects 2 DMG on Attacks unless Enemy is Staggered!' },
        { id: 'hasted',    icon: '⚡', name: 'Hasted Pipes',    ink: '#ffe066', desc: 'Boss enters combat with +1 STR & +4 Opening Block!' },
        { id: 'toxic_ex',  icon: '☠️', name: 'Toxic Exhaust',   ink: '#8eff82', desc: 'Inflicts +1 Poison on Hero at Turn 3+!' },
        { id: 'molten',    icon: '🔥', name: 'Molten Core',     ink: '#ff6e38', desc: 'Boss Phase II grants +1 extra STR & +6 extra Block!' },
        { id: 'frost_v',   icon: '🧊', name: 'Frost Valve',     ink: '#68dcff', desc: 'Boss enters combat with +1 extra Poise Shield pip!' },
        { id: 'bounty',    icon: '👑', name: 'Royal Bounty',    ink: '#ffd470', desc: 'Defeating this affixed foe drops +40 Bonus ATP & +1 Potion!' }
    ]);

    const WeeklySpire = {
        AFFIXES,
        activeAffixes: [],
        stats: { affixesRolled: 0, weeklyLaunched: 0 },

        isoWeekKey(dateObj = new Date()) {
            const d = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
            const dayNum = d.getUTCDay() || 7;
            d.setUTCDate(d.getUTCDate() + 4 - dayNum);
            const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
            const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
            return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
        },

        thisWeek(dateObj = new Date()) {
            const weekKey = this.isoWeekKey(dateObj);
            let h = 2166136261;
            for (let i = 0; i < weekKey.length; i++) { h ^= weekKey.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
            const skins = ['veteran', 'ronin', 'alchemist', 'corsair'];
            const weapons = ['w_wrench', 'w_ladle', 'w_scepter', 'w_b1'];
            const pairs = [['sewer_croc', 'phantom_moth'], ['iron_boar', 'plague_crow'], ['star_fox', 'moss_rabbit'], ['storm_owl', 'paper_mouse']];
            const aff1 = AFFIXES[h % AFFIXES.length];
            const aff2 = AFFIXES[(h >>> 4) % AFFIXES.length];
            return {
                weekKey,
                seed: `WEEK_${weekKey.replace('-', '')}`,
                skinId: skins[(h >>> 2) % skins.length],
                weaponId: weapons[(h >>> 5) % weapons.length],
                allies: pairs[(h >>> 7) % pairs.length],
                affixes: aff1.id === aff2.id ? [aff1] : [aff1, aff2]
            };
        },

        // Roll 1–2 Endless Spire Affixes automatically on Loop II+ or Weekly Challenge fights (0% drift on Loop I!)
        rollForFight(state = (typeof S !== 'undefined' ? S : null)) {
            this.activeAffixes = [];
            if (!state || state._spin || !state.enemy) return [];
            const loop = Math.max(1, Number(state.endlessLoop) || 1);
            if (state._weeklyAffixes?.length) {
                this.activeAffixes = state._weeklyAffixes.map(id => AFFIXES.find(a => a.id === id)).filter(Boolean);
            } else if (loop >= 2 && (state.enemy.isBoss || state.enemy.isElite)) {
                const count = loop >= 3 ? 2 : 1;
                const seedStr = `${state.enemy.name}:${loop}:${state.runSeed || 'endless'}`;
                let h = 0;
                for (let i = 0; i < seedStr.length; i++) h = (h * 33 + seedStr.charCodeAt(i)) >>> 0;
                const p1 = AFFIXES[h % AFFIXES.length];
                const p2 = AFFIXES[(h + 3) % AFFIXES.length];
                this.activeAffixes = count === 2 && p2.id !== p1.id ? [p1, p2] : [p1];
            }
            if (!this.activeAffixes.length) return [];

            this.stats.affixesRolled += this.activeAffixes.length;
            this.activeAffixes.forEach(af => {
                if (af.id === 'hasted') {
                    state.enemy.buffs.strength = (state.enemy.buffs.strength || 0) + 1;
                    state.enemy.block = (state.enemy.block || 0) + 4;
                }
                if (af.id === 'frost_v' && typeof BreakGauge !== 'undefined') {
                    state.enemy._maxPoise = Math.min(7, (state.enemy._maxPoise || 3) + 1);
                    state.enemy._poise = state.enemy._maxPoise;
                }
            });
            G.addLog?.(`🌀 SPIRE AFFIXES ACTIVE: ${this.activeAffixes.map(a => `${a.icon} ${a.name}`).join(' · ')}`, 'sys');
            return this.activeAffixes;
        },

        onAfterCard(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card || !this.activeAffixes.length) return;
            if (this.activeAffixes.some(a => a.id === 'thorns') && card.type === 'attack') {
                const stag = typeof BreakGauge !== 'undefined' && BreakGauge.isStaggered(state.enemy);
                if (!stag && state.hero.hp > 1) {
                    const dmg = Math.min(2, state.hero.hp - 1);
                    if (state.block >= dmg) state.block -= dmg;
                    else { const rem = dmg - state.block; state.block = 0; state.hero.hp = Math.max(1, state.hero.hp - rem); }
                }
            }
        },

        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !this.activeAffixes.length) return;
            if (this.activeAffixes.some(a => a.id === 'toxic_ex') && (state.turn || 1) >= 3 && state.hero?.buffs) {
                state.hero.buffs.poison = (state.hero.buffs.poison || 0) + 1;
            }
        },

        onFightWon(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.activeAffixes.some(a => a.id === 'bounty')) {
                state.atp = (state.atp || 0) + 40;
                if (typeof PartySurvival !== 'undefined') { PartySurvival.ensure(state); state.supplies.potion = (state.supplies.potion || 0) + 1; }
                G.addLog?.('👑 Royal Bounty Affix Claimed: +40 ATP & +1🧪 Gut Potion!', 'heal');
            }
        },

        launchWeekly() {
            const wk = this.thisWeek();
            document.getElementById('game-popover')?.hidePopover?.();
            if (typeof G !== 'undefined' && typeof G.quickAutoPrep === 'function') {
                G.quickAutoPrep();
            }
            if (typeof S !== 'undefined') {
                S.runSeed = wk.seed;
                S._weeklyKey = wk.weekKey;
                S._weeklyAffixes = wk.affixes.map(a => a.id);
                S.companions = wk.allies.map(id => typeof COMPANIONS !== 'undefined' ? COMPANIONS[id] : null).filter(Boolean);
                if (typeof Journey !== 'undefined') {
                    S._weaponChoices = Journey.weapons('Weekly Challenger', S.dietaryArchetype);
                    S.weapon = wk.weaponId;
                }
                S._weaponPicked = true;
                this.stats.weeklyLaunched++;
                G.showMap?.();
                G.addLog?.(`📅 WEEKLY SPIRE ${wk.weekKey} LAUNCHED · Seed ${wk.seed}!`, 'heal');
            }
            SFX.play?.('loot');
            return wk;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const wk = this.thisWeek();
            const affHtml = AFFIXES.map(a => {
                const on = wk.affixes.some(x => x.id === a.id);
                return `<div class="ws-aff${on ? ' is-week' : ''}" style="--ws-ink:${a.ink}"><strong>${a.icon} ${a.name}${on ? ' · THIS WEEK' : ''}</strong><small>${a.desc}</small></div>`;
            }).join('');

            G.popShow(`📅 Weekly Spire Challenge · ${wk.weekKey}`,
                `<section class="ws-modal">` +
                `<div class="ws-banner">` +
                `<div><h4>🏆 Global Seed: <b>${wk.seed}</b></h4>` +
                `<p>Featured Squad: <b>${wk.allies.map(id => (typeof COMPANIONS !== 'undefined' ? COMPANIONS[id]?.name : id)).join(' & ')}</b> · Affixes: <b>${wk.affixes.map(a => `${a.icon} ${a.name}`).join(' + ')}</b></p></div>` +
                `<button type="button" class="btn-gold ws-go-btn" onclick="WeeklySpire.launchWeekly()">⚔️ Launch Weekly Spire</button>` +
                `</div>` +
                `<div class="ws-sub">Endless Loop II+ bosses also roll 1–2 random Spire Affixes from the 6 modifiers below:</div>` +
                `<div class="ws-grid">${affHtml}</div>` +
                `</section>`, null, 'Close');
            SFX.play?.('click');
            return true;
        }
    };

    window.WeeklySpire = WeeklySpire;
})();
