// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXVIII)
// 8-COMBO TACTICAL SETUP → FINISHER ENGINE + HAND GLOW + HIT-BOX / CLIP-BOX VFX
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const OIL_SPECIALS = new Set([
        'hot_sauce', 'spicy', 'capsaicin_burst', 'grease_bomb', 'grease_slick'
    ]);
    const VENOM_SPECIALS = new Set([
        'poison3', 'poison_dart', 'toxic_sludge', 'plague_flask', 'volatile_brew'
    ]);
    const SHATTER_SPECIALS = new Set([
        'vibe_scan', 'shatter_guard', 'shiv_barrage', 'vuln2', 'weak2', 'weak',
        'vuln_strike', 'weakening_blow', 'throne_breaker'
    ]);
    const SURGE_SPECIALS = new Set([
        'energy', 'draw', 'shift_bristol', 'blood_oath', 'overclock', 'str2', 'str2press3'
    ]);

    const SETUPS = Object.freeze({
        oil: {
            id: 'oil', icon: '🔥', name: 'OIL & SPARK', ink: '#ff6e38',
            armed: '🔥 OIL & SPARK ARMED → Next Attack +5 DMG',
            short: '🔥 +5 DMG',
            finisher: 'attack', bonusDmg: 5, bonusBlk: 0, bonusLimit: 0,
            how: 'Play a Heat / Spice / Grease card → Follow with any Attack.'
        },
        bastion: {
            id: 'bastion', icon: '🛡', name: 'BASTION COUNTER', ink: '#5ee8ff',
            armed: '🛡 BASTION COUNTER ARMED → Next Attack +4 DMG · +2 BLK',
            short: '🛡 +4/+2',
            finisher: 'attack', bonusDmg: 4, bonusBlk: 2, bonusLimit: 0,
            how: 'Play any Block card → Counter-strike with any Attack.'
        },
        venom: {
            id: 'venom', icon: '☠️', name: 'VENOM DETONATION', ink: '#7dff66',
            armed: '☠️ VENOM DETONATION ARMED → Next Attack detonates Poison (min +5 DMG)',
            short: '☠️ DETONATE',
            finisher: 'attack', bonusDmg: 5, bonusBlk: 0, bonusLimit: 0, venomDetonate: true,
            how: 'Play any Poison card → Detonate enemy Poison with an Attack (keeps Poison!).'
        },
        shatter: {
            id: 'shatter', icon: '💥', name: 'CRACK & SHATTER', ink: '#ff4e78',
            armed: '💥 CRACK & SHATTER ARMED → Next Attack strips 10 Block & +5 DMG',
            short: '💥 PIERCE +5',
            finisher: 'attack', bonusDmg: 5, bonusBlk: 0, bonusLimit: 0, stripBlock: 10,
            how: 'Play a Vulnerable / Weak / Scan / Shatter card → Crush armor with an Attack.'
        },
        surge: {
            id: 'surge', icon: '⚡', name: 'OVERCLOCK SURGE', ink: '#c87cff',
            armed: '⚡ OVERCLOCK SURGE ARMED → Next 2+ Cost Card +4 DMG/BLK & +1 Limit',
            short: '⚡ +4 & +1 LIM',
            finisher: 'heavy', bonusDmg: 4, bonusBlk: 4, bonusLimit: 1,
            how: 'Play an Energy / Draw / Power Skill → Unleash a 2+ Energy card.'
        },
        alleyoop: {
            id: 'alleyoop', icon: '🐾', name: 'SQUAD ALLEY-OOP', ink: '#ffe066',
            armed: '🐾 SQUAD ALLEY-OOP ARMED → Next Attack +6 DMG',
            short: '🐾 +6 DMG',
            finisher: 'attack', bonusDmg: 6, bonusBlk: 0, bonusLimit: 0,
            how: 'Trigger Companion Tag-In or Squad Intercept → Follow with any Attack.'
        },
        stance: {
            id: 'stance', icon: '✨', name: 'STANCE HARMONY', ink: '#72f5d8',
            armed: '✨ STANCE HARMONY ARMED → Next Card refunds +1⚡ & −1.5 Stress',
            short: '✨ +1⚡ −1.5🧠',
            finisher: 'any', bonusDmg: 0, bonusBlk: 0, bonusLimit: 0, bonusEnergy: 1, bonusRelief: 1.5,
            how: 'Shift Bristol Stance mid-turn → Next card refunds +1 Energy & −1.5 Stress.'
        }
    });

    const ComboEngine = {
        SETUPS,
        _armed: null,
        _overdriveFiredTurn: -1,
        _stanceFiredTurn: -1,
        _turnChain: 0,
        stats: { triggered: 0, totalBonusDmg: 0, totalBonusBlk: 0, overdrives: 0, maxChain: 0 },

        _reduced() {
            try {
                if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) return true;
            } catch (_) {}
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        resetFight() {
            this._armed = null;
            this._overdriveFiredTurn = -1;
            this._stanceFiredTurn = -1;
            this._turnChain = 0;
            this.clearTargetBox();
            this.syncPill();
            this.highlightHand();
            if (typeof ImpactPhysics !== 'undefined') ImpactPhysics.resetFight();
        },

        resetTurn() {
            this._armed = null;
            this._turnChain = 0;
            this.clearTargetBox();
            this.syncPill();
            this.highlightHand();
        },

        arm(setupId) {
            if (!SETUPS[setupId]) return false;
            this._armed = setupId;
            this.syncPill();
            this.highlightHand();
            return true;
        },

        armed() {
            return this._armed ? SETUPS[this._armed] : null;
        },

        matches(setup, card, costPaid) {
            if (!setup || !card) return false;
            if (setup.finisher === 'any') return true;
            if (setup.finisher === 'attack') return card.type === 'attack';
            if (setup.finisher === 'heavy') return Number(costPaid) >= 2 || Number(card.cost) >= 2;
            return false;
        },

        previewBonus(card, costPaid, state) {
            const cur = this.armed();
            if (!cur || !this.matches(cur, card, costPaid)) return null;
            const st = state || (typeof S !== 'undefined' ? S : null);
            const psn = Number(st?.enemy?.buffs?.poison) || 0;
            const dmg = cur.venomDetonate ? Math.max(cur.bonusDmg, psn) : (card.type === 'attack' || cur.finisher === 'attack' ? cur.bonusDmg : 0);
            const blk = (cur.bonusBlk > 0 && (cur.finisher !== 'heavy' || card.type !== 'attack')) ? cur.bonusBlk : 0;
            const tag = cur.venomDetonate
                ? `☠️ +${dmg} VENOM`
                : cur.short;
            return { setup: cur, dmg, blk, strip: cur.stripBlock || 0, limit: cur.bonusLimit || 0, energy: cur.bonusEnergy || 0, relief: cur.bonusRelief || 0, tag };
        },

        // Triggered when Bristol Stance shifts during live player turn
        onStanceShift() {
            if (typeof S === 'undefined' || !S || S._spin || S.screen !== 'fight' || S._turnEnding || S._finished) return false;
            if (this._stanceFiredTurn === S.turn) return false;
            if (this._armed && this._armed !== 'stance') return false;
            this._stanceFiredTurn = S.turn;
            return this.arm('stance');
        },

        // Evaluate & fire any armed Setup Combo when a card resolves in live combat (never during preview!)
        onCardPlayed(card, costPaid, state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!st || st._spin || !card || !st.enemy || st.enemy.hp <= 0) return null;

            let fired = null;
            const cur = this.armed();

            // 1. Check if this card completes the currently armed Setup Combo!
            if (cur && this.matches(cur, card, costPaid)) {
                fired = cur;
                this._armed = null;
                this.stats.triggered++;
                this._turnChain++;
                if (this._turnChain > this.stats.maxChain) this.stats.maxChain = this._turnChain;

                let stripped = 0;
                if (cur.stripBlock > 0 && st.enemy.block > 0) {
                    stripped = Math.min(cur.stripBlock, st.enemy.block);
                    st.enemy.block -= stripped;
                }

                let dealtBonus = 0;
                const momMult = typeof ImpactPhysics !== 'undefined' ? ImpactPhysics.comboMultiplier() : 1;
                const conW3 = (typeof Constellation !== 'undefined' && Constellation.has('w3')) ? 2 : 0;
                const baseRawDmg = (cur.venomDetonate
                    ? Math.max(cur.bonusDmg, Number(st.enemy.buffs?.poison) || 0)
                    : cur.bonusDmg) + (cur.bonusDmg > 0 || cur.venomDetonate ? conW3 : 0);
                const rawDmg = baseRawDmg > 0 ? Math.round(baseRawDmg * momMult) : 0;
                if (rawDmg > 0 && st.enemy.hp > 0 && (card.type === 'attack' || cur.finisher === 'attack')) {
                    const preHp = st.enemy.hp;
                    const preBlk = st.enemy.block || 0;
                    if (typeof G !== 'undefined' && typeof G.dealDmg === 'function') {
                        G.dealDmg(rawDmg, { ...card, name: cur.name });
                    } else {
                        st.enemy.hp = Math.max(0, st.enemy.hp - rawDmg);
                    }
                    dealtBonus = Math.max(0, (preHp + preBlk) - (st.enemy.hp + (st.enemy.block || 0)));
                    this.stats.totalBonusDmg += dealtBonus;
                }
                if (cur.bonusBlk > 0 && (cur.finisher !== 'heavy' || card.type !== 'attack')) {
                    st.block = (st.block || 0) + cur.bonusBlk;
                    this.stats.totalBonusBlk += cur.bonusBlk;
                }
                if (cur.bonusLimit > 0) {
                    st.pounceCharge = Math.min(4, (st.pounceCharge || 0) + cur.bonusLimit);
                }
                if (cur.bonusEnergy > 0) {
                    st.energy = (st.energy || 0) + cur.bonusEnergy;
                }
                if (cur.bonusRelief > 0) {
                    st.stress = Math.max(0, Math.round(((st.stress || 0) - cur.bonusRelief) * 10) / 10);
                }

                const parts = [];
                if (stripped > 0) parts.push(`−${stripped} BLK`);
                if (dealtBonus > 0) parts.push(`+${dealtBonus} DMG`);
                if (cur.bonusBlk > 0 && (cur.finisher !== 'heavy' || card.type !== 'attack')) parts.push(`+${cur.bonusBlk} BLK`);
                if (cur.bonusLimit > 0) parts.push(`+${cur.bonusLimit} LIMIT`);
                if (cur.bonusEnergy > 0) parts.push(`+${cur.bonusEnergy}⚡`);
                if (cur.bonusRelief > 0) parts.push(`−${cur.bonusRelief}🧠`);
                if (typeof G !== 'undefined') {
                    G.addLog(`${cur.icon} COMBO FINISHER · ${cur.name}${this._turnChain >= 2 ? ` (${this._turnChain}× CHAIN!)` : ''}! (${parts.join(' · ')})`, 'heal');
                    G.spawnFloatingText?.('enemy-box', `${cur.icon} ${cur.name}!`, 'ft-damage');
                }
                this.fx(cur, this._turnChain);
                if (typeof ImpactPhysics !== 'undefined') ImpactPhysics.onComboFinisher(cur, dealtBonus);
                if (typeof CharmSynergies !== 'undefined') CharmSynergies.onComboFired(st);
                if (typeof BreakGauge !== 'undefined') BreakGauge.onComboFinisher(cur, st);
                if (typeof WeaponEvolution !== 'undefined') WeaponEvolution.gainMastery(1, 'Combo Finisher', st);
                if (typeof TurnReplay !== 'undefined') TurnReplay.record('combo', `${cur.icon} ${cur.name}`, parts.join(' · '), st);
                if (typeof DamageMeter !== 'undefined' && dealtBonus > 0) DamageMeter.recordDamage(dealtBonus, `🔥 ${cur.name}`, 'combos');
                if (typeof BountyBoard !== 'undefined') BountyBoard.onEvent('combo', 1, st);
            }

            // 2. Check 4-Card Overdrive Chain (once per turn -> +1 Refunded Energy!)
            const playedCnt = Number(st.cardsPlayedThisTurn) || 0;
            if (playedCnt >= 4 && this._overdriveFiredTurn !== st.turn) {
                this._overdriveFiredTurn = st.turn;
                this.stats.overdrives++;
                st.energy = (st.energy || 0) + 1;
                if (typeof G !== 'undefined') {
                    G.addLog('🌪️ 4-CARD OVERDRIVE CHAIN! +1 Bonus Energy refunded!', 'heal');
                    G.spawnFloatingText?.('hero-box', '🌪️ OVERDRIVE +1⚡', 'ft-heal');
                }
                this.fx({ id: 'overdrive', icon: '🌪️', name: '4-CARD OVERDRIVE', ink: '#ffe066' }, this._turnChain);
            }

            // 3. Arm the next Setup Combo based on this card's tactical school
            if (card.type === 'block') {
                this._armed = 'bastion';
            } else if (VENOM_SPECIALS.has(card.sp) || VENOM_SPECIALS.has(card.id)) {
                this._armed = 'venom';
            } else if (SHATTER_SPECIALS.has(card.sp) || SHATTER_SPECIALS.has(card.id)) {
                this._armed = 'shatter';
            } else if (OIL_SPECIALS.has(card.sp) || OIL_SPECIALS.has(card.id)) {
                this._armed = 'oil';
            } else if ((card.type === 'skill' || card.type === 'power') && (SURGE_SPECIALS.has(card.sp) || (card.desc && /energy|draw/i.test(card.desc)))) {
                this._armed = 'surge';
            } else if (fired) {
                this._armed = null;
            }

            this.syncPill();
            this.highlightHand();
            return fired;
        },

        // Triggered on Companion Tag-In or Squad Intercept to arm Squad Alley-Oop!
        onSquadAction() {
            if (typeof S === 'undefined' || !S || S._spin || S.screen !== 'fight') return false;
            return this.arm('alleyoop');
        },

        // Live Hand-Card Finisher Glow & Badges so matching finishers light up immediately!
        highlightHand() {
            const ha = document.getElementById('hand-area');
            if (!ha || typeof S === 'undefined' || !Array.isArray(S.hand)) return;
            const cur = this.armed();
            const inFight = S.screen === 'fight' && !S._spin && !S._finished && S.enemy?.hp > 0;
            const cards = [...ha.children];
            for (let i = 0; i < cards.length; i++) {
                const el = cards[i];
                el.classList.remove('cb-finisher-ready');
                el.style.removeProperty('--cb-ink');
                el.querySelector('.cb-finisher-chip')?.remove();
                if (!cur || !inFight || el.classList.contains('unafford')) continue;
                const inst = S.hand[i];
                if (!inst) continue;
                const card = typeof cardDataForInstance === 'function' ? cardDataForInstance(inst) : (typeof CARDS !== 'undefined' ? CARDS[inst.cid] : null);
                if (!card) continue;
                const cost = typeof G !== 'undefined' && typeof G.handCost === 'function' ? G.handCost(inst, card) : (card.cost || 0);
                if (cost > (S.energy || 0)) continue;
                const bonus = this.previewBonus(card, cost, S);
                if (!bonus) continue;
                el.classList.add('cb-finisher-ready');
                el.style.setProperty('--cb-ink', cur.ink);
                const chip = document.createElement('span');
                chip.className = 'cb-finisher-chip';
                chip.setAttribute('aria-hidden', 'true');
                chip.textContent = bonus.tag;
                el.append(chip);
            }
        },

        // Tactical Target Hit-Box Lock-On Frame snapped onto Enemy Sprite on Card Hover
        showTargetBox(card, costPaid, tone = 'attack') {
            this.clearTargetBox();
            if (this._reduced() || typeof S === 'undefined' || S.screen !== 'fight' || !S.enemy || S.enemy.hp <= 0) return;
            if (!card || (card.type !== 'attack' && tone !== 'lethal' && !this.previewBonus(card, costPaid, S))) return;
            const wrap = document.getElementById('enemy-sprite-wrap') || document.getElementById('enemy-box');
            if (!wrap) return;
            const bonus = this.previewBonus(card, costPaid, S);
            const ink = tone === 'lethal' ? '#ff4a68' : bonus ? bonus.setup.ink : '#ffbe55';
            const label = tone === 'lethal'
                ? '☠ LETHAL LOCK'
                : bonus ? `${bonus.setup.icon} ${bonus.setup.name}` : '🎯 TARGET LOCK';
            const ret = document.createElement('div');
            ret.id = 'cb-target-reticle';
            ret.className = `cb-target-reticle${tone === 'lethal' ? ' is-lethal' : bonus ? ' is-combo' : ''}`;
            ret.setAttribute('aria-hidden', 'true');
            ret.style.setProperty('--cb-ink', ink);
            ret.innerHTML = `<i class="cb-corner tl"></i><i class="cb-corner tr"></i><i class="cb-corner bl"></i><i class="cb-corner br"></i><span class="cb-ret-lbl">${label}</span>`;
            wrap.append(ret);
        },

        clearTargetBox() {
            document.getElementById('cb-target-reticle')?.remove();
        },

        // Crisp Multi-Angle Hit-Box Impact Ring, Clip-Path Dual Slash & Hit-Stop Punch VFX
        fx(setup, chainCount = 1) {
            if (this._reduced() || !setup) return;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return;
            const target = document.getElementById('enemy-sprite-wrap') || arena;
            const burst = document.createElement('div');
            burst.className = `cb-combo-burst cb-combo-${setup.id}`;
            burst.setAttribute('aria-hidden', 'true');
            burst.style.setProperty('--cb-ink', setup.ink || '#ffe066');
            const chainBadge = chainCount >= 2 ? ` · ${chainCount}× CHAIN!` : '';
            burst.innerHTML =
                `<span class="cb-hitbox-ring"></span>` +
                `<span class="cb-clip-slash"></span>` +
                `<span class="cb-clip-slash cb-clip-slash-2"></span>` +
                `<span class="cb-combo-tag">${setup.icon} ${setup.name}${chainBadge}</span>`;
            target.append(burst);

            const spr = document.getElementById('enemy-fight-sprite');
            if (spr && setup.id !== 'overdrive' && setup.id !== 'stance') {
                spr.classList.remove('cb-hitstop');
                void spr.offsetWidth;
                spr.classList.add('cb-hitstop');
                setTimeout(() => spr.classList.remove('cb-hitstop'), 260);
                arena.classList.remove('cb-arena-shake');
                void arena.offsetWidth;
                arena.classList.add('cb-arena-shake');
                setTimeout(() => arena.classList.remove('cb-arena-shake'), 300);
            }
            setTimeout(() => burst.remove(), 860);
        },

        syncPill() {
            let pill = document.getElementById('cb-setup-pill');
            const cur = this.armed();
            const inFight = typeof S !== 'undefined' && S?.screen === 'fight' && !S._spin && !S._finished && S.enemy?.hp > 0;
            if (!cur || !inFight) {
                pill?.remove();
                return;
            }
            const bar = document.querySelector('#s-fight .energy-bar') || document.querySelector('#s-fight .hand-meta') || document.getElementById('hand-area')?.parentElement;
            if (!bar) return;
            if (!pill) {
                pill = document.createElement('button');
                pill.type = 'button';
                pill.id = 'cb-setup-pill';
                pill.setAttribute('role', 'status');
                pill.title = 'Click to view all 8 Setup → Finisher Combos & run stats';
                pill.onclick = () => this.openCodex();
                const ha = document.getElementById('hand-area');
                if (ha) ha.before(pill); else bar.append(pill);
            }
            pill.style.setProperty('--cb-ink', cur.ink);
            pill.textContent = cur.armed;
        },

        // Interactive 8-Combo Tactical Codex & Live Run Telemetry Popover
        openCodex() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const rows = Object.values(SETUPS).map(s =>
                `<div class="cb-codex-row" style="--cb-ink:${s.ink}">` +
                `<div class="cb-codex-head"><strong>${s.icon} ${s.name}</strong><span>${s.short}</span></div>` +
                `<p>${s.how}</p></div>`
            ).join('') +
                `<div class="cb-codex-row" style="--cb-ink:#ffe066">` +
                `<div class="cb-codex-head"><strong>🌪️ 4-CARD OVERDRIVE</strong><span>+1⚡ REFUND</span></div>` +
                `<p>Play 4 cards in a single turn → Automatically refunds +1 Bonus Energy!</p></div>`;
            const summary = `<div class="cb-codex-stats">` +
                `<span>⚡ Combos Fired: <b>${this.stats.triggered}</b></span>` +
                `<span>⚔ Bonus DMG: <b>${this.stats.totalBonusDmg}</b></span>` +
                `<span>🛡 Bonus BLK: <b>${this.stats.totalBonusBlk}</b></span>` +
                `<span>🌪️ Overdrives: <b>${this.stats.overdrives}</b></span>` +
                `</div>`;
            G.popShow('⚡ Tactical Setup → Finisher Combo Codex (8 Combos)',
                `<section class="cb-codex-modal">${summary}<div class="cb-codex-grid">${rows}</div></section>`,
                null, 'Back to Fight');
            SFX.play?.('click');
            return true;
        }
    };

    window.ComboEngine = ComboEngine;
})();
