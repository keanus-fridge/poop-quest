// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CX — ACT XV)
// PORCELAIN WORLD & BIOME HAZARD ATLAS (9 BIOMES · 8 ARENA PROPS · 4 FRONTS)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const BIOMES = [
        { icon: '🏮', name: 'Small Intestine',       floor: 'Floor I',   prop: 'Warm Bile Lamp (+1⚡ & −1 Stress)',     bosses: 'Cat Ninja, Sludge Slug, Gut Goblin',      vfx: 'Warm bioluminescent motes' },
        { icon: '⚙️', name: 'Gurgleworks',           floor: 'Floor II',  prop: 'Pressurized Steam Valve (8 DMG + Vuln)', bosses: 'Inspector Rinse, Duchess Downpour',       vfx: 'Pressurized steam & copper sparks' },
        { icon: '🎏', name: 'Koi Palace (n14)',      floor: 'Detour',    prop: 'Koi Blessing Fountain (+6 Blk & +2♥)',   bosses: 'Goldie the Unflushable (Royal Fishbowl)', vfx: 'Sakura petals & golden lantern water' },
        { icon: '♨️', name: 'The Steam Court (n11)', floor: 'Detour',    prop: 'Static Condenser (+1⚡ & Draw 1)',       bosses: 'Admiral Quack, Madame Mousse, Lintula',   vfx: 'Rising bath steam & soap bubbles' },
        { icon: '🌙', name: 'Night Garden',          floor: 'Floor II',  prop: 'Moonlit Lantern (−2 Stress & +4 Blk)',   bosses: 'Mireglass Oracle, Three-Ply Trickster',   vfx: 'Drifting fireflies & nocturnal petals' },
        { icon: '🌑', name: 'The Ninth Stall',       floor: 'Floor III', prop: 'Eclipse Seal (Strip 8 Enemy Block)',     bosses: 'The Hush (Abyssal Curtain)',              vfx: 'Violet eclipse ash & twilight mist' },
        { icon: '🚂', name: 'Midnight Express',      floor: 'Transit',   prop: 'Emergency Brake (−1 Poise & +4 Blk)',    bosses: 'Porcelain Paladin, Suds Colossus',        vfx: 'Moonlit rain streaks & rail sparks' },
        { icon: '👑', name: 'Royal Throne',          floor: 'Finale',    prop: 'Throne Flush Lever (+1 Limit & 10 DMG)', bosses: 'The Mega Cat (Feline Fury Phase II)',     vfx: 'Cathedral sunbeams & crimson embers' },
        { icon: '🌋', name: 'Abyssal Catacombs',     floor: 'Floor IV',  prop: 'Sump Conduit (12 DMG + 2 Poison)',       bosses: 'Emperor Clog (3-Phase Superboss!)',       vfx: 'Crimson-violet abyssal ash & tremors' }
    ];

    const BiomeAtlas = {
        BIOMES,
        stats: { opens: 0 },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cards = BIOMES.map(b =>
                `<article class="ba-card">` +
                `<div class="ba-head"><strong>${b.icon} ${b.name}</strong><span>${b.floor}</span></div>` +
                `<div class="ba-prop">⚡ Prop [B]: ${b.prop}</div>` +
                `<div class="ba-meta"><b>Foes:</b> ${b.bosses}</div>` +
                `<small>✨ ${b.vfx}</small></article>`
            ).join('');

            G.popShow('🗺️ Porcelain World & Biome Hazard Atlas (9 Biomes · 8 Props)',
                `<section class="ba-modal">` +
                `<div class="ba-wx"><span>🌙 Calm</span><span>🌊 High Tide (+2 Blk)</span><span>♨️ Scalding Steam (+2 DMG)</span><span>☣️ Acid Drizzle (+1 Pierce/Psn)</span></div>` +
                `<div class="ba-grid">${cards}</div>` +
                `</section>`, null, 'Close Atlas');
            SFX.play?.('click');
            return true;
        }
    };

    window.BiomeAtlas = BiomeAtlas;
})();
