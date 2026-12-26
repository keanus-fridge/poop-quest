// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCVI — ACT XII)
// TACTICAL POISE & WEAKNESS ATLAS (ALL 24 FOES & BOSSES)
// Filter by Weakness Tag · Live "In Deck" Counter-Card Match Badges!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ROSTER = [
        { name: 'Emperor Clog',           poise: 6, weak: ['heavy', 'combo'],   boss: true,  tier: 'Floor IV · 3-Phase' },
        { name: 'The Mega Cat',           poise: 5, weak: ['heavy', 'combo'],   boss: true,  tier: 'Royal Throne · 2P' },
        { name: 'Goldie the Unflushable', poise: 5, weak: ['spice', 'combo'],   boss: true,  tier: 'Koi Palace · 2P' },
        { name: 'Dread Sump Sovereign',   poise: 5, weak: ['poison', 'heavy'],  boss: true,  tier: 'Floor IV Elite' },
        { name: 'The Hush',               poise: 4, weak: ['pierce', 'combo'],  boss: true,  tier: 'Ninth Stall · 2P' },
        { name: 'Cryptic Pipe Lich',      poise: 4, weak: ['spice', 'pierce'],  boss: true,  tier: 'Floor IV Elite' },
        { name: 'Sump Leviathan',         poise: 4, weak: ['poison', 'heavy'],  boss: true,  tier: 'Floor III · 2P' },
        { name: 'Three-Ply Trickster',    poise: 4, weak: ['spice', 'combo'],   boss: true,  tier: 'Floor III · 2P' },
        { name: 'Mireglass Oracle',       poise: 4, weak: ['spice', 'combo'],   boss: true,  tier: 'Floor III · 2P' },
        { name: 'Cistern Warden',         poise: 4, weak: ['pierce', 'heavy'],  boss: true,  tier: 'Floor III · 2P' },
        { name: 'Suds Colossus',          poise: 4, weak: ['pierce', 'heavy'],  boss: true,  tier: 'Floor III · 2P' },
        { name: 'Porcelain Paladin',      poise: 4, weak: ['pierce', 'heavy'],  boss: true,  tier: 'Floor III · 2P' },
        { name: 'Duchess Downpour',       poise: 4, weak: ['poison', 'heavy'],  boss: true,  tier: 'Floor II · 2P' },
        { name: 'Inspector Rinse',        poise: 4, weak: ['pierce', 'heavy'],  boss: true,  tier: 'Floor II · 2P' },
        { name: 'Count Lintula',          poise: 4, weak: ['spice', 'combo'],   boss: true,  tier: 'Steam Court · 2P' },
        { name: 'Madame Mousse',          poise: 4, weak: ['spice', 'pierce'],  boss: true,  tier: 'Steam Court · 2P' },
        { name: 'Admiral Quack',          poise: 4, weak: ['spice', 'pierce'],  boss: true,  tier: 'Steam Court · 2P' },
        { name: 'Cat Ninja',              poise: 3, weak: ['pierce', 'combo'],  boss: true,  tier: 'Floor I Boss · 2P' },
        { name: 'Tummy Troll',            poise: 3, weak: ['poison', 'heavy'],  boss: false, tier: 'Corridor Brute' },
        { name: 'Cramp Demon',            poise: 3, weak: ['pierce', 'heavy'],  boss: false, tier: 'Corridor Oni' },
        { name: 'Pip',                    poise: 3, weak: ['spice', 'combo'],   boss: false, tier: 'Corridor Bard' },
        { name: 'Sludge Slug',            poise: 2, weak: ['spice', 'pierce'],  boss: false, tier: 'Corridor Foe' },
        { name: 'Bloat Spirit',           poise: 2, weak: ['spice', 'combo'],   boss: false, tier: 'Corridor Wraith' },
        { name: 'Gut Goblin',             poise: 2, weak: ['poison', 'pierce'], boss: false, tier: 'Corridor Scrapper' }
    ];

    const COUNTERS = {
        spice:  ['Pyro Catalyst', 'Capsaicin Burst', 'Hot Sauce'],
        poison: ['Venom Rupture', 'Toxic Miasma', 'Molotov Laxative'],
        heavy:  ['Poise Cleaver', 'Throne Breaker', 'Bastion Slam'],
        combo:  ['Zero-Cost Spark', 'Momentum Feint', 'Stance Waltz'],
        pierce: ['Shatter Guard', 'Rust-Pipe Flurry', 'Tag-Team Barrage']
    };

    const WeaknessAtlas = {
        ROSTER,
        COUNTERS,
        _filter: 'all',
        stats: { opens: 0 },

        filter(tag = 'all') {
            if (tag === 'all') return ROSTER;
            if (tag === 'boss') return ROSTER.filter(f => f.boss);
            return ROSTER.filter(f => f.weak.includes(tag));
        },

        setFilter(tag) {
            this._filter = tag;
            this.openModal(tag);
        },

        openModal(tag = this._filter || 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this._filter = tag;
            this.stats.opens++;
            const tags = typeof BreakGauge !== 'undefined' ? BreakGauge.TAGS : {
                spice: { icon: '🔥', label: 'SPICE', ink: '#ff6e38' },
                poison: { icon: '☠️', label: 'POISON', ink: '#7dff66' },
                heavy: { icon: '⚔️', label: 'HEAVY', ink: '#ffbe55' },
                combo: { icon: '⚡', label: 'COMBO', ink: '#c87cff' },
                pierce: { icon: '🎯', label: 'PIERCE', ink: '#5ee8ff' }
            };

            const deckNames = new Set(
                (typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.allCards() : [])
                    .map(inst => typeof CARDS !== 'undefined' ? CARDS[inst.cid]?.name : '')
                    .filter(Boolean)
            );

            const nav = [
                { id: 'all',    lbl: `All (${ROSTER.length})` },
                { id: 'boss',   lbl: `👑 Bosses (${ROSTER.filter(x => x.boss).length})` },
                ...Object.entries(tags).map(([k, v]) => ({ id: k, lbl: `${v.icon} ${v.label}` }))
            ].map(t => `<button type="button" class="wa-tab${tag === t.id ? ' is-on' : ''}" onclick="WeaknessAtlas.setFilter('${t.id}')">${t.lbl}</button>`).join('');

            const cards = this.filter(tag).map(f => {
                const pips = '◆'.repeat(f.poise);
                const wBadges = f.weak.map(w => {
                    const m = tags[w] || { icon: '✦', label: w.toUpperCase(), ink: '#ffd066' };
                    return `<span class="wa-wtag" style="border-color:${m.ink};color:${m.ink}">${m.icon} ${m.label}</span>`;
                }).join('');
                const best = [...new Set(f.weak.flatMap(w => COUNTERS[w] || []))].slice(0, 3);
                const cHtml = best.map(n => `<em class="${deckNames.has(n) ? 'is-in' : ''}">${deckNames.has(n) ? '✓ ' : ''}${n}</em>`).join('');
                return `<article class="wa-card${f.boss ? ' is-boss' : ''}">` +
                    `<div class="wa-chead"><strong>${f.name}</strong><span class="wa-pips" title="${f.poise} Poise Shields">${pips}</span></div>` +
                    `<div class="wa-sub">${f.tier}</div>` +
                    `<div class="wa-wrow">${wBadges}</div>` +
                    `<div class="wa-cnt">${cHtml}</div></article>`;
            }).join('');

            G.popShow('🎯 Tactical Poise & Weakness Atlas (24/24 Enemies & Bosses)',
                `<section class="wa-modal"><div class="wa-tabs">${nav}</div><div class="wa-grid">${cards}</div></section>`,
                null, 'Close Atlas');
            SFX.play?.('click');
            return true;
        }
    };

    window.WeaknessAtlas = WeaknessAtlas;
})();
