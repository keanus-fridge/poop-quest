// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLII — ACT XXIII · S2)
// CROSS-SYSTEM GOD-ROLL SYNERGY FINDER (WEAPON × RUNE × SET × DUO × ULT)
// Pick Any of 6 Endgame Win-Conditions to Reveal the Complete 6-Piece Build!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const GOALS = [
        {
            id: 'burst', icon: '💥', name: 'One-Turn Boss Execution',
            weapon: 'Steam Pipe Wrench (✦ Ascended)', skin: 'Ronin', duo: 'Grit + Tank',
            cards: 'Poise Cleaver (+Piercing) + Throne Breaker (+Ember)',
            set: 'Royal Plunger (3/3)', summon: 'Obsidian Sewer Behemoth + Solar Supernova'
        },
        {
            id: 'wall', icon: '🛡️', name: 'Zero-Damage Fortress Wall',
            weapon: 'Rusty Plunger (✦ Ascended)', skin: 'Porcelain Knight', duo: 'Tank + Bramble',
            cards: 'Porcelain Bastion (+Aegis) + Bastion Slam (+Aegis)',
            set: 'Iron Bastion (3/3)', summon: 'Iron Porcelain Golem + Titanic Citadel'
        },
        {
            id: 'venom', icon: '☠️', name: 'Armor-Bypass Plague Melt',
            weapon: 'Toxic Waste (✦ Ascended)', skin: 'Plague Alchemist', duo: 'Nyx + Bramble',
            cards: 'Toxic Miasma (+Surge) + Venom Rupture (+Venom)',
            set: 'Gutter Syndicate (3/3)', summon: 'Drain Kraken + Void Siphon Requiem'
        },
        {
            id: 'tempo', icon: '⚡', name: 'Infinite 0-Cost Overdrive',
            weapon: 'Toilet Brush (✦ Ascended)', skin: 'Scarred Veteran', duo: 'Solara + Pip',
            cards: 'Zero-Cost Spark (+Surge) + Stance Waltz (+Surge)',
            set: 'Astral Tempo (3/3)', summon: 'Plunger Valkyrie + Abyssal Flushstorm'
        },
        {
            id: 'spice', icon: '🔥', name: 'Scoville Deluge Inferno',
            weapon: 'Volcanic Spice Ladle (✦ Ascended)', skin: 'Inferno Chef', duo: 'Solara + Grit',
            cards: 'Capsaicin Burst (+Ember) + Pyro Catalyst (+Ember)',
            set: 'Spice Pyromancer (3/3)', summon: 'Phoenix + Imperial Inferno Resonance'
        },
        {
            id: 'squad', icon: '🐾', name: 'Immortal Dual-Ally Engine',
            weapon: 'Porcelain Scepter (✦ Ascended)', skin: 'Scarred Veteran', duo: 'Tank + Nyx',
            cards: 'Tag-Team Barrage (+Siphon) + Ally Lifelink (+Surge)',
            set: 'Squad Vanguard (3/3)', summon: 'Sovereign Bidet Seraph + Celestial Judgement'
        }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const SynergyFinder = {
        GOALS,
        stats: { opens: 0 },
        _goalId: 'burst',

        select(id) {
            this._goalId = id || 'burst';
            this.openModal(this._goalId);
        },

        openModal(id) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (id) this._goalId = id;
            const g = GOALS.find(x => x.id === this._goalId) || GOALS[0];

            const pills = GOALS.map(x =>
                `<button type="button" class="sf-pill${x.id === g.id ? ' on' : ''}" onclick="SynergyFinder.select('${x.id}')">${x.icon} ${esc(x.name)}</button>`
            ).join('');

            const slots = [
                ['🗡️ Starting Weapon', g.weapon],
                ['🎭 Hero Skin', g.skin],
                ['🐾 Companion Duo', g.duo],
                ['🃏 Core Cards & Runes', g.cards],
                ['💍 Target Charm Set', g.set],
                ['⚡ Summon & Hero Ultimate', g.summon]
            ].map(([k, v]) => `<div class="sf-slot"><span>${k}</span><strong>${esc(v)}</strong></div>`).join('');

            const html = `<div class="sf-shell">` +
                `<div class="sf-pills">${pills}</div>` +
                `<div class="sf-banner"><strong>${g.icon} GOD-ROLL BLUEPRINT: ${esc(g.name.toUpperCase())}</strong><span>6-Pillar Cross-System Pro Hard Synergy</span></div>` +
                `<div class="sf-grid">${slots}</div>` +
                `<div class="sf-foot">` +
                `<button type="button" class="sf-go" onclick="LoadoutPresets?.openModal?.()">🧳 Save Into Loadout Presets</button>` +
                `<button type="button" class="sf-go" onclick="DeckArchetypes?.openModal?.(S)">🧭 Open Archetype Sparring</button>` +
                `</div></div>`;

            G.popShow('🧬 Cross-System God-Roll Synergy Finder (6 Win-Conditions)', html, null, 'Close Synergy Finder');
            return true;
        }
    };

    window.SynergyFinder = SynergyFinder;
})();
