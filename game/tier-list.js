// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXVI — ACT XVII)
// DYNAMIC 81-CARD TACTICAL TIER LIST (CONTEXT-SCORED TO YOUR LIVE BUILD!)
// Grades All 81 Cards S+ / S / A / B · Live "✓ IN DECK" Highlights
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TierList = {
        _tier: 'all',
        stats: { opens: 0 },

        scoreCard(cid, state = (typeof S !== 'undefined' ? S : null)) {
            const c = typeof CARDS !== 'undefined' ? CARDS[cid] : null;
            if (!c) return null;
            const txt = `${cid} ${c.desc || ''} ${c.sp || ''}`.toLowerCase();
            let pts = 70;
            let why = 'Solid versatile pick';

            if (/throne_breaker|poise_cleaver|porcelain_bastion|venom_rupture|pyro_catalyst|crown_execution|royal_triage|stance_waltz|zero_spark|aegis_bulwark|shatter_guard/.test(cid)) {
                pts += 22; why = 'Flagship Pro Hard build-around powerhouse';
            } else if (c.partyOnly) {
                pts += 18; why = 'High-value Companion Signature card';
            } else if (/poison|venom|miasma|spice|capsaicin|bastion|overclock|momentum|tag_team/.test(txt)) {
                pts += 12; why = 'Strong synergy enabler';
            } else if (cid === 'basic_punch' || cid === 'slap') {
                pts -= 12; why = 'Starter filler (prime Campfire Purge target)';
            }

            if (typeof DeckAnalytics !== 'undefined' && state) {
                const syn = DeckAnalytics.synergyFor?.(cid, state);
                if (syn) { pts += 9; why = `${syn.label} for your active run!`; }
            }

            const tier = pts >= 94 ? 'S+' : pts >= 84 ? 'S' : pts >= 72 ? 'A' : 'B';
            return { cid, name: c.name, cost: Number(c.cost) || 0, type: c.type, pts, tier, why };
        },

        allRanked(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof CARDS === 'undefined') return [];
            return Object.keys(CARDS).map(cid => this.scoreCard(cid, state)).filter(Boolean)
                .sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
        },

        setTier(t) {
            this._tier = t;
            this.openModal(t);
        },

        openModal(tier = this._tier || 'all', state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this._tier = tier;
            this.stats.opens++;
            const all = this.allRanked(state);
            const inDeck = new Set((typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.allCards(state) : []).map(x => x.cid));
            const counts = { 'S+': 0, S: 0, A: 0, B: 0 };
            all.forEach(x => { counts[x.tier]++; });

            const tabs = [
                { id: 'all', lbl: `All (${all.length})` },
                { id: 'S+',  lbl: `👑 S+ (${counts['S+']})` },
                { id: 'S',   lbl: `★ S (${counts.S})` },
                { id: 'A',   lbl: `◆ A (${counts.A})` },
                { id: 'B',   lbl: `● B (${counts.B})` }
            ].map(t => `<button type="button" class="tl-tab${tier === t.id ? ' is-on' : ''}" onclick="TierList.setTier('${t.id}')">${t.lbl}</button>`).join('');

            const shown = tier === 'all' ? all : all.filter(x => x.tier === tier);
            const cards = shown.map(x =>
                `<article class="tl-card is-${x.tier.replace('+', 'p')}${inDeck.has(x.cid) ? ' is-in' : ''}">` +
                `<div class="tl-head"><strong>${x.name}</strong><span class="tl-tbadge">${x.tier}</span></div>` +
                `<div class="tl-meta"><span>${x.cost}⚡ · ${x.type.toUpperCase()}</span>${inDeck.has(x.cid) ? '<b>✓ IN DECK</b>' : ''}</div>` +
                `<small>${x.why}</small></article>`
            ).join('');

            G.popShow('🏆 Dynamic 81-Card Tactical Tier List (Live Build-Aware)',
                `<section class="tl-modal"><div class="tl-tabs">${tabs}</div><div class="tl-grid">${cards}</div></section>`,
                null, 'Close Tier List');
            SFX.play?.('click');
            return true;
        }
    };

    window.TierList = TierList;
})();
