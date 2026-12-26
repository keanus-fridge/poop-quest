// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXVII)
// 🃏 TURN-1 OPENING HAND & KEEP/MULLIGAN SIMULATOR
// Deal 5-card hands, toggle Keep/Mulligan & grade Pro Hard openers!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FALLBACK_DECK = Object.freeze([
        'basic_punch', 'basic_punch', 'guard_up', 'guard_up', 'visual_analysis',
        'poise_cleaver', 'porcelain_bastion', 'zero_spark', 'stance_waltz',
        'throne_breaker', 'hot_sauce', 'venom_rupture', 'pyro_catalyst', 'momentum_feint'
    ]);

    const BLOCK_HINTS = new Set(['guard_up', 'porcelain_bastion', 'aegis_bulwark', 'fiber_shield', 'stance_waltz', 'momentum_feint', 'comfort', 'cleanse']);
    const CORE_HINTS = new Set(['poise_cleaver', 'porcelain_bastion', 'throne_breaker', 'zero_spark', 'venom_rupture', 'pyro_catalyst', 'stance_waltz', 'crown_execution', 'bastion_slam', 'momentum_feint']);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardId(c) {
        return typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '');
    }

    function toCardObj(raw) {
        const id = cardId(raw);
        const def = (typeof CARDS !== 'undefined' && CARDS[id]) ? CARDS[id] : null;
        return {
            id: id || 'basic_punch',
            name: def?.name || String(id || 'Basic Punch').replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()),
            cost: Number.isFinite(Number(def?.cost)) ? Number(def.cost) : 1,
            type: def?.type || (BLOCK_HINTS.has(id) ? 'skill' : 'attack')
        };
    }

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    const sim = {
        hand: [],
        keeps: [true, true, true, true, true],
        dealCount: 0
    };

    const OpeningHandMulligan = {
        FALLBACK_DECK,
        sim,
        stats: { opens: 0, deals: 0, mulligans: 0 },

        pool(state = (typeof S !== 'undefined' ? S : null)) {
            const raw = (state && Array.isArray(state.deck) && state.deck.length >= 5) ? state.deck : FALLBACK_DECK;
            return raw.map(toCardObj);
        },

        autoKeep(card) {
            return BLOCK_HINTS.has(card.id) || card.type === 'block' || card.cost === 0 || CORE_HINTS.has(card.id);
        },

        deal(state = (typeof S !== 'undefined' ? S : null), deterministic = false) {
            this.stats.deals++;
            sim.dealCount++;
            const src = this.pool(state);
            const deck = deterministic ? src.slice() : shuffle(src);
            sim.hand = deck.slice(0, 5);
            while (sim.hand.length < 5) sim.hand.push(toCardObj('basic_punch'));
            sim.keeps = sim.hand.map(c => this.autoKeep(c));
            return sim.hand;
        },

        toggleKeep(idx) {
            const i = Number(idx);
            if (i < 0 || i >= sim.keeps.length) return false;
            sim.keeps[i] = !sim.keeps[i];
            this.openModal();
            return true;
        },

        mulliganUnkept(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.mulligans++;
            if (!sim.hand.length) this.deal(state, false);
            const src = shuffle(this.pool(state));
            let cursor = 0;
            sim.hand = sim.hand.map((card, i) => {
                if (sim.keeps[i]) return card;
                const replacement = src[cursor % src.length] || card;
                cursor++;
                sim.keeps[i] = true;
                return replacement;
            });
            this.openModal(state);
            return sim.hand;
        },

        evaluate(hand = sim.hand) {
            const cards = Array.isArray(hand) && hand.length ? hand : [];
            const blockCards = cards.filter(c => BLOCK_HINTS.has(c.id) || c.type === 'block' || c.type === 'skill').length;
            const zeroCost = cards.filter(c => c.cost === 0).length;
            const coreCount = cards.filter(c => CORE_HINTS.has(c.id)).length;
            const totalCost = cards.reduce((sum, c) => sum + Math.max(0, Number(c.cost) || 0), 0);

            const sortedCosts = cards.map(c => Math.max(0, Number(c.cost) || 0)).sort((a, b) => a - b);
            let e = 3;
            let playable3E = 0;
            for (const cost of sortedCosts) {
                if (cost <= e) {
                    e -= cost;
                    playable3E++;
                }
            }

            let score = 40;
            score += Math.min(24, blockCards * 12);
            score += Math.min(18, zeroCost * 9);
            score += Math.min(18, playable3E * 5);
            score += Math.min(12, coreCount * 4);
            if (blockCards === 0) score -= 18;
            if (playable3E <= 1) score -= 15;
            score = Math.max(10, Math.min(100, Math.round(score)));

            let grade = 'D';
            if (score >= 92) grade = 'S+';
            else if (score >= 82) grade = 'S';
            else if (score >= 70) grade = 'A';
            else if (score >= 58) grade = 'B';
            else if (score >= 44) grade = 'C';

            const verdict = score >= 75 ? 'KEEP HAND ✓' : score >= 50 ? 'MULLIGAN 1–2' : 'FULL MULLIGAN';
            return { blockCards, zeroCost, totalCost, playable3E, coreCount, score, grade, verdict };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (!sim.hand.length) this.deal(state, true);
            const ev = this.evaluate(sim.hand);

            const handHtml = sim.hand.map((c, i) => {
                const kept = !!sim.keeps[i];
                const typeLbl = String(c.type || 'attack').toUpperCase();
                return `<button type="button" class="ohm-card ${kept ? 'is-keep' : 'is-mull'}" onclick="OpeningHandMulligan.toggleKeep(${i})">` +
                    `<span class="ohm-cost">${c.cost}⚡</span>` +
                    `<strong class="ohm-name">${esc(c.name)}</strong>` +
                    `<span class="ohm-type">${esc(typeLbl)}</span>` +
                    `<span class="ohm-flag">${kept ? 'KEEP ✓' : 'MULLIGAN ✕'}</span>` +
                    `</button>`;
            }).join('');

            const vCls = ev.score >= 75 ? 'is-keep' : ev.score >= 50 ? 'is-trim' : 'is-cut';
            const html = `<div class="ohm-shell">` +
                `<div class="ohm-banner">` +
                `<div class="ohm-kpis">` +
                `<strong>Opener Grade: <span class="ohm-grade">${ev.grade}</span> (${ev.score}/100)</strong>` +
                `<div class="ohm-pills">` +
                `<span class="${vCls}">${esc(ev.verdict)}</span>` +
                `<span>⚡ Playable on 3E: ${ev.playable3E}/5</span>` +
                `<span>🛡️ Defense/Skill: ${ev.blockCards}</span>` +
                `<span>0⚡ Spark: ${ev.zeroCost}</span>` +
                `</div>` +
                `</div>` +
                `<div class="ohm-actions">` +
                `<button type="button" class="ohm-btn" onclick="OpeningHandMulligan.deal(S, false);OpeningHandMulligan.openModal(S)">🎲 Deal New Hand</button>` +
                `<button type="button" class="ohm-btn is-alt" onclick="OpeningHandMulligan.mulliganUnkept(S)">♻️ Mulligan Unkept</button>` +
                `</div>` +
                `</div>` +
                `<div class="ohm-hand">${handHtml}</div>` +
                `<p class="ohm-note">Click any card to toggle <b>KEEP ✓</b> vs <b>MULLIGAN ✕</b>. Pro Hard favors hands with ≥1 Block/Skill + 3 playable cards on Turn 1 to avoid the 3-card penalty.</p>` +
                `</div>`;

            G.popShow('🃏 Turn-1 Opening Hand & Keep/Mulligan Simulator', html, null, 'Close Mulligan Sim');
            return true;
        }
    };

    window.OpeningHandMulligan = OpeningHandMulligan;
})();
