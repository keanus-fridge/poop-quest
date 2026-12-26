// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XLI)
// 18-NODE HERO TALENT CONSTELLATION STAR-CHART (3 BRANCHES × 6 NODES!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const NODES = Object.freeze([
        // Branch I — ⚔️ Plunger Warlord
        { id: 'w1', branch: 'warlord', tier: 1, icon: '⚔️', name: 'Iron Grip',      ink: '#ff6e38', desc: '+1 Starting STR every fight.' },
        { id: 'w2', branch: 'warlord', tier: 2, icon: '🎯', name: 'Breaker Edge',   ink: '#ff6e38', desc: 'All Attacks pierce +2 Enemy Block.' },
        { id: 'w3', branch: 'warlord', tier: 3, icon: '🔥', name: 'Momentum Surge', ink: '#ff6e38', desc: '+2 Bonus DMG on every Setup Combo Finisher.' },
        { id: 'w4', branch: 'warlord', tier: 4, icon: '💥', name: 'Poise Crusher',  ink: '#ff6e38', desc: 'Start fights shaving −1 Enemy Poise immediately.' },
        { id: 'w5', branch: 'warlord', tier: 5, icon: '🩸', name: 'Bloodied Fury',  ink: '#ff6e38', desc: '+3 STR whenever Hero starts a fight ≤50% HP.' },
        { id: 'w6', branch: 'warlord', tier: 6, icon: '👑', name: 'Apex Warlord',   ink: '#ff6e38', desc: 'First Attack each fight deals +5 Bonus True DMG.' },

        // Branch II — 🧪 Gastro-Alchemist
        { id: 'a1', branch: 'alchemist', tier: 1, icon: '♥',  name: 'Copper Stomach',  ink: '#7dff66', desc: '+2 Hero Max HP at run start.' },
        { id: 'a2', branch: 'alchemist', tier: 2, icon: '🫧', name: 'Spice Tolerance', ink: '#7dff66', desc: '−0.5 Stress cleared at the start of every turn.' },
        { id: 'a3', branch: 'alchemist', tier: 3, icon: '☠️', name: 'Venom Mastery',   ink: '#7dff66', desc: 'Inflict +1 Opening Poison on every enemy.' },
        { id: 'a4', branch: 'alchemist', tier: 4, icon: '🔮', name: 'Rune Affinity',   ink: '#7dff66', desc: '+15 Bonus ATP on every fight victory.' },
        { id: 'a5', branch: 'alchemist', tier: 5, icon: '🃏', name: 'Alchemical Flow', ink: '#7dff66', desc: 'Draw +1 extra card on Turn 1 of every fight.' },
        { id: 'a6', branch: 'alchemist', tier: 6, icon: '⚡', name: 'Grand Alchemist', ink: '#7dff66', desc: '+1 Bonus Energy on Turn 1 of every fight.' },

        // Branch III — 🐾 Squad Commander
        { id: 'c1', branch: 'commander', tier: 1, icon: '🛡', name: 'Porcelain Wall',     ink: '#5ee8ff', desc: '+3 Opening Block every fight.' },
        { id: 'c2', branch: 'commander', tier: 2, icon: '🤝', name: 'Tactical Intercept', ink: '#5ee8ff', desc: 'Squad Intercept grants +2 extra Block.' },
        { id: 'c3', branch: 'commander', tier: 3, icon: '💚', name: 'Field Medic',        ink: '#5ee8ff', desc: 'Winning any fight heals Hero +2 HP.' },
        { id: 'c4', branch: 'commander', tier: 4, icon: '🐾', name: 'Assist Mastery',     ink: '#5ee8ff', desc: 'Dual-Ally Assist Chains grant +3 extra Block.' },
        { id: 'c5', branch: 'commander', tier: 5, icon: '💰', name: 'Royal Treasury',     ink: '#5ee8ff', desc: 'Start every run with +30 Bonus ATP.' },
        { id: 'c6', branch: 'commander', tier: 6, icon: '✨', name: 'Sovereign Vanguard', ink: '#5ee8ff', desc: '+1 Opening Limit Charge every fight.' }
    ]);

    const Constellation = {
        NODES,

        totalPoints() {
            if (typeof Progression === 'undefined') return 0;
            const xp = Progression.read().xp || 0;
            return Math.min(18, Math.floor(xp / 100));
        },

        allocated() {
            if (typeof Progression === 'undefined') return [];
            const arr = Progression.read().constellation;
            return Array.isArray(arr) ? arr.filter(id => NODES.some(n => n.id === id)) : [];
        },

        has(nodeId) {
            return this.allocated().includes(nodeId);
        },

        pointsLeft() {
            return Math.max(0, this.totalPoints() - this.allocated().length);
        },

        canToggle(nodeId) {
            const node = NODES.find(n => n.id === nodeId);
            if (!node) return false;
            const alloc = this.allocated();
            if (alloc.includes(nodeId)) {
                // Only allow un-allocating if no higher tier in same branch is allocated
                return !NODES.some(n => n.branch === node.branch && n.tier > node.tier && alloc.includes(n.id));
            }
            if (this.pointsLeft() <= 0) return false;
            if (node.tier === 1) return true;
            const prev = NODES.find(n => n.branch === node.branch && n.tier === node.tier - 1);
            return !!prev && alloc.includes(prev.id);
        },

        toggle(nodeId) {
            if (!this.canToggle(nodeId) || typeof Progression === 'undefined') return false;
            const d = Progression.read();
            const alloc = this.allocated();
            const next = alloc.includes(nodeId) ? alloc.filter(x => x !== nodeId) : [...alloc, nodeId];
            Progression.write({ ...d, constellation: next });
            SFX.play?.('click');
            return true;
        },

        respec() {
            if (typeof Progression === 'undefined') return false;
            const d = Progression.read();
            Progression.write({ ...d, constellation: [] });
            SFX.play?.('loot');
            return true;
        },

        extraPierce() { return this.has('w2') ? 2 : 0; },
        interceptBonus() { return this.has('c2') ? 2 : 0; },

        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            const alloc = this.allocated();
            if (!alloc.length) return;
            if (this.has('a1') && !state._conA1) {
                state._conA1 = true;
                state.hero.maxHp += 2; state.hero.hp += 2;
            }
            if (this.has('c5') && !state._conC5) {
                state._conC5 = true;
                state.atp = (state.atp || 0) + 30;
            }
            if (this.has('w1')) state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 1;
            if (this.has('w4') && typeof BreakGauge !== 'undefined') BreakGauge.shave(1, 'heavy', state);
            if (this.has('w5') && state.hero.hp <= state.hero.maxHp * 0.5) state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 3;
            if (this.has('a3') && state.enemy?.buffs) state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 1);
            if (this.has('a5')) G.drawCards?.(1);
            if (this.has('a6')) state.energy = (state.energy || 0) + 1;
            if (this.has('c1')) state.block = (state.block || 0) + 3;
            if (this.has('c6')) state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 1);
            state._conW6Ready = this.has('w6');
        },

        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.has('a2') && (state.stress || 0) > 0) {
                state.stress = Math.max(0, Math.round((state.stress - 0.5) * 10) / 10);
            }
        },

        onAfterCard(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card) return;
            if (state._conW6Ready && card.type === 'attack' && state.enemy?.hp > 0) {
                state._conW6Ready = false;
                state.enemy.hp = Math.max(0, state.enemy.hp - 5);
                G.addLog?.('👑 Apex Warlord Constellation: +5 True DMG!', 'dmg');
            }
        },

        onFightWon(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.has('a4')) state.atp = (state.atp || 0) + 15;
            if (this.has('c3')) state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 2);
        },

        // Interactive 18-Node Star-Chart Constellation Modal
        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const total = this.totalPoints();
            const alloc = this.allocated();
            const left = this.pointsLeft();
            const branches = [
                { id: 'warlord', title: '⚔️ Plunger Warlord', ink: '#ff6e38' },
                { id: 'alchemist', title: '🧪 Gastro-Alchemist', ink: '#7dff66' },
                { id: 'commander', title: '🐾 Squad Commander', ink: '#5ee8ff' }
            ];

            const colsHtml = branches.map(br => {
                const list = NODES.filter(n => n.branch === br.id);
                const nodesHtml = list.map(n => {
                    const on = alloc.includes(n.id);
                    const avail = this.canToggle(n.id);
                    return `<button type="button" class="con-node${on ? ' is-on' : avail ? ' is-avail' : ' is-locked'}" style="--con-ink:${n.ink}" ${avail ? '' : 'disabled'} onclick="Constellation.toggle('${n.id}');Constellation.openModal()">` +
                        `<span class="con-star">${n.icon}</span>` +
                        `<span class="con-copy"><strong>T${n.tier} · ${n.name}</strong><small>${n.desc}</small></span>` +
                        `</button>`;
                }).join('');
                return `<div class="con-col" style="--con-ink:${br.ink}"><h4>${br.title}</h4><div class="con-chain">${nodesHtml}</div></div>`;
            }).join('');

            G.popShow('✨ Hero Talent Constellation (18-Node Star-Chart)',
                `<section class="con-modal">` +
                `<div class="con-head">` +
                `<span>Stars Available: <b>${left}</b> / ${total} <i>(1 Star per 100 Veteran XP · ${alloc.length}/18 Lit)</i></span>` +
                `<button type="button" class="con-respec-btn" ${alloc.length ? '' : 'disabled'} onclick="Constellation.respec();Constellation.openModal()">↺ Free Respec</button>` +
                `</div>` +
                `<div class="con-grid">${colsHtml}</div>` +
                `</section>`, null, 'Close Star-Chart');
            SFX.play?.('click');
            return true;
        }
    };

    window.Constellation = Constellation;
})();
