// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXIII — ACT XXI · S2)
// 6 MASTER PRO HARD ARCHETYPE GUIDES + LIVE DECK MATCH & SPARRING LOADER
// Inspect Synergy % Against Your Deck or Test Any 12-Card Build vs Dummy!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ARCHETYPES = [
        {
            id: 'pyro', icon: '🔥', name: 'Scoville Pyromancer',
            weapon: 'Volcanic Spice Ladle', duo: 'Solara + Grit', set: 'Spice Pyromancer',
            core: ['capsaicin_burst', 'pyro_catalyst', 'hot_sauce', 'spicy_surprise', 'grease_bomb'],
            plan: 'Stack Burn & Bristol heat into Spastic Motility, then trigger Oil & Spark combos.'
        },
        {
            id: 'plague', icon: '☠️', name: 'Plague Syndicate',
            weapon: 'Toxic Waste', duo: 'Nyx + Bramble', set: 'Gutter Syndicate',
            core: ['toxic_miasma', 'venom_rupture', 'bleach_veil', 'toxic_sludge', 'expose_flaw'],
            plan: 'Layer Poison stacks past Enemy Armor and detonate with Venom Rupture for bypass burst.'
        },
        {
            id: 'fortress', icon: '🛡️', name: 'Porcelain Fortress',
            weapon: 'Rusty Plunger', duo: 'Tank + Bramble', set: 'Iron Bastion',
            core: ['porcelain_bastion', 'fiber_shield', 'bastion_slam', 'guard_up', 'three_ply_rootwall'],
            plan: 'Hold Porcelain Phalanx, farm Perfect Parries, and convert stacked Block into Bastion Slam kills.'
        },
        {
            id: 'tempo', icon: '⚡', name: '0-Cost Tempo Storm',
            weapon: 'Toilet Brush', duo: 'Solara + Pip', set: 'Astral Tempo',
            core: ['zero_cost_spark', 'stance_waltz', 'overclock', 'jitter_strike', 'momentum_feint'],
            plan: 'Chain 4+ cards per turn in Arcane Tempo to hit 1.50× OVERDRIVE & free Duo Ultimates.'
        },
        {
            id: 'poise', icon: '💥', name: 'Poise Executioner',
            weapon: 'Steam Pipe Wrench', duo: 'Grit + Tank', set: 'Royal Plunger',
            core: ['poise_cleaver', 'throne_breaker', 'crown_execution', 'shatter_guard', 'precision_cut'],
            plan: 'Shatter Boss Poise shields before Phase II to cancel attacks and land +35% Stagger executes.'
        },
        {
            id: 'squad', icon: '🐾', name: 'Dual-Squad Vanguard',
            weapon: 'Porcelain Scepter', duo: 'Tank + Nyx', set: 'Squad Vanguard',
            core: ['tag_team_barrage', 'ally_lifelink', 'iron_jaw_clamp', 'royal_triage', 'comfort'],
            plan: 'Keep both Allies healthy to trigger automatic Dual-Ally Assist Chains every single turn.'
        }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function deckSet(state) {
        const st = state || (typeof S !== 'undefined' ? S : {});
        const pool = [
            ...(Array.isArray(st.deck) ? st.deck : []),
            ...(Array.isArray(st.hand) ? st.hand : []),
            ...(Array.isArray(st.discard) ? st.discard : [])
        ];
        return new Set(pool.map(c => typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '')).filter(Boolean));
    }

    const DeckArchetypes = {
        ARCHETYPES,
        stats: { opens: 0, tests: 0 },

        scoreAll(state) {
            const owned = deckSet(state);
            return ARCHETYPES.map(a => {
                const hits = a.core.filter(cid => owned.has(cid)).length;
                const matchPct = Math.round((hits / a.core.length) * 100);
                return { ...a, hits, matchPct };
            }).sort((x, y) => y.matchPct - x.matchPct);
        },

        testInSparring(id) {
            const a = ARCHETYPES.find(x => x.id === id);
            if (!a || typeof TrainingDummy === 'undefined' || typeof TrainingDummy.enter !== 'function') return false;
            this.stats.tests++;
            document.getElementById('game-popover')?.hidePopover?.();
            TrainingDummy.enter();
            if (typeof S !== 'undefined' && typeof mkInst === 'function' && typeof CARDS !== 'undefined') {
                const valid = a.core.filter(cid => CARDS[cid]);
                if (valid.length) {
                    S.hand = valid.slice(0, 5).map(cid => mkInst(cid));
                    S.energy = 5;
                    G?.updateFightUI?.();
                }
            }
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('ARCHETYPE SPARRING LOADED!', `Testing ${a.name} core hand vs 999 HP Automaton (5⚡)!`, a.icon, '#ffd25a');
            }
            return true;
        },

        openModal(state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const owned = deckSet(state);
            const ranked = this.scoreAll(state);
            const cardsMap = (typeof CARDS !== 'undefined') ? CARDS : {};

            const grid = ranked.map(a => {
                const chips = a.core.map(cid => {
                    const nm = cardsMap[cid]?.name || cid.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase());
                    return `<span class="da-chip${owned.has(cid) ? ' on' : ''}">${owned.has(cid) ? '✓ ' : ''}${esc(nm)}</span>`;
                }).join('');
                return `<article class="da-card">` +
                    `<div class="da-head"><strong>${a.icon} ${esc(a.name)}</strong><span>${a.matchPct}% Deck Match</span></div>` +
                    `<div class="da-track"><i style="width:${a.matchPct}%"></i></div>` +
                    `<div class="da-meta">🗡️ ${esc(a.weapon)} · 🐾 ${esc(a.duo)} · 💍 ${esc(a.set)}</div>` +
                    `<p>${esc(a.plan)}</p>` +
                    `<div class="da-chips">${chips}</div>` +
                    `<div class="da-foot"><button type="button" class="da-test" onclick="DeckArchetypes.testInSparring('${a.id}')">🥊 Test Core Hand vs Dummy</button></div>` +
                    `</article>`;
            }).join('');

            const html = `<div class="da-shell"><div class="da-grid">${grid}</div></div>`;
            G.popShow('🧭 6 Master Pro Hard Archetypes & Live Deck Match Advisor', html, null, 'Close Archetypes');
            return true;
        }
    };

    window.DeckArchetypes = DeckArchetypes;
})();
