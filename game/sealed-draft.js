// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LVIII — ACT II FINALE)
// SEALED GAUNTLET DRAFT MODE (BUILD A CUSTOM 12-CARD DECK IN 6 ROUNDS!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SealedDraft = {
        TOTAL_ROUNDS: 6,
        _session: null,
        stats: { completed: 0 },

        pool() {
            if (typeof CARDS === 'undefined') return [];
            return Object.keys(CARDS).filter(cid => {
                const c = CARDS[cid];
                return c && !c.fusionOnly && !c.partyOnly && c.school == null;
            });
        },

        _rollTriple(roundIdx, pickedIds) {
            const all = this.pool();
            const blocks = all.filter(id => CARDS[id].type === 'block');
            const attacks = all.filter(id => CARDS[id].type === 'attack');
            const skills = all.filter(id => CARDS[id].type === 'skill' || CARDS[id].type === 'power');
            const pickOne = (arr, exclude) => {
                const avail = arr.filter(x => !exclude.has(x));
                const src = avail.length ? avail : arr;
                return src[Math.floor(Math.random() * src.length)];
            };
            const chosen = new Set();
            // Guarantee balanced tactical choices every round: 1 Attack, 1 Block/Defense, 1 Skill/Archetype!
            const a = pickOne(attacks, chosen); if (a) chosen.add(a);
            const b = pickOne(roundIdx % 2 === 0 ? blocks : skills, chosen); if (b) chosen.add(b);
            const c = pickOne(all, chosen); if (c) chosen.add(c);
            return [...chosen].slice(0, 3);
        },

        start(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return false;
            this._session = {
                round: 0,
                picks: [],
                options: this._rollTriple(0, [])
            };
            this.renderModal(state);
            return true;
        },

        choose(cid, state = (typeof S !== 'undefined' ? S : null)) {
            if (!this._session || !CARDS[cid] || !state) return false;
            // Each round adds 2 copies -> 6 rounds = crisp 12-card Sealed Gauntlet Deck!
            this._session.picks.push(cid, cid);
            this._session.round++;
            SFX.play?.('click');

            if (this._session.round >= this.TOTAL_ROUNDS) {
                const drafted = this._session.picks.slice();
                state.deck = drafted.map(id => typeof mkInst === 'function' ? mkInst(id) : { id: `sd_${Math.random().toString(36).slice(2, 7)}`, cid: id });
                if (typeof G !== 'undefined' && typeof G.shuffle === 'function') G.shuffle(state.deck);
                state.hand = [];
                state.discard = [];
                state.atp = (state.atp || 0) + 45;
                state._sealedDrafted = true;
                this._session = null;
                this.stats.completed++;
                document.getElementById('game-popover')?.hidePopover?.();
                G.addLog?.('🎴 SEALED GAUNTLET DRAFT COMPLETE! 12-card custom deck locked & +45 Bonus ATP!', 'heal');
                SFX.play?.('loot');
                return true;
            }

            this._session.options = this._rollTriple(this._session.round, this._session.picks);
            this.renderModal(state);
            return true;
        },

        renderModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (!this._session || typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const { round, picks, options } = this._session;
            const cardsHtml = options.map(cid => {
                const c = CARDS[cid];
                const syn = typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.synergyFor(cid, state) : null;
                const synBadge = syn ? `<span class="da-syn-chip" style="--da-ink:${syn.ink}">${syn.label}</span>` : '';
                return `<button type="button" class="sd-card sd-type-${c.type}" data-draft-cid="${cid}" onclick="SealedDraft.choose('${cid}',S)">` +
                    `${synBadge}` +
                    `<div class="sd-head"><strong>${c.name}</strong><span>${c.cost}⚡</span></div>` +
                    `<small class="sd-type">${c.type.toUpperCase()} · +2 Copies</small>` +
                    `<p>${c.desc}</p></button>`;
            }).join('');

            const pickedNames = [];
            for (let i = 0; i < picks.length; i += 2) {
                pickedNames.push(`<span>${CARDS[picks[i]]?.name || picks[i]} ×2</span>`);
            }

            G.popShow(`🎴 Sealed Gauntlet Draft · Round ${round + 1} / ${this.TOTAL_ROUNDS}`,
                `<section class="sd-modal">` +
                `<p class="sd-sub">Build a tight <b>12-card custom deck</b> from scratch (2 copies per pick) + earn <b>+45 Bonus ATP</b> on completion!</p>` +
                `<div class="sd-grid">${cardsHtml}</div>` +
                `<div class="sd-tray"><b>Drafted (${picks.length}/12):</b> ${pickedNames.length ? pickedNames.join('') : '<i>Pick your opening pair above…</i>'}</div>` +
                `</section>`, null, 'Cancel Draft');
            return true;
        }
    };

    window.SealedDraft = SealedDraft;
})();
