// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXCI)
// 🎯 PRIMARY & BACKUP WIN-CONDITION DECK CLASSIFIER
// Scores live deck across all 6 Veteran Win-Condition Axes!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const AXES = Object.freeze([
        { id: 'poise',     icon: '💥', name: 'Poise Stagger Burst', cards: ['poise_cleaver', 'throne_breaker', 'shatter_guard', 'colonic_slam', 'crown_execution'], draft: ['Poise Cleaver', 'Throne Breaker'], weakVs: 'Fast Multi-Hit Swarm' },
        { id: 'spice',     icon: '🔥', name: 'Spice Oil & Spark',   cards: ['pyro_catalyst', 'hot_sauce', 'capsaicin_burst', 'grease_bomb', 'spicy'],               draft: ['Pyro Catalyst', 'Capsaicin Burst'], weakVs: 'High Stress Drain' },
        { id: 'venom',     icon: '☣️', name: 'Poison Detonation',   cards: ['poison_dart', 'toxic_miasma', 'venom_rupture', 'weakening_blow'],                      draft: ['Venom Rupture', 'Toxic Miasma'],    weakVs: 'Fast Burst Rush' },
        { id: 'bastion',   icon: '🛡️', name: 'Porcelain Counter',   cards: ['porcelain_bastion', 'bastion_slam', 'guard_up', 'aegis_bulwark', 'cistern_counter', 'fiber_shield'], draft: ['Porcelain Bastion', 'Bastion Slam'], weakVs: 'Block-Strip Bosses' },
        { id: 'overdrive', icon: '🌪️', name: '4-Card Overdrive',    cards: ['zero_spark', 'momentum_feint', 'overclock', 'stance_waltz', 'jitter_strike'],            draft: ['Zero-Cost Spark', 'Momentum Feint'], weakVs: 'Heavy Curse Bloat' },
        { id: 'squad',     icon: '🐾', name: 'Squad Alley-Oop',     cards: ['tag_team_barrage', 'companion_relay', 'astral_starfall', 'verdant_rootwall', 'soul_siphon_link'], draft: ['Tag-Team Barrage', 'Ally Lifelink'], weakVs: 'Ally Target Snipers' }
    ]);

    const FALLBACK_DECK = Object.freeze([
        'basic_punch', 'basic_punch', 'guard_up', 'guard_up', 'visual_analysis',
        'poise_cleaver', 'porcelain_bastion', 'zero_spark', 'stance_waltz',
        'throne_breaker', 'hot_sauce', 'venom_rupture', 'pyro_catalyst', 'momentum_feint'
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardId(c) {
        return typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '');
    }

    const DeckWinconAnalyzer = {
        AXES,
        FALLBACK_DECK,
        stats: { opens: 0, runs: 0 },

        classify(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.runs++;
            const raw = (state && Array.isArray(state.deck) && state.deck.length) ? state.deck : FALLBACK_DECK;
            const usingFallback = !(state && Array.isArray(state.deck) && state.deck.length);
            const ids = raw.map(cardId).filter(Boolean);

            const axes = AXES.map(ax => {
                const hits = ids.filter(id => ax.cards.includes(id)).length;
                const pct = Math.min(100, Math.round((hits / 4) * 100));
                return { ...ax, hits, pct };
            });

            const sorted = axes.slice().sort((a, b) => b.hits - a.hits || b.pct - a.pct);
            const primary = sorted[0];
            const backup = sorted[1];

            return { deckSize: raw.length, usingFallback, primary, backup, axes };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.classify(state);

            const cardsHtml = r.axes.map(ax => {
                const role = ax.id === r.primary.id ? 'PRIMARY ★' : ax.id === r.backup.id ? 'BACKUP' : `${ax.hits} hit(s)`;
                const cls = ax.id === r.primary.id ? 'is-primary' : ax.id === r.backup.id ? 'is-backup' : '';
                return `<div class="dwa-axis ${cls}">` +
                    `<div class="dwa-a-head"><strong>${ax.icon} ${esc(ax.name)}</strong><span>${esc(role)}</span></div>` +
                    `<div class="dwa-track"><i style="width:${ax.pct}%"></i></div>` +
                    `<div class="dwa-meta"><b>Draft:</b> ${esc(ax.draft.join(', '))}</div>` +
                    `<div class="dwa-meta"><b>Weak vs:</b> ${esc(ax.weakVs)}</div>` +
                    `</div>`;
            }).join('');

            const html = `<div class="dwa-shell">` +
                `<div class="dwa-banner">` +
                `<div class="dwa-kpis">` +
                `<strong>🎯 Primary: ${r.primary.icon} ${esc(r.primary.name)} · Backup: ${r.backup.icon} ${esc(r.backup.name)}</strong>` +
                `<div class="dwa-pills">` +
                `<span>Deck: ${r.deckSize} cards</span>` +
                `<span>Watch-Out: ${esc(r.primary.weakVs)}</span>` +
                `<span>Seek: ${esc(r.primary.draft[0])}</span>` +
                `</div>` +
                `</div>` +
                `<button type="button" class="dwa-btn" onclick="CardComboFinder?.openModal?.(S)">🔎 Combo Scanner</button>` +
                `</div>` +
                `<div class="dwa-grid">${cardsHtml}</div>` +
                `</div>`;

            G.popShow('🎯 Primary & Backup Win-Condition Deck Classifier', html, null, 'Close Win-Con Lab');
            return true;
        }
    };

    window.DeckWinconAnalyzer = DeckWinconAnalyzer;
})();
