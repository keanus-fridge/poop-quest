// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXIII)
// LIVE TACTICAL SQUAD FORMATIONS & DUAL-ALLY ASSIST CHAINS
// 3 Swappable Formations (1×/turn, free · Hotkey [M]) + Dual-Ally Assist
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const STANCES = Object.freeze({
        phalanx: {
            id: 'phalanx', icon: '🛡', short: 'Phalanx', name: 'Porcelain Phalanx',
            ink: '#5ee8ff',
            perk: '+2 Block (Turn 2+) · Squad Intercept +3 Blk · Assist Chain +3 Blk',
            tradeoff: 'Balanced defensive wall'
        },
        blitz: {
            id: 'blitz', icon: '⚔️', short: 'Blitz', name: 'Vanguard Blitz',
            ink: '#ff6e38',
            perk: '+20% Attack DMG · Assist Chain +4 DMG',
            tradeoff: 'Block cards −2 Blk (min 1)'
        },
        tempo: {
            id: 'tempo', icon: '⚡', short: 'Tempo', name: 'Arcane Tempo',
            ink: '#c87cff',
            perk: '−1.0 Stress/turn · 3rd card grants +1 Limit & Draw 1',
            tradeoff: '−10% Attack DMG (waived vs Staggered foes)'
        }
    });
    const ORDER = ['phalanx', 'blitz', 'tempo'];

    const Formation = {
        STANCES,
        ORDER,
        active: 'phalanx',
        _swappedTurn: -1,
        _assistFiredTurn: -1,
        _tempoDrawTurn: -1,
        stats: { swaps: 0, assists: 0, tempoDraws: 0 },

        current() {
            return STANCES[this.active] || STANCES.phalanx;
        },

        resetFight() {
            this.active = 'phalanx';
            this._swappedTurn = -1;
            this._assistFiredTurn = -1;
            this._tempoDrawTurn = -1;
        },

        canSwap(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || state.screen !== 'fight' || state._turnEnding || state._ultimateAnimating || state._finished) return false;
            return this._swappedTurn !== state.turn;
        },

        set(id, state = (typeof S !== 'undefined' ? S : null)) {
            if (!STANCES[id]) return false;
            if (!state || state._spin || state.screen !== 'fight') return false;
            if (this.active === id) return false;
            if (this._swappedTurn === state.turn) {
                G.addLog?.('⏳ Formation already shifted this turn — available again next turn.', 'sys');
                return false;
            }
            this.active = id;
            this._swappedTurn = state.turn;
            this.stats.swaps++;
            const st = this.current();
            G.addLog?.(`${st.icon} FORMATION SHIFT → ${st.name.toUpperCase()}! (${st.perk})`, 'heal');
            G.spawnFloatingText?.('hero-box', `${st.icon} ${st.short.toUpperCase()}!`, 'ft-heal');
            if (typeof ImpactPhysics !== 'undefined') {
                ImpactPhysics.spawnBurst('hero', st.ink, 14, { power: 0.9, hex: id === 'phalanx' });
            }
            SFX.play?.('click');
            G.updateFightUI?.();
            return true;
        },

        cycle(state = (typeof S !== 'undefined' ? S : null)) {
            const idx = ORDER.indexOf(this.active);
            return this.set(ORDER[(idx + 1) % ORDER.length], state);
        },

        // Turn-start formation passives
        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.active === 'phalanx' && (state.turn || 1) >= 2) {
                state.block = (state.block || 0) + 2;
                G.addLog?.('🛡 Porcelain Phalanx: +2 Turn-Start Block!', 'blk');
                G.spawnFloatingText?.('hero-box', '+2🛡 PHALANX', 'ft-block');
            } else if (this.active === 'tempo' && (state.stress || 0) > 0) {
                const drop = Math.min(1, state.stress);
                state.stress = Math.max(0, Math.round((state.stress - drop) * 10) / 10);
                G.addLog?.(`⚡ Arcane Tempo: −${drop.toFixed(1)} Stress cleared!`, 'heal');
            }
        },

        // Attack damage scaling (live & Folio.predict preview!)
        scaleAttack(raw, card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card || card.type !== 'attack') return raw;
            if (this.active === 'blitz') return Math.round(raw * 1.2);
            if (this.active === 'tempo') {
                const staggered = typeof BreakGauge !== 'undefined' && BreakGauge.isStaggered(state.enemy);
                return staggered ? raw : Math.max(1, Math.round(raw * 0.9));
            }
            return raw;
        },

        // Block card adjustment (Blitz trade-off: -2 Block, min 1)
        adjustBlock(blk, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return blk;
            if (this.active === 'blitz') return Math.max(1, blk - 2);
            return blk;
        },

        // Extra Squad Intercept Block when in Porcelain Phalanx!
        interceptBonus(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 0;
            return this.active === 'phalanx' ? 3 : 0;
        },

        // Both Companions alive check for Dual-Ally Assist Chain
        bothAlliesAlive(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || !Array.isArray(state.companions) || state.companions.length < 2) return false;
            if (typeof PartySurvival === 'undefined') return true;
            return PartySurvival.livingAllies(state).length >= 2;
        },

        // Per-card hook: triggers Arcane Tempo 3rd-card bonus & Dual-Ally Assist Chain!
        onCardPlayed(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card || !state.enemy || state.enemy.hp <= 0) return null;
            const played = Number(state.cardsPlayedThisTurn) || 0;

            // 1. Arcane Tempo: 3rd card each turn grants +1 Limit Charge & Draw 1!
            if (this.active === 'tempo' && played >= 3 && this._tempoDrawTurn !== state.turn) {
                this._tempoDrawTurn = state.turn;
                this.stats.tempoDraws++;
                state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 1);
                G.drawCards?.(1);
                G.addLog?.('⚡ Arcane Tempo: 3rd card granted +1 Limit Charge & Draw 1!', 'heal');
                G.spawnFloatingText?.('hero-box', '⚡ +1 LIM · DRAW 1', 'ft-heal');
            }

            // 2. Dual-Ally Assist Chain (once per turn when BOTH companions are alive & >=2 cards played with an attack or 3rd card!)
            const readyToAssist = this._assistFiredTurn !== state.turn
                && this.bothAlliesAlive(state)
                && (played >= 3 || (played >= 2 && card.type === 'attack'));

            if (readyToAssist) {
                this._assistFiredTurn = state.turn;
                this.stats.assists++;
                const assistDmg = 5 + (this.active === 'blitz' ? 4 : 0) + (typeof WeaponEvolution !== 'undefined' ? WeaponEvolution.assistBonus(state) : 0);
                const assistBlk = 3 + (this.active === 'phalanx' ? 3 : 0) + (typeof Constellation !== 'undefined' && Constellation.has('c4') ? 3 : 0);
                const names = state.companions.slice(0, 2).map(c => c.name).join(' & ');

                const preHp = state.enemy.hp;
                if (typeof G !== 'undefined' && typeof G.dealDmg === 'function') {
                    G.dealDmg(assistDmg, { name: 'Dual-Ally Assist', type: 'skill' });
                } else {
                    state.enemy.hp = Math.max(0, state.enemy.hp - assistDmg);
                }
                const dealt = preHp - state.enemy.hp;
                state.block = (state.block || 0) + assistBlk;

                if (typeof G !== 'undefined') {
                    G.animatePartyAttack?.(null, 'attack');
                    G.addLog?.(`🤝 DUAL-ALLY ASSIST (${names})! +${dealt} DMG & +${assistBlk} Squad Block!`, 'heal');
                    G.spawnFloatingText?.('enemy-box', `🤝 ASSIST −${dealt}`, 'ft-damage');
                    G.spawnFloatingText?.('hero-box', `🤝 +${assistBlk} BLK`, 'ft-block');
                }
                if (typeof ImpactPhysics !== 'undefined') {
                    ImpactPhysics.spawnBurst('enemy', '#ffe066', 20, { power: 1.15, slash: true, dualSlash: true });
                    ImpactPhysics.popNumber('enemy', `🤝 ASSIST!`, 'combo', '#ffe066');
                }
                if (typeof BreakGauge !== 'undefined' && state.enemy._weaknesses?.includes('combo')) {
                    BreakGauge.shave(1, 'combo', state);
                }
                if (typeof TurnReplay !== 'undefined') TurnReplay.record('assist', `🤝 Dual-Ally Assist (${names})`, `+${dealt} DMG & +${assistBlk} Block`, state);
                if (typeof DamageMeter !== 'undefined' && dealt > 0) DamageMeter.recordDamage(dealt, '🤝 Dual-Ally Assist', 'allies');
                if (typeof BountyBoard !== 'undefined') BountyBoard.onEvent('assist', 1, state);
                return { dmg: dealt, blk: assistBlk, names };
            }
            return null;
        },

        // Render compact 3-button Formation Switcher + Dual-Ally Assist status chip inside #hero-companions
        hudHtml(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || state.screen !== 'fight') return '';
            const locked = this._swappedTurn === state.turn;
            const btns = ORDER.map(id => {
                const st = STANCES[id];
                const on = this.active === id;
                const dis = !on && locked;
                const tip = `${st.icon} ${st.name}: ${st.perk}${st.tradeoff ? ' · ' + st.tradeoff : ''}${dis ? ' (Swapped this turn — resets next turn)' : ' · Press [M] to cycle'}`;
                return `<button type="button" class="fm-btn${on ? ' is-on' : ''}" style="--fm-ink:${st.ink}" ${dis ? 'disabled' : ''} title="${tip}" onclick="Formation.set('${id}')">${st.icon}<span>${st.short}</span></button>`;
            }).join('');
            const bothAlive = this.bothAlliesAlive(state);
            const fired = this._assistFiredTurn === state.turn;
            const assistBadge = (state.companions || []).length >= 2
                ? `<span class="fm-assist-chip${!bothAlive ? ' is-ko' : fired ? ' is-used' : ' is-ready'}" title="${!bothAlive ? 'Revive KO Ally to re-enable Dual-Ally Assist Chains!' : fired ? 'Dual-Ally Assist Chain triggered this turn!' : 'Both Allies alive! Play 2+ cards (incl. Attack) or 3 cards to unleash a Dual-Ally Assist Chain!'}">${!bothAlive ? '⚠ ASSIST OFF' : fired ? '✓ ASSISTED' : '🤝 ASSIST READY'}</span>`
                : '';
            return `<span id="fm-stance-dock" class="fm-dock" role="group" aria-label="Squad Formation [M]">${btns}${assistBadge}</span>`;
        }
    };

    window.Formation = Formation;
})();
