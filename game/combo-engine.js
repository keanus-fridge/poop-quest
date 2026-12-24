// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXVII)
// TACTICAL SETUP → FINISHER COMBO ENGINE + HIT-BOX / CLIP-BOX IMPACT VFX
// 5 Real Setup Combos with Live Armed Indicator & High-Impact Finisher FX
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DEBUFF_SPECIALS = new Set([
        'hot_sauce', 'spicy', 'vibe_scan', 'grease_slick', 'toxic_sludge',
        'plague_flask', 'shatter_guard', 'volatile_brew', 'capsaicin_burst',
        'shiv_barrage', 'cramp_hex', 'weak'
    ]);
    const SURGE_SPECIALS = new Set([
        'energy', 'draw', 'shift_bristol', 'blood_oath', 'overclock', 'str2', 'str2press3'
    ]);

    const SETUPS = Object.freeze({
        oil: {
            id: 'oil', icon: '🔥', name: 'OIL & SPARK', ink: '#ff6e38',
            armed: '🔥 OIL & SPARK ARMED → Next Attack +5 DMG',
            finisher: 'attack', bonusDmg: 5, bonusBlk: 0, bonusLimit: 0
        },
        bastion: {
            id: 'bastion', icon: '🛡', name: 'BASTION COUNTER', ink: '#5ee8ff',
            armed: '🛡 BASTION COUNTER ARMED → Next Attack +4 DMG · +2 BLK',
            finisher: 'attack', bonusDmg: 4, bonusBlk: 2, bonusLimit: 0
        },
        surge: {
            id: 'surge', icon: '⚡', name: 'OVERCLOCK SURGE', ink: '#c87cff',
            armed: '⚡ OVERCLOCK SURGE ARMED → Next 2+ Cost Card +4 DMG/BLK & +1 Limit',
            finisher: 'heavy', bonusDmg: 4, bonusBlk: 4, bonusLimit: 1
        },
        alleyoop: {
            id: 'alleyoop', icon: '🐾', name: 'SQUAD ALLEY-OOP', ink: '#ffe066',
            armed: '🐾 SQUAD ALLEY-OOP ARMED → Next Attack +6 DMG',
            finisher: 'attack', bonusDmg: 6, bonusBlk: 0, bonusLimit: 0
        }
    });

    const ComboEngine = {
        SETUPS,
        _armed: null,
        _overdriveFiredTurn: -1,
        stats: { triggered: 0, totalBonusDmg: 0, totalBonusBlk: 0, overdrives: 0 },

        _reduced() {
            try {
                if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) return true;
            } catch (_) {}
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        resetFight() {
            this._armed = null;
            this._overdriveFiredTurn = -1;
            this.syncPill();
        },

        resetTurn() {
            this._armed = null;
            this.syncPill();
        },

        arm(setupId) {
            if (!SETUPS[setupId]) return false;
            this._armed = setupId;
            this.syncPill();
            return true;
        },

        armed() {
            return this._armed ? SETUPS[this._armed] : null;
        },

        // Evaluate & fire any armed Setup Combo when a card resolves in live combat (never during preview!)
        onCardPlayed(card, costPaid, state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!st || st._spin || !card || !st.enemy || st.enemy.hp <= 0) return null;

            let fired = null;
            const cur = this.armed();

            // 1. Check if this card completes the currently armed Setup Combo!
            if (cur) {
                const matchesAttack = cur.finisher === 'attack' && card.type === 'attack';
                const matchesHeavy = cur.finisher === 'heavy' && (Number(costPaid) >= 2 || Number(card.cost) >= 2);
                if (matchesAttack || matchesHeavy) {
                    fired = cur;
                    this._armed = null;
                    this.stats.triggered++;

                    let dealtBonus = 0;
                    if (cur.bonusDmg > 0 && st.enemy.hp > 0 && (card.type === 'attack' || cur.finisher === 'attack')) {
                        const preHp = st.enemy.hp;
                        const preBlk = st.enemy.block || 0;
                        if (typeof G !== 'undefined' && typeof G.dealDmg === 'function') {
                            G.dealDmg(cur.bonusDmg, { ...card, name: cur.name });
                        } else {
                            st.enemy.hp = Math.max(0, st.enemy.hp - cur.bonusDmg);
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

                    const parts = [];
                    if (dealtBonus > 0) parts.push(`+${dealtBonus} DMG`);
                    if (cur.bonusBlk > 0 && (cur.finisher !== 'heavy' || card.type !== 'attack')) parts.push(`+${cur.bonusBlk} BLK`);
                    if (cur.bonusLimit > 0) parts.push(`+${cur.bonusLimit} LIMIT`);
                    if (typeof G !== 'undefined') {
                        G.addLog(`${cur.icon} COMBO FINISHER · ${cur.name}! (${parts.join(' · ')})`, 'heal');
                        G.spawnFloatingText?.('enemy-box', `${cur.icon} ${cur.name}!`, 'ft-damage');
                    }
                    this.fx(cur);
                }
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
                this.fx({ id: 'overdrive', icon: '🌪️', name: '4-CARD OVERDRIVE', ink: '#ffe066' });
            }

            // 3. Arm the next Setup Combo based on this card's role (if not just consumed by itself)
            if (card.type === 'block') {
                this._armed = 'bastion';
            } else if (DEBUFF_SPECIALS.has(card.sp) || DEBUFF_SPECIALS.has(card.id)) {
                this._armed = 'oil';
            } else if ((card.type === 'skill' || card.type === 'power') && (SURGE_SPECIALS.has(card.sp) || (card.desc && /energy|draw/i.test(card.desc)))) {
                this._armed = 'surge';
            } else if (fired) {
                this._armed = null;
            }

            this.syncPill();
            return fired;
        },

        // Triggered on Companion Tag-In or Squad Intercept to arm Squad Alley-Oop!
        onSquadAction() {
            if (typeof S === 'undefined' || !S || S._spin || S.screen !== 'fight') return false;
            return this.arm('alleyoop');
        },

        // Crisp Hit-Box Impact Ring, Clip-Path Slash Flash & Hit-Stop Punch VFX
        fx(setup) {
            if (this._reduced() || !setup) return;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return;
            const target = document.getElementById('enemy-sprite-wrap') || arena;
            const burst = document.createElement('div');
            burst.className = `cb-combo-burst cb-combo-${setup.id}`;
            burst.setAttribute('aria-hidden', 'true');
            burst.style.setProperty('--cb-ink', setup.ink || '#ffe066');
            burst.innerHTML =
                `<span class="cb-hitbox-ring"></span>` +
                `<span class="cb-clip-slash"></span>` +
                `<span class="cb-combo-tag">${setup.icon} ${setup.name}!</span>`;
            target.append(burst);

            // Micro hit-stop recoil punch on enemy sprite
            const spr = document.getElementById('enemy-fight-sprite');
            if (spr && setup.id !== 'overdrive') {
                spr.classList.remove('cb-hitstop');
                void spr.offsetWidth;
                spr.classList.add('cb-hitstop');
                setTimeout(() => spr.classList.remove('cb-hitstop'), 260);
            }
            setTimeout(() => burst.remove(), 820);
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
                pill = document.createElement('div');
                pill.id = 'cb-setup-pill';
                pill.setAttribute('role', 'status');
                const ha = document.getElementById('hand-area');
                if (ha) ha.before(pill); else bar.append(pill);
            }
            pill.style.setProperty('--cb-ink', cur.ink);
            pill.textContent = cur.armed;
        }
    };

    window.ComboEngine = ComboEngine;
})();
