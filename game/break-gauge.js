// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXII)
// OCTOPATH / FF7R ENEMY WEAK-POINT & POISE BREAK-GAUGE SYSTEM
// 5 Tactical Weaknesses · Segmented Poise Pips · STAGGER (+35% DMG + Skip)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TAGS = Object.freeze({
        spice:  { id: 'spice',  icon: '🔥', label: 'SPICE',  ink: '#ff6e38' },
        poison: { id: 'poison', icon: '☠️', label: 'POISON', ink: '#7dff66' },
        heavy:  { id: 'heavy',  icon: '⚔️', label: 'HEAVY',  ink: '#ffbe55' },
        combo:  { id: 'combo',  icon: '⚡', label: 'COMBO',  ink: '#c87cff' },
        pierce: { id: 'pierce', icon: '🎯', label: 'PIERCE', ink: '#5ee8ff' }
    });

    const SPICE_RE  = /hot_sauce|spicy|capsaicin|grease|scoville/i;
    const POISON_RE = /poison|toxic|plague|volatile_brew|miasma/i;
    const PIERCE_RE = /shatter_guard|shiv_barrage|throne_breaker|double_flush|soap_barrage|vibe_scan|vuln|weak|surf_duck|tag_team_barrage/i;

    const FOE_PROFILES = {
        'The Mega Cat':           { poise: 5, weak: ['heavy', 'combo'] },
        'Goldie the Unflushable': { poise: 5, weak: ['spice', 'combo'] },
        'The Hush':               { poise: 4, weak: ['pierce', 'combo'] },
        'Cat Ninja':              { poise: 3, weak: ['pierce', 'combo'] },
        'Cistern Warden':         { poise: 4, weak: ['pierce', 'heavy'] },
        'Porcelain Paladin':      { poise: 4, weak: ['pierce', 'heavy'] },
        'Suds Colossus':          { poise: 4, weak: ['pierce', 'heavy'] },
        'Mireglass Oracle':       { poise: 4, weak: ['spice', 'combo'] },
        'Three-Ply Trickster':    { poise: 4, weak: ['spice', 'combo'] },
        'Sump Leviathan':         { poise: 4, weak: ['poison', 'heavy'] },
        'Admiral Quack':          { poise: 4, weak: ['spice', 'pierce'] },
        'Madame Mousse':          { poise: 4, weak: ['spice', 'pierce'] },
        'Count Lintula':          { poise: 4, weak: ['spice', 'combo'] },
        'Inspector Rinse':        { poise: 4, weak: ['pierce', 'heavy'] },
        'Duchess Downpour':       { poise: 4, weak: ['poison', 'heavy'] },
        'Sludge Slug':            { poise: 2, weak: ['spice', 'pierce'] },
        'Bloat Spirit':           { poise: 2, weak: ['spice', 'combo'] },
        'Gut Goblin':             { poise: 2, weak: ['poison', 'pierce'] },
        'Tummy Troll':            { poise: 3, weak: ['poison', 'heavy'] },
        'Cramp Demon':            { poise: 3, weak: ['pierce', 'heavy'] },
        'Pip':                    { poise: 3, weak: ['spice', 'combo'] },
        'Cryptic Pipe Lich':      { poise: 4, weak: ['spice', 'pierce'] },
        'Dread Sump Sovereign':   { poise: 5, weak: ['poison', 'heavy'] },
        'Emperor Clog':           { poise: 6, weak: ['heavy', 'combo'] }
    };

    const BreakGauge = {
        TAGS,
        stats: { hits: 0, breaks: 0, turnsSkipped: 0 },

        _reduced() {
            try {
                if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) return true;
            } catch (_) {}
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        initEnemy(enemy) {
            if (!enemy) return;
            const prof = FOE_PROFILES[enemy.name] || {
                poise: enemy.isBoss ? 5 : enemy.isElite ? 4 : 3,
                weak: ['heavy', 'combo']
            };
            enemy._maxPoise = prof.poise;
            enemy._poise = prof.poise;
            enemy._weaknesses = [...prof.weak];
            enemy._staggered = false;
            this.render();
        },

        ensure(enemy = (typeof S !== 'undefined' ? S?.enemy : null)) {
            if (!enemy) return null;
            if (!Array.isArray(enemy._weaknesses) || !Number.isFinite(enemy._maxPoise)) {
                this.initEnemy(enemy);
            }
            return enemy;
        },

        isStaggered(enemy = (typeof S !== 'undefined' ? S?.enemy : null)) {
            return !!enemy?._staggered;
        },

        // Determine which weakness tags a card (plus its socketed rune) hits!
        tagsForCard(card, inst = null, costPaid = null) {
            const tags = new Set();
            if (!card) return tags;
            const rune = inst?.rune || card.rune || null;
            const sp = card.sp || '';
            const cid = inst?.cid || card.id || '';
            const name = card.name || '';
            const cost = costPaid !== null ? Number(costPaid) : Number(card.cost || 0);

            if (SPICE_RE.test(sp) || SPICE_RE.test(cid) || /spicy|hot|capsaicin|pepper/i.test(name) || rune === 'ember') {
                tags.add('spice');
            }
            if (POISON_RE.test(sp) || POISON_RE.test(cid) || /poison|toxic|plague|venom/i.test(name) || rune === 'venom') {
                tags.add('poison');
            }
            if (card.type === 'attack' && cost >= 2) {
                tags.add('heavy');
            }
            if (PIERCE_RE.test(sp) || PIERCE_RE.test(cid) || rune === 'pierce') {
                tags.add('pierce');
            }
            // Combo tag matches if a Setup Combo is currently armed for this card, or card #3+ in turn!
            if (typeof ComboEngine !== 'undefined' && ComboEngine.previewBonus?.(card, cost)) {
                tags.add('combo');
            } else if (typeof S !== 'undefined' && (S.cardsPlayedThisTurn || 0) >= 2 && card.type === 'attack') {
                tags.add('combo');
            }
            return tags;
        },

        // Check if a card hits the current enemy's weakness (returns matched tag id or null)
        matchesCard(card, inst = null, costPaid = null, enemy = (typeof S !== 'undefined' ? S?.enemy : null)) {
            if (!enemy || enemy.hp <= 0 || enemy._staggered) return null;
            this.ensure(enemy);
            const cardTags = this.tagsForCard(card, inst, costPaid);
            for (const w of enemy._weaknesses) {
                if (cardTags.has(w)) return w;
            }
            return null;
        },

        // Shave Poise points from the enemy; triggers STAGGERED when Poise reaches 0!
        shave(amount = 1, reasonTag = 'heavy', state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state.enemy || state.enemy.hp <= 0) return false;
            const foe = this.ensure(state.enemy);
            if (!foe || foe._staggered || foe._poise <= 0) return false;

            const dmg = Math.max(1, Math.floor(amount));
            foe._poise = Math.max(0, foe._poise - dmg);
            this.stats.hits++;

            const tagMeta = TAGS[reasonTag] || TAGS.heavy;
            if (typeof G !== 'undefined') {
                G.spawnFloatingText?.('enemy-box', `${tagMeta.icon} WEAKNESS −${dmg}`, 'ft-damage');
            }
            if (typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.spawnBurst('enemy', tagMeta.ink, 14, { power: 1.0, hex: true });
            }

            if (foe._poise <= 0) {
                this._triggerBreak(foe);
                if (typeof WeaponEvolution !== 'undefined') WeaponEvolution.gainMastery(2, 'Poise Break', state);
                if (typeof UXPolish !== 'undefined') UXPolish.rumble('stagger');
                if (typeof TurnReplay !== 'undefined') TurnReplay.record('stagger', `💥 ${foe.name} STAGGERED!`, '+35% DMG & next turn skipped!', state);
                if (typeof BountyBoard !== 'undefined') BountyBoard.onEvent('stagger', 1, state);
                return true;
            }
            this.render();
            return false;
        },

        // Called on live card play in G.resolvePlay
        onCardPlayed(inst, card, costPaid, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state.enemy || state.enemy.hp <= 0 || !card) return false;
            const foe = this.ensure(state.enemy);
            if (!foe || foe._staggered) return false;
            const match = this.matchesCard(card, inst, costPaid, foe);
            if (!match) return false;
            return this.shave(1, match, state);
        },

        // Called by ComboEngine when a Setup -> Finisher combo lands (shaves 1 Poise, or 2 if foe is weak to combo/element!)
        onComboFinisher(setup, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state.enemy || state.enemy.hp <= 0) return false;
            const foe = this.ensure(state.enemy);
            if (!foe || foe._staggered) return false;
            const tag = setup?.id === 'oil' ? 'spice'
                : setup?.id === 'venom' ? 'poison'
                : setup?.id === 'shatter' ? 'pierce' : 'combo';
            const isWeak = foe._weaknesses.includes(tag) || foe._weaknesses.includes('combo');
            if (!isWeak) return false;
            return this.shave(foe._weaknesses.includes(tag) && foe._weaknesses.includes('combo') ? 2 : 1, foe._weaknesses.includes(tag) ? tag : 'combo', state);
        },

        // Called on Hero Ultimate or Attack Summon (always shaves 2 Poise!)
        onOverdriveHit(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state.enemy || state.enemy.hp <= 0) return false;
            const foe = this.ensure(state.enemy);
            if (!foe || foe._staggered) return false;
            return this.shave(2, foe._weaknesses[0] || 'heavy', state);
        },

        _triggerBreak(foe) {
            foe._staggered = true;
            foe._poise = 0;
            this.stats.breaks++;
            if (typeof G !== 'undefined') {
                G.addLog(`💥 POISE BROKEN! ${foe.name} is STAGGERED! (+35% DMG taken · Next enemy turn SKIPPED!)`, 'heal');
                G.spawnFloatingText?.('enemy-box', '💥 STAGGERED! +35% DMG', 'ft-damage');
            }
            if (typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.spawnBurst('enemy', '#6ce8ff', 36, { power: 1.4, heavy: true, hex: true, dualSlash: true, slash: true });
                ImpactPhysics.popNumber('enemy', '💥 BREAK!!', 'crit', '#6ce8ff');
            }
            if (typeof Director !== 'undefined' && typeof Director.tone === 'function') {
                [523, 659, 784, 1046].forEach((f, i) => Director.tone(f, f * 1.02, 0.35, 0.08, i * 0.045, 'triangle'));
            }
            const spr = document.getElementById('enemy-fight-sprite');
            if (spr) spr.classList.add('bg-staggered-spr');
            this.render();
        },

        // Called in G.endTurn() right before enemy acts; returns true if enemy turn is SKIPPED due to Stagger!
        consumeStaggerOnEnemyTurn(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state.enemy || !state.enemy._staggered) return false;
            const foe = state.enemy;
            foe._staggered = false;
            // Recover Poise (escalates by +1 up to cap 6 so bosses cannot be infinitely stunlocked)
            foe._maxPoise = Math.min(6, (foe._maxPoise || 3) + 1);
            foe._poise = foe._maxPoise;
            this.stats.turnsSkipped++;
            const spr = document.getElementById('enemy-fight-sprite');
            if (spr) spr.classList.remove('bg-staggered-spr');
            if (typeof G !== 'undefined') {
                G.addLog(`💫 ${foe.name} is STAGGERED — enemy turn SKIPPED! (Poise restored to ${foe._poise})`, 'heal');
                G.spawnFloatingText?.('enemy-box', '💫 TURN SKIPPED!', 'ft-heal');
            }
            this.render();
            return true;
        },

        // Render compact segmented Poise Bar + Weakness chips inside #enemy-box
        render() {
            const box = document.getElementById('enemy-box');
            if (!box) return;
            const inFight = typeof S !== 'undefined' && S?.screen === 'fight' && !S._spin && S.enemy && S.enemy.hp > 0;
            let row = document.getElementById('bg-poise-row');
            if (!inFight) {
                row?.remove();
                return;
            }
            const foe = this.ensure(S.enemy);
            if (!row) {
                row = document.createElement('div');
                row.id = 'bg-poise-row';
                const hpWrap = box.querySelector('.hp-bar-wrap');
                if (hpWrap) hpWrap.after(row); else box.append(row);
            }
            row.classList.toggle('is-broken', !!foe._staggered);
            if (foe._staggered) {
                row.innerHTML = `<span class="bg-stagger-pill">💥 STAGGERED · +35% DMG · NEXT TURN SKIPPED!</span>`;
                row.title = 'Enemy Poise is broken! All hits deal +35% bonus damage and their next turn is skipped.';
            } else {
                const pips = Array.from({ length: foe._maxPoise }, (_, i) =>
                    `<i class="bg-pip${i < foe._poise ? ' on' : ''}"></i>`
                ).join('');
                const weaks = foe._weaknesses.map(w => {
                    const t = TAGS[w];
                    return t ? `<span class="bg-weak-tag" style="--bg-ink:${t.ink}">${t.icon} ${t.label}</span>` : '';
                }).join('');
                row.innerHTML = `<span class="bg-pips" title="Break all ${foe._maxPoise} Poise shields using matching Weaknesses to STAGGER the foe (+35% DMG & skip their turn)!">🛡 <b>${foe._poise}/${foe._maxPoise}</b> ${pips}</span><span class="bg-weaks">${weaks}</span>`;
            }
        },

        // Stamp subtle 🎯 WEAK chips on hand cards that hit the enemy's active Weakness
        highlightHand() {
            const ha = document.getElementById('hand-area');
            if (!ha || typeof S === 'undefined' || !Array.isArray(S.hand)) return;
            const inFight = S.screen === 'fight' && !S._spin && !S._finished && S.enemy?.hp > 0 && !S.enemy._staggered;
            const cards = [...ha.children];
            for (let i = 0; i < cards.length; i++) {
                const el = cards[i];
                el.querySelector('.bg-card-weak')?.remove();
                if (!inFight || el.classList.contains('unafford')) continue;
                const inst = S.hand[i];
                if (!inst) continue;
                const card = typeof cardDataForInstance === 'function' ? cardDataForInstance(inst) : null;
                if (!card) continue;
                const cost = typeof G !== 'undefined' && typeof G.handCost === 'function' ? G.handCost(inst, card) : (card.cost || 0);
                if (cost > (S.energy || 0)) continue;
                const hit = this.matchesCard(card, inst, cost, S.enemy);
                if (!hit) continue;
                const meta = TAGS[hit];
                const badge = document.createElement('span');
                badge.className = 'bg-card-weak';
                badge.style.setProperty('--bg-ink', meta.ink);
                badge.setAttribute('aria-hidden', 'true');
                badge.textContent = S.enemy._poise <= 1 ? '💥 BREAK!' : `${meta.icon} WEAK`;
                el.append(badge);
            }
        }
    };

    window.BreakGauge = BreakGauge;
})();
