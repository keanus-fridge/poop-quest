// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXIX)
// 🔎 LIVE DECK COMBO SCANNER & MISSING-PIECE DETECTOR
// Scans the active deck across all 8 Veteran Setup → Finisher combos.
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const COMBOS = Object.freeze([
        {
            id: 'oil_spark',
            icon: '🔥',
            name: 'Oil & Spark',
            setup: ['pyro_catalyst', 'hot_sauce', 'grease_bomb', 'spicy'],
            finisher: ['capsaicin_burst', 'basic_punch', 'throne_breaker', 'zero_spark'],
            reward: '+100% Spice Detonation Burst'
        },
        {
            id: 'bastion_counter',
            icon: '🛡️',
            name: 'Bastion Counter',
            setup: ['porcelain_bastion', 'guard_up', 'aegis_bulwark', 'fiber_shield'],
            finisher: ['bastion_slam', 'cistern_counter', 'iron_headbutt'],
            reward: 'Converts full Block into crushing counter DMG'
        },
        {
            id: 'overclock_surge',
            icon: '⚡',
            name: 'Overclock Surge',
            setup: ['overclock', 'zero_spark', 'momentum_feint'],
            finisher: ['poise_cleaver', 'throne_breaker', 'crown_execution'],
            reward: '+1⚡ tempo acceleration into heavy finisher'
        },
        {
            id: 'squad_alley',
            icon: '🐾',
            name: 'Squad Alley-Oop',
            setup: ['tag_team_barrage', 'companion_relay', 'astral_starfall', 'verdant_rootwall'],
            finisher: ['basic_punch', 'precision', 'jitter_strike', 'moonblade_crescent'],
            reward: 'Triggers Dual-Ally Assist + Bonus Limit Charge'
        },
        {
            id: 'overdrive_4',
            icon: '🌪️',
            name: '4-Card Overdrive',
            setup: ['zero_spark', 'momentum_feint', 'jitter_strike', 'cleanse'],
            finisher: ['guard_up', 'basic_punch', 'poise_cleaver', 'stance_waltz'],
            reward: '4th card hits 1.50× Momentum Overdrive multiplier'
        },
        {
            id: 'venom_det',
            icon: '☣️',
            name: 'Venom Detonation',
            setup: ['poison_dart', 'toxic_miasma', 'weakening_blow'],
            finisher: ['venom_rupture', 'vuln_strike', 'crown_execution'],
            reward: 'Detonates active Poison stack without consuming it'
        },
        {
            id: 'crack_shatter',
            icon: '💥',
            name: 'Crack & Shatter',
            setup: ['shatter_guard', 'poise_cleaver', 'vuln_strike'],
            finisher: ['throne_breaker', 'crown_execution', 'colonic_slam'],
            reward: 'Strips Armor/Poise → 1.35× Stagger execution'
        },
        {
            id: 'stance_harm',
            icon: '✨',
            name: 'Stance Harmony',
            setup: ['stance_waltz', 'cleanse', 'comfort', 'visual_analysis'],
            finisher: ['guard_up', 'porcelain_bastion', 'basic_punch', 'aegis_bulwark'],
            reward: 'Centers Bristol Stance & refunds +1⚡ Energy'
        }
    ]);

    const FALLBACK_DECK = Object.freeze([
        'basic_punch', 'guard_up', 'visual_analysis', 'poise_cleaver', 'porcelain_bastion',
        'zero_spark', 'poison_dart', 'stance_waltz', 'pyro_catalyst', 'throne_breaker'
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

    const CardComboFinder = {
        COMBOS,
        FALLBACK_DECK,
        stats: { opens: 0, scans: 0 },

        analyze(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.scans++;
            const raw = (state && Array.isArray(state.deck) && state.deck.length) ? state.deck : FALLBACK_DECK;
            const usingFallback = !(state && Array.isArray(state.deck) && state.deck.length);
            const idSet = new Set(raw.map(cardId).filter(Boolean));

            let armed = 0;
            let partial = 0;
            let missing = 0;

            const rows = COMBOS.map(combo => {
                const matchedSetup = combo.setup.filter(id => idSet.has(id));
                const matchedFinisher = combo.finisher.filter(id => idSet.has(id));
                const hasSetup = matchedSetup.length > 0;
                const hasFinisher = matchedFinisher.length > 0;
                let status = 'missing';
                let missingHint = `Add ${cardName(combo.setup[0])} + ${cardName(combo.finisher[0])}`;

                if (hasSetup && hasFinisher) {
                    status = 'armed';
                    armed++;
                    missingHint = 'Live & ready to fire this run!';
                } else if (hasSetup) {
                    status = 'partial';
                    partial++;
                    missingHint = `Need Finisher: ${cardName(combo.finisher[0])}`;
                } else if (hasFinisher) {
                    status = 'partial';
                    partial++;
                    missingHint = `Need Setup: ${cardName(combo.setup[0])}`;
                } else {
                    missing++;
                }

                return {
                    ...combo,
                    hasSetup,
                    hasFinisher,
                    matchedSetup,
                    matchedFinisher,
                    status,
                    missingHint
                };
            });

            return {
                total: COMBOS.length,
                deckSize: raw.length,
                usingFallback,
                armed,
                partial,
                missing,
                rows
            };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const res = this.analyze(state);

            const cards = res.rows.map(r => {
                const cls = r.status === 'armed' ? 'is-armed' : r.status === 'partial' ? 'is-partial' : 'is-missing';
                const badge = r.status === 'armed' ? 'ARMED ✓' : r.status === 'partial' ? '1 PIECE' : 'MISSING';
                const setupLabel = r.hasSetup ? r.matchedSetup.map(cardName).slice(0, 2).join(', ') : `Missing (${cardName(r.setup[0])})`;
                const finLabel = r.hasFinisher ? r.matchedFinisher.map(cardName).slice(0, 2).join(', ') : `Missing (${cardName(r.finisher[0])})`;
                return `<div class="ccf-card ${cls}">` +
                    `<div class="ccf-head"><strong>${r.icon} ${esc(r.name)}</strong><span class="ccf-badge">${badge}</span></div>` +
                    `<div class="ccf-pieces">` +
                    `<span><b>Setup:</b> ${esc(setupLabel)}</span>` +
                    `<span><b>Finisher:</b> ${esc(finLabel)}</span>` +
                    `</div>` +
                    `<div class="ccf-reward">${esc(r.reward)}</div>` +
                    `<div class="ccf-hint">${esc(r.missingHint)}</div>` +
                    `</div>`;
            }).join('');

            const srcNote = res.usingFallback ? `Starter Blueprint (${res.deckSize} cards)` : `Live Deck (${res.deckSize} cards)`;
            const html = `<div class="ccf-shell">` +
                `<div class="ccf-banner">` +
                `<div class="ccf-meta">` +
                `<strong>${esc(srcNote)}</strong>` +
                `<div class="ccf-pills">` +
                `<span class="is-armed">✅ ${res.armed} Armed</span>` +
                `<span class="is-partial">🟡 ${res.partial} Partial</span>` +
                `<span class="is-missing">⚪ ${res.missing} Missing</span>` +
                `</div>` +
                `</div>` +
                `<button type="button" class="ccf-dojo-btn" onclick="ComboTrainer?.openModal?.()">🥊 Practice In 8-Combo Dojo</button>` +
                `</div>` +
                `<div class="ccf-grid">${cards}</div>` +
                `</div>`;

            G.popShow('🔎 Live Deck Combo Scanner & Missing-Piece Detector', html, null, 'Close Combo Scanner');
            return true;
        }
    };

    window.CardComboFinder = CardComboFinder;
})();
