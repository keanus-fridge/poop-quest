// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXI)
// CARD FUSION ALCHEMY LAB & MID-RUN ELEMENTAL RUNE SOCKETING
// 6 Socketable Elemental Runes · Shop & Rest Campfire Forge · Save-Safe
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RUNES = Object.freeze({
        ember: {
            id: 'ember', icon: '🔥', name: 'Ember Rune', short: '🔥 EMBER',
            ink: '#ff6e38', cost: 35,
            desc: '+4 Bonus DMG on play & arms 🔥 OIL & SPARK!'
        },
        venom: {
            id: 'venom', icon: '☠️', name: 'Venom Rune', short: '☠️ VENOM',
            ink: '#7dff66', cost: 35,
            desc: 'Inflicts +3 Poison & arms ☠️ VENOM DETONATION!'
        },
        aegis: {
            id: 'aegis', icon: '🛡', name: 'Aegis Rune', short: '🛡 AEGIS',
            ink: '#5ee8ff', cost: 35,
            desc: 'Grants +5 Bonus Block & arms 🛡 BASTION COUNTER!'
        },
        surge: {
            id: 'surge', icon: '⚡', name: 'Surge Rune', short: '⚡ SURGE',
            ink: '#c87cff', cost: 40,
            desc: 'Draw +1 Card & gain +1 Limit Charge when played!'
        },
        pierce: {
            id: 'pierce', icon: '🎯', name: 'Piercing Rune', short: '🎯 PIERCE',
            ink: '#ff4e78', cost: 35,
            desc: 'Strips 6 Enemy Block & inflicts +1 Vulnerable!'
        },
        siphon: {
            id: 'siphon', icon: '🩸', name: 'Siphon Rune', short: '🩸 SIPHON',
            ink: '#ff64a8', cost: 40,
            desc: 'Heals Hero +2 HP & lowest-HP living Ally +2 HP!'
        }
    });

    const CardForge = {
        RUNES,
        _state: { mode: 'shop', nodeId: null, runeId: 'ember', cardId: null },
        stats: { socketed: 0, triggers: 0 },

        isValidRune(id) {
            return typeof id === 'string' && Object.prototype.hasOwnProperty.call(RUNES, id);
        },

        runeOf(instOrId) {
            const rid = typeof instOrId === 'string' ? instOrId : instOrId?.rune;
            return this.isValidRune(rid) ? RUNES[rid] : null;
        },

        allDeckCards(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return [];
            return [...(state.deck || []), ...(state.hand || []), ...(state.discard || [])];
        },

        eligibleCards(state = (typeof S !== 'undefined' ? S : null)) {
            return this.allDeckCards(state).filter(c => c && CARDS[c.cid] && !c.rune);
        },

        // Socket a rune onto a card instance (handles Shop ATP deduction or Free Campfire Rest)
        socket(cardInstId, runeId, opts = {}) {
            if (!this.isValidRune(runeId)) return false;
            const rune = RUNES[runeId];
            const st = opts.state || (typeof S !== 'undefined' ? S : null);
            if (!st) return false;
            const target = this.allDeckCards(st).find(c => String(c.id) === String(cardInstId) && !c.rune);
            if (!target) return false;

            const mode = opts.mode || 'shop';
            if (mode === 'shop') {
                if ((st.atp || 0) < rune.cost) return false;
                st.atp -= rune.cost;
            } else if (mode === 'rest') {
                const nodeId = opts.nodeId;
                if (!nodeId || st.mapCleared?.includes(nodeId)) return false;
                st.mapCleared.push(nodeId);
            }

            target.rune = runeId;
            this.stats.socketed++;
            SFX.play?.('loot');
            if (typeof Journey !== 'undefined') Journey.save?.();
            return true;
        },

        // Live & preview resolution when a runed card is played in combat
        onCardPlayed(inst, card, ctx) {
            const rune = this.runeOf(inst);
            if (!rune) return null;
            const st = ctx?.S || (typeof S !== 'undefined' ? S : null);
            const g = ctx?.G || (typeof G !== 'undefined' ? G : null);
            if (!st || st._spin) return null;
            const live = !ctx?.preview;
            if (live) this.stats.triggers++;

            const foe = st.enemy;
            if (rune.id === 'ember') {
                if (foe && foe.hp > 0) {
                    if (live && g?.dealDmg) g.dealDmg(4, { ...card, name: rune.name });
                    else foe.hp = Math.max(0, foe.hp - 4);
                }
                if (live && typeof ComboEngine !== 'undefined') ComboEngine.arm('oil');
            } else if (rune.id === 'venom') {
                if (foe && foe.hp > 0 && foe.buffs) {
                    foe.buffs.poison = Math.min(12, (foe.buffs.poison || 0) + 3);
                }
                if (live && typeof ComboEngine !== 'undefined') ComboEngine.arm('venom');
            } else if (rune.id === 'aegis') {
                st.block = (st.block || 0) + 5;
                if (live && typeof ComboEngine !== 'undefined') ComboEngine.arm('bastion');
            } else if (rune.id === 'surge') {
                if (live && g?.drawCards) g.drawCards(1);
                st.pounceCharge = Math.min(4, (st.pounceCharge || 0) + 1);
            } else if (rune.id === 'pierce') {
                if (foe && foe.hp > 0) {
                    foe.block = Math.max(0, (foe.block || 0) - 6);
                    if (foe.buffs) foe.buffs.vuln = (foe.buffs.vuln || 0) + 1;
                }
            } else if (rune.id === 'siphon') {
                const heroHeal = Math.min(2, Math.max(0, st.hero.maxHp - st.hero.hp));
                st.hero.hp += heroHeal;
                if (live && typeof PartySurvival !== 'undefined') {
                    const wounded = PartySurvival.livingAllies(st)
                        .map(c => ({ c, v: PartySurvival.vital(c.id, st) }))
                        .filter(x => x.v && x.v.hp < x.v.maxHp)
                        .sort((a, b) => (a.v.hp / a.v.maxHp) - (b.v.hp / b.v.maxHp))[0];
                    if (wounded) {
                        PartySurvival.setAllyHp(wounded.c.id, Math.min(wounded.v.maxHp, wounded.v.hp + 2), st);
                    }
                }
            }

            if (live) {
                g?.addLog?.(`${rune.icon} ${rune.name} (${card.name}): ${rune.desc}`, rune.id === 'aegis' ? 'blk' : rune.id === 'siphon' || rune.id === 'surge' ? 'heal' : 'dmg');
                g?.spawnFloatingText?.(rune.id === 'aegis' || rune.id === 'siphon' || rune.id === 'surge' ? 'hero-box' : 'enemy-box', rune.short, rune.id === 'aegis' ? 'ft-block' : rune.id === 'siphon' || rune.id === 'surge' ? 'ft-heal' : 'ft-damage');
                if (typeof ImpactPhysics !== 'undefined') {
                    const side = (rune.id === 'aegis' || rune.id === 'siphon' || rune.id === 'surge') ? 'hero' : 'enemy';
                    ImpactPhysics.spawnBurst(side, rune.ink, 16, { power: 1.05, slash: side === 'enemy' });
                }
            }
            return rune;
        },

        // Badge HTML stamped on hand card face
        badgeHtml(inst) {
            const r = this.runeOf(inst);
            if (!r) return '';
            return `<span class="cf-rune-badge" style="--cf-ink:${r.ink}" title="${r.name}: ${r.desc}">${r.short}</span>`;
        },

        // Panoramic Elemental Rune Forge Modal (usable from Monty's Shop OR Rest Campfires!)
        openModal(opts = {}) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const mode = opts.mode || 'shop';
            const nodeId = opts.nodeId || null;
            const eligible = this.eligibleCards(S);
            const runeId = this.isValidRune(opts.runeId) ? opts.runeId : (this._state.runeId || 'ember');
            const cardId = opts.cardId && eligible.some(c => String(c.id) === String(opts.cardId))
                ? opts.cardId
                : (eligible[0]?.id || null);
            this._state = { mode, nodeId, runeId, cardId };
            this._renderModal();
            SFX.play?.('click');
            return true;
        },

        selectRune(runeId) {
            if (!this.isValidRune(runeId)) return;
            this._state.runeId = runeId;
            this._renderModal();
            SFX.cardHover?.();
        },

        selectCard(cardId) {
            this._state.cardId = cardId;
            this._renderModal();
            SFX.cardHover?.();
        },

        commitFromModal() {
            const { mode, nodeId, runeId, cardId } = this._state;
            if (!cardId || !this.isValidRune(runeId)) return false;
            const ok = this.socket(cardId, runeId, { mode, nodeId });
            if (!ok) return false;
            const rune = RUNES[runeId];
            const cardInst = this.allDeckCards(S).find(c => String(c.id) === String(cardId));
            const cardName = cardInst ? cardDataForInstance(cardInst).name : 'Card';
            if (mode === 'rest') {
                G.popShow('🔮 Elemental Rune Socketed!',
                    `<p style="color:#f6eedc;line-height:1.45"><b>${rune.icon} ${rune.name}</b> fused permanently into <b>${cardName}</b>!<br><span style="color:${rune.ink}">${rune.desc}</span></p>`,
                    () => G.buildMap(), 'Return to Map', true);
            } else {
                this._state.cardId = this.eligibleCards(S)[0]?.id || null;
                this._renderModal(`${rune.icon} ${rune.name} socketed into ${cardName}!`);
            }
            return true;
        },

        _renderModal(notice = '') {
            const { mode, nodeId, runeId, cardId } = this._state;
            const rune = RUNES[runeId];
            const eligible = this.eligibleCards(S);
            const canAfford = mode === 'rest' || (S.atp || 0) >= rune.cost;
            const canCommit = !!cardId && canAfford;

            const runesHtml = Object.values(RUNES).map(r => {
                const active = r.id === runeId;
                const priceTxt = mode === 'rest' ? 'FREE' : `${r.cost} ATP`;
                return `<button type="button" class="cf-rune-opt${active ? ' selected' : ''}" style="--cf-ink:${r.ink}" onclick="CardForge.selectRune('${r.id}')">` +
                    `<div class="cf-rune-top"><strong>${r.icon} ${r.name}</strong><span>${priceTxt}</span></div>` +
                    `<small>${r.desc}</small></button>`;
            }).join('');

            const cardsHtml = eligible.length
                ? eligible.map(c => {
                    const data = cardDataForInstance(c);
                    const sel = String(c.id) === String(cardId);
                    return `<button type="button" class="cf-card-opt${sel ? ' selected' : ''}" onclick="CardForge.selectCard('${c.id}')">` +
                        `<span class="cf-card-art">${typeof Folio !== 'undefined' ? Folio.art(c.cid) : ''}</span>` +
                        `<span class="cf-card-copy"><strong>${data.name}</strong><small>${data.cost}⚡ · ${data.type.toUpperCase()}</small><em>${data.desc}</em></span>` +
                        `</button>`;
                }).join('')
                : `<p class="cf-empty">Every card in your deck already carries an Elemental Rune!</p>`;

            const selCard = eligible.find(c => String(c.id) === String(cardId));
            const selName = selCard ? cardDataForInstance(selCard).name : 'Pick a card';
            const backHtml = mode === 'rest'
                ? `<button type="button" class="cf-back-btn" onclick="G.doRest('${nodeId}')">‹ Back to Campfire</button>`
                : `<button type="button" class="cf-back-btn" onclick="Shop.openFromForge?.()">‹ Back to Shop</button>`;

            const html = `<section class="cf-modal">` +
                `<div class="cf-bar">${backHtml}<span class="cf-bal">${mode === 'rest' ? '🏕 FREE CAMPFIRE FORGE' : `💰 ${S.atp || 0} ATP`}</span></div>` +
                (notice ? `<div class="cf-notice">${notice}</div>` : '') +
                `<div class="cf-step-lbl">1. Choose an Elemental Rune (6 Runes):</div>` +
                `<div class="cf-rune-grid">${runesHtml}</div>` +
                `<div class="cf-step-lbl">2. Choose an Un-Runed Card (${eligible.length} eligible):</div>` +
                `<div class="cf-card-grid">${cardsHtml}</div>` +
                `<div class="cf-commit-bar" style="--cf-ink:${rune.ink}">` +
                `<div class="cf-preview"><b>${rune.icon} ${rune.name}</b> → <span>${selName}</span> · <small>${rune.desc}</small></div>` +
                `<button type="button" class="cf-commit-btn" ${canCommit ? '' : 'disabled'} onclick="CardForge.commitFromModal()">` +
                `${!cardId ? 'No Eligible Card' : !canAfford ? `Need ${rune.cost - (S.atp || 0)} ATP` : mode === 'rest' ? `🔮 SOCKET FREE` : `🔮 SOCKET · ${rune.cost} ATP`}` +
                `</button></div></section>`;

            G.popShow('🔮 Card Alchemy · Elemental Rune Forge', html, () => {
                if (mode === 'rest') G.buildMap?.();
            }, mode === 'rest' ? 'Leave Anvil' : 'Close Forge');
        }
    };

    window.CardForge = CardForge;
})();
