// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XL)
// DIVERGENT SKILL TREES FOR ALL 7/7 COMPANIONS (2 BRANCHES PER ALLY!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TREES = Object.freeze({
        cat_basic: {
            id: 'cat_basic', name: 'Stray Cat', icon: '🐱', ink: '#ffb468',
            a: { id: 'a', name: 'Alley Assassin', desc: '+3 Bonus DMG on 1st Attack/turn & Attacks pierce +1 Block.' },
            b: { id: 'b', name: 'Shadow Guard',   desc: '+4 Opening Block every fight & Squad Intercept grants +2 extra Block.' }
        },
        star_fox: {
            id: 'star_fox', name: 'Solara', icon: '🦊', ink: '#c88cff',
            a: { id: 'a', name: 'Starfall Nova', desc: '+2 Starting INT & Skill cards deal +3 Astral DMG to the enemy.' },
            b: { id: 'b', name: 'Astral Ward',   desc: 'Every 2+ Cost card played grants +4 Astral Block.' }
        },
        moss_rabbit: {
            id: 'moss_rabbit', name: 'Bramble', icon: '🐰', ink: '#7ef8b0',
            a: { id: 'a', name: 'Thorn Brambles', desc: 'Perfect Parries reflect +5 Thorn Damage back at the attacker.' },
            b: { id: 'b', name: 'Root Medic',     desc: '+3 Hero Max HP at fight start & winning heals living Allies +2 HP.' }
        },
        storm_owl: {
            id: 'storm_owl', name: 'Volt', icon: '🦉', ink: '#66e4ff',
            a: { id: 'a', name: 'Overvoltage',      desc: '+1 Opening Limit Charge & +1 Bonus Energy on Turn 1.' },
            b: { id: 'b', name: 'Static Capacitor', desc: 'Playing your 3rd card each turn grants +4 Block & −1 Stress.' }
        },
        paper_mouse: {
            id: 'paper_mouse', name: 'Pip', icon: '🐭', ink: '#78e6d8',
            a: { id: 'a', name: 'Pressure Wash', desc: 'Enemy starts every fight with +2 Weak & Hero cleanses Weak/Dizzy.' },
            b: { id: 'b', name: 'Spin Cycle',    desc: 'Draw +1 extra card on Turn 1 & start with +3 Opening Block.' }
        },
        iron_boar: {
            id: 'iron_boar', name: 'Grit', icon: '🐗', ink: '#ff9658',
            a: { id: 'a', name: 'Armor Breaker',   desc: 'Attacks pierce +3 Block & Heavy (2+ cost) Attacks shave −1 extra Poise.' },
            b: { id: 'b', name: 'Riot Juggernaut', desc: '+6 Opening Block every fight & +2 STR when Hero HP ≤ 50%.' }
        },
        plague_crow: {
            id: 'plague_crow', name: 'Vex', icon: '🐦‍⬛', ink: '#a6f070',
            a: { id: 'a', name: 'Plague Lord',     desc: 'Enemy starts with +3 extra Poison & Poison cards deal +2 bonus DMG.' },
            b: { id: 'b', name: 'Dark Apothecary', desc: 'Clear −1 Stress at turn start & winning heals Hero +2 HP.' }
        },
        sewer_croc: {
            id: 'sewer_croc', name: 'Tank', icon: '🐊', ink: '#62e07c',
            a: { id: 'a', name: 'Demolitionist',  desc: '1st Attack/turn strips 4 Enemy Block & shaves −1 Heavy Poise.' },
            b: { id: 'b', name: 'Armored Scales', desc: '+5 Opening Block every fight & Perfect Parries deal +4 Counter DMG.' }
        },
        phantom_moth: {
            id: 'phantom_moth', name: 'Nyx', icon: '🦋', ink: '#d29cff',
            a: { id: 'a', name: 'Venom Blades',   desc: 'Attacks vs Poisoned enemies deal +3 Bonus DMG.' },
            b: { id: 'b', name: 'Phantom Shroud', desc: 'Draw +1 extra card on Turn 1 & 1st Skill/turn grants +4 Block.' }
        }
    });

    const CompanionTrees = {
        TREES,
        stats: { procs: 0 },

        branchOf(compId) {
            if (typeof Progression === 'undefined') return null;
            const map = Progression.read().compSpecs || {};
            return map[compId] === 'a' || map[compId] === 'b' ? map[compId] : null;
        },

        setBranch(compId, branch) {
            if (!TREES[compId] || !['a', 'b'].includes(branch) || typeof Progression === 'undefined') return false;
            const d = Progression.read();
            const map = { ...(d.compSpecs || {}), [compId]: branch };
            Progression.write({ ...d, compSpecs: map });
            SFX.play?.('click');
            return true;
        },

        livingHas(compId, branch, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !Array.isArray(state.companions)) return false;
            if (!state.companions.some(c => c.id === compId)) return false;
            if (typeof PartySurvival !== 'undefined' && PartySurvival.isKo(compId)) return false;
            return this.branchOf(compId) === branch;
        },

        // Extra armor pierce from Stray Cat (A) or Grit (A)
        extraPierce(state = (typeof S !== 'undefined' ? S : null)) {
            let p = 0;
            if (this.livingHas('cat_basic', 'a', state)) p += 1;
            if (this.livingHas('iron_boar', 'a', state)) p += 3;
            return p;
        },

        // Extra Squad Intercept Block from Stray Cat (B)
        interceptBonus(state = (typeof S !== 'undefined' ? S : null)) {
            return this.livingHas('cat_basic', 'b', state) ? 2 : 0;
        },

        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            state._ctCatUsed = false;
            state._ctVolt3Used = false;
            if (this.livingHas('cat_basic', 'b', state)) { state.block = (state.block || 0) + 4; this.stats.procs++; }
            if (this.livingHas('star_fox', 'a', state)) { state.hero.int = (state.hero.int || 0) + 2; state._ctSolaraInt = true; this.stats.procs++; }
            if (this.livingHas('storm_owl', 'a', state)) {
                state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 1);
                state.energy = (state.energy || 0) + 1;
                this.stats.procs++;
            }
            if (this.livingHas('moss_rabbit', 'b', state) && !state._ctBrambleHp) {
                state._ctBrambleHp = true;
                state.hero.maxHp += 3; state.hero.hp += 3;
                this.stats.procs++;
            }
            if (this.livingHas('paper_mouse', 'a', state) && state.enemy?.buffs) {
                state.enemy.buffs.weak = (state.enemy.buffs.weak || 0) + 2;
                if (state.hero?.buffs) { state.hero.buffs.weak = 0; state.hero.buffs.dizzy = 0; }
                this.stats.procs++;
            }
            if (this.livingHas('paper_mouse', 'b', state)) {
                state.block = (state.block || 0) + 3;
                G.drawCards?.(1);
                this.stats.procs++;
            }
            if (this.livingHas('iron_boar', 'b', state)) {
                state.block = (state.block || 0) + 6;
                if (state.hero.hp <= state.hero.maxHp * 0.5) state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 2;
                this.stats.procs++;
            }
            if (this.livingHas('plague_crow', 'a', state) && state.enemy?.buffs) {
                state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 3);
                this.stats.procs++;
            }
            if (this.livingHas('sewer_croc', 'b', state)) {
                state.block = (state.block || 0) + 5;
                this.stats.procs++;
            }
            if (this.livingHas('phantom_moth', 'b', state)) {
                G.drawCards?.(1);
                this.stats.procs++;
            }
        },

        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            state._ctCatUsed = false;
            state._ctVolt3Used = false;
            state._ctTankUsed = false;
            state._ctNyxUsed = false;
            if (this.livingHas('plague_crow', 'b', state) && (state.stress || 0) > 0) {
                state.stress = Math.max(0, Math.round((state.stress - 1) * 10) / 10);
                this.stats.procs++;
            }
        },

        onAfterCard(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card) return;
            if (this.livingHas('cat_basic', 'a', state) && card.type === 'attack' && !state._ctCatUsed && state.enemy?.hp > 0) {
                state._ctCatUsed = true;
                G.dealDmg?.(3, { ...card, name: 'Alley Assassin' });
                this.stats.procs++;
            }
            if (this.livingHas('star_fox', 'a', state) && card.type === 'skill' && state.enemy?.hp > 0) {
                G.dealDmg?.(3, { ...card, name: 'Starfall Nova' });
                this.stats.procs++;
            }
            if (this.livingHas('star_fox', 'b', state) && Number(card.cost) >= 2) {
                state.block = (state.block || 0) + 4;
                this.stats.procs++;
            }
            if (this.livingHas('storm_owl', 'b', state) && !state._ctVolt3Used && (state.cardsPlayedThisTurn || 0) >= 3) {
                state._ctVolt3Used = true;
                state.block = (state.block || 0) + 4;
                state.stress = Math.max(0, Math.round(((state.stress || 0) - 1) * 10) / 10);
                this.stats.procs++;
            }
            if (this.livingHas('iron_boar', 'a', state) && card.type === 'attack' && Number(card.cost) >= 2 && typeof BreakGauge !== 'undefined') {
                BreakGauge.shave(1, 'heavy', state);
                this.stats.procs++;
            }
            if (this.livingHas('plague_crow', 'a', state) && state.enemy?.hp > 0 && (/poison/i.test(card.sp || '') || /poison/i.test(card.desc || ''))) {
                G.dealDmg?.(2, { ...card, name: 'Plague Lord' });
                this.stats.procs++;
            }
            if (this.livingHas('sewer_croc', 'a', state) && card.type === 'attack' && !state._ctTankUsed && state.enemy?.hp > 0) {
                state._ctTankUsed = true;
                if (state.enemy.block > 0) state.enemy.block = Math.max(0, state.enemy.block - 4);
                if (typeof BreakGauge !== 'undefined') BreakGauge.shave(1, 'heavy', state);
                this.stats.procs++;
            }
            if (this.livingHas('phantom_moth', 'a', state) && card.type === 'attack' && state.enemy?.hp > 0 && (state.enemy.buffs?.poison || 0) > 0) {
                G.dealDmg?.(3, { ...card, name: 'Venom Blades' });
                this.stats.procs++;
            }
            if (this.livingHas('phantom_moth', 'b', state) && card.type === 'skill' && !state._ctNyxUsed) {
                state._ctNyxUsed = true;
                state.block = (state.block || 0) + 4;
                this.stats.procs++;
            }
        },

        onParry(state = (typeof S !== 'undefined' ? S : null)) {
            if (this.livingHas('moss_rabbit', 'a', state) && state.enemy?.hp > 0) {
                G.dealDmg?.(5, { name: 'Thorn Brambles', type: 'skill' });
                G.addLog?.('🌿 Bramble (Thorn Brambles): Parry reflected +5 Thorn DMG!', 'dmg');
                this.stats.procs++;
            }
            if (this.livingHas('sewer_croc', 'b', state) && state.enemy?.hp > 0) {
                G.dealDmg?.(4, { name: 'Armored Scales', type: 'skill' });
                G.addLog?.('🐊 Tank (Armored Scales): Parry countered for +4 DMG!', 'dmg');
                this.stats.procs++;
            }
        },

        onFightWon(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (state._ctSolaraInt) {
                state.hero.int = Math.max(0, (state.hero.int || 0) - 2);
                state._ctSolaraInt = false;
            }
            if (this.livingHas('moss_rabbit', 'b', state) && typeof PartySurvival !== 'undefined') {
                PartySurvival.livingAllies(state).forEach(c => {
                    const v = PartySurvival.vital(c.id, state);
                    if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 2), state);
                });
                this.stats.procs++;
            }
            if (this.livingHas('plague_crow', 'b', state)) {
                state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 2);
                this.stats.procs++;
            }
        },

        // Panoramic 7/7 Companion Skill Tree Modal
        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const rows = Object.values(TREES).map(tr => {
                const cur = this.branchOf(tr.id);
                return `<article class="ct-card" style="--ct-ink:${tr.ink}">` +
                    `<header><strong>${tr.icon} ${tr.name}</strong><span>${cur ? `Branch ${cur.toUpperCase()} Active` : 'Unspecialized · Pick Branch'}</span></header>` +
                    `<div class="ct-branches">` +
                    ['a', 'b'].map(k => {
                        const b = tr[k];
                        const on = cur === k;
                        return `<button type="button" class="ct-opt${on ? ' is-on' : ''}" onclick="CompanionTrees.setBranch('${tr.id}','${k}');CompanionTrees.openModal()">` +
                            `<b>${on ? '✓ ' : ''}${b.name}</b><small>${b.desc}</small></button>`;
                    }).join('') +
                    `</div></article>`;
            }).join('');

            G.popShow('🐾 Companion Skill Trees (9/9 Divergent Branches)',
                `<section class="ct-modal"><p class="ct-intro">Specialize each companion into one of two distinct tactical branches. Switch freely anytime between fights!</p><div class="ct-grid">${rows}</div></section>`,
                null, 'Done');
            SFX.play?.('click');
            return true;
        }
    };

    window.CompanionTrees = CompanionTrees;
})();
