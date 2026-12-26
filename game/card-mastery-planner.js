// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXIII)
// 🌟 CARD MASTERY FOIL & UPGRADE PRIORITY TRACKER
// Ranks closest Bronze → Silver → Gold Holo → ✦ Mythic foil unlocks!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TIERS = Object.freeze([
        { name: 'Base',      req: 0,  cls: 'is-base' },
        { name: 'Bronze',    req: 4,  cls: 'is-bronze' },
        { name: 'Silver',    req: 10, cls: 'is-silver' },
        { name: 'Gold Holo', req: 25, cls: 'is-gold' },
        { name: '✦ Mythic',  req: 50, cls: 'is-mythic' }
    ]);

    const FALLBACK_CARDS = Object.freeze([
        'poise_cleaver', 'porcelain_bastion', 'throne_breaker', 'venom_rupture',
        'stance_waltz', 'zero_spark', 'guard_up', 'basic_punch'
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

    const CardMasteryPlanner = {
        TIERS,
        FALLBACK_CARDS,
        stats: { opens: 0, scans: 0 },

        analyze(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.scans++;
            const prog = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? (Progression.read() || {}) : {};
            const playMap = (prog && typeof prog.cardPlays === 'object' && prog.cardPlays) ? prog.cardPlays : {};

            const liveDeck = (state && Array.isArray(state.deck) && state.deck.length) ? state.deck : [];
            const seen = new Map();
            liveDeck.forEach(inst => {
                const id = cardId(inst);
                if (!id) return;
                const localUses = (typeof inst === 'object' && inst) ? Number(inst.masteryUses || 0) : 0;
                const prev = seen.get(id) || 0;
                seen.set(id, Math.max(prev, localUses));
            });
            if (seen.size < 4) {
                FALLBACK_CARDS.forEach(id => {
                    if (!seen.has(id)) seen.set(id, 0);
                });
            }

            let mythicCount = 0;
            let goldPlusCount = 0;

            const allRows = Array.from(seen.entries()).map(([id, localUses]) => {
                const plays = Math.max(0, Number(playMap[id] || 0), localUses);
                let curIdx = 0;
                for (let i = 0; i < TIERS.length; i++) {
                    if (plays >= TIERS[i].req) curIdx = i;
                }
                const curTier = TIERS[curIdx];
                const nextTier = TIERS[curIdx + 1] || null;
                const remaining = nextTier ? Math.max(0, nextTier.req - plays) : 0;
                const pct = nextTier
                    ? Math.round(((plays - curTier.req) / Math.max(1, nextTier.req - curTier.req)) * 100)
                    : 100;

                if (curIdx >= 4) mythicCount++;
                if (curIdx >= 3) goldPlusCount++;

                return {
                    id,
                    name: cardName(id),
                    plays,
                    curTier,
                    nextTier,
                    remaining,
                    pct: Math.max(0, Math.min(100, pct))
                };
            });

            allRows.sort((a, b) => {
                const aDone = a.nextTier ? 0 : 1;
                const bDone = b.nextTier ? 0 : 1;
                if (aDone !== bDone) return aDone - bDone;
                return a.remaining - b.remaining || b.plays - a.plays || a.name.localeCompare(b.name);
            });

            const rows = allRows.slice(0, 8);
            const closest = rows.find(r => r.nextTier) || rows[0] || null;

            return { rows, closest, mythicCount, goldPlusCount };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.analyze(state);

            const cardsHtml = r.rows.map(item => {
                const targetTxt = item.nextTier
                    ? `${item.remaining} play(s) → ${item.nextTier.name}`
                    : 'MAX ✦ MYTHIC FOIL!';
                return `<div class="cmp-card ${item.curTier.cls}">` +
                    `<div class="cmp-head"><strong>${esc(item.name)}</strong><span class="cmp-tier">${esc(item.curTier.name)}</span></div>` +
                    `<div class="cmp-track"><i style="width:${item.pct}%"></i></div>` +
                    `<div class="cmp-meta"><span>${item.plays} plays</span><span>${esc(targetTxt)}</span></div>` +
                    `</div>`;
            }).join('');

            const closestTxt = r.closest?.nextTier
                ? `${r.closest.name} (${r.closest.remaining} to ${r.closest.nextTier.name})`
                : 'All tracked cards Mythic!';

            const html = `<div class="cmp-shell">` +
                `<div class="cmp-banner">` +
                `<div class="cmp-kpis">` +
                `<strong>🌟 Closest Foil Unlock: ${esc(closestTxt)}</strong>` +
                `<div class="cmp-pills">` +
                `<span>🥇 Gold+ Foils: ${r.goldPlusCount}</span>` +
                `<span>✦ Mythic Foils: ${r.mythicCount}</span>` +
                `<span>📋 Tracked: ${r.rows.length}</span>` +
                `</div>` +
                `</div>` +
                `<button type="button" class="cmp-btn" onclick="CardMastery?.openModal?.()">🌟 Open Full Foil Vault</button>` +
                `</div>` +
                `<div class="cmp-grid">${cardsHtml}</div>` +
                `</div>`;

            G.popShow('🌟 Card Mastery Foil & Upgrade Priority Tracker', html, null, 'Close Foil Tracker');
            return true;
        }
    };

    window.CardMasteryPlanner = CardMasteryPlanner;
})();
