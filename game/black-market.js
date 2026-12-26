// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXX — ACT V)
// MONTY'S SHADY BLACK MARKET (CURSED CHEST · BLOOD GOLD · CARD DUPLICATOR)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CHEST_CARDS = ['venom_rupture', 'crown_execution', 'bastion_slam', 'soul_siphon_link', 'throne_breaker', 'poise_cleaver'];

    const BlackMarket = {
        stats: { chests: 0, bloodDeals: 0, clones: 0 },

        buyChest(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || (state.atp || 0) < 40) return { ok: false, msg: 'Need 40 ATP!' };
            state.atp -= 40;
            this.stats.chests++;
            const cid = CHEST_CARDS[Math.floor(Math.random() * CHEST_CARDS.length)];
            if (typeof CARDS !== 'undefined' && CARDS[cid] && typeof mkInst === 'function') {
                state.deck.push(mkInst(cid));
            }
            // Award an unowned Run Charm if available
            let gotCharm = '';
            if (typeof RUN_CHARMS !== 'undefined') {
                const avail = Object.keys(RUN_CHARMS).filter(id => !(state.charms || []).includes(id));
                if (avail.length) {
                    const ch = avail[Math.floor(Math.random() * avail.length)];
                    state.charms = [...(state.charms || []), ch];
                    gotCharm = RUN_CHARMS[ch].name;
                }
            }
            const msg = `🎲 Cursed Chest yielded ${CARDS[cid]?.name || cid}${gotCharm ? ` + ${gotCharm}` : ''}!`;
            G.addLog?.(`🎩 BLACK MARKET · ${msg}`, 'heal');
            if (typeof MilestoneToast !== 'undefined') MilestoneToast.push('CURSED CHEST OPENED!', msg, '🎩', '#ffd466');
            SFX.play?.('loot');
            return { ok: true, cid, gotCharm, msg };
        },

        bloodForGold(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state.hero || state.hero.hp <= 5) return { ok: false, msg: 'Need >5 Hero HP!' };
            state.hero.hp -= 4;
            state.atp = (state.atp || 0) + 95;
            if (typeof PartySurvival !== 'undefined') {
                PartySurvival.ensure(state);
                state.supplies.espresso = (state.supplies.espresso || 0) + 1;
            }
            this.stats.bloodDeals++;
            const msg = '🩸 Paid 4 HP → Gained +95 ATP & +1⚡ Espresso Shot!';
            G.addLog?.(`🎩 BLACK MARKET · ${msg}`, 'sys');
            SFX.play?.('loot');
            return { ok: true, msg };
        },

        cloneCard(instId, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || (state.atp || 0) < 55) return { ok: false, msg: 'Need 55 ATP!' };
            const all = [...(state.deck || []), ...(state.hand || []), ...(state.discard || [])];
            const src = all.find(c => c.id === instId);
            if (!src || typeof mkInst !== 'function') return { ok: false, msg: 'Card not found!' };
            state.atp -= 55;
            const copy = mkInst(src.cid);
            if (src.upgraded) copy.upgraded = true;
            if (src.rune) copy.rune = src.rune;
            state.deck.push(copy);
            this.stats.clones++;
            const msg = `🔥 Cloned ${CARDS[src.cid]?.name || src.cid}${copy.upgraded ? ' +' : ''}${copy.rune ? ` [${copy.rune.toUpperCase()}]` : ''} into Deck!`;
            G.addLog?.(`🎩 BLACK MARKET · ${msg}`, 'heal');
            if (typeof MilestoneToast !== 'undefined') MilestoneToast.push('CARD DUPLICATED!', msg, '🔥', '#ff8a48');
            SFX.play?.('loot');
            return { ok: true, copy, msg };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null), statusMsg = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function' || !state) return false;
            const atp = Number(state.atp) || 0;
            const hp = Number(state.hero?.hp) || 0;
            const all = [...(state.deck || []), ...(state.hand || []), ...(state.discard || [])].slice(0, 8);
            const cloneBtns = all.map(inst => {
                const c = CARDS[inst.cid];
                if (!c) return '';
                return `<button type="button" class="bm-clone-chip" ${atp < 55 ? 'disabled' : ''} onclick="const r=BlackMarket.cloneCard('${inst.id}',S);BlackMarket.openModal(S,r.msg)">${c.name}${inst.upgraded ? ' +' : ''}${inst.rune ? ` 🔮` : ''}</button>`;
            }).join('');

            G.popShow(`🎩 Monty’s Shady Black Market · 💰 ${atp} ATP`,
                `<section class="bm-modal">` +
                `<div class="bm-deals">` +
                `<article class="bm-card"><strong>🎲 Cursed Mystery Chest · 40 ATP</strong><small>Guaranteed Rare Archetype Card + unowned Run Charm!</small>` +
                `<button type="button" class="bm-btn" ${atp < 40 ? 'disabled' : ''} onclick="const r=BlackMarket.buyChest(S);BlackMarket.openModal(S,r.msg)">Open Chest (40 ATP)</button></article>` +
                `<article class="bm-card bm-blood"><strong>🩸 Blood-for-Gold Deal · Pay 4 HP</strong><small>Sacrifice 4 Hero HP for +95 ATP &amp; +1⚡ Espresso Shot!</small>` +
                `<button type="button" class="bm-btn" ${hp <= 5 ? 'disabled' : ''} onclick="const r=BlackMarket.bloodForGold(S);BlackMarket.openModal(S,r.msg)">Sign Blood Deal (−4 HP)</button></article>` +
                `</div>` +
                `<div class="bm-clone-box"><h4>🔥 Forbidden Card Duplicator · 55 ATP (Preserves Runes &amp; Etching +!)</h4><div class="bm-clone-row">${cloneBtns || '<small>No cards in deck yet.</small>'}</div></div>` +
                `${statusMsg ? `<p class="bm-msg">${statusMsg}</p>` : ''}` +
                `</section>`, null, 'Leave Alley');
            SFX.play?.('click');
            return true;
        }
    };

    window.BlackMarket = BlackMarket;
})();
