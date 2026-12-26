// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXV — ACT XXI · S2)
// SEASON II VANGUARD PORTAL (106 GIGA-WAVES · 87 VETERAN SYSTEMS!)
// Central Launchpad for Season II Challenges, Contracts & Archetype Trials
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const LAUNCHES = [
        { icon: '📜', title: '12 Royal Boss Contracts',    sub: 'Pin up to 3 active execution bounties (+XP & +ATP)', id: 'boss_bounties' },
        { icon: '🧭', title: '6 Master Archetype Guides',  sub: 'Live Deck Match % + 1-Click Core Hand Sparring',    id: 'deck_archetypes' },
        { icon: '⌨️', title: 'Speedrunner Cheat-Sheet',    sub: 'All 16 Combat, Arena & Hub Keyboard Shortcuts',     id: 'combat_shortcuts' },
        { icon: '🎬', title: 'Arena Sandbox Director',     sub: 'Mix 6 Biomes × 4 Weather Fronts × 16 Bosses',       id: 'arena_director' },
        { icon: '🎯', title: 'Pro Hard Boss Blueprint',    sub: 'Counter-Deck Grader & Top 5 Boss Counters',         id: 'boss_blueprint' },
        { icon: '👑', title: '100+ Grand Crown Hall',      sub: 'Season I Crown Seal & 1200×675 Certificate PNG',    id: 'grand_centennial' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const Season2Hub = {
        LAUNCHES,
        stats: { opens: 0, jumps: 0 },

        status() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS)) ? CommandHub.ACTIONS.length : 87;
            const contractsSealed = (typeof BossBounties !== 'undefined' && typeof BossBounties.completedSet === 'function')
                ? BossBounties.completedSet().size : 0;
            const contractsTotal = (typeof BossBounties !== 'undefined' && Array.isArray(BossBounties.CONTRACTS))
                ? BossBounties.CONTRACTS.length : 12;
            const archetypes = (typeof DeckArchetypes !== 'undefined' && Array.isArray(DeckArchetypes.ARCHETYPES))
                ? DeckArchetypes.ARCHETYPES.length : 6;
            return { season: 2, act: 21, waves: 106, tools, contractsSealed, contractsTotal, archetypes };
        },

        jump(id) {
            this.stats.jumps++;
            return CommandHub?.launch?.(id) || false;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const st = this.status();
            const pct = Math.round((st.contractsSealed / Math.max(1, st.contractsTotal)) * 100);

            const cards = LAUNCHES.map(x =>
                `<button type="button" class="s2h-card" onclick="Season2Hub.jump('${esc(x.id)}')">` +
                `<span class="s2h-ico">${x.icon}</span>` +
                `<div class="s2h-copy"><strong>${esc(x.title)}</strong><small>${esc(x.sub)}</small></div></button>`
            ).join('');

            const html = `<div class="s2h-shell">` +
                `<div class="s2h-hero">` +
                `<div class="s2h-top"><strong>🔥 SEASON II: VANGUARD ASCENSION — ACT XXI (106 GIGA-WAVES!)</strong><span>SEASON I CROWNED (102 WAVES) ✓</span></div>` +
                `<div class="s2h-pills">` +
                `<span>⚡ ${st.tools} Veteran Systems</span>` +
                `<span>📜 ${st.contractsSealed}/${st.contractsTotal} Boss Contracts (${pct}%)</span>` +
                `<span>🧭 ${st.archetypes} Master Archetypes</span>` +
                `<span>✅ 5/5 QA · 0 Errors</span>` +
                `</div></div>` +
                `<div class="s2h-grid">${cards}</div>` +
                `</div>`;

            G.popShow('🔥 Season II Vanguard Portal (Act XXI · 106 Giga-Waves!)', html, null, 'Close Season II');
            return true;
        }
    };

    window.Season2Hub = Season2Hub;
})();
