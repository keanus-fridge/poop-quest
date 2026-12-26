// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXIX — ACT VII)
// 50-WAVE SOVEREIGN MILESTONE HALL & 6 CURATED CHALLENGE RUN PACKS
// Instant 1-Click Loadouts (Skin + Weapon + Squad + 12-Card Deck + Perks)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PACKS = [
        {
            id: 'pack_scoville', icon: '🔥', name: 'Scoville Glass-Cannon', tag: 'COMBO BURST', ink: '#ff7842',
            skin: 'alchemist', weapon: 'w_ladle', rune: 'ember', atpBonus: 40, keys: 0,
            companions: ['star_fox', 'plague_crow'],
            cards: ['pyro_catalyst', 'pyro_catalyst', 'hot_sauce', 'hot_sauce', 'capsaicin_burst', 'capsaicin_burst', 'stance_waltz', 'stance_waltz', 'guard_up', 'guard_up', 'zero_spark', 'zero_spark'],
            desc: 'Alchemist Skin + Volcanic Spice Ladle + Ember-runed Pyro Momentum deck for 1.50× Momentum nuclear turns.'
        },
        {
            id: 'pack_speedrun', icon: '⏱️', name: 'Plague Syndicate Speedrun', tag: 'LIVESPLIT ARMED', ink: '#7dff68',
            skin: 'veteran', weapon: 'w_b4', rune: 'venom', atpBonus: 50, keys: 0, speedrun: true,
            companions: ['phantom_moth', 'plague_crow'],
            cards: ['poison_dart', 'poison_dart', 'toxic_miasma', 'toxic_miasma', 'venom_rupture', 'venom_rupture', 'guard_up', 'guard_up', 'porcelain_bastion', 'porcelain_bastion', 'momentum_feint', 'momentum_feint'],
            desc: 'Nyx & Vex Venom Core + LiveSplit Pro HUD auto-armed for sub-3-minute PB chasing!'
        },
        {
            id: 'pack_fortress', icon: '🛡', name: 'Immortal Porcelain Wall', tag: 'IRON BASTION', ink: '#68dcff',
            skin: 'ronin', weapon: 'w_scepter', rune: 'aegis', atpBonus: 35, keys: 0,
            companions: ['sewer_croc', 'moss_rabbit'],
            cards: ['porcelain_bastion', 'porcelain_bastion', 'aegis_bulwark', 'aegis_bulwark', 'bastion_slam', 'bastion_slam', 'soul_siphon_link', 'soul_siphon_link', 'tag_team_barrage', 'tag_team_barrage', 'crown_execution', 'crown_execution'],
            desc: 'Ronin Shogun + Tank & Bramble + Aegis Bastion Slams turning massive Block into crushing counter-strikes.'
        },
        {
            id: 'pack_octopath', icon: '💥', name: 'Boss-Breaker Octopath', tag: 'STAGGER LOCK', ink: '#ffd066',
            skin: 'veteran', weapon: 'w_wrench', rune: 'piercing', atpBonus: 45, keys: 0,
            companions: ['iron_boar', 'star_fox'],
            cards: ['poise_cleaver', 'poise_cleaver', 'throne_breaker', 'throne_breaker', 'shatter_guard', 'shatter_guard', 'guard_up', 'guard_up', 'bastion_slam', 'bastion_slam', 'zero_spark', 'zero_spark'],
            desc: 'Steam Pipe Wrench + Grit & Solara — shatters Elite & Boss Poise shields on Turn 1–2 for +35% Stagger execution.'
        },
        {
            id: 'pack_chaos', icon: '🎲', name: 'Pure Chaos Black-Market', tag: 'HIGH ROLLER', ink: '#d29cff',
            skin: 'corsair', weapon: 'w_b2', rune: 'surge', atpBonus: 120, keys: 1,
            companions: ['phantom_moth', 'sewer_croc'],
            cards: ['volatile_brew', 'volatile_brew', 'shiv_barrage', 'shiv_barrage', 'blood_oath', 'zero_spark', 'guard_up', 'guard_up', 'porcelain_bastion', 'throne_breaker', 'tag_team_barrage', 'crown_execution'],
            desc: 'Void Corsair + 120 Starting ATP + 1 Throne Key — raid Monty’s Black Market & Cursed Relic Forge immediately!'
        },
        {
            id: 'pack_sovereign', icon: '👑', name: 'True Sovereign Catacombs', tag: 'FLOOR IV READY', ink: '#ff90c8',
            skin: 'corsair', weapon: 'w_wrench', rune: 'piercing', atpBonus: 80, keys: 3,
            companions: ['iron_boar', 'phantom_moth'],
            cards: ['throne_breaker', 'throne_breaker', 'poise_cleaver', 'poise_cleaver', 'porcelain_bastion', 'porcelain_bastion', 'aegis_bulwark', 'royal_triage', 'stance_waltz', 'stance_waltz', 'zero_spark', 'crown_execution'],
            desc: 'All 3 Throne Keys pre-unsealed for an immediate Floor IV Abyssal Catacombs & Emperor Clog assault!'
        }
    ];

    const SovereignPacks = {
        PACKS,
        activePack: null,
        stats: { opens: 0, launched: 0 },

        applyPack(packId, state = (typeof S !== 'undefined' ? S : null)) {
            const p = PACKS.find(x => x.id === packId);
            if (!p || !state || typeof mkInst !== 'function') return { ok: false, msg: 'Pack unavailable.' };
            this.activePack = p.id;
            this.stats.launched++;

            if (typeof WEAPONS !== 'undefined' && WEAPONS[p.weapon]) state.weapon = p.weapon;
            if (typeof COMPANIONS !== 'undefined') {
                const picked = p.companions.map(id => COMPANIONS[id]).filter(Boolean);
                if (picked.length) state.companions = picked;
            }
            const deck = p.cards.filter(cid => typeof CARDS !== 'undefined' && CARDS[cid]).map((cid, idx) => {
                const inst = mkInst(cid);
                if (idx < 2 && p.rune) inst.rune = p.rune;
                return inst;
            });
            state.deck = deck;
            state.hand = [];
            state.discard = [];
            state.atp = (Number(state.atp) || 0) + p.atpBonus;
            if (p.keys > 0) state.throneKeys = Math.max(Number(state.throneKeys) || 0, p.keys);
            if (p.speedrun && typeof SpeedrunSplits !== 'undefined') SpeedrunSplits.toggle(true);

            document.getElementById('game-popover')?.hidePopover?.();
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push(`SOVEREIGN PACK LOADED!`, `${p.icon} ${p.name} · ${deck.length} Cards · +${p.atpBonus} ATP!`, '👑', p.ink);
            }
            SFX.play?.('loot');
            return { ok: true, pack: p, deckLen: deck.length, atp: state.atp, keys: state.throneKeys || 0 };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cards = PACKS.map(p =>
                `<article class="sp-card" style="--sp-ink:${p.ink}">` +
                `<div class="sp-chead"><strong>${p.icon} ${p.name}</strong><span>${p.tag}</span></div>` +
                `<p>${p.desc}</p>` +
                `<div class="sp-meta"><span>🎴 12 Cards</span><span>💰 +${p.atpBonus} ATP</span><span>💎 ${p.rune.toUpperCase()}</span>` +
                (p.keys ? `<span>🗝️ ${p.keys} Keys</span>` : '') + `</div>` +
                `<button type="button" class="sp-go" onclick="SovereignPacks.applyPack('${p.id}')">⚡ Equip Loadout Pack</button>` +
                `</article>`
            ).join('');

            G.popShow('👑 50-Wave Sovereign Milestone Hall & Challenge Packs',
                `<section class="sp-modal">` +
                `<div class="sp-banner"><strong>🏆 50 GIGA-WAVES SHIPPED · ACTS I–VII COMPLETE!</strong>` +
                `<span>81 Unique Cards · 9/9 Gritty Companions · 15 Two-Phase Bosses · 31 Veteran Systems · 0 Errors</span></div>` +
                `<div class="sp-grid">${cards}</div>` +
                `</section>`, null, 'Close Hall');
            SFX.play?.('click');
            return true;
        }
    };

    window.SovereignPacks = SovereignPacks;
})();
