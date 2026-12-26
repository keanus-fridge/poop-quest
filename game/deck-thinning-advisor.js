// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXIII)
// ✂️ DECK THINNING & CARD REMOVAL ROI ADVISOR
// Ranks Top 6 purge cuts, cycle speedups & Turn-1 MVP draw boosts.
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FALLBACK_DECK = Object.freeze([
        'basic_punch', 'basic_punch', 'basic_punch',
        'guard_up', 'guard_up', 'guard_up',
        'visual_analysis', 'precision', 'jitter_strike',
        'poise_cleaver', 'porcelain_bastion', 'zero_spark',
        'stance_waltz', 'throne_breaker'
    ]);

    const STARTER_FILLERS = new Set([
        'basic_punch', 'guard_up', 'lethargic_slap', 'weakening_blow', 'comfort', 'precision'
    ]);

    const MID_UTILITY = new Set([
        'visual_analysis', 'jitter_strike', 'cleanse', 'flex', 'hot_sauce', 'poison_dart'
    ]);

    const CORE_POWERHOUSES = new Set([
        'throne_breaker', 'poise_cleaver', 'porcelain_bastion', 'venom_rupture',
        'pyro_catalyst', 'crown_execution', 'stance_waltz', 'zero_spark',
        'bastion_slam', 'aegis_bulwark', 'royal_triage', 'tag_team_barrage',
        'soul_siphon_link', 'capsaicin_burst', 'toxic_miasma', 'momentum_feint', 'shatter_guard'
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardId(c) {
        return typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '');
    }

    function cardName(id) {
        if (typeof CARDS !== 'undefined' && CARDS[id]?.name) return CARDS[id].name;
        return String(id || '').replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase());
    }

    const DeckThinningAdvisor = {
        FALLBACK_DECK,
        stats: { opens: 0, analyses: 0 },

        analyze(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.analyses++;
            const raw = (state && Array.isArray(state.deck) && state.deck.length) ? state.deck : FALLBACK_DECK;
            const usingFallback = !(state && Array.isArray(state.deck) && state.deck.length);

            const byId = new Map();
            raw.forEach(c => {
                const id = cardId(c);
                if (!id) return;
                const entry = byId.get(id) || { id, count: 0, upgraded: false, runed: false };
                entry.count++;
                if (typeof c === 'object' && c) {
                    if (c.upgraded) entry.upgraded = true;
                    if (c.rune || c.boonInfused) entry.runed = true;
                }
                byId.set(id, entry);
            });

            const ranked = Array.from(byId.values()).map(item => {
                let score = 52;
                let role = 'Filler / Flex';
                if (STARTER_FILLERS.has(item.id)) {
                    score = 78;
                    role = 'Starter filler';
                    if (item.count >= 3) score += 10;
                    if (item.upgraded) score -= 22;
                    if (item.runed) score -= 25;
                } else if (MID_UTILITY.has(item.id)) {
                    score = 44;
                    role = 'Mid utility';
                    if (item.count >= 3) score += 8;
                    if (item.upgraded) score -= 18;
                    if (item.runed) score -= 20;
                } else if (CORE_POWERHOUSES.has(item.id)) {
                    score = 12;
                    role = 'Core Veteran powerhouse';
                }
                score = Math.max(5, Math.min(99, Math.round(score)));

                let tier = 'KEEP';
                let cls = 'is-keep';
                if (score >= 65) { tier = 'CUT FIRST'; cls = 'is-cut'; }
                else if (score >= 38) { tier = 'TRIM'; cls = 'is-trim'; }

                const tags = [];
                if (item.count >= 3) tags.push(`${item.count} copies bloat cycle`);
                if (item.upgraded) tags.push('Etched (+) protected');
                if (item.runed) tags.push('Runed socket protected');
                const reason = tags.length ? `${role} · ${tags.join(', ')}` : (
                    tier === 'CUT FIRST'
                        ? `${role} · Dilutes Turn-1 draws vs Bosses`
                        : tier === 'TRIM'
                            ? `${role} · Cut only after starters`
                            : `${role} · Anchor piece — never purge`
                );

                return {
                    id: item.id,
                    name: cardName(item.id),
                    count: item.count,
                    upgraded: item.upgraded,
                    runed: item.runed,
                    score,
                    tier,
                    cls,
                    reason
                };
            });

            ranked.sort((a, b) => b.score - a.score || b.count - a.count || a.name.localeCompare(b.name));
            const candidates = ranked.slice(0, 6);

            const deckSize = raw.length;
            const cycleNow = Math.ceil(deckSize / 5);
            const cycleAfter2 = Math.ceil(Math.max(5, deckSize - 2) / 5);
            const mvpBoostPct = +(((5 / Math.max(5, deckSize - 2)) - (5 / Math.max(5, deckSize))) * 100).toFixed(1);
            const verdict = deckSize >= 16 ? 'BLOAT ALERT' : deckSize >= 11 ? 'TRIM 1–2 CARDS' : 'RAZOR LEAN ✓';

            return {
                deckSize,
                cycleNow,
                cycleAfter2,
                mvpBoostPct,
                verdict,
                candidates,
                usingFallback
            };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.analyze(state);

            const verdictCls = r.verdict.startsWith('BLOAT') ? 'is-bloat' : r.verdict.startsWith('TRIM') ? 'is-trim' : 'is-lean';
            const cardsHtml = r.candidates.map(c =>
                `<div class="dta-card ${c.cls}">` +
                `<div class="dta-head"><strong>${esc(c.name)} <small>×${c.count}</small></strong><span class="dta-badge">${c.tier} · ${c.score}</span></div>` +
                `<div class="dta-track"><i style="width:${c.score}%"></i></div>` +
                `<p class="dta-reason">${esc(c.reason)}</p>` +
                `</div>`
            ).join('');

            const srcLabel = r.usingFallback ? 'Starter Blueprint' : 'Live Deck';
            const html = `<div class="dta-shell">` +
                `<div class="dta-banner">` +
                `<div class="dta-kpis">` +
                `<strong>✂️ ${esc(srcLabel)}: ${r.deckSize} Cards</strong>` +
                `<div class="dta-pills">` +
                `<span class="${verdictCls}">${esc(r.verdict)}</span>` +
                `<span>🔄 Cycle: ${r.cycleNow}T → ${r.cycleAfter2}T</span>` +
                `<span>📈 T1 MVP Odds: +${r.mvpBoostPct}% (2 cuts)</span>` +
                `</div>` +
                `</div>` +
                `<button type="button" class="dta-doc-btn" onclick="DeckDoctor?.openModal?.()">🩺 Open Deck Doctor (35 ATP Purge)</button>` +
                `</div>` +
                `<div class="dta-grid">${cardsHtml}</div>` +
                `</div>`;

            G.popShow('✂️ Deck Thinning & Card Removal ROI Advisor', html, null, 'Close Thinning Advisor');
            return true;
        }
    };

    window.DeckThinningAdvisor = DeckThinningAdvisor;
})();
