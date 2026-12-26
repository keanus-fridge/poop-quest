// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXI — ACT III)
// DECK BLUEPRINT SAVER & ONE-CLICK ARCHETYPE STARTER IMPORTER
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PRESETS = Object.freeze([
        {
            id: 'bp_venom_reaper', icon: '☠️', name: 'Venom Detonator', ink: '#7dff66',
            desc: 'Stacks toxic Blight & double-detonates without clearing Poison!',
            cards: ['poison_dart', 'poison_dart', 'toxic_miasma', 'toxic_miasma', 'venom_rupture', 'venom_rupture', 'guard_up', 'guard_up', 'porcelain_bastion', 'porcelain_bastion', 'momentum_feint', 'momentum_feint']
        },
        {
            id: 'bp_poise_crusher', icon: '💥', name: 'Poise Shatterer', ink: '#ffae38',
            desc: 'Breaks Boss Poise shields on Turn 1–2 for +35% Stagger execution!',
            cards: ['poise_cleaver', 'poise_cleaver', 'throne_breaker', 'throne_breaker', 'shatter_guard', 'shatter_guard', 'guard_up', 'guard_up', 'bastion_slam', 'bastion_slam', 'zero_spark', 'zero_spark']
        },
        {
            id: 'bp_pyro_combo', icon: '🔥', name: 'Pyro Momentum', ink: '#ff642e',
            desc: 'Chains 🔥 Oil & Spark and 4-Card Overdrive for 1.50× Momentum bursts!',
            cards: ['pyro_catalyst', 'pyro_catalyst', 'hot_sauce', 'hot_sauce', 'capsaicin_burst', 'capsaicin_burst', 'stance_waltz', 'stance_waltz', 'guard_up', 'guard_up', 'zero_spark', 'zero_spark']
        },
        {
            id: 'bp_iron_vanguard', icon: '🛡', name: 'Immortal Vanguard', ink: '#68dcff',
            desc: 'Massive Squad Block & Ally Lifelink fueling crushing Bastion Slams!',
            cards: ['porcelain_bastion', 'porcelain_bastion', 'aegis_bulwark', 'aegis_bulwark', 'bastion_slam', 'bastion_slam', 'soul_siphon_link', 'soul_siphon_link', 'tag_team_barrage', 'tag_team_barrage', 'crown_execution', 'crown_execution']
        }
    ]);

    const DeckBlueprints = {
        PRESETS,
        stats: { applied: 0, saved: 0 },

        savedList() {
            if (typeof Progression === 'undefined') return [];
            const raw = Progression.read().blueprints;
            return Array.isArray(raw) ? raw.filter(b => b && b.id && Array.isArray(b.cards) && b.cards.length) : [];
        },

        all() {
            return [...PRESETS, ...this.savedList()];
        },

        saveCurrent(name = 'My Veteran Build', state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || typeof Progression === 'undefined') return null;
            const pile = [...(state.deck || []), ...(state.hand || []), ...(state.discard || [])]
                .map(c => c?.cid).filter(cid => cid && typeof CARDS !== 'undefined' && CARDS[cid]);
            if (!pile.length) return null;
            const entry = {
                id: `user_${Date.now().toString(36)}`,
                icon: '📜',
                name: String(name || 'Custom Build').trim().slice(0, 28),
                ink: '#ffd066',
                desc: `Saved ${pile.length}-card Veteran run blueprint.`,
                cards: pile.slice(0, 24),
                userSaved: true
            };
            const d = Progression.read();
            const next = [entry, ...this.savedList()].slice(0, 4);
            Progression.write({ ...d, blueprints: next });
            this.stats.saved++;
            SFX.play?.('loot');
            return entry;
        },

        removeSaved(id) {
            if (typeof Progression === 'undefined') return false;
            const d = Progression.read();
            const next = this.savedList().filter(b => b.id !== id);
            Progression.write({ ...d, blueprints: next });
            SFX.play?.('click');
            return true;
        },

        apply(id, state = (typeof S !== 'undefined' ? S : null)) {
            const bp = this.all().find(b => b.id === id);
            if (!bp || !state) return false;
            const valid = bp.cards.filter(cid => typeof CARDS !== 'undefined' && CARDS[cid]);
            if (!valid.length) return false;
            state.deck = valid.map(cid => typeof mkInst === 'function' ? mkInst(cid) : { id: `bp_${Math.random().toString(36).slice(2, 7)}`, cid });
            if (typeof G !== 'undefined' && typeof G.shuffle === 'function') G.shuffle(state.deck);
            state.hand = [];
            state.discard = [];
            state._activeBlueprint = bp.name;
            this.stats.applied++;
            G.addLog?.(`📐 BLUEPRINT LOADED · ${bp.icon} ${bp.name} (${state.deck.length} cards armed)!`, 'heal');
            SFX.play?.('loot');
            return true;
        },

        exportCode(id) {
            const bp = this.all().find(b => b.id === id);
            if (!bp) return '';
            return `PQBP:${bp.name.replace(/[:|]/g, '')}|${bp.cards.join(',')}`;
        },

        importCode(code, state = (typeof S !== 'undefined' ? S : null)) {
            const raw = String(code || '').trim();
            if (!raw.startsWith('PQBP:')) return { ok: false, error: 'Code must start with PQBP:' };
            const [head, body] = raw.slice(5).split('|');
            const cids = (body || '').split(',').map(s => s.trim()).filter(cid => typeof CARDS !== 'undefined' && CARDS[cid]);
            if (cids.length < 4) return { ok: false, error: 'Blueprint code needs at least 4 valid card IDs.' };
            if (state) {
                state.deck = cids.slice(0, 24).map(cid => typeof mkInst === 'function' ? mkInst(cid) : { id: `imp_${Math.random().toString(36).slice(2, 7)}`, cid });
                if (typeof G !== 'undefined' && typeof G.shuffle === 'function') G.shuffle(state.deck);
                state.hand = [];
                state.discard = [];
                state._activeBlueprint = head || 'Imported Build';
                this.stats.applied++;
            }
            return { ok: true, name: head || 'Imported Build', count: Math.min(24, cids.length) };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const list = this.all();
            const cardsHtml = list.map(bp =>
                `<article class="bp-card" style="--bp-ink:${bp.ink}">` +
                `<div class="bp-top"><strong>${bp.icon} ${bp.name}</strong><span>${bp.cards.length} cards</span></div>` +
                `<small>${bp.desc}</small>` +
                `<div class="bp-acts">` +
                `<button type="button" class="bp-btn" onclick="DeckBlueprints.apply('${bp.id}',S);DeckBlueprints.openModal(S)">⚡ Load Into Run</button>` +
                `${bp.userSaved ? `<button type="button" class="bp-del" onclick="DeckBlueprints.removeSaved('${bp.id}');DeckBlueprints.openModal(S)">✕</button>` : ''}` +
                `</div></article>`
            ).join('');

            G.popShow('📐 Deck Blueprints & Archetype Starter Vault',
                `<section class="bp-modal">` +
                `<div class="bp-head">` +
                `<span>One-click load curated 12-card Archetype decks or save your current run deck!</span>` +
                `<button type="button" class="btn-gold bp-save-btn" onclick="DeckBlueprints.saveCurrent('Custom '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),S);DeckBlueprints.openModal(S)">💾 Save Current Deck</button>` +
                `</div>` +
                `<div class="bp-grid">${cardsHtml}</div>` +
                `<div class="bp-imp-row">` +
                `<input id="bp-code-in" class="bp-in" type="text" placeholder="Paste PQBP:Name|card1,card2,... share code" value="${this.exportCode('bp_venom_reaper')}" />` +
                `<button type="button" class="bp-btn" onclick="const r=DeckBlueprints.importCode(document.getElementById('bp-code-in').value,S);document.getElementById('bp-msg').textContent=r.ok?'✓ Loaded '+r.name+' ('+r.count+' cards)!':r.error;">📥 Import Code</button>` +
                `</div><small id="bp-msg" class="bp-msg">${state?._activeBlueprint ? `Active Blueprint: ${state._activeBlueprint}` : 'Ready to load or share blueprints.'}</small>` +
                `</section>`, null, 'Close Blueprints');
            SFX.play?.('click');
            return true;
        }
    };

    window.DeckBlueprints = DeckBlueprints;
})();
