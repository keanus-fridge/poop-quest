// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXIV — ACT IV)
// UNIVERSAL COMMAND HUB & QUICK-LAUNCHER ([K] / CTRL+K)
// Instant 1-Click Access to All Progression, Deck, Archive & Sandbox Tools
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ACTIONS = [
        // Progression & Builds
        { id: 'hub_favorites', cat: 'progression', icon: '⭐', name: 'Pinned Favorites Dock',     desc: '70-Wave Quick-Launch Dock · Pin up to 12 Favorite Tools', run: () => HubFavorites?.openModal?.() },
        { id: 'centennial_hall', cat: 'progression', icon: '🏆', name: 'Wave C (100!) Museum',    desc: 'Centennial Inventory Wall & 1200×675 HD Certificate PNG', run: () => CentennialHall?.openModal?.() },
        { id: 'titan_hub',     cat: 'progression', icon: '⚡', name: '90-Wave Titan Launchpad',   desc: 'Road to 100 Giga-Waves · 6 Instant-Action Quick-Plays', run: () => TitanHub?.openModal?.() },
        { id: 'milestone_wall', cat: 'progression', icon: '🏛️', name: '75-System Command Matrix', desc: '94/100 Giga-Waves · 6 Master Domains & Centennial Countdown', run: () => MilestoneWall?.openModal?.() },
        { id: 'centennial_countdown', cat: 'progression', icon: '🚀', name: '98/100 Final Approach Hub', desc: 'Acts I–XIX Sovereign Ledger · Only 2 Waves to 100!', run: () => CentennialCountdown?.openModal?.() },
        { id: 'grand_centennial', cat: 'progression', icon: '👑', name: '100+ Giga-Wave Crown Hall', desc: 'Acts I–XX Grand Finale Inventory & 1200×675 Crown PNG', run: () => GrandCentennial?.openModal?.() },
        { id: 'season2_hub',   cat: 'progression', icon: '🔥', name: 'Season II Vanguard Portal', desc: 'Act XXI · 106 Giga-Waves, Contracts & Archetype Trials', run: () => Season2Hub?.openModal?.() },
        { id: 'vanguard_110',  cat: 'progression', icon: '⚡', name: '110-Wave / 91-System Hall', desc: 'Act XXII · Live 91-Tool Distribution & Season II Milestones', run: () => Vanguard110?.openModal?.() },
        { id: 'road_to_100_tools', cat: 'progression', icon: '🔥', name: '95/100 Systems Countdown', desc: 'Act XXIII · 114 Giga-Waves & Only 5 Tools to 100!', run: () => RoadTo100Tools?.openModal?.() },
        { id: 'century_100_hub', cat: 'progression', icon: '👑', name: '100-System Century Monument', desc: 'Act XXIV · All 100 Live Systems Search + 1200×675 Century PNG', run: () => Century100Hub?.openModal?.() },
        { id: 'jubilee_150',   cat: 'progression', icon: '🏛️', name: 'Wave 150 Silver Jubilee',    desc: 'Act XXV · 25 Complete Acts, 5 Epochs & 104 Live Systems', run: () => Jubilee150?.openModal?.() },
        { id: 'vanguard_120',  cat: 'progression', icon: '🏆', name: '120-System Titanium Hub',   desc: 'Act XXIX · 139 Giga-Waves, 29 Acts & 120-Tool Roulette', run: () => Vanguard120?.openModal?.() },
        { id: 'pearl_30_hall', cat: 'progression', icon: '👑', name: '30-Act Pearl Jubilee Hall', desc: 'Act XXX · 143 Giga-Waves, 6 Epochs, 124 Tools & 1200×675 PNG', run: () => Pearl30Hall?.openModal?.() },
        { id: 'epoch7_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch VII 128-System Hub', desc: 'Act XXXI · 147 Giga-Waves, 4-Domain Index & Epoch VII Tracker', run: () => Epoch7Vanguard?.openModal?.() },
        { id: 'platinum_150_hall', cat: 'progression', icon: '💎', name: '150+ Wave Platinum Hall', desc: 'Act XXXII · Wave 180, 151 Giga-Waves, 132 Tools & 1200×675 PNG', run: () => Platinum150Hall?.openModal?.() },
        { id: 'vanguard_140_hub', cat: 'progression', icon: '🛡️', name: '140-System Vanguard Hall', desc: 'Act XXXIV · 159/160 Giga-Waves, 140-Tool Roulette & Epoch VII 4/5', run: () => Vanguard140Hub?.openModal?.() },
        { id: 'epoch7_finale_hall', cat: 'progression', icon: '💠', name: '35-Act Sapphire Jubilee Hall', desc: 'Act XXXV · 7 Epochs Complete, 163 Giga-Waves, 144 Tools & HD PNG', run: () => Epoch7FinaleHall?.openModal?.() },
        { id: 'art_director_studio', cat: 'progression', icon: '🎬', name: 'Art Director Cohesion Studio', desc: 'Act XXXVI · Live Lighting, Color Grades, Choreography & God-Rays Deck', run: () => ArtDirectorStudio?.openModal?.() },
        { id: 'bicentennial_200_hall', cat: 'progression', icon: '🏆', name: 'Wave 200 Bicentennial Hall', desc: 'Act XXXVII · 37 Acts, 171 Giga-Waves, Cohesive Cinema & HD PNG', run: () => Bicentennial200Hall?.openModal?.() },
        { id: 'epoch8_cinema_reel', cat: 'progression', icon: '🎞️', name: 'Epoch VIII Cinema Reel (175)', desc: 'Act XXXVIII · Wave 204, 38 Acts, 175 Giga-Waves & Live Toggles', run: () => Epoch8CinemaReel?.openModal?.() },
        { id: 'sovereign_160_hub', cat: 'progression', icon: '👑', name: '160-System Sovereign Hub', desc: 'Act XXXIX · Wave 208, 179/180 Giga-Waves, Roulette & Crest PNG', run: () => Sovereign160Hub?.openModal?.() },
        { id: 'ruby_40_finale', cat: 'progression', icon: '❤️', name: '40-Act Ruby Jubilee Finale', desc: 'Act XL · 8 Epochs Sealed, 183 Giga-Waves, 164 Tools & Ruby PNG', run: () => Ruby40Finale?.openModal?.() },
        { id: 'epoch9_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch IX Launch Vanguard', desc: 'Act XLI · Wave 216, 187 Giga-Waves, 7-Weapon Slashes & Plaque PNG', run: () => Epoch9Vanguard?.openModal?.() },
        { id: 'epoch9_milestone_190', cat: 'progression', icon: '🌟', name: '190+ Giga-Wave Milestone Hall', desc: 'Act XLII · Wave 220, 191/200 Giga-Waves, Arcane Sigils & PNG', run: () => Epoch9Milestone190?.openModal?.() },
        { id: 'director_cut_command_deck', cat: 'progression', icon: '🎬', name: "Director's Cut Cinema Deck", desc: 'Act XLIII · Wave 224, 195/200 Giga-Waves, 3D Weather & Master PNG', run: () => DirectorCutCommandDeck?.openModal?.() },
        { id: 'vanguard_180_hub', cat: 'progression', icon: '👑', name: '180-System Vanguard (199/200)', desc: 'Act XLIV · Wave 228, 199/200 Giga-Waves, Roulette & Crest PNG', run: () => Vanguard180Hub?.openModal?.() },
        { id: 'bicentennial_200_giga_hall', cat: 'progression', icon: '💎', name: '200+ Giga-Waves Diamond Hall', desc: 'Act XLV · 45 Acts, 9 Epochs Sealed, 203 Giga-Waves & Master PNG', run: () => Bicentennial200GigaHall?.openModal?.() },
        { id: 'epoch10_vanguard', cat: 'progression', icon: '🌌', name: 'Epoch X Launch Vanguard', desc: 'Act XLVI · Wave 236, 207 Giga-Waves, 188/200 Tools & Plaque PNG', run: () => Epoch10Vanguard?.openModal?.() },
        { id: 'epoch10_wave240_hall', cat: 'progression', icon: '🏆', name: 'Wave 240 Milestone Hall', desc: 'Act XLVII · 211 Giga-Waves, 192/200 Tools (96%) & Plaque PNG', run: () => Epoch10Wave240Hall?.openModal?.() },
        { id: 'epoch10_final_countdown', cat: 'progression', icon: '🔥', name: '196/200 Final Countdown', desc: 'Act XLVIII · 215 Giga-Waves, Only 4 Tools to 200 (98%) & PNG', run: () => Epoch10FinalCountdown?.openModal?.() },
        { id: 'bicentennial_200_systems_crown', cat: 'progression', icon: '👑', name: '200-System Bicentennial Crown', desc: 'Act XLIX · 200/200 Live Systems, 219 Giga-Waves, Roulette & Crown PNG', run: () => Bicentennial200SystemsCrown?.openModal?.() },
        { id: 'golden_50_finale', cat: 'progression', icon: '🏆', name: '50-Act Golden Jubilee Finale', desc: 'Act L · 10 Epochs Sealed (I–X ✓), Wave 250+, 223 Waves & Imperial PNG', run: () => Golden50Finale?.openModal?.() },
        { id: 'epoch11_vanguard', cat: 'progression', icon: '🌌', name: 'Epoch XI Launch (Wave 256)', desc: 'Act LI · Wave 256 (2⁸!!), 227/250 Giga-Waves, 208 Tools & PNG', run: () => Epoch11Vanguard?.openModal?.() },
        { id: 'epoch11_wave260_hall', cat: 'progression', icon: '🌟', name: 'Wave 260 · 52-Act Deck Hall', desc: 'Act LII · 52 Full-Deck Acts, 231/250 Giga-Waves, 212 Tools & PNG', run: () => Epoch11Wave260Hall?.openModal?.() },
        { id: 'epoch11_vanguard_235', cat: 'progression', icon: '⚡', name: '235/250 Giga-Wave Vanguard', desc: 'Act LIII · Wave 264, 94% to 250 Giga-Waves, 216 Tools & PNG', run: () => Epoch11Vanguard235?.openModal?.() },
        { id: 'vanguard_220_hub', cat: 'progression', icon: '👑', name: '220-System Vanguard (239/250)', desc: 'Act LIV · 220 Live Systems, 95.6% to 250 Giga-Waves, Roulette & PNG', run: () => Vanguard220Hub?.openModal?.() },
        { id: 'epoch11_finale_55', cat: 'progression', icon: '💎', name: '55-Act Emerald Jubilee (11 Epochs)', desc: 'Act LV · 11 Epochs Sealed (I–XI ✓), 243/250 Giga-Waves, 224 Tools & PNG', run: () => Epoch11Finale55?.openModal?.() },
        { id: 'epoch12_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XII · 247/250 Countdown', desc: 'Act LVI · 98.8% to 250 Giga-Waves (Only 3 Left!), 228 Tools & PNG', run: () => Epoch12Vanguard?.openModal?.() },
        { id: 'quarter_millennium_250_hall', cat: 'progression', icon: '💎', name: '250+ Giga-Waves Grand Hall', desc: 'Act LVII · Quarter-Millennium (251 Waves!), Wave 280, 232 Tools & PNG', run: () => QuarterMillennium250Hall?.openModal?.() },
        { id: 'epoch12_vanguard_255', cat: 'progression', icon: '🔥', name: '255 Giga-Waves (0xFF) Vanguard', desc: 'Act LVIII · Full 8-Bit Byte (0xFF!), Wave 284, 236/240 Tools (98.3%) & PNG', run: () => Epoch12Vanguard255?.openModal?.() },
        { id: 'vanguard_240_hub', cat: 'progression', icon: '👑', name: '240/240 Systems Crown Hall', desc: 'Act LIX · 240 Live Systems Crowned, 259 Giga-Waves, Wave 288 & PNG', run: () => Vanguard240Hub?.openModal?.() },
        { id: 'epoch12_finale_60', cat: 'progression', icon: '💎', name: '60-Act Diamond Jubilee (12 Epochs)', desc: 'Act LX · 12 Epochs Sealed (I–XII ✓), 263 Giga-Waves, 244 Tools & PNG', run: () => Epoch12Finale60?.openModal?.() },
        { id: 'epoch13_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XIII · 248/250 Countdown', desc: 'Act LXI · Only 2 Tools to 250 & 4 Waves to Wave 300 (CCC!) + PNG', run: () => Epoch13Vanguard?.openModal?.() },
        { id: 'tricentennial_300_hall', cat: 'progression', icon: '🏆', name: 'Wave 300 (CCC!) & 250+ Monument', desc: 'Act LXII · Tricentennial Wave 300, 252 Live Systems (101 Modes!) & PNG', run: () => Tricentennial300Hall?.openModal?.() },
        { id: 'vanguard_256_systems', cat: 'progression', icon: '⚡', name: '256 Systems (2⁸) & 275-Wave Hall', desc: 'Act LXIII · Power-of-Two 256 Systems (0x100!), 275 Giga-Waves, Wave 304 & PNG', run: () => Vanguard256Systems?.openModal?.() },
        { id: 'vanguard_260_hub', cat: 'progression', icon: '👑', name: '64-Act (2⁶) & 260-System Hall', desc: 'Act LXIV · 260 Live Systems, 279 Giga-Waves, Wave 308 (1 Act to 65!) & PNG', run: () => Vanguard260Hub?.openModal?.() },
        { id: 'epoch13_finale_65', cat: 'progression', icon: '💎', name: '65-Act Jubilee (13 Epochs I–XIII)', desc: 'Act LXV · 13 Epochs Sealed (I–XIII ✓), 283 Giga-Waves, 264 Tools & PNG', run: () => Epoch13Finale65?.openModal?.() },
        { id: 'epoch14_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XIV · 287/300 Giga-Waves', desc: 'Act LXVI · 70 Progression Tools, 268 Live Systems, 95.7% to 300 Waves & PNG', run: () => Epoch14Vanguard?.openModal?.() },
        { id: 'epoch14_wave320_hall', cat: 'progression', icon: '🌟', name: 'Wave 320 · 291/300 Giga-Waves', desc: 'Act LXVII · Single-Digit Countdown (Only 9 to 300!), 272 Systems & PNG', run: () => Epoch14Wave320Hall?.openModal?.() },
        { id: 'epoch14_vanguard_295', cat: 'progression', icon: '🔥', name: '295/300 Giga-Waves (Only 5 Left!)', desc: 'Act LXVIII · 98.3% to 300 Giga-Waves, 276 Live Systems (119 Modes!) & PNG', run: () => Epoch14Vanguard295?.openModal?.() },
        { id: 'vanguard_280_hub', cat: 'progression', icon: '👑', name: '299/300 Giga-Waves · 280 Systems', desc: 'Act LXIX · 99.7% to 300 Giga-Waves (Only 1 Left!), 122 Modes & Royal-Orchid PNG', run: () => Vanguard280Hub?.openModal?.() },
        { id: 'epoch14_finale_70', cat: 'progression', icon: '👑', name: '300+ Giga-Waves · 70 Acts · 14 Epochs', desc: 'Act LXX · 303 Giga-Waves (300+!), 14/14 Epochs Sealed (I–XIV ✓), 284 Systems & Crown PNG', run: () => Epoch14Finale70?.openModal?.() },
        { id: 'epoch15_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XV · 288/300 Systems · 75 Prog', desc: 'Act LXXI · 96.0% to 300 Systems (Only 12 Left!), 307 Giga-Waves & Astral-Azure PNG', run: () => Epoch15Vanguard?.openModal?.() },
        { id: 'epoch15_wave340_hall', cat: 'progression', icon: '🌟', name: 'Wave 340 · 292/300 Systems (Only 8 Left!)', desc: 'Act LXXII · 97.3% to 300 Systems, 311 Giga-Waves (310+!), 131 Modes & Jade-Copper PNG', run: () => Epoch15Wave340Hall?.openModal?.() },
        { id: 'epoch15_countdown_296', cat: 'progression', icon: '🔥', name: '296/300 Systems (Only 4 Left!)', desc: 'Act LXXIII · 98.7% Final Countdown to 300 Systems, 315 Giga-Waves & Inferno-Crimson PNG', run: () => Epoch15Countdown296?.openModal?.() },
        { id: 'tricentennial_300_systems_crown', cat: 'progression', icon: '👑', name: '300/300 LIVE SYSTEMS CROWN!!', desc: 'Act LXXIV · Historic 300-System Tricentennial Crown, 319 Giga-Waves, 137 Modes & Diamond PNG', run: () => Tricentennial300SystemsCrown?.openModal?.() },
        { id: 'epoch15_finale_75', cat: 'progression', icon: '💎', name: '75-Act Jubilee · 15 Epochs · 304 Systems', desc: 'Act LXXV · 15/15 Epochs Sealed (I–XV ✓), 323 Giga-Waves, 140 Modes & Rose-Quartz PNG', run: () => Epoch15Finale75?.openModal?.() },
        { id: 'epoch16_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XVI · 80 Prog · 308 Systems', desc: 'Act LXXVI · 80 Progression Tools Crowned!, 327 Giga-Waves, 143 Modes & Cobalt-Amber PNG', run: () => Epoch16Vanguard?.openModal?.() },
        { id: 'epoch16_wave360_hall', cat: 'progression', icon: '🌟', name: 'Wave 360° Full Circle · 312 Systems', desc: 'Act LXXVII · 97.5% to 320 Systems (Only 8 Left!), 331 Giga-Waves & Turquoise-Ochre PNG', run: () => Epoch16Wave360Hall?.openModal?.() },
        { id: 'epoch16_countdown_316', cat: 'progression', icon: '🔥', name: '316/320 Systems · 149 Modes', desc: 'Act LXXVIII · 98.8% Countdown (Only 4 to 320 & 1 to 150 Modes!), 335 Waves & Sienna PNG', run: () => Epoch16Countdown316?.openModal?.() },
        { id: 'vanguard_320_hub', cat: 'progression', icon: '👑', name: '320/320 Systems · 152 Modes Crown', desc: 'Act LXXIX · 320 Live Systems Crowned (100%!), 150+ Modes (152!), 339 Waves & Amethyst PNG', run: () => Vanguard320Hub?.openModal?.() },
        { id: 'epoch16_finale_80', cat: 'progression', icon: '💎', name: '80-Act Jubilee · 16 Epochs · 324 Systems', desc: 'Act LXXX · 16/16 Epochs Sealed (I–XVI ✓), 343 Giga-Waves, 155 Modes & Emerald Crown PNG', run: () => Epoch16Finale80?.openModal?.() },
        { id: 'epoch17_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XVII · 347/350 Waves · 85 Prog', desc: 'Act LXXXI (9²!) · 99.1% to 350 Giga-Waves (Only 3 Left!), 328 Systems (158 Modes!) & Ruby PNG', run: () => Epoch17Vanguard?.openModal?.() },
        { id: 'epoch17_wave350_monument', cat: 'progression', icon: '🏆', name: '350+ Giga-Waves · Wave 380 Monument', desc: 'Act LXXXII · 351 Giga-Waves (350+!), Wave 380 (CCCLXXX!), 332 Systems (161 Modes!) & Sapphire PNG', run: () => Epoch17Wave350Monument?.openModal?.() },
        { id: 'epoch17_countdown_336', cat: 'progression', icon: '🔥', name: '336/340 Systems · 355 Waves Countdown', desc: 'Act LXXXIII · 98.8% to 340 Systems (Only 4 Left!), 355 Giga-Waves, 164 Modes & Copper PNG', run: () => Epoch17Countdown336?.openModal?.() },
        { id: 'vanguard_340_hub', cat: 'progression', icon: '👑', name: '340/340 Systems · 359/360 Waves Crown', desc: 'Act LXXXIV · 340 Live Systems Crowned (100%!), Only 1 Wave to 360°, 167 Modes & Plum PNG', run: () => Vanguard340Hub?.openModal?.() },
        { id: 'epoch17_finale_85', cat: 'progression', icon: '💎', name: '85-Act Jubilee · 17 Epochs · 344 Systems', desc: 'Act LXXXV · 17/17 Epochs Sealed (I–XVII ✓), 363 Giga-Waves (360°+!), 170 Modes & Titanium PNG', run: () => Epoch17Finale85?.openModal?.() },
        { id: 'epoch18_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XVIII · 90 Prog · 348/350 Systems', desc: 'Act LXXXVI · Only 2 Systems to 350 & 4 Waves to 400 (Wave 396!), 367 Waves & Deep-Teal PNG', run: () => Epoch18Vanguard?.openModal?.() },
        { id: 'quadricentennial_400_hall', cat: 'progression', icon: '🏆', name: 'WAVE 400 (CD!) · 352 Systems Monument', desc: 'Act LXXXVII · Quadricentennial Wave 400, 350+ Live Systems (352!), 371 Giga-Waves, 176 Modes & Sun-Gold PNG', run: () => Quadricentennial400Hall?.openModal?.() },
        { id: 'epoch18_countdown_356', cat: 'progression', icon: '🔥', name: '356/360 Systems · 375 Waves (3/4 to 500!)', desc: 'Act LXXXVIII · 98.9% to 360° (Only 4 Left!), 375 Giga-Waves, 179 Modes (1 to 180!) & Obsidian-Garnet PNG', run: () => Epoch18Countdown356?.openModal?.() },
        { id: 'vanguard_360_hub', cat: 'progression', icon: '👑', name: '360/360 Systems Crown · 182 Modes (180+!)', desc: 'Act LXXXIX · Full-Circle 360 Live Systems Crowned (100%!), 182 Modes, 379 Waves (1 to 380!) & Sapphire PNG', run: () => Vanguard360Hub?.openModal?.() },
        { id: 'epoch18_finale_90', cat: 'progression', icon: '💎', name: '90-Act Jubilee · 18 Epochs · 364 Systems', desc: 'Act XC · 18/18 Epochs Sealed (I–XVIII ✓), 383 Giga-Waves (380+!), 185 Modes & Jade-Champagne PNG', run: () => Epoch18Finale90?.openModal?.() },
        { id: 'epoch19_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XIX · 95 Prog · 368/380 Systems', desc: 'Act XCI · 95 Prog Crowned!, 387/400 Giga-Waves, Only 9 Acts to Act C (100!), 188 Modes & Cobalt-Copper PNG', run: () => Epoch19Vanguard?.openModal?.() },
        { id: 'epoch19_wave420_hall', cat: 'progression', icon: '🌟', name: 'Wave 420 (CDXX!) · 391/400 Waves · 191 Modes', desc: 'Act XCII · Single-Digit Countdown (Only 9 to 400 Waves!), 372/380 Systems, 190+ Modes & Velvet-Forest PNG', run: () => Epoch19Wave420Hall?.openModal?.() },
        { id: 'epoch19_countdown_395', cat: 'progression', icon: '🔥', name: '395/400 Waves · 376/380 Systems · 93 Acts', desc: 'Act XCIII · Only 5 to 400 Giga-Waves & Only 4 to 380 Systems, 194 Modes & Volcanic-Crimson PNG', run: () => Epoch19Countdown395?.openModal?.() },
        { id: 'vanguard_380_hub', cat: 'progression', icon: '👑', name: '380/380 Systems Crown · 399/400 Waves', desc: 'Act XCIV · 380 Live Systems Crowned (100%!), Only 1 Wave to 400 Giga-Waves!, 197 Modes & Royal-Amethyst PNG', run: () => Vanguard380Hub?.openModal?.() },
        { id: 'epoch19_finale_95', cat: 'progression', icon: '💎', name: '95-Act Jubilee · 400+ Waves · 200 Modes', desc: 'Act XCV · 19/19 Epochs Sealed (I–XIX ✓), 403 Giga-Waves (400+!), 200 Modes, 384 Systems & Ruby-Platinum PNG', run: () => Epoch19Finale95?.openModal?.() },
        { id: 'epoch20_vanguard', cat: 'progression', icon: '🚀', name: 'Epoch XX · 100 Prog · 388/400 Systems', desc: 'Act XCVI · 100 PROG CROWNED!, 407 Giga-Waves, Only 4 Acts to Act C (100!), 203 Modes & Arctic-Sapphire PNG', run: () => Epoch20Vanguard?.openModal?.() },
        { id: 'epoch20_wave440_hall', cat: 'progression', icon: '🌟', name: 'Wave 440 (CDXL!) · 392/400 · 200 QA', desc: 'Act XCVII · 98.0% to 400 Systems (Only 8 Left!), 411 Waves, Only 3 Acts to Act C, 206 Modes & Bronze-Emerald PNG', run: () => Epoch20Wave440Hall?.openModal?.() },
        { id: 'epoch20_countdown_396', cat: 'progression', icon: '🔥', name: '396/400 Systems (99%!) · Wave 444 · 98 Acts', desc: 'Act XCVIII · Only 4 to 400 Systems & 2 Acts to Act C (100!), 415 Waves, 209 Modes & Vermilion-Gold PNG', run: () => Epoch20Countdown396?.openModal?.() },
        { id: 'vanguard_400_hub', cat: 'progression', icon: '👑', name: '400/400 Systems Crown (100%!) · 99 Acts', desc: 'Act XCIX · 400 LIVE SYSTEMS CROWNED!, Only 1 Act to Act C (100!), 419 Waves, 212 Modes & Starlight-Gold PNG', run: () => Vanguard400Hub?.openModal?.() },
        { id: 'epoch20_finale_100', cat: 'progression', icon: '💎', name: '100-Act Centennial · 20/20 Epochs · 404 Systems', desc: 'ACT C GRAND FINALE · 20/20 Epochs Sealed (I–XX ✓), 423 Giga-Waves (420+!), 404 Systems (215 Modes!) & Diamond-Gold PNG', run: () => Epoch20Finale100?.openModal?.() },
        { id: 'epoch21_season3_vanguard', cat: 'progression', icon: '🚀', name: 'Season III · Epoch XXI · 408/420 Systems', desc: 'Act CI (101!) · Season III Launch, 105 Prog Crowned!, Wave 456 (CDLVI!), 427 Waves, 218 Modes & Aurora-Cyan PNG', run: () => Epoch21Season3Vanguard?.openModal?.() },
        { id: 'epoch21_wave460_hall', cat: 'progression', icon: '🌟', name: 'Wave 460 (CDLX!) · 412/420 · 431 Waves', desc: 'Act CII (102!) · 98.1% to 420 Systems (Only 8 Left!), 430+ Giga-Waves, 220+ Modes (221!) & Velvet-Amethyst PNG', run: () => Epoch21Wave460Hall?.openModal?.() },
        { id: 'epoch21_countdown_416', cat: 'progression', icon: '🔥', name: '416/420 Systems (99%!) · 435 Waves · Act 103', desc: 'Act CIII (103!) · Only 4 to 420 Systems, Wave 464 (CDLXIV!), 224 Modes, 230/230 QA & Copper-Amber PNG', run: () => Epoch21Countdown416?.openModal?.() },
        { id: 'vanguard_420_hub', cat: 'progression', icon: '👑', name: '420/420 Systems Crown (100%!) · 439 Waves', desc: 'Act CIV (104!) · 420 LIVE SYSTEMS CROWNED!, Only 1 Wave to 440, 227 Modes, 235/235 QA & Jade-Sapphire PNG', run: () => Vanguard420Hub?.openModal?.() },
        { id: 'starting_house_planner', cat: 'progression', icon: '🏠', name: 'Starting House 3-Wing Hub', desc: 'Pre-Run Diet, Skin/Duo & Armory Readiness Cockpit', run: () => StartingHousePlanner?.openModal?.(S) },
        { id: 'constellation', cat: 'progression', icon: '✨', name: 'Hero Talent Constellation', desc: '18-Node Star-Chart (1 Star/100 XP · Free Respec)', run: () => Constellation?.openModal?.() },
        { id: 'constellation_builds', cat: 'progression', icon: '🌟', name: 'Constellation Build Guides', desc: '4 Optimal 18-Node Star Presets + Live XP Star Budget', run: () => ConstellationBuilds?.openModal?.() },
        { id: 'skin_wardrobe', cat: 'progression', icon: '🎭', name: 'Hero Skin Wardrobe (5/5)',  desc: 'Compare Live Portraits, Perks, Ascension & 1-Click Equip', run: () => SkinWardrobe?.openModal?.() },
        { id: 'skin_challenge', cat: 'progression', icon: '🌟', name: '5/5 Skin Asc Mastery',     desc: 'Live Ascension I→X Progress & Best Pairing Per Hero Skin', run: () => SkinChallenge?.openModal?.() },
        { id: 'loadout_presets', cat: 'progression', icon: '🧳', name: '4-Slot Loadout Presets',  desc: 'Save & 1-Click Swap Skin + Weapon + Duo + Ultimate + Frame', run: () => LoadoutPresets?.openModal?.() },
        { id: 'trees',         cat: 'progression', icon: '🐾', name: 'Companion Skill Trees',     desc: 'Divergent 2-Branch specs for all 9/9 Companions', run: () => CompanionTrees?.openModal?.() },
        { id: 'squad_studio',  cat: 'progression', icon: '🐾', name: '9/9 Companion Roster Studio', desc: 'Compare All 9 Companions, HP, Specs, Affinity & Roles', run: () => SquadStudio?.openModal?.('all') },
        { id: 'squad_matchup', cat: 'progression', icon: '🤝', name: 'Squad Role Coverage Advisor', desc: '4-Pillar Active Duo Analysis & Top 3 Partner Recommendations', run: () => SquadMatchup?.openModal?.(S) },
        { id: 'companion_banter_lab', cat: 'progression', icon: '💞', name: '9/9 Affinity Bond Tracker', desc: 'Live Rank 1→5 Campfire Bond Progress Across All 9 Companions', run: () => CompanionBanterLab?.openModal?.() },
        { id: 'duo_matrix',    cat: 'progression', icon: '💞', name: '9×9 Duo Ultimate Matrix',   desc: 'Browse all 36/36 Companion Duos & 1-Click Squad Deploy', run: () => DuoMatrix?.openModal?.() },
        { id: 'armory',        cat: 'progression', icon: '⚒️', name: 'Underground Armory',        desc: 'Pre-socket Starting Rune, Belt Loadout & Pacts', run: () => ArmoryWing?.openModal?.() },
        { id: 'pact_risk_calculator', cat: 'progression', icon: '📜', name: 'Pact & Trial Risk Calculator', desc: 'Simulate 5 Veteran Mutators × Ascension 0–10 XP Bonus & Win Odds', run: () => PactRiskCalculator?.openModal?.() },
        { id: 'ascension',     cat: 'progression', icon: '🔥', name: 'Ascension Ladder (I–X)',    desc: '10-Tier escalating mastery tracked per Hero Skin', run: () => AscensionLadder?.openSelector?.() },
        { id: 'trophies',      cat: 'progression', icon: '🏆', name: '50-Trophy Hall & Frames',   desc: 'Unlock 50 Trophies & Animated Metallic Card Frames', run: () => TrophyHall?.openModal?.('all') },
        { id: 'career_passport', cat: 'progression', icon: '🪪', name: 'Veteran Career Passport',  desc: 'Sovereign Completion % Crest & 9-Act Telemetry Card', run: () => CareerPassport?.openModal?.() },
        { id: 'unlock_radar',  cat: 'progression', icon: '📡', name: 'Next-Unlock Radar',         desc: 'Live Distance to Closest Vault Items, Stars & Foils', run: () => UnlockRadar?.openModal?.() },
        { id: 'weapon_evo',    cat: 'progression', icon: '⚔️', name: 'Weapon Evolution Tree',     desc: 'Track mid-run Mk I → Mk II → ✦ ASCENDED progress', run: () => WeaponEvolution?.openModal?.() },
        { id: 'weapon_codex',  cat: 'progression', icon: '🗡️', name: '7-Weapon Arsenal Codex',    desc: 'Inspect all 7 Starting Weapons, Tiers & 1-Click Equip', run: () => WeaponCodex?.openModal?.(S) },
        { id: 'weapon_matchups', cat: 'progression', icon: '⚖️', name: '7-Weapon Asc X Tiers',     desc: 'Compare Safety, Burst, Poise & Asc X Viability Across All 7', run: () => WeaponMatchups?.openModal?.('ascX') },
        { id: 'pantheon_codex', cat: 'progression', icon: '⚡', name: 'Pantheon & Overdrive Shrine', desc: '8 Summons, 4 Tier-9 Resonances & 6 Armable Ultimates', run: () => PantheonCodex?.openModal?.('summons') },
        { id: 'summon_tierlist', cat: 'progression', icon: '🐉', name: '8-Summon & Tier-9 Tiers',  desc: 'Compare All 8 Summons & 4 Resonances + Audition FF9 Motifs', run: () => SummonTierlist?.openModal?.('summons') },

        // Deck & Modes
        { id: 'analytics',     cat: 'deck', icon: '📊', name: 'Live Deck Analytics',       desc: 'Mana-Curve Graph, Type Balance & Draft Coach', run: () => DeckAnalytics?.openModal?.() },
        { id: 'synergy_web',   cat: 'deck', icon: '🕸️', name: 'Deck Synergy Web [Y]',      desc: 'Interactive SVG Archetype Graph, Bridges & Orphans', run: () => SynergyWeb?.openModal?.() },
        { id: 'deck_doctor',   cat: 'deck', icon: '🩺', name: 'Dr. Porcelain Deck Doctor', desc: 'Grade Deck S+..D, Upgrade/Purge Priorities & Live Purge', run: () => DeckDoctor?.openModal?.() },
        { id: 'deck_thinning_advisor', cat: 'deck', icon: '✂️', name: 'Deck Thinning ROI Advisor', desc: 'Ranks Top 6 Purge Cuts, Cycle Speed & Turn-1 MVP Draw Boost', run: () => DeckThinningAdvisor?.openModal?.(S) },
        { id: 'combat_calc',   cat: 'deck', icon: '🧮', name: 'Lethal & Turn Solver [Alt+L]', desc: 'Exact Subset-Energy Lethal & Full Parry Line Calculator', run: () => CombatCalc?.openModal?.() },
        { id: 'turn_coach',    cat: 'deck', icon: '🧠', name: 'Opening Hand & Mulligan Lab', desc: '1-2-3 Play Order Coach + 100-Deal Monte Carlo Simulator', run: () => TurnCoach?.openModal?.(S) },
        { id: 'opening_hand_mulligan', cat: 'deck', icon: '🃏', name: 'Turn-1 Mulligan Simulator', desc: 'Deal 5-Card Hands, Toggle Keep/Mulligan & Grade Pro Hard Openers', run: () => OpeningHandMulligan?.openModal?.(S) },
        { id: 'dps_lab',       cat: 'deck', icon: '🔬', name: 'DPS Scaling & Crit Lab',    desc: 'Interactive Sliders for STR/Multi-Hit/Vuln/Stagger/Momentum', run: () => DpsLab?.openModal?.() },
        { id: 'status_lab',    cat: 'deck', icon: '⚗️', name: 'Status, Stance & Form Lab', desc: 'Simulate Bristol Stances, Squad Formations, DoTs & Live Sync', run: () => StatusLab?.openModal?.() },
        { id: 'energy_planner', cat: 'deck', icon: '⚡', name: 'Energy Curve & Tempo Lab',  desc: 'Mana-Bucket Histogram, 4-Card Overdrive Odds & Bottlenecks', run: () => EnergyPlanner?.openModal?.(S) },
        { id: 'card_cost_curve', cat: 'deck', icon: '⚖️', name: 'Mana Curve & Brick Risk Lab', desc: '0/1/2/3+ Energy Histogram, 0-Cost Ratio & Turn-1 Brick Probability', run: () => CardCostCurve?.openModal?.(S) },
        { id: 'stress_guard',  cat: 'deck', icon: '🌡️', name: 'Stress Meltdown Forecaster', desc: '5-Turn Bristol & Pro Hard Stress Curve + Cleanse Cadence', run: () => StressGuard?.openModal?.() },
        { id: 'poison_burn_calc', cat: 'deck', icon: '☠️', name: '5-Turn DoT Lethal Solver', desc: 'Multi-Turn Poison/Burn Decay, Venom Rupture & Lethal Turn', run: () => PoisonBurnCalc?.openModal?.() },
        { id: 'combo_trainer', cat: 'deck', icon: '🔥', name: '8-Combo Live Sparring Dojo', desc: 'Pre-Deals Any Setup → Finisher Hand Into 999 HP Sparring', run: () => ComboTrainer?.openModal?.() },
        { id: 'combo_chain_lab', cat: 'deck', icon: '⚡', name: '4-Card Momentum Builder',  desc: 'Compose Custom 4-Card Lines · Exact 1.50× Overdrive Burst', run: () => ComboChainLab?.openModal?.() },
        { id: 'ultimate_charge_planner', cat: 'deck', icon: '⚡', name: 'Limit/Duo/Summon Charge Lab', desc: 'Exact Turn Cadence for Hero Limit, 4-Card Duo, Summon & QTE Burst', run: () => UltimateChargePlanner?.openModal?.() },
        { id: 'card_combo_finder', cat: 'deck', icon: '🔎', name: 'Live Deck Combo Scanner', desc: 'Detects Armed/Partial/Missing Setup → Finisher Pairs in Deck', run: () => CardComboFinder?.openModal?.(S) },
        { id: 'deck_wincon_analyzer', cat: 'deck', icon: '🎯', name: 'Win-Condition Classifier', desc: 'Scores Deck Across 6 Win-Con Axes + Primary/Backup & Draft Targets', run: () => DeckWinconAnalyzer?.openModal?.(S) },
        { id: 'triage_planner', cat: 'deck', icon: '🩺', name: 'Field Triage Commander',   desc: 'Manage Finite Supplies · Out-of-Combat Heal & Ally Revive', run: () => TriagePlanner?.openModal?.(S) },
        { id: 'ally_survival_calc', cat: 'deck', icon: '🐾', name: 'Ally Intercept & Revive Calc', desc: 'Simulate Enemy Damage, +2 Squad Intercept, Formations & Revives', run: () => AllySurvivalCalc?.openModal?.(S) },
        { id: 'damage_mitigation_lab', cat: 'deck', icon: '🛡️', name: 'Weak/Block/Intercept Lab', desc: '160th Giga-Wave · 4-Stage Incoming DMG Mitigation & Parry Simulator', run: () => DamageMitigationLab?.openModal?.() },
        { id: 'healing_budget', cat: 'deck', icon: '❤️', name: 'No-Heal Survival Budget',  desc: 'Attrition & Boss-Entry HP Forecast · Smith vs Triage Verdict', run: () => HealingBudget?.openModal?.() },
        { id: 'campfire_decision_lab', cat: 'deck', icon: '🔥', name: 'Campfire Rest/Smith/Rune Lab', desc: 'ROI Solver Comparing Rest vs Smith (+) vs Free Elemental Rune Forge', run: () => CampfireDecisionLab?.openModal?.() },
        { id: 'draw_odds',     cat: 'deck', icon: '🎲', name: 'Live Draw Odds [Alt+O]',    desc: 'Exact Hypergeometric Next-Hand Block & Card Probabilities', run: () => DrawOdds?.openModal?.(S) },
        { id: 'rune_sandbox',  cat: 'deck', icon: '💎', name: 'Rune Forge Mutator Lab',    desc: 'Simulate 81 Cards × Etched (+) × 6 Runes + Sparring Test', run: () => RuneSandbox?.openModal?.() },
        { id: 'card_upgrade_lab', cat: 'deck', icon: '⚒️', name: 'Smithing & Rune ROI Lab',  desc: 'Rank Your Deck’s Best Campfire (+) & Elemental Rune Upgrades', run: () => CardUpgradeLab?.openModal?.(S) },
        { id: 'card_mastery',  cat: 'deck', icon: '🌟', name: 'Royal Card Mastery Foils',  desc: 'Lifetime Play Ranks & Gold / ✦ Mythic Prismatic Foils', run: () => CardMastery?.openModal?.() },
        { id: 'card_mastery_planner', cat: 'deck', icon: '🌟', name: 'Card Mastery Foil Tracker', desc: 'Ranks Closest Next Foil Unlocks (Bronze → Silver → Gold → ✦ Mythic)', run: () => CardMasteryPlanner?.openModal?.(S) },
        { id: 'blueprints',    cat: 'deck', icon: '📐', name: 'Deck Blueprints Vault',     desc: 'Load 12-card Archetypes or share PQBP: codes', run: () => DeckBlueprints?.openModal?.() },
        { id: 'card_codex',    cat: 'deck', icon: '📚', name: '81-Card Encyclopedia',      desc: 'Search & inspect all 81 cards with bespoke SVG art', run: () => CardCodex?.openModal?.() },
        { id: 'tier_list',     cat: 'deck', icon: '🏆', name: 'Live 81-Card Tier List',    desc: 'Dynamic S+/S/A/B Card Rankings Scored to Your Live Build', run: () => TierList?.openModal?.('all', S) },
        { id: 'weakness_atlas', cat: 'deck', icon: '🎯', name: '24-Foe Weakness Atlas',    desc: 'Poise Shields, Weaknesses & Live In-Deck Counter Matches', run: () => WeaknessAtlas?.openModal?.('all') },
        { id: 'boss_blueprint', cat: 'deck', icon: '🗺️', name: 'Boss Matchup Blueprint',   desc: 'Pro Hard Counter-Deck Grader & Top 5 Counters vs 16 Bosses', run: () => BossBlueprint?.openModal?.(15, S) },
        { id: 'sealed',        cat: 'deck', icon: '🎴', name: 'Sealed Gauntlet Draft',     desc: 'Draft a custom 12-card deck from scratch (+45 ATP)', run: () => SealedDraft?.start?.(S) },
        { id: 'fusion',        cat: 'deck', icon: '⚗️', name: 'Cursed Relic Fusion Forge', desc: 'Fuse 2 Run Charms into 1 Mythic Hybrid Relic', run: () => RelicFusion?.openModal?.(S) },
        { id: 'relic_combo_matrix', cat: 'deck', icon: '🔮', name: 'Relic Fusion Recipe Matrix', desc: '4 Mythic Hybrid Recipes, 6 Charm Sets & 2-Set Synergy Checker', run: () => RelicComboMatrix?.openModal?.(S) },
        { id: 'charm_compendium', cat: 'deck', icon: '💍', name: 'Relic & Charm Compendium', desc: 'All 19 Charms, 6 Sets, 4 Hybrids & Live Set Simulator', run: () => CharmCompendium?.openModal?.() },
        { id: 'relic_tierlist', cat: 'deck', icon: '💎', name: '23-Relic & Charm Tier List', desc: 'Dynamic S+/S/A Ranking + Live Set-Completing Highlights', run: () => RelicTierlist?.openModal?.('all', S) },
        { id: 'route_planner', cat: 'deck', icon: '🧭', name: 'Live Run Route Planner',    desc: 'ATP Purchasing Power, Throne Keys & Survival Budget', run: () => RoutePlanner?.openModal?.(S) },
        { id: 'run_tracker',   cat: 'deck', icon: '🗺️', name: 'Floor IV 3-Key Run Radar',  desc: 'Live Campaign Progress, 3 Throne Keys, Hero HP & Supplies', run: () => RunTracker?.openModal?.(S) },
        { id: 'floor4_readiness', cat: 'deck', icon: '🗝️', name: 'Floor IV Catacombs Gate Audit', desc: '6-Pillar Readiness Check for Emperor Clog & Abyssal Catacombs', run: () => Floor4Readiness?.openModal?.(S) },
        { id: 'diet_lab',      cat: 'deck', icon: '🍽️', name: 'Diet & Bristol Stance Lab', desc: 'Simulate House/Basement/Rooftop Meals & Apply Meal Plan', run: () => DietLab?.openModal?.() },
        { id: 'bounties',      cat: 'deck', icon: '🎯', name: 'Monty’s Bounty Board',      desc: 'Accept 6 live In-Run Side Quests for instant loot', run: () => BountyBoard?.openBoard?.(S) },
        { id: 'boss_bounties', cat: 'deck', icon: '📜', name: '12 Royal Boss Contracts',   desc: 'Pin 3 Active Boss Execution Challenges for +XP & +ATP', run: () => BossBounties?.openModal?.('all', S) },
        { id: 'deck_archetypes', cat: 'deck', icon: '🧭', name: '6 Pro Hard Archetypes',   desc: 'Live Deck Match % + 1-Click Core Hand Sparring Loader', run: () => DeckArchetypes?.openModal?.(S) },
        { id: 'synergy_finder', cat: 'deck', icon: '🧬', name: 'God-Roll Synergy Finder',   desc: '6-Pillar Win-Condition Blueprints (Weapon × Rune × Set × Duo)', run: () => SynergyFinder?.openModal?.('burst') },
        { id: 'black_market',  cat: 'deck', icon: '🎩', name: 'Monty’s Black Market',      desc: 'Cursed Mystery Chest, Blood-for-Gold & Card Cloner', run: () => BlackMarket?.openModal?.(S) },
        { id: 'shop_advisor',  cat: 'deck', icon: '🛒', name: 'Shop Value & ROI Advisor',  desc: 'Rank Best ATP Spends & Highlight Set-Completing Charms', run: () => ShopAdvisor?.openModal?.(S) },
        { id: 'shop_budget',   cat: 'deck', icon: '💰', name: 'Monty’s ATP Budget Cart',   desc: 'Simulate Exact Shop Purchases, Vampiric Tax & Power Gain', run: () => ShopBudget?.openModal?.() },
        { id: 'poise_calculator', cat: 'deck', icon: '🛡️', name: 'Boss Poise-Break Planner', desc: 'Visually Shatter 3→6 Boss Poise Shields & Verify Stagger!', run: () => PoiseCalculator?.openModal?.() },

        // Archives, Lore & Replay
        { id: 'lore',          cat: 'archive', icon: '📖', name: 'Lore & 9/9 Affinity Bonds', desc: '45 Campfire Story Cutscenes & 6 World Chronicles', run: () => AffinityCodex?.openModal?.('bonds') },
        { id: 'boss_quotes',   cat: 'archive', icon: '💬', name: 'Boss & Squad Banter Theater', desc: 'Iconic Phase II Awakening Lines, Squad Trash-Talk & Foley', run: () => BossQuotes?.openModal?.('all') },
        { id: 'jukebox',       cat: 'archive', icon: '🎵', name: 'FF9 Chapel Jukebox [J]',    desc: 'Audition & Pin 12 FF9 Lofi Themes + 8 Summon Motifs', run: () => Jukebox?.openModal?.() },
        { id: 'soundtrack_studio', cat: 'archive', icon: '🎼', name: 'FF9 Stem & Tension Studio', desc: 'Preview 4 Adaptive Combat Stems + 8 Summon Leitmotifs', run: () => SoundtrackStudio?.openModal?.() },
        { id: 'foley_board',   cat: 'archive', icon: '🥁', name: '12-Pad Foley Soundboard',   desc: 'Audition Organic Battle SFX & Live Master Volume Control', run: () => FoleyBoard?.openModal?.() },
        { id: 'card_art_showcase', cat: 'archive', icon: '🎬', name: '81-Card Cinema SVG Studio', desc: 'Inspect All 81 Hand-Crafted SVG Props & Audition Live Foley', run: () => CardArtShowcase?.openModal?.('all') },
        { id: 'boss_phases_codex', cat: 'archive', icon: '🔥', name: '16-Boss Phase II Gallery', desc: 'Compare Phase I vs Phase II Art, Moves, Poise & 1-Click Spar', run: () => BossPhasesCodex?.openModal?.('all') },
        { id: 'boss_phase_timer', cat: 'archive', icon: '⏱️', name: 'Boss Phase-Shift Timer', desc: 'Wave 170 · Safe-Park vs Phase-Trigger & Overkill Burst Math', run: () => BossPhaseTimer?.openModal?.() },
        { id: 'turn_order_timeline', cat: 'archive', icon: '🎬', name: '5-Turn Boss Threat Timeline', desc: 'Turn 1–5 Telegraph Cadence, Min Block & Formation Guide', run: () => TurnOrderTimeline?.openModal?.() },
        { id: 'boss_phase_moveset', cat: 'archive', icon: '🔥', name: 'Boss Phase I→II→III Diff', desc: 'Wave 190 · Side-by-Side Boss Phase Escalation, Poise & Counterplay', run: () => BossPhaseMoveset?.openModal?.() },
        { id: 'enemy_intent_atlas', cat: 'archive', icon: '🎯', name: 'Enemy Intent Telegraph Atlas', desc: 'Multi-Hit, Block-Strip & Boss Telegraph Counterplay Guide', run: () => EnemyIntentAtlas?.openModal?.('all') },
        { id: 'run_notes',     cat: 'archive', icon: '📝', name: 'Veteran Strategy Notes',    desc: 'Persistent Run Scratchpad + Quick-Insert Seed/Deck/PB', run: () => RunNotes?.openModal?.() },
        { id: 'field_manual',  cat: 'archive', icon: '📘', name: 'Combat Field Manual [H]',   desc: 'Pro-Tip Strategy Chapters & 5 Tactical Drills (+XP)', run: () => FieldManual?.openModal?.() },
        { id: 'srank_coach',   cat: 'archive', icon: '🏆', name: '95% Efficiency & S+ Coach', desc: 'Wave 150 · Exact S+ Formula Simulator & Floor IV Gate Tips', run: () => SRankCoach?.openModal?.() },
        { id: 'combat_efficiency_audit', cat: 'archive', icon: '📊', name: '95% Efficiency Waste-Leak Audit', desc: 'Pinpoint Overblock, Missed Combos & Energy Leaks for Pro Hard S+', run: () => CombatEfficiencyAudit?.openModal?.() },
        { id: 'keyword_glossary', cat: 'archive', icon: '📖', name: '18-Term Keyword Glossary', desc: 'Exact Combat Math Formulas, Multipliers & Stacking Rules', run: () => KeywordGlossary?.openModal?.() },
        { id: 'debuff_matrix', cat: 'archive', icon: '📐', name: 'Status Multiplier Matrix',  desc: 'Complete Additive vs Multiplicative Stacking Order Guide', run: () => DebuffMatrix?.openModal?.() },
        { id: 'event_codex',   cat: 'archive', icon: '❓', name: '12-Event Mystery Almanac',  desc: 'All 12 Mystery Rooms & 36 Risk/Safe/Magic Branch Outcomes', run: () => EventCodex?.openModal?.() },
        { id: 'biome_atlas',   cat: 'archive', icon: '🗺️', name: '9-Biome & Hazard Atlas',    desc: 'All 9 Dungeon Biomes, 8 Arena Props [B] & 4 Weather Fronts', run: () => BiomeAtlas?.openModal?.() },
        { id: 'run_compare',   cat: 'archive', icon: '⚖️', name: 'Head-to-Head Run Compare',  desc: 'Benchmark Live Run vs Career Peak with Delta Badges', run: () => RunCompare?.openModal?.(S) },
        { id: 'difficulty_matrix', cat: 'archive', icon: '📊', name: 'Difficulty Scaling Matrix', desc: 'Exact HP/ATK/Armor/Stress Math Across Normal, Hard & Asc I–X', run: () => DifficultyMatrix?.openModal?.() },
        { id: 'loot_odds',     cat: 'archive', icon: '📦', name: 'Economy & Drop-Rate Guide', desc: 'Draft Rarity Weights, Shop Rates, Boss Crates & Floor IV Gate', run: () => LootOdds?.openModal?.() },
        { id: 'boss_loot_planner', cat: 'archive', icon: '🎁', name: '4-Floor Boss Crate Planner', desc: 'Compare Floor I–IV ATP, Throne Keys, Supply Crates & Relic Odds', run: () => BossLootPlanner?.openModal?.() },
        { id: 'replay',        cat: 'archive', icon: '🎬', name: 'Turn Replay Theater',       desc: 'Scrub step-by-step through live battle actions', run: () => TurnReplay?.openModal?.() },
        { id: 'battle_chronicle', cat: 'archive', icon: '📜', name: 'Full Combat Log+ & Filter', desc: 'Searchable 200-Line Timestamped Log + Copy Transcript', run: () => BattleChronicle?.openModal?.('all') },
        { id: 'dps_meter',     cat: 'archive', icon: '📈', name: 'Live Combat Damage Meter',  desc: 'Per-source DPS & Block breakdown with MVP card', run: () => DamageMeter?.openModal?.() },
        { id: 'battle_graph',  cat: 'archive', icon: '📉', name: 'Battle Telemetry Graph',    desc: 'Live Per-Turn Hero vs Enemy HP Sparkline & Efficiency %', run: () => BattleGraph?.openModal?.() },
        { id: 'speed_splits',  cat: 'archive', icon: '⏱️', name: 'Speedrun LiveSplit HUD',    desc: 'Live Floor/Boss Splits, Personal Bests & Gold Splits', run: () => SpeedrunSplits?.openModal?.() },
        { id: 'speedrun_guide', cat: 'archive', icon: '🏁', name: 'Sub-5m Speedrun Bible',    desc: 'Wave 160 · Exact Floor Gold Split Targets & PB Comparison', run: () => SpeedrunGuide?.openModal?.() },
        { id: 'poster',        cat: 'archive', icon: '🖼️', name: 'HD PNG Victory Poster',     desc: 'Export a crisp 1200×675 gilded run plaque', run: () => VictoryPoster?.openPreview?.() },
        { id: 'run_summary_card', cat: 'archive', icon: '🏆', name: '100th-Wave Build Plaque', desc: 'Export 1200×675 HD Loadout PNG & Shareable PQFULL1: Code', run: () => RunSummaryCard?.openModal?.(S) },
        { id: 'archive',       cat: 'archive', icon: '📜', name: 'Veteran Run Archive',       desc: 'Hall of Records, Win Rate, Endless & Copy Builds', run: () => VeteranArchive?.open?.('all') },
        { id: 'save_vault',    cat: 'archive', icon: '💾', name: 'Portable Save Vault',       desc: 'Checksum PQSV1: Export/Import (Desktop ↔ GitHub Pages)', run: () => SaveVault?.openModal?.() },
        { id: 'archive_export', cat: 'archive', icon: '🧾', name: 'Career Telemetry Exporter', desc: '1-Click Full-Career Markdown & JSON Dossier Clipboard Export', run: () => ArchiveExport?.openModal?.() },
        { id: 'decade_chronicle', cat: 'archive', icon: '🏛️', name: '10-Act Chronicle (62 Waves)', desc: 'Interactive Decade Tour Across All 10 Acts & 43 Systems', run: () => DecadeChronicle?.openModal?.() },

        // Modes & Sandbox
        { id: 'sovereign_packs', cat: 'modes', icon: '👑', name: '50-Wave Sovereign Packs',  desc: '6 Curated 1-Click Challenge Loadouts (Scoville to Catacombs)', run: () => SovereignPacks?.openModal?.() },
        { id: 'dummy',         cat: 'modes', icon: '🥊', name: 'Sparring Arena Dummy',      desc: 'Zero-risk 999 HP Automaton to test combos & mods!', run: () => TrainingDummy?.enter?.() },
        { id: 'parry_dojo',    cat: 'modes', icon: '🛡️', name: 'Parry & QTE Reflex Dojo',   desc: 'Live 60fps Timing Bar Mini-Game · 3 Speed Tiers & Streaks', run: () => ParryDojo?.openModal?.() },
        { id: 'tactical_puzzles', cat: 'modes', icon: '🧩', name: '6 Pro Hard Lethal Puzzles', desc: 'Solve 3-Energy Lethal, Poise & Strip Scenarios (+35 XP Each)', run: () => TacticalPuzzles?.openModal?.(0) },
        { id: 'draft_simulator', cat: 'modes', icon: '🎴', name: '3-Card Draft Pick Trainer', desc: 'Practice Pro Hard Synergy Draft Picks With Live IQ Scoring', run: () => DraftSimulator?.openModal?.(S, true) },
        { id: 'boss_theater',  cat: 'modes', icon: '🏟️', name: '16-Boss Practice Theater',  desc: 'Mastery Tracker & Zero-Risk Rehearsal vs any Boss!', run: () => BossTheater?.openModal?.() },
        { id: 'arena_director', cat: 'modes', icon: '🎬', name: 'Arena Sandbox Director',    desc: 'Pick Biome + Weather + Boss & Launch Custom Zero-Risk Duels', run: () => ArenaDirector?.openModal?.() },
        { id: 'gauntlet_builder', cat: 'modes', icon: '🏗️', name: 'Custom Gauntlet Architect', desc: 'Compose 1–5 Boss Playlists, Weather & PQGB1: Codes', run: () => GauntletBuilder?.openModal?.() },
        { id: 'endless_planner', cat: 'modes', icon: '♾️', name: 'Endless Loop I–V Planner',  desc: 'Loop Curse Scaling, Turn-Block Targets & Colosseum Readiness', run: () => EndlessPlanner?.openModal?.(3, S) },
        { id: 'hotkey_studio', cat: 'modes', icon: '⌨️', name: 'Hotkey & Accessibility Deck', desc: 'Rebind shortcuts, 1.5× Turbo & High-Contrast Intent', run: () => HotkeyRemapper?.openModal?.() },
        { id: 'combat_shortcuts', cat: 'modes', icon: '⚡', name: 'Speedrun Cheat-Sheet [Alt+H]', desc: 'All 16 Combat, Arena, Speedrun & Hub Keyboard Shortcuts', run: () => CombatShortcuts?.openModal?.() },
        { id: 'weekly',        cat: 'modes', icon: '📅', name: 'Weekly Spire Challenge',    desc: 'Global ISO-Week Seed + 6 Endless Boss Affixes', run: () => WeeklySpire?.openModal?.() },
        { id: 'daily_prep',    cat: 'modes', icon: '🗞️', name: 'Daily Mutator Briefing',    desc: 'Today’s Live Daily Seed, Active Mutator & Pro Hard Counter', run: () => DailyPrep?.openModal?.() },
        { id: 'seed_studio',   cat: 'modes', icon: '🌱', name: 'Curated Seed Studio',       desc: 'Hash-Preview Custom Seeds + 6 Iconic Challenge Seeds', run: () => SeedStudio?.openModal?.() },
        { id: 'ironman_roller', cat: 'modes', icon: '🎲', name: 'Ironman Contract Roller',  desc: 'Infinite Randomizer Loadouts + Shareable PQIC1: Codes', run: () => IronmanRoller?.openModal?.() },
        { id: 'coop',          cat: 'modes', icon: '🤝', name: '2P Co-Op & Chaos Wheel',    desc: 'Local pass-and-play Co-Op + 6-slice Modifier Wheel', run: () => CoopHotseat?.openModal?.() },
        { id: 'mods',          cat: 'modes', icon: '🧩', name: 'JSON Card/Boss Mod Lab',    desc: 'Author, import & playtest custom Cards & Bosses', run: () => ModSandbox?.openModal?.() },
        { id: 'perf',          cat: 'modes', icon: '⚡', name: 'Performance Quality Seal',  desc: 'Live sub-8ms FPS & Frame-Budget Audit', run: () => PerfGuard?.openModal?.() },
        { id: 'photo_mode',    cat: 'modes', icon: '📸', name: 'Cinematic Photo Studio [Alt+P]', desc: '6 Arena Lighting Filters, Pose Triggers & HUD-Free Mode', run: () => PhotoMode?.openModal?.() },
        { id: 'vfx_studio',    cat: 'modes', icon: '✨', name: 'Combat VFX & Juice Studio', desc: 'Customize Crit Flash, DMG Font, Card Glow & Test Foley SFX', run: () => VfxStudio?.openModal?.() },
        { id: 'cohesive_art_polish', cat: 'modes', icon: '🎨', name: 'Cohesive Lighting & Foil', desc: 'Toggle Ground Contact Shadows, Floor Reflections & Painted SVG Frames', run: () => ArtDirectorStudio?.openModal?.() },
        { id: 'combat_choreography', cat: 'modes', icon: '⚔️', name: 'Combat Choreography Engine', desc: 'Anticipation, Lunge, Hit-Stop, Shield Dome Ripple & Energy Ribbons', run: () => { CombatChoreography?.previewCombo?.(); ArtDirectorStudio?.openModal?.(); } },
        { id: 'arena_atmosphere', cat: 'modes', icon: '✨', name: 'Biome Motes & God-Rays', desc: 'Live Sub-2ms Biome Ambient Particles & Diagonal Atmospheric Shafts', run: () => { ArenaAtmosphere?.pulseBurst?.(); ArtDirectorStudio?.openModal?.(); } },
        { id: 'combat_entrances', cat: 'modes', icon: '💥', name: 'Entrances & Death Dissolves', desc: 'Hero/Boss Fight Entrances, Phase-II Porcelain Shatter & Ash Dissolve', run: () => { CombatEntrances?.previewAll?.(); } },
        { id: 'living_cottage', cat: 'modes', icon: '🕯️', name: 'Living Cottage Atmosphere', desc: 'Flickering Hearth, Study Lamp, Cyan Portal Aura & Dust Motes', run: () => { LivingCottage?.pulsePortal?.(); Bicentennial200Hall?.openModal?.(); } },
        { id: 'living_dungeon_map', cat: 'modes', icon: '🗺️', name: 'Living Dungeon Map Auras', desc: 'Mist Motes, Gilded Node Beacons & Crimson Boss Crown Elevation', run: () => { LivingDungeonMap?.pulseMap?.(); Bicentennial200Hall?.openModal?.(); } },
        { id: 'card_hand_cinema', cat: 'modes', icon: '🃏', name: 'Card Hand Fan & Play Trails', desc: 'Magnetic Hover Sheen, Parabolic Hand Fan & SVG Play-Arc Launch', run: () => { CardHandCinema?.syncHand?.(); CardHandCinema?.launchTrail?.(null, true); } },
        { id: 'title_corridor_cinema', cat: 'modes', icon: '🕯️', name: 'Title & Corridor Atmosphere', desc: 'Torchlit Title Poster Halo & Misty Sewer Passage Motes', run: () => { TitleCorridorCinema?.pulseTitle?.(); Epoch8CinemaReel?.openModal?.(); } },
        { id: 'combat_hud_harmony', cat: 'modes', icon: '❤️', name: 'HP Drain Trails & HUD Harmony', desc: 'Fighting-Game Damage Drain Bars & Zero-Energy Turn Beacon', run: () => { CombatHudHarmony?.triggerDrainDemo?.(); Epoch8CinemaReel?.openModal?.(); } },
        { id: 'scene_transitions', cat: 'modes', icon: '✨', name: 'Porcelain Screen Curtains', desc: '380ms Gilded Dark-Fantasy Transitions Hooked to Every Screen', run: () => { SceneTransitions?.play?.('fight'); } },
        { id: 'victory_fanfare_cinema', cat: 'modes', icon: '🏆', name: 'Victory Fanfare Sunburst', desc: 'Rotating Cathedral Sunburst, Rising Sparks & Loot Reveal', run: () => { VictoryFanfareCinema?.playFanfare?.(true); Sovereign160Hub?.openModal?.(); } },
        { id: 'combat_typography_fx', cat: 'modes', icon: '💥', name: 'Dynamic Crit Typography FX', desc: 'Mega-Hit Starbursts, Shield Shimmer & Radiant Heal Popups', run: () => { CombatTypographyFx?.previewTypography?.(); } },
        { id: 'status_aura_vfx', cat: 'modes', icon: '🔥', name: 'Elemental Status Aura VFX', desc: 'Live Poison, Burn, Strength, Block & Vuln Ground Auras', run: () => { StatusAuraVfx?.previewAuras?.(); } },
        { id: 'breach_vortex_cinema', cat: 'modes', icon: '🌀', name: 'Living Breach Vortex Rings', desc: 'Counter-Rotating Portal Rings & Spiraling Motes on #s-breach', run: () => { Ruby40Finale?.pulseBreach?.(); } },
        { id: 'grimoire_modal_polish', cat: 'modes', icon: '📜', name: 'Ornate Grimoire Modal Polish', desc: 'Unified Gilded Glow, Backdrop Blur & Entry Glide on All 164 Modals', run: () => { GrimoireModalPolish?.apply?.(); Ruby40Finale?.openModal?.(); } },
        { id: 'combat_tension_vfx', cat: 'modes', icon: '🔥', name: 'Peril & Phase-II Tension VFX', desc: 'Low-HP Heartbeat Pulse, Boss Climax Framing & Execute Shimmer', run: () => { CombatTensionVfx?.previewTension?.('climax'); } },
        { id: 'weapon_slash_vfx', cat: 'modes', icon: '⚔️', name: '7-Weapon Bespoke Slash Arcs', desc: 'SVG Cleaves, Cross-Slashes, Spiral & Torrent Hit Arcs', run: () => { WeaponSlashVfx?.playSlash?.('halberd'); Epoch9Vanguard?.openModal?.(); } },
        { id: 'micro_juice_polish', cat: 'modes', icon: '✨', name: 'Button Ripples & Pile Pulses', desc: 'Tactile Click Ripples, Draw/Discard Bounce & Staggered Breathing', run: () => { Epoch9Vanguard?.testPulse?.(); } },
        { id: 'arena_floor_depth', cat: 'modes', icon: '🏛️', name: 'Wet-Porcelain Floor Depth', desc: 'Specular Ground Sheen & Directional Rim-Light Fighter Pools', run: () => { ArenaFloorDepth?.apply?.(); Epoch9Milestone190?.openModal?.(); } },
        { id: 'boss_intro_plates', cat: 'modes', icon: '📜', name: 'Encounter & Boss Title Plates', desc: 'Dark-Fantasy Lore Subtitle Ribbons on Fight Start', run: () => { BossIntroPlates?.previewBoss?.(); } },
        { id: 'summon_circle_fx', cat: 'modes', icon: '🔮', name: 'Rotating Arcane Floor Sigils', desc: '4-Theme Isometric Sacred Circles for Summons & Phase Shifts', run: () => { SummonCircleFx?.playCircle?.('gold', 'hero-box'); } },
        { id: 'combo_finisher_cinema', cat: 'modes', icon: '⚡', name: 'Anime Finisher Slash Cut-Ins', desc: 'Full-Screen Skewed Banners, Speed-Lines & Hit-Zoom Camera', run: () => { DirectorCutCommandDeck?.fireCutIn?.('overdrive'); } },
        { id: 'boss_telegraph_cinema', cat: 'modes', icon: '🎯', name: 'Enemy Threat Trajectory Beams', desc: 'Live Incoming Attack Arcs & Net-Damage Parry Telemetry', run: () => { DirectorCutCommandDeck?.fireThreat?.(); } },
        { id: 'battlefield_weather_3d', cat: 'modes', icon: '⛈️', name: '3-Plane Parallax 3D Weather', desc: '5 Biome Weather Fronts, Bokeh Depth & Sky Lightning Flashes', run: () => { BattlefieldWeather3D?.triggerLightning?.(); DirectorCutCommandDeck?.openModal?.(); } },
        { id: 'combat_audio_visualizer', cat: 'modes', icon: '🎵', name: 'Acoustic Pulse Visualizer', desc: '24-Bar Harmonic Strip Spiking Live With SFX & Impacts', run: () => { CombatAudioVisualizer?.spike?.(1.3, 'crimson'); } },
        { id: 'card_rarity_aura', cat: 'modes', icon: '✦', name: 'Holographic Card Rarity Auras', desc: 'Etched/Rare Corner Glints, 0-Cost Shimmer & Role Borders', run: () => { CardRarityAura?.decorateHand?.(); Vanguard180Hub?.openModal?.(); } },
        { id: 'boss_phase_arena_morph', cat: 'modes', icon: '🌋', name: 'Boss Phase II/III Arena Morph', desc: 'Eclipse Color Wash & Glowing Floor Fissures on Phase Shifts', run: () => { BossPhaseArenaMorph?.previewMorph?.(2); } },
        { id: 'combo_chain_aura_hud', cat: 'modes', icon: '🔥', name: 'Combo Chain Crest & Heat Rim', desc: 'Dynamic 2/3/4+ Chain Crest & Overdrive Button Glow', run: () => { ComboChainAuraHud?.previewChain?.(4); } },
        { id: 'turn_banner_cinema', cat: 'modes', icon: '✦', name: 'Turn-Start Phase Ribbons', desc: 'FF9-Style Player/Enemy Phase Transition Banners', run: () => { TurnBannerCinema?.playBanner?.('player', 'TURN 2'); } },
        { id: 'cinematic_master_preset', cat: 'modes', icon: '🎨', name: 'Global Visual Master Presets', desc: '1-Click AAA Cinema, Pro Crisp, Dark Oil & Photo Pure Modes', run: () => { Bicentennial200GigaHall?.openModal?.(); } },
        { id: 'combat_hitstop_camera', cat: 'modes', icon: '💥', name: 'Directional Hit-Stop Camera', desc: 'Left/Right Impact Recoil & Parry Thud Impulse on Hits', run: () => { Epoch10Vanguard?.testPunch?.(); } },
        { id: 'dynamic_stage_lighting', cat: 'modes', icon: '🔦', name: 'Bristol-Stance Stage Spotlights', desc: 'Reactive Pebble / Log / Spasm / Purge Arena Beams', run: () => { Epoch10Vanguard?.pickStance?.('purge'); Epoch10Vanguard?.openModal?.(); } },
        { id: 'companion_callout_cinema', cat: 'modes', icon: '🐾', name: 'Ally Tag-In Battle Callouts', desc: 'Persona-Style Battle Bark Strips for All 9 Companions', run: () => { Epoch10Vanguard?.testCallout?.(); } },
        { id: 'elemental_impact_vfx', cat: 'modes', icon: '⚡', name: 'Elemental Card Impact Bursts', desc: '6-Element SVG Rune Flashes (Ember/Venom/Aegis/Surge/Pierce/Siphon)', run: () => { Epoch10Wave240Hall?.fireElement?.('ember'); } },
        { id: 'victory_plaque_cinema', cat: 'modes', icon: '👑', name: 'Gilded Victory Plaque Cinema', desc: 'Ornate Victory Scroll Filigree, Trophy Sheen & Silk Confetti', run: () => { VictoryPlaqueCinema?.decorate?.(true); Epoch10Wave240Hall?.openModal?.(); } },
        { id: 'arena_torchlight_fx', cat: 'modes', icon: '🕯️', name: 'Arena Pillar Torchlight FX', desc: '4-Theme Edge Torchlight Flicker & Dark-Fantasy Stage Vignette', run: () => { Epoch10Wave240Hall?.pickTorch?.('cathedral'); Epoch10Wave240Hall?.openModal?.(); } },
        { id: 'energy_orb_cinema', cat: 'modes', icon: '⚡', name: 'Energy Orb Charge Halo', desc: 'Reactive Full/Mid/Empty Energy Orb Halo & Spend Flash', run: () => { EnergyOrbCinema?.pulseSpend?.(); Epoch10FinalCountdown?.openModal?.(); } },
        { id: 'poise_shatter_cinema', cat: 'modes', icon: '💥', name: 'Poise-Break Porcelain Shatter', desc: '12-Shard Crystal Explosion & POISE BROKEN Ribbon on Staggers', run: () => { PoiseShatterCinema?.shatter?.('enemy-box'); } },
        { id: 'relic_proc_cinema', cat: 'modes', icon: '✦', name: 'Relic & Buff Proc Crests', desc: 'Gilded Micro-Crest Banners When Charms, Relics & Synergies Proc', run: () => { RelicProcCinema?.previewSuite?.(); } },
        { id: 'limit_ready_aura', cat: 'modes', icon: '⚡', name: 'Limit & Duo Ready Auras', desc: 'Gilded Solar Charge Halo on Ready Limit, Duo & Flush Buttons', run: () => { LimitReadyAura?.previewReady?.(); Bicentennial200SystemsCrown?.openModal?.(); } },
        { id: 'banter_frame_cinema', cat: 'modes', icon: '💬', name: 'Gilded Banter Quote Frames', desc: 'Ornate Dark-Fantasy Frame & Corner Diamond on All Battle Banter', run: () => { BanterFrameCinema?.previewBanter?.(); } },
        { id: 'block_shield_cinema', cat: 'modes', icon: '🛡️', name: 'Block Shield Shimmer & Flare', desc: 'Hexagonal Porcelain Ward Flash & Rim Glow Reading Exact S.block', run: () => { BlockShieldCinema?.pulseShield?.('hero-box'); } },
        { id: 'bristol_gauge_cinema', cat: 'modes', icon: '⚖️', name: 'Bristol-Stance Gauge Cinema', desc: 'Stance-Coded Marker Beacon & Golden Zen Form Halo on #bristol-gauge', run: () => { BristolGaugeCinema?.previewStance?.('purge'); Golden50Finale?.openModal?.(); } },
        { id: 'aftermath_screen_cinema', cat: 'modes', icon: '✨', name: 'Living Result, Fame & Defeat FX', desc: 'Completes 9/9 Living Screens With Cathedral Rays & Ash Embers', run: () => { AftermathScreenCinema?.previewAftermath?.(); Golden50Finale?.openModal?.(); } },
        { id: 'deck_pile_cinema', cat: 'modes', icon: '🃏', name: 'Arcane Deck Pile & Deal Shimmer', desc: 'Draw/Discard Rim Auras & Hand-Deal Shimmer Sweep on New Cards', run: () => { DeckPileCinema?.pulseDeal?.(); } },
        { id: 'fighter_rimlight_fx', cat: 'modes', icon: '✨', name: 'Fighter Rim-Light & Impact', desc: 'Silhouette Rim Separation & Strike/Hit Impact Glow on Sprites', run: () => { FighterRimlightFx?.pulseImpact?.('hero'); } },
        { id: 'intent_urgency_cinema', cat: 'modes', icon: '🔥', name: 'Intent Urgency Threat Frame', desc: 'Auto-Parsed Lethal/Heavy/Buff Glow Framing on Enemy Intent Pill', run: () => { IntentUrgencyCinema?.previewTier?.('lethal'); Epoch11Vanguard?.openModal?.(); } },
        { id: 'combat_dock_polish', cat: 'modes', icon: '📜', name: 'Combat Dock & Log Polish', desc: 'Gilded Bevel Framing on Ultimate Dock & Live Log Entry Flash', run: () => { CombatDockPolish?.flashLog?.(); } },
        { id: 'card_focus_cinema', cat: 'modes', icon: '🃏', name: 'Card Hover Focus & Dimming', desc: 'Gilded Spotlight Rim & Sibling Softening on Hovered Hand Cards', run: () => { CardFocusCinema?.previewFocus?.(); } },
        { id: 'map_constellation_fx', cat: 'modes', icon: '🗺️', name: 'Map Constellation Route Glow', desc: 'Luminous Golden Trails & Node Beacon Pulses on #s-map', run: () => { MapConstellationFx?.pulseMap?.(); Epoch11Wave260Hall?.openModal?.(); } },
        { id: 'header_bar_cinema', cat: 'modes', icon: '✨', name: 'Header Bar & Turn Pulse FX', desc: 'Metallic Bevel Polish on Combat Chips & Turn-Advance Gold Sheen', run: () => { HeaderBarCinema?.pulseTurn?.(); } },
        { id: 'ally_triage_cinema', cat: 'modes', icon: '🩺', name: 'Ally HP Triage Danger Glow', desc: 'Healthy/Wounded/Critical/KO Rim Alerts on Companion Squad Chips', run: () => { AllyTriageCinema?.previewCritical?.(); } },
        { id: 'crit_impact_flash', cat: 'modes', icon: '⚡', name: 'Crit & Overkill Rim Flash', desc: '240ms Peripheral Gold/Crimson Arena Flash on Heavy Hits & Crits', run: () => { CritImpactFlash?.flash?.('gold'); } },
        { id: 'sanctuary_depth_fx', cat: 'modes', icon: '🕯️', name: 'House & Corridor Depth FX', desc: 'Gilded Hearth Bevel & Portal Warmth on Starting House & Corridor', run: () => { SanctuaryDepthFx?.pulseSanctuary?.(); Epoch11Vanguard235?.openModal?.(); } },
        { id: 'status_pill_cinema', cat: 'modes', icon: '✨', name: 'Semantic Status Pill Glow', desc: 'Venom/Burn/Might/Ward/Hex Hairline Tints on All Battle Status Chips', run: () => { StatusPillCinema?.previewGlow?.(); } },
        { id: 'boss_threshold_beacon', cat: 'modes', icon: '🔥', name: 'Boss Phase-Threshold Beacon', desc: 'Stained-Glass HP Sheen & 50% Phase II Approaching/Enraged Pulse', run: () => { BossThresholdBeacon?.previewThreshold?.(); } },
        { id: 'modal_ambiance_fx', cat: 'modes', icon: '📜', name: 'Unified Modal Crown Shimmer', desc: 'Gilded Crown Hairline Sheen & Elevation Across All 220 Modals', run: () => { ModalAmbianceFx?.pulseModal?.(); Vanguard220Hub?.openModal?.(); } },
        { id: 'title_emblem_cinema', cat: 'modes', icon: '✨', name: 'Title Screen Royal CTA Halo', desc: 'Gilded Bevel & Ambient Shimmer on #btn-start & Title Gold Buttons', run: () => { TitleEmblemCinema?.pulseTitle?.(); Epoch11Finale55?.openModal?.(); } },
        { id: 'combat_float_polish', cat: 'modes', icon: '💥', name: 'High-Contrast Floating Numbers', desc: 'Outlined Dark-Fantasy Drop Shadows on All Combat Damage/Heal Popups', run: () => { CombatFloatPolish?.pulsePreview?.(); } },
        { id: 'boss_letterbox_fx', cat: 'modes', icon: '🎬', name: 'Adaptive Boss Arena Stage Trim', desc: 'Hairline Gold/Crimson Stage Framing That Intensifies on Bosses', run: () => { BossLetterboxFx?.previewBoss?.(); } },
        { id: 'card_afford_cinema', cat: 'modes', icon: '🃏', name: 'Card Affordability Glow & Dim', desc: 'Live Playable Cost Highlight & Unplayable Soft Dimming in Hand', run: () => { CardAffordCinema?.sync?.(); Epoch12Vanguard?.openModal?.(); } },
        { id: 'ko_finisher_pulse', cat: 'modes', icon: '💥', name: 'Defeated Enemy KO Shockwave', desc: '420ms Golden-Crimson SVG Shockwave Ring on Lethal Enemy Finishes', run: () => { KoFinisherPulse?.trigger?.('enemy-box'); } },
        { id: 'tactile_focus_polish', cat: 'modes', icon: '✨', name: 'Unified Tactile & Focus Rings', desc: 'Gilded :focus-visible Accessibility Rings & Micro-Press Feedback', run: () => { TactileFocusPolish?.apply?.(); Epoch12Vanguard?.openModal?.(); } },
        { id: 'overdrive_sparks_fx', cat: 'modes', icon: '✨', name: 'Overdrive 3+ Chain Spark Shower', desc: '12 Golden-Diamond Sparks Falling Across Arena on 3+ Card Chains', run: () => { OverdriveSparksFx?.burst?.(); } },
        { id: 'turn_refill_cinema', cat: 'modes', icon: '⚡', name: 'Energy Refill & Dawn Sweep', desc: 'Cyan-Gold Refill Gleam on #chip-nrg When Turn Energy Restores', run: () => { TurnRefillCinema?.pulseRefill?.(); } },
        { id: 'quarter_millennium_aura', cat: 'modes', icon: '🏛️', name: '250th-Wave Arena Corner Filigree', desc: 'Collector-Edition Gilded Diorama Brackets Framing the Combat Stage', run: () => { QuarterMillenniumAura?.pulseCorners?.(); QuarterMillennium250Hall?.openModal?.(); } },
        { id: 'shop_loot_cinema', cat: 'modes', icon: '🛒', name: 'Shop & Loot Card Rim Cinema', desc: 'Parchment-Gold Hover Rims & Sheen Across Victory & Shop Loot Cards', run: () => { ShopLootCinema?.pulseLoot?.(); } },
        { id: 'vulnerable_reticle_fx', cat: 'modes', icon: '🎯', name: 'Vulnerable Target Reticle FX', desc: 'Rotating Crimson-Gold SVG Reticle When Enemy Is Exposed or Staggered', run: () => { VulnerableReticleFx?.previewReticle?.(); } },
        { id: 'weapon_evo_aura', cat: 'modes', icon: '⚔️', name: 'Weapon Evolution Tier Aura', desc: 'Mk I / Mk II / Ascended Metallic Glow on Hero Weapon Badge', run: () => { WeaponEvoAura?.previewAscended?.(); Epoch12Vanguard255?.openModal?.(); } },
        { id: 'stress_pulse_cinema', cat: 'modes', icon: '🌡️', name: 'Stress Pulse Telemetry Cinema', desc: 'Reactive Calm/Rising/Danger/Crisis Glow Framing the Stress Meter', run: () => { StressPulseCinema?.previewCrisis?.(); } },
        { id: 'hand_draw_glint', cat: 'modes', icon: '🃏', name: 'Hand Draw Gold Glint FX', desc: '440ms Jade-Gold Sheen Sweep Across Cards When Hand Draws', run: () => { HandDrawGlint?.glintHand?.(); } },
        { id: 'fame_museum_polish', cat: 'modes', icon: '🏛️', name: 'Hall of Fame & Museum Polish', desc: 'Unified Antique-Brass Bevels Across Fame, Museum, House & Breach', run: () => { FameMuseumPolish?.pulseArchive?.(); Vanguard240Hub?.openModal?.(); } },
        { id: 'combat_log_cinema', cat: 'modes', icon: '📜', name: 'Combat Chronicle Log Cinema', desc: 'Semantic DMG/BLK/HEAL/Status Left-Accents & Chronicle Frame Polish', run: () => { CombatLogCinema?.pulseLog?.(); } },
        { id: 'pounce_overdrive_cinema', cat: 'modes', icon: '⚡', name: 'Overkill & Flush Charge Aura', desc: 'Electric-Gold Paw-Slam & Crimson-Gold Flush Ready Charge Pulses', run: () => { PounceOverdriveCinema?.previewArmed?.(); } },
        { id: 'hud_telemetry_polish', cat: 'modes', icon: '✨', name: 'Tactile Keycap & HUD Bar Polish', desc: 'Brass Inset Bevels & Keycap Depth Across All Combat HUD Controls', run: () => { HudTelemetryPolish?.pulseBar?.(); Epoch12Finale60?.openModal?.(); } },
        { id: 'ascension_badge_cinema', cat: 'modes', icon: '♜', name: 'Ascension Tier Badge Cinema', desc: 'Tiered Emerald/Sapphire/Gold/Crimson Apex Glow on #ascension-fight-badge', run: () => { AscensionBadgeCinema?.previewApex?.(); } },
        { id: 'combo_banner_cinema', cat: 'modes', icon: '🔥', name: 'Combo Callout Kinetic Pop FX', desc: 'Dark-Fantasy Ember Glow & Kinetic Scale Pop on #combo-text', run: () => { ComboBannerCinema?.previewCombo?.(); } },
        { id: 'corridor_scouter_fx', cat: 'modes', icon: '🧭', name: 'Corridor Arcane Scouter FX', desc: 'Brass Compass Rims, Teal Glass Glow & Dash Lift on #s-corridor', run: () => { CorridorScouterFx?.pulseScouter?.(); Epoch13Vanguard?.openModal?.(); } },
        { id: 'level_tag_cinema', cat: 'modes', icon: '⭐', name: 'Hero Level Crest Cinema', desc: 'Tiered Level-Up Flare & Apex Sun-Gold Crest on #hero-level-tag', run: () => { LevelTagCinema?.previewLevelUp?.(); } },
        { id: 'ultimate_caption_cinema', cat: 'modes', icon: '🎬', name: 'Ultimate & Intro Caption Theater', desc: 'Gilded Bevels & Sun-Gold Typography Across Ultimate & Intro Banners', run: () => { UltimateCaptionCinema?.pulseCaption?.(); } },
        { id: 'achievement_toast_cinema', cat: 'modes', icon: '🏅', name: 'Gilded Milestone Toast Polish', desc: 'Antique-Gold Hairline Frames & Gleam Across Achievement Toasts', run: () => { AchievementToastCinema?.pulseToast?.(); Tricentennial300Hall?.openModal?.(); } },
        { id: 'affliction_meter_cinema', cat: 'modes', icon: '☣️', name: 'Affliction Telemetry Cinema', desc: 'Reactive Clear/Warn/Severe Aura States on #affliction-disp', run: () => { AfflictionMeterCinema?.previewSevere?.(); } },
        { id: 'house_ritual_cinema', cat: 'modes', icon: '🕯️', name: 'House Ritual Readiness Glow', desc: 'Hearth-Gold Bevels & Readiness Bar Glow Across #s-house', run: () => { HouseRitualCinema?.pulseRitual?.(); } },
        { id: 'breach_weapon_cinema', cat: 'modes', icon: '⚔️', name: 'Breach Armory Rim Polish', desc: 'Zero-Shift Cyan-Gold Hover Rims Across #s-breach Armory Cards', run: () => { BreachWeaponCinema?.pulseArmory?.(); Vanguard256Systems?.openModal?.(); } },
        { id: 'riposte_chip_cinema', cat: 'modes', icon: '⚔️', name: 'Riposte Counter Stance Cinema', desc: 'Emerald-Gold Pulse on Armed #riposte-chip & Hero Counter Stance Edge', run: () => { RiposteChipCinema?.previewRiposte?.(); } },
        { id: 'party_roster_cinema', cat: 'modes', icon: '🐾', name: 'Party Roster & Dock Polish', desc: 'Zero-Shift Gilded Trim & Gleam Across Companion Chips & Ultimate Dock', run: () => { PartyRosterCinema?.pulseRoster?.(); } },
        { id: 'map_footer_cinema', cat: 'modes', icon: '🗺️', name: 'Cartographer Map HUD Polish', desc: 'Unified Emerald-Brass Bevels Across #s-map Route Brief & Run Kit', run: () => { MapFooterCinema?.pulseCartography?.(); Vanguard260Hub?.openModal?.(); } },
        { id: 'title_volume_cinema', cat: 'modes', icon: '🎛️', name: 'Title Controls & Volume Cinema', desc: 'Brass-Gold Rings & Starlight Sheen on Title Mode & Volume Controls', run: () => { TitleVolumeCinema?.pulseTitleControls?.(); } },
        { id: 'homecoming_dialog_cinema', cat: 'modes', icon: '🌅', name: 'Homecoming Epilogue & Chronicle FX', desc: 'Gilded Porcelain Borders & Sunset Halo on Epilogue & Run Chronicle', run: () => { HomecomingDialogCinema?.pulseHomecoming?.(); } },
        { id: 'popover_action_cinema', cat: 'modes', icon: '👑', name: 'Unified Modal Crown & CTA Polish', desc: 'Antique-Gold Title Sheen & Hover Lift Across All Popover CTAs', run: () => { PopoverActionCinema?.pulsePopover?.(); Epoch13Finale65?.openModal?.(); } },
        { id: 'defeat_embers_cinema', cat: 'modes', icon: '🔥', name: 'Defeat Screen Embers Cinema', desc: 'Crimson-Ember Bevels & Warm Amber Glow Across #s-defeat Controls', run: () => { DefeatEmbersCinema?.pulseDefeat?.(); } },
        { id: 'fame_statue_cinema', cat: 'modes', icon: '🏛️', name: 'Hall of Fame Pedestal Spotlight', desc: 'Golden Museum Spotlight & Hover Bevels on #s-fame Stage & List', run: () => { FameStatueCinema?.pulsePedestal?.(); } },
        { id: 'enemy_intent_badge_fx', cat: 'modes', icon: '⚔️', name: 'Multi-Hit Enemy Intent Telemetry', desc: 'Reactive Multi/Heavy/Guard/Attack Glow on #en-intent Badge', run: () => { EnemyIntentBadgeFx?.previewMulti?.(); Epoch14Vanguard?.openModal?.(); } },
        { id: 'hero_status_tag_cinema', cat: 'modes', icon: '🛡️', name: 'Hero Status Tag Telemetry', desc: 'Danger/Incoming/Guard/Ready Reactive Rim on #hero-status-tag', run: () => { HeroStatusTagCinema?.previewDanger?.(); } },
        { id: 'victory_overlay_cinema', cat: 'modes', icon: '🏆', name: 'Victory Scroll Theater Polish', desc: 'Pearl & Rose-Copper Bevels Across #victory-overlay Scroll & CTA', run: () => { VictoryOverlayCinema?.pulseVictory?.(); } },
        { id: 'house_footer_cinema', cat: 'modes', icon: '🏠', name: 'Starting House Hearth Footer FX', desc: 'Brass Hearth Trim & Hover Lift Across #s-house Header & Footer', run: () => { HouseFooterCinema?.pulseHearth?.(); Epoch14Wave320Hall?.openModal?.(); } },
        { id: 'enemy_nameplate_cinema', cat: 'modes', icon: '👑', name: 'Boss & Elite Nameplate Cinema', desc: 'Reactive Boss/Elite/Foe Crimson-Gold Halo on #en-name', run: () => { EnemyNameplateCinema?.previewBoss?.(); } },
        { id: 'hp_bar_spark_cinema', cat: 'modes', icon: '💥', name: 'HP Bar Leading Spark & Hit Flash', desc: '360ms Bright Hit Flash & Gilded Edge Gleam on Both HP Bars', run: () => { HpBarSparkCinema?.pulseHit?.(); } },
        { id: 'touch_pad_cinema', cat: 'modes', icon: '🎮', name: 'Touch-Pad & Hint Bar Brass Polish', desc: 'Antique-Brass Keycap Bevels & Active Glow Across Movement Pads', run: () => { TouchPadCinema?.pulseControls?.(); Epoch14Vanguard295?.openModal?.(); } },
        { id: 'pile_counter_cinema', cat: 'modes', icon: '🎴', name: 'Pile Counter Reshuffle Cinema', desc: 'Low-Deck Gold Glow, Reshuffle Orchid Pulse & Discard Ready Sheen', run: () => { PileCounterCinema?.previewReshuffle?.(); Vanguard280Hub?.openModal?.(); } },
        { id: 'status_icons_cinema', cat: 'modes', icon: '📊', name: 'Fighter Vitals & Status-Icon Polish', desc: 'Orchid/Gold Bevels & Zero-Shift Gleam Across Status Trays & Stats', run: () => { StatusIconsCinema?.pulseStats?.(); Vanguard280Hub?.openModal?.(); } },
        { id: 'result_score_cinema', cat: 'modes', icon: '🏆', name: 'Run-Result Score & Plaque Cinema', desc: 'Champagne-Gold Rating Halo, Stats Depth & Button Bevels on #s-result', run: () => { ResultScoreCinema?.pulseResult?.(); Vanguard280Hub?.openModal?.(); } },
        { id: 'end_turn_cinema', cat: 'modes', icon: '⚡', name: 'Smart End-Turn Beacon Cinema', desc: 'Reactive Ready/Spent/Hold Solar-Gold Glow on #btn-end-turn (Zero Shift!)', run: () => { EndTurnCinema?.previewReady?.(); Epoch14Finale70?.openModal?.(); } },
        { id: 'tactical_dock_cinema', cat: 'modes', icon: '🧭', name: 'Tactical Dock & Keycap Brass Polish', desc: 'Antique-Brass & Platinum Gleam on #limit-table & #plan-turn Keycaps', run: () => { TacticalDockCinema?.pulseDock?.(); Epoch14Finale70?.openModal?.(); } },
        { id: 'run_chronicle_cinema', cat: 'modes', icon: '📜', name: 'Run Chronicle Timeline Cinema', desc: 'Platinum-Gold Framing & Route Stop Hover Sheen on #run-chronicle', run: () => { RunChronicleCinema?.pulseChronicle?.(); Epoch14Finale70?.openModal?.(); } },
        { id: 'tide_mode_cinema', cat: 'modes', icon: '🎚️', name: 'Title Difficulty Mode Cinema', desc: 'Azure-Emerald Chill & Crimson-Gold Panic halos on #tide-modes & #continue-run', run: () => { TideModeCinema?.pulseModes?.(); Epoch15Vanguard?.openModal?.(); } },
        { id: 'hero_weapon_cinema', cat: 'modes', icon: '🗡️', name: 'Hero Weapon Nameplate Cinema', desc: 'Reactive Armed/Forged/Ascended Astral-Gold Glow on #hero-weapon-label', run: () => { HeroWeaponCinema?.previewAscended?.(); Epoch15Vanguard?.openModal?.(); } },
        { id: 'museum_grid_cinema', cat: 'modes', icon: '🏛️', name: 'Fame Museum Grade Gallery Cinema', desc: 'Curatorial Azure-Gold Frames & Hover Spotlight on #fame-museum & #museum-grid', run: () => { MuseumGridCinema?.pulseMuseum?.(); Epoch15Vanguard?.openModal?.(); } },
        { id: 'map_header_cinema', cat: 'modes', icon: '🗺️', name: 'Map Header & Route Controls Cinema', desc: 'Jade-Copper Headline Glow & Antique-Copper Tool Buttons on #s-map', run: () => { MapHeaderCinema?.pulseHeader?.(); Epoch15Wave340Hall?.openModal?.(); } },
        { id: 'breach_profile_cinema', cat: 'modes', icon: '✦', name: 'Descent Breach Profile Cinema', desc: 'Copper-Jade Elevation & Glow Across #s-breach Heading, Profile & Stats', run: () => { BreachProfileCinema?.pulseProfile?.(); Epoch15Wave340Hall?.openModal?.(); } },
        { id: 'unit_aura_cinema', cat: 'modes', icon: '🛡️', name: 'Unit Ground Aura & Shadow Cinema', desc: 'Reactive Guarded Jade & Boss Crimson Ground Rim Shadows (Zero Shift!)', run: () => { UnitAuraCinema?.previewAuras?.(); Epoch15Wave340Hall?.openModal?.(); } },
        { id: 'duel_hud_cinema', cat: 'modes', icon: '⚔️', name: 'Duel Turn HUD & Climax Cinema', desc: 'Crimson-Bronze #duel-btn & Reactive Open/Mid/Climax #hud-turn Glow', run: () => { DuelHudCinema?.previewClimax?.(); Epoch15Countdown296?.openModal?.(); } },
        { id: 'fame_ledger_cinema', cat: 'modes', icon: '🏆', name: 'Fame Archive Ledger & Plaque Cinema', desc: 'Burnished Solar-Bronze Framing Across #s-fame Plate, Title & Path', run: () => { FameLedgerCinema?.pulseLedger?.(); Epoch15Countdown296?.openModal?.(); } },
        { id: 'room_bar_cinema', cat: 'modes', icon: '🏠', name: 'House Room Quick-Bar Cinema', desc: 'Candlelit-Bronze Bevels Across #s-house Room Buttons & #corr-title', run: () => { RoomBarCinema?.pulseRooms?.(); Epoch15Countdown296?.openModal?.(); } },
        { id: 'battle_biome_cinema', cat: 'modes', icon: '🔭', name: 'Battle Biome Scout & Last-Ply Cinema', desc: 'Diamond-Gold Bevels & Scout Glow on #battle-biome & #dc-life (Zero Shift!)', run: () => { BattleBiomeCinema?.previewScout?.(); Tricentennial300SystemsCrown?.openModal?.(); } },
        { id: 'battle_log_btn_cinema', cat: 'modes', icon: '📜', name: 'Combat Log Header Starlight Cinema', desc: 'Sovereign-Gold & Starlight Polish Across #open-battle-log & .combat-log', run: () => { BattleLogBtnCinema?.pulseLogBtn?.(); Tricentennial300SystemsCrown?.openModal?.(); } },
        { id: 'house_sidebar_cinema', cat: 'modes', icon: '🏠', name: 'House Ritual Sidebar Cinema', desc: 'Starlight-Diamond Cards & Gleaming Readiness Bar on #s-house .house-sidebar', run: () => { HouseSidebarCinema?.pulseSidebar?.(); Tricentennial300SystemsCrown?.openModal?.(); } },
        { id: 'title_wordmark_cinema', cat: 'modes', icon: '✨', name: 'Title Wordmark Rose-Quartz Cinema', desc: 'Rose-Quartz & Champagne-Gold Halo Across #s-title Eyebrow, Wordmark & Subline', run: () => { TitleWordmarkCinema?.pulseWordmark?.(); Epoch15Finale75?.openModal?.(); } },
        { id: 'battle_party_cinema', cat: 'modes', icon: '🐾', name: 'Battle Party Lineup Rimlight', desc: 'Zero-Shift Warm Rose-Gold Rim Lighting Across #battle-party Lineup Sprites', run: () => { BattlePartyCinema?.pulseParty?.(); Epoch15Finale75?.openModal?.(); } },
        { id: 'map_brief_cinema', cat: 'modes', icon: '🗺️', name: 'Map Route Brief & Kit Cinema', desc: 'Rose-Platinum Borders & Gleam Across #map-route-brief, #map-run-kit & Footer', run: () => { MapBriefCinema?.pulseBrief?.(); Epoch15Finale75?.openModal?.(); } },
        { id: 'breach_alchemy_cinema', cat: 'modes', icon: '⚗️', name: 'Breach Gastro-Alchemy Cinema', desc: 'Cobalt-Indigo & Molten-Amber Polish Across #s-breach Ritual & Archetype Panels', run: () => { BreachAlchemyCinema?.pulseAlchemy?.(); Epoch16Vanguard?.openModal?.(); } },
        { id: 'house_stats_cinema', cat: 'modes', icon: '📊', name: 'House Readiness Stat Counters Cinema', desc: 'Cobalt-Gold Tile Framing & Counter Gleam on #s-house .sb-stat-grid', run: () => { HouseStatsCinema?.pulseCounters?.(); Epoch16Vanguard?.openModal?.(); } },
        { id: 'bristol_name_cinema', cat: 'modes', icon: '🔥', name: 'Bristol Stance Nameplate Cinema', desc: 'Reactive Zen/Pebble/Surge Amber-Gold Glow on #bristol-name (Zero Shift!)', run: () => { BristolNameCinema?.previewZen?.(); Epoch16Vanguard?.openModal?.(); } },
        { id: 'bristol_badge_cinema', cat: 'modes', icon: '🏅', name: 'Bristol Form Badge & Segment Cinema', desc: 'Sunlit-Turquoise & Solar-Ochre Zero-Shift Glow on #bristol-badge & Active Segment', run: () => { BristolBadgeCinema?.pulseBadge?.(); Epoch16Wave360Hall?.openModal?.(); } },
        { id: 'interact_hud_cinema', cat: 'modes', icon: '🚪', name: 'Corridor & House Interact HUD Cinema', desc: 'Turquoise-Gold Bevels & Hover Glow Across #corr-hud & #hs-hud Controls', run: () => { InteractHudCinema?.pulseInteract?.(); Epoch16Wave360Hall?.openModal?.(); } },
        { id: 'modal_header_cinema', cat: 'modes', icon: '✨', name: 'Popover Title & Squad Banner Cinema', desc: 'Antique-Gold Glow Across #pop-title, #res-flavor, #b-companions & Fame Header', run: () => { ModalHeaderCinema?.pulseHeader?.(); Epoch16Wave360Hall?.openModal?.(); } },
        { id: 'bristol_marker_cinema', cat: 'modes', icon: '📍', name: 'Bristol Needle Beacon Cinema', desc: 'Zero-Shift Molten-Gold Glow on #bristol-marker & #bristol-desc', run: () => { BristolMarkerCinema?.pulseMarker?.(); Epoch16Countdown316?.openModal?.(); } },
        { id: 'pressure_bar_cinema', cat: 'modes', icon: '⚠', name: 'Pressure Bar & Crisis Banner Cinema', desc: 'Zero-Shift Warm Amber Halo on #pr-bar, .pr-ideal & #sphincter-banner', run: () => { PressureBarCinema?.pulsePressure?.(); Epoch16Countdown316?.openModal?.(); } },
        { id: 'house_heading_cinema', cat: 'modes', icon: '🏠', name: 'House Chapter Heading Cinema', desc: 'Burnt-Sienna & Gold Depth Shadows Across #s-house Header & Map Sublabel', run: () => { HouseHeadingCinema?.pulseHeading?.(); Epoch16Countdown316?.openModal?.(); } },
        { id: 'popover_cta_cinema', cat: 'modes', icon: '🔘', name: 'Modal Popover CTA Cinema', desc: 'Zero-Shift Amethyst-Gold Halo on #game-popover .pop-actions & #pop-ok Across All 320 Modals', run: () => { PopoverCtaCinema?.pulseCta?.(); Vanguard320Hub?.openModal?.(); } },
        { id: 'breach_squad_cinema', cat: 'modes', icon: '⚔️', name: 'Breach Squad & Ritual Cinema', desc: 'Amethyst-Sapphire & Gold Framing Across #b-arch-desc, #b-ritual-grid & #breach-party', run: () => { BreachSquadCinema?.pulseSquad?.(); Vanguard320Hub?.openModal?.(); } },
        { id: 'fighter_chips_cinema', cat: 'modes', icon: '✨', name: 'Fighter Vitals & Chips Cinema', desc: 'Zero-Shift Sovereign-Gold Rim on #s-fight .chips, #hero-stats, #en-stats & Victory Headline', run: () => { FighterChipsCinema?.pulseChips?.(); Vanguard320Hub?.openModal?.(); } },
        { id: 'corridor_header_cinema', cat: 'modes', icon: '🚪', name: 'Corridor Header & Status Cinema', desc: 'Emerald-Gold Chapter Framing Across #s-corridor .corr-hdr, #corr-title & #corr-status', run: () => { CorridorHeaderCinema?.pulseCorridor?.(); Epoch16Finale80?.openModal?.(); } },
        { id: 'house_progress_cinema', cat: 'modes', icon: '🏠', name: 'House Readiness Progress Cinema', desc: 'Prism-Mint & Gold Glow Across #sb-progress-fill, #sb-progress-meta, #sb-choices & #sb-deck', run: () => { HouseProgressCinema?.pulseProgress?.(); Epoch16Finale80?.openModal?.(); } },
        { id: 'stress_readout_cinema', cat: 'modes', icon: '🌡️', name: 'Stress Readout & Cue Telemetry Cinema', desc: 'Zero-Shift Emerald-Gold Illumination on #pr-status, #pr-val, #dc-cue & Settings Gear', run: () => { StressReadoutCinema?.pulseStress?.(); Epoch16Finale80?.openModal?.(); } },
        { id: 'house_party_btn_cinema', cat: 'modes', icon: '🐾', name: 'House Party Entry & Floor Cinema', desc: 'Crimson-Ruby & Champagne Glow Across #s-house .house-party-entry, .rq-auto & #hs-floor-badge', run: () => { HousePartyBtnCinema?.pulsePartyBtn?.(); Epoch17Vanguard?.openModal?.(); } },
        { id: 'fame_plate_cinema', cat: 'modes', icon: '🏛️', name: 'Hall of Fame Plate & Toggle Cinema', desc: 'Ruby-Gold Framing Across #s-fame .fame-plate, #fame-squad, #fame-weapon & #museum-toggle', run: () => { FamePlateCinema?.pulsePlate?.(); Epoch17Vanguard?.openModal?.(); } },
        { id: 'combat_stage_rim_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Stage Rim & Hero Name Cinema', desc: 'Zero-Shift Ruby-Champagne Halo on .hall-frame, .f-stage-sigil, #fight-intro-title & Hero Name', run: () => { CombatStageRimCinema?.pulseStageRim?.(); Epoch17Vanguard?.openModal?.(); } },
        { id: 'breach_heading_cinema', cat: 'modes', icon: '🌋', name: 'Breach Descent Heading Cinema', desc: 'Sapphire-Cyan & Gold Illumination Across #s-breach .b-top, #b-dim, .b-title & #breach-flav', run: () => { BreachHeadingCinema?.pulseHeading?.(); Epoch17Wave350Monument?.openModal?.(); } },
        { id: 'map_status_cinema', cat: 'modes', icon: '🗺️', name: 'Map Route Status & Tool Cinema', desc: 'Glacier-Cyan & Gold Glow Across #s-map #map-status, .route-tools .map-bestiary & #map-footer-hint', run: () => { MapStatusCinema?.pulseStatus?.(); Epoch17Wave350Monument?.openModal?.(); } },
        { id: 'battle_flush_btn_cinema', cat: 'modes', icon: '🚽', name: 'Sacred Flush Action Rail Cinema', desc: '350th Giga-Wave! Zero-Shift Gold & Cyan Halo on #s-fight .f-actions, #btn-flush & #victory-continue', run: () => { BattleFlushBtnCinema?.pulseFlush?.(); Epoch17Wave350Monument?.openModal?.(); } },
        { id: 'result_btns_cinema', cat: 'modes', icon: '🏆', name: 'Result Rating & Trophy Buttons Cinema', desc: 'Molten-Amber & Copper Glow Across #s-result .res-eye, #res-rating, #res-stats & .res-btns', run: () => { ResultBtnsCinema?.pulseResultBtns?.(); Epoch17Countdown336?.openModal?.(); } },
        { id: 'house_keys_hint_cinema', cat: 'modes', icon: '🔑', name: 'House Frame & Keys Hint Cinema', desc: 'Warm Copper-Amber Bevels Across .hs-keys-hint, .hs-house-frame, #house-pprev & #house-readyline', run: () => { HouseKeysHintCinema?.pulseHouseKeys?.(); Epoch17Countdown336?.openModal?.(); } },
        { id: 'fight_intro_banner_cinema', cat: 'modes', icon: '❤️', name: 'Fight Intro & HP Bar Sheen Cinema', desc: 'Zero-Shift Molten-Amber Highlight on #fight-intro-kicker, #fight-intro-sub, #hero-hp-bar & #hp-bar', run: () => { FightIntroBannerCinema?.pulseIntro?.(); Epoch17Countdown336?.openModal?.(); } },
        { id: 'corridor_omen_cinema', cat: 'modes', icon: '🕯️', name: 'Corridor Omen & Throne Beacon Cinema', desc: 'Orchid-Gold Illumination Across .corr-destination-beacon, #corr-omens, .corr-throne & .corr-ftr', run: () => { CorridorOmenCinema?.pulseOmen?.(); Vanguard340Hub?.openModal?.(); } },
        { id: 'breach_choice_head_cinema', cat: 'modes', icon: '⚔️', name: 'Breach Choice & Loadout Kicker Cinema', desc: 'Orchid-Pearl & Gold Polish Across .b-choice-kicker, #b-weapon-heading, .b-panel-kicker & #b-loadout-count', run: () => { BreachChoiceHeadCinema?.pulseChoiceHead?.(); Vanguard340Hub?.openModal?.(); } },
        { id: 'battle_stage_beam_cinema', cat: 'modes', icon: '✨', name: 'Battle Stage Beam & Vitals Label Cinema', desc: 'Zero-Shift Starlight-Gold Halo on .f-stage-beam, #dc-life, .bristol-lbl & .pr-lbl-l', run: () => { BattleStageBeamCinema?.pulseBeam?.(); Vanguard340Hub?.openModal?.(); } },
        { id: 'battle_tag_in_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Bar & Track Rail Cinema', desc: '360th Giga-Wave! Zero-Shift Titanium-Gold Framing on .fbox-top, .hp-bar-wrap, .pr-bar-wrap & .bristol-track-wrap', run: () => { BattleTagInCinema?.pulseRails?.(); Epoch17Finale85?.openModal?.(); } },
        { id: 'fame_book_cinema', cat: 'modes', icon: '📜', name: 'Hall of Fame Book Title Cinema', desc: 'Platinum-Ice & Gold Typography Across #fame-title, #fame-count, #fame-keys & #museum-note', run: () => { FameBookCinema?.pulseBook?.(); Epoch17Finale85?.openModal?.(); } },
        { id: 'house_ritual_btn_cinema', cat: 'modes', icon: '🚽', name: 'Sacred Toilet Ritual CTA Cinema', desc: 'Celestial-Gold Glow Across #btn-toilet, #ritual-btn-main, #ritual-btn-sub & #sb-hint', run: () => { HouseRitualBtnCinema?.pulseRitualBtn?.(); Epoch17Finale85?.openModal?.(); } },
        { id: 'corridor_dash_btn_cinema', cat: 'modes', icon: '⚡', name: 'Corridor Dash & Scouter Cinema', desc: 'Aqua-Pearl & Gold Glow Across #btn-corr-dash, #scouter-dist & #scouter-em', run: () => { CorridorDashBtnCinema?.pulseDash?.(); Epoch18Vanguard?.openModal?.(); } },
        { id: 'fame_detail_cinema', cat: 'modes', icon: '📜', name: 'Fame Chronicle & Path Detail Cinema', desc: 'Deep-Teal & Gold Framing Across #s-fame .fame-detail, #fame-legend, #fame-path & #fame-notice', run: () => { FameDetailCinema?.pulseDetail?.(); Epoch18Vanguard?.openModal?.(); } },
        { id: 'battle_companion_dock_cinema', cat: 'modes', icon: '🐾', name: 'Companion & Ultimate Dock Rim Cinema', desc: 'Zero-Shift Aqua-Gold Hairline on #hero-companions, #party-ultimate-dock, .f-status & .f-mid', run: () => { BattleCompanionDockCinema?.pulseDock?.(); Epoch18Vanguard?.openModal?.(); } },
        { id: 'breach_ledger_cinema', cat: 'modes', icon: '📜', name: 'Breach Ledger Sun-Gold Frame Cinema', desc: 'Sun-Gold & Diamond-Ivory Framing on .breach-ledger, .b-hero-panel, .b-ritual-panel & .b-archetype-panel', run: () => { BreachLedgerCinema?.pulseLedger?.(); Quadricentennial400Hall?.openModal?.(); } },
        { id: 'house_cards_cinema', cat: 'modes', icon: '🏠', name: 'House Sidebar Cards & Meta Cinema', desc: 'Imperial Gold Bevels Across .house-sidebar .sb-card, .sb-title, .sb-card-amber & .house-ftr-meta', run: () => { HouseCardsCinema?.pulseCards?.(); Quadricentennial400Hall?.openModal?.(); } },
        { id: 'combat_arena_frame_cinema', cat: 'modes', icon: '🏟️', name: 'Combat Arena Gold Frame Glow Cinema', desc: 'Zero-Shift Sun-Gold Frame Rim on .f-arena, .hero-box, .enemy-box & .f-hud', run: () => { CombatArenaFrameCinema?.pulseArena?.(); Quadricentennial400Hall?.openModal?.(); } },
        { id: 'title_ghost_btns_cinema', cat: 'modes', icon: '👑', name: 'Title Seal Buttons & Volume Cinema', desc: 'Obsidian-Garnet & Gold Glow Across #s-title .btn-ghost, #royal-seal-count, #bestiary-count & Volume Label', run: () => { TitleGhostBtnsCinema?.pulseTitleBtns?.(); Epoch18Countdown356?.openModal?.(); } },
        { id: 'corridor_viewport_cinema', cat: 'modes', icon: '🚪', name: 'Corridor Viewport & Scouter Frame Cinema', desc: 'Zero-Shift Garnet-Gold Depth Across .corr-viewport, .scouter-hud, .scouter-view & .corr-arch-frame', run: () => { CorridorViewportCinema?.pulseViewport?.(); Epoch18Countdown356?.openModal?.(); } },
        { id: 'combat_vitals_rail_cinema', cat: 'modes', icon: '❤️', name: 'Combat Vitals Rail & Hand Trim Cinema', desc: 'Zero-Shift Molten-Gold Rim on .pr-label, .bristol-hdr, .f-hand & .f-pressure', run: () => { CombatVitalsRailCinema?.pulseVitalsRail?.(); Epoch18Countdown356?.openModal?.(); } },
        { id: 'map_nodes_frame_cinema', cat: 'modes', icon: '🗺️', name: 'Map Nodes Frame & Route Halo Cinema', desc: 'Sapphire-Gold Framing Across .map-body, .map-hdr, .map-ftr & #save-return', run: () => { MapNodesFrameCinema?.pulseMapNodes?.(); Vanguard360Hub?.openModal?.(); } },
        { id: 'house_scene_frame_cinema', cat: 'modes', icon: '🏠', name: 'House Scene Halo & Sigil Cinema', desc: 'Zero-Shift Sapphire-Gold Depth Across .house-scene, .hs-ritual-sigil, .house-hdr h2 & .house-ftr', run: () => { HouseSceneFrameCinema?.pulseHouseScene?.(); Vanguard360Hub?.openModal?.(); } },
        { id: 'combat_victory_loot_cinema', cat: 'modes', icon: '🏆', name: 'Combat Victory Loot Rim Cinema', desc: 'Zero-Shift Sovereign-Gold Halo on .victory-title, .victory-loot, .f-layout & .bristol-desc-wrap', run: () => { CombatVictoryLootCinema?.pulseVictoryLoot?.(); Vanguard360Hub?.openModal?.(); } },
        { id: 'combat_endgame_rail_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Endgame Rail & Sigil Cinema', desc: '380th Giga-Wave! Zero-Shift Jade-Gold Rim on #btn-pounce, .pile-counters, .f-stage-sigil & .f-stage-clash', run: () => { CombatEndgameRailCinema?.pulseEndgameRail?.(); Epoch18Finale90?.openModal?.(); } },
        { id: 'breach_weapons_grid_cinema', cat: 'modes', icon: '🗡️', name: 'Breach Weapons Grid & Choice Halo Cinema', desc: 'Zero-Shift Moonstone-Mint Framing Across .b-choice-section, #b-weapons, #b-shared-note & .b-sub', run: () => { BreachWeaponsGridCinema?.pulseWeaponsGrid?.(); Epoch18Finale90?.openModal?.(); } },
        { id: 'result_wrap_plaque_cinema', cat: 'modes', icon: '🏆', name: 'Result Plaque & Fame Wrap Cinema', desc: 'Champagne-Gold Halo Across .result-wrap, #res-score, #chronicle-title & .fame-wrap', run: () => { ResultWrapPlaqueCinema?.pulseResultPlaque?.(); Epoch18Finale90?.openModal?.(); } },
        { id: 'homecoming_seal_cinema', cat: 'modes', icon: '🌅', name: 'Homecoming Seal Halo & Epilogue Cinema', desc: 'Cobalt-Copper Framing Across #pq-homecoming .pqh-frame, .pqh-kicker, #pq-homecoming-title & #pqh-next', run: () => { HomecomingSealCinema?.pulseHomecomingSeal?.(); Epoch19Vanguard?.openModal?.(); } },
        { id: 'corridor_world_rail_cinema', cat: 'modes', icon: '🚪', name: 'Corridor World Rail & Zone Label Cinema', desc: 'Zero-Shift Celestial-Copper Rim Across .corr-world, .corr-floor, .corr-ceiling & #corr-zone-lbl', run: () => { CorridorWorldRailCinema?.pulseCorridorRail?.(); Epoch19Vanguard?.openModal?.(); } },
        { id: 'combat_ultimate_live_cinema', cat: 'modes', icon: '⚡', name: 'Ultimate Stage Rim & Portrait Cinema', desc: 'Zero-Shift Cobalt-Copper Halo on .f-stage-portrait, #fight-warp, .fn-title & .fn-kicker', run: () => { CombatUltimateLiveCinema?.pulseUltimateStage?.(); Epoch19Vanguard?.openModal?.(); } },
        { id: 'fame_stage_eye_cinema', cat: 'modes', icon: '🏛️', name: 'Fame Stage Eye & Footer Cinema', desc: 'Velvet-Forest & Solar-Amber Framing Across .fame-stage, .fame-eye, #fame-party & footer', run: () => { FameStageEyeCinema?.pulseFameStage?.(); Epoch19Wave420Hall?.openModal?.(); } },
        { id: 'defeat_screen_halo_cinema', cat: 'modes', icon: '🔥', name: 'Defeat Halo, House Main & Breach Wrap Cinema', desc: 'Zero-Shift Amber Halo Across #defeat-msg, #defeat-stats, .house-main & .breach-wrap', run: () => { DefeatScreenHaloCinema?.pulseDefeatHalo?.(); Epoch19Wave420Hall?.openModal?.(); } },
        { id: 'combat_sprite_stage_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Sprite Stage & Nameplates Cinema', desc: '390th Giga-Wave! Zero-Shift Dewdrop-Gold Glow on #hero-lineup, .fight-sprite-wrap & Fighter Nameplates', run: () => { CombatSpriteStageCinema?.pulseSpriteStage?.(); Epoch19Wave420Hall?.openModal?.(); } },
        { id: 'title_content_aura_cinema', cat: 'modes', icon: '👑', name: 'Title Content Aura & Volume Slider Cinema', desc: 'Volcanic-Crimson & Molten-Amber Halo Across .title-content, .t-btns, .title-volume & #grok-vol', run: () => { TitleContentAuraCinema?.pulseTitleContent?.(); Epoch19Countdown395?.openModal?.(); } },
        { id: 'map_route_svg_cinema', cat: 'modes', icon: '🗺️', name: 'Map Route SVG Glow & Tools Cinema', desc: 'Zero-Shift Amber Depth Across .map-svg, .map-nodes, .route-tools & .slbl', run: () => { MapRouteSvgCinema?.pulseMapSvg?.(); Epoch19Countdown395?.openModal?.(); } },
        { id: 'combat_action_rail_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Action Rail & Track Cinema', desc: 'Zero-Shift Molten-Amber Rim on .f-actions, .combat-log, .hp-bar.hero-hp & .bristol-track', run: () => { CombatActionRailCinema?.pulseActionRail?.(); Epoch19Countdown395?.openModal?.(); } },
        { id: 'corridor_parallax_cinema', cat: 'modes', icon: '🚪', name: 'Corridor Parallax Glow & Header Cinema', desc: 'Royal-Amethyst & Sovereign-Gold Depth Across .corr-parallax, .corr-foreground, #hero-sprite & .corr-hdr', run: () => { CorridorParallaxCinema?.pulseParallax?.(); Vanguard380Hub?.openModal?.(); } },
        { id: 'house_floor_aura_cinema', cat: 'modes', icon: '🏠', name: 'House Ritual Grid & Player Halo Cinema', desc: 'Zero-Shift Lilac-Gold Halo Across .hs-house-bg, .hs-ritual-grid, #hs-player & .slbl', run: () => { HouseFloorAuraCinema?.pulseHouseAura?.(); Vanguard380Hub?.openModal?.(); } },
        { id: 'combat_stage_parallax_cinema', cat: 'modes', icon: '🏟️', name: 'Combat Stage Depth & Victory Scroll Cinema', desc: 'Zero-Shift Amethyst-Gold Glow on .f-bg-parallax, .unit-shadow, .victory-scroll & .victory-headline', run: () => { CombatStageParallaxCinema?.pulseStageDepth?.(); Vanguard380Hub?.openModal?.(); } },
        { id: 'combat_quad_centennial_cinema', cat: 'modes', icon: '🏆', name: '400th-Wave Vitals & Bars Rim Cinema', desc: '400th Giga-Wave! Zero-Shift Ruby-Gold Rim on .fbox-tag, .fbox-stats, .hp-bar & .pr-bar', run: () => { CombatQuadCentennialCinema?.pulseQuadCentennial?.(); Epoch19Finale95?.openModal?.(); } },
        { id: 'breach_lineup_cinema', cat: 'modes', icon: '⚔️', name: 'Breach Lineup Frame & Archetype Cinema', desc: 'Zero-Shift Champagne-Gold Framing on .b-class-lbl, .b-stats-bar, .b-archetype-badge & .lineup-info', run: () => { BreachLineupCinema?.pulseBreachLineup?.(); Epoch19Finale95?.openModal?.(); } },
        { id: 'house_deck_preview_cinema', cat: 'modes', icon: '🏠', name: 'House Deck Preview & Party Copy Cinema', desc: 'Ruby-Platinum Polish Across .sb-stat, .sb-stat-num, .sb-progress-bar & .house-party-entry-copy', run: () => { HouseDeckPreviewCinema?.pulseDeckPreview?.(); Epoch19Finale95?.openModal?.(); } },
        { id: 'title_subline_cinema', cat: 'modes', icon: '✨', name: 'Title Subline, Eyebrow & Start CTA Cinema', desc: 'Arctic-Sapphire & Solar-Gold Glow Across .t-eye, .t-sub, .t-main & #btn-start', run: () => { TitleSublineCinema?.pulseTitleSubline?.(); Epoch20Vanguard?.openModal?.(); } },
        { id: 'corridor_throne_glow_cinema', cat: 'modes', icon: '🚪', name: 'Corridor Throne Glow & Vault Depth Cinema', desc: 'Zero-Shift Frost-Diamond Depth Across .vault-depth, .ledge-art, .corr-interact-hud & .ci-btn', run: () => { CorridorThroneGlowCinema?.pulseThroneGlow?.(); Epoch20Vanguard?.openModal?.(); } },
        { id: 'combat_bristol_seg_cinema', cat: 'modes', icon: '🔥', name: 'Bristol Segment, Morale & Chip Rim Cinema', desc: 'Zero-Shift Arctic-Gold Rim on .b-seg, .bristol-gauge, .morale-display & .chip', run: () => { CombatBristolSegCinema?.pulseBristolSegs?.(); Epoch20Vanguard?.openModal?.(); } },
        { id: 'house_exterior_cinema', cat: 'modes', icon: '🏠', name: 'House Exterior Aura & Progress Meta Cinema', desc: 'Bronze-Emerald Glow Across .hs-exterior, .hs-player-shadow, .room-quick-bar & .sb-progress-meta', run: () => { HouseExteriorCinema?.pulseHouseExterior?.(); Epoch20Wave440Hall?.openModal?.(); } },
        { id: 'breach_archetype_cinema', cat: 'modes', icon: '⚗️', name: 'Breach Archetype Sheen & Ritual Grid Cinema', desc: 'Jade-Gold Sheen Across .b-ritual-grid, .sb-arch-name, .sb-arch-tag & .sb-arch-desc', run: () => { BreachArchetypeCinema?.pulseBreachArchetype?.(); Epoch20Wave440Hall?.openModal?.(); } },
        { id: 'combat_pile_chips_cinema', cat: 'modes', icon: '🎴', name: 'Combat Pile Chips, Log & Turn Rim Cinema', desc: 'Zero-Shift Bronze-Emerald Rim on .pile-chip.draw, .pile-chip.disc, #log-entries & .hud-turn', run: () => { CombatPileChipsCinema?.pulsePileChips?.(); Epoch20Wave440Hall?.openModal?.(); } },
        { id: 'map_bestiary_btns_cinema', cat: 'modes', icon: '🗺️', name: 'Map Bestiary Sheen & Route Header Cinema', desc: 'Vermilion-Gold Sheen Across .map-hdr h2, .map-bestiary, .map-route-brief & .map-run-kit', run: () => { MapBestiaryBtnsCinema?.pulseMapBestiary?.(); Epoch20Countdown396?.openModal?.(); } },
        { id: 'corridor_bg_layers_cinema', cat: 'modes', icon: '🚪', name: 'Corridor Depth Glow & Scouter Label Cinema', desc: 'Zero-Shift Molten-Gold Glow Across .corr-bg-far, .corr-bg-mid, .scouter-lbl & .ci-txt', run: () => { CorridorBgLayersCinema?.pulseCorridorLayers?.(); Epoch20Countdown396?.openModal?.(); } },
        { id: 'combat_end_btn_cinema', cat: 'modes', icon: '🔥', name: 'Combat End-Turn, HUD Label & Status Rim Cinema', desc: 'Zero-Shift Vermilion-Gold Rim on .btn-end, .hud-lbl, .status-icons & .f-status', run: () => { CombatEndBtnCinema?.pulseEndBtn?.(); Epoch20Countdown396?.openModal?.(); } },
        { id: 'fame_museum_bounty_cinema', cat: 'modes', icon: '🏛️', name: 'Fame Museum Halo & Bounty Glow Cinema', desc: 'Starlight-Gold Framing Across #fame-list, #museum-grid, #museum-bounty & .fame-book', run: () => { FameMuseumBountyCinema?.pulseFameMuseum?.(); Vanguard400Hub?.openModal?.(); } },
        { id: 'result_chronicle_stops_cinema', cat: 'modes', icon: '📜', name: 'Result Chronicle Sheen & Winner Halo Cinema', desc: 'Pearl-Champagne Glow Across #run-chronicle, .chronicle-header, #chronicle-stops & #roll-winner', run: () => { ResultChronicleStopsCinema?.pulseChronicleStops?.(); Vanguard400Hub?.openModal?.(); } },
        { id: 'combat_mid_rail_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Mid-Rail, Bar Wrap & Fbox Top Rim Cinema', desc: 'Zero-Shift Starlight-Gold Rim on .f-mid, .pr-bar-wrap, .hp-bar-wrap & .fbox-top', run: () => { CombatMidRailCinema?.pulseMidRail?.(); Vanguard400Hub?.openModal?.(); } },
        { id: 'combat_centennial_seal_cinema', cat: 'modes', icon: '🏆', name: '420th-Wave Centennial Seal & Hall Frame Cinema', desc: '420th Giga-Wave! Zero-Shift Diamond-Gold Seal on .hall-frame, .bristol-hdr, .bristol-lbl & .pr-lbl-l', run: () => { CombatCentennialSealCinema?.pulseCentennialSeal?.(); Epoch20Finale100?.openModal?.(); } },
        { id: 'house_ritual_copy_cinema', cat: 'modes', icon: '🏠', name: 'House Ritual Sheen & Readyline Cinema', desc: 'Centennial Sun-Gold Polish Across .ritual-btn-icon, .ritual-btn-arrow, .sb-card-status & .house-readyline', run: () => { HouseRitualCopyCinema?.pulseRitualCopy?.(); Epoch20Finale100?.openModal?.(); } },
        { id: 'breach_choice_panel_cinema', cat: 'modes', icon: '⚔️', name: 'Breach Choice Halo & Panel Kicker Cinema', desc: 'Prism-Diamond Glow Across .b-choice-head, .b-panel-kicker, .b-companion-line & .b-top', run: () => { BreachChoicePanelCinema?.pulseBreachChoice?.(); Epoch20Finale100?.openModal?.(); } },
        { id: 'title_throne_btn_cinema', cat: 'modes', icon: '👑', name: 'Title Throne, Settings & Tide Buttons Cinema', desc: 'Aurora-Cyan Glow Across .throne-title-button, .title-settings-button, #tide-modes & #continue-run', run: () => { TitleThroneBtnCinema?.pulseTitleThrone?.(); Epoch21Season3Vanguard?.openModal?.(); } },
        { id: 'house_hud_acts_cinema', cat: 'modes', icon: '🏠', name: 'House HUD Sheen & Progress Grade Cinema', desc: 'Cobalt-Gold Glow Across #hs-hud, #hs-hud-title, #sb-progress-fill & #sb-progress-grade', run: () => { HouseHudActsCinema?.pulseHouseHud?.(); Epoch21Season3Vanguard?.openModal?.(); } },
        { id: 'combat_duel_btn_cinema', cat: 'modes', icon: '⚔️', name: 'Combat Duel, Log, Settings & Energy Rim Cinema', desc: 'Zero-Shift Aurora-Cyan Rim on #duel-btn, #open-battle-log, .combat-settings-btn & #chip-nrg', run: () => { CombatDuelBtnCinema?.pulseDuelBtn?.(); Epoch21Season3Vanguard?.openModal?.(); } },
        { id: 'corridor_hdr_title_cinema', cat: 'modes', icon: '🚪', name: 'Corridor Title Glow & Footer Status Cinema', desc: 'Velvet-Amethyst & Rose-Gold Glow Across #corr-title, .corr-ftr, #corr-status & .corr-bg-fore', run: () => { CorridorHdrTitleCinema?.pulseCorridorTitle?.(); Epoch21Wave460Hall?.openModal?.(); } },
        { id: 'breach_hero_panel_cinema', cat: 'modes', icon: '⚔️', name: 'Breach Hero Sheen & Party Frame Cinema', desc: 'Rose-Gold Sheen Across #b-dim, #breach-flav, #b-loadout-count & #breach-party', run: () => { BreachHeroPanelCinema?.pulseBreachHero?.(); Epoch21Wave460Hall?.openModal?.(); } },
        { id: 'combat_chip_blk_cinema', cat: 'modes', icon: '🛡️', name: '430th-Wave Block Chip & Dock Rim Cinema', desc: '430th Giga-Wave! Zero-Shift Lilac-Gold Rim on #chip-blk, #limit-table, #plan-turn & #bristol-desc', run: () => { CombatChipBlkCinema?.pulseChipBlk?.(); Epoch21Wave460Hall?.openModal?.(); } },
        { id: 'fame_squad_plate_cinema', cat: 'modes', icon: '🏛️', name: 'Fame Squad Plate, Toggle & Statue Glow Cinema', desc: 'Copper-Amber Glow Across #fame-squad, #fame-weapon, #museum-toggle & #fame-statue', run: () => { FameSquadPlateCinema?.pulseFameSquad?.(); Epoch21Countdown416?.openModal?.(); } },
        { id: 'result_stats_eye_cinema', cat: 'modes', icon: '📜', name: 'Result Stats, Eye & Chronicle Count Cinema', desc: 'Parchment-Gold Sheen Across .res-eye, #res-stats, #chronicle-count & #res-unlocks', run: () => { ResultStatsEyeCinema?.pulseResultStats?.(); Epoch21Countdown416?.openModal?.(); } },
        { id: 'combat_asc_cue_cinema', cat: 'modes', icon: '♜', name: 'Combat Ascension Badge, Cue & Nameplate Rim Cinema', desc: 'Zero-Shift Amber-Gold Rim on #ascension-fight-badge, #dc-cue, #dc-life & .fbox-name', run: () => { CombatAscCueCinema?.pulseAscCue?.(); Epoch21Countdown416?.openModal?.(); } },
        { id: 'house_stat_labels_cinema', cat: 'modes', icon: '🏠', name: 'House Stat Labels, Deck Preview & Party Arrow Cinema', desc: 'Jade-Sapphire Sheen Across .sb-stat-lbl, #house-pprev, .house-party-entry-arrow & #sb-deck', run: () => { HouseStatLabelsCinema?.pulseHouseLabels?.(); Vanguard420Hub?.openModal?.(); } },
        { id: 'map_footer_hint_cinema', cat: 'modes', icon: '🗺️', name: 'Map Footer Hint, Status & Body Glow Cinema', desc: 'Celadon-Pearl Glow Across #map-footer-hint, #map-status, .map-body & .map-hdr', run: () => { MapFooterHintCinema?.pulseMapHint?.(); Vanguard420Hub?.openModal?.(); } },
        { id: 'combat_pr_val_cinema', cat: 'modes', icon: '⚡', name: 'Combat Stress, Status, Weapon & Level Tag Rim Cinema', desc: 'Zero-Shift Jade-Gold Rim on #pr-val, #pr-status, #hero-weapon-label & #hero-level-tag', run: () => { CombatPrValCinema?.pulsePrVal?.(); Vanguard420Hub?.openModal?.(); } }
    ];

    const CommandHub = {
        ACTIONS,
        _bound: false,
        stats: { opens: 0, launches: 0 },

        bindHotkey() {
            if (this._bound) return;
            this._bound = true;
            window.addEventListener('keydown', (e) => {
                const tag = (e.target?.tagName || '').toLowerCase();
                if (tag === 'input' || tag === 'textarea') return;
                if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey || (!e.altKey && !e.shiftKey && !document.getElementById('game-popover')?.matches(':popover-open')))) {
                    if (e.ctrlKey || e.metaKey) e.preventDefault();
                    this.openModal();
                }
            });
        },

        launch(id) {
            const act = ACTIONS.find(a => a.id === id);
            if (!act) return false;
            this.stats.launches++;
            try { act.run(); } catch (_) { return false; }
            return true;
        },

        filter(query = '', cat = 'all') {
            const q = String(query || '').trim().toLowerCase();
            return ACTIONS.filter(a => (cat === 'all' || a.cat === cat) && (!q || `${a.name} ${a.desc} ${a.cat}`.toLowerCase().includes(q)));
        },

        renderGrid(query = '', cat = 'all') {
            const list = this.filter(query, cat);
            if (!list.length) return `<p class="chub-empty">No matching tools found for "${query}".</p>`;
            return list.map(a =>
                `<button type="button" class="chub-item" data-cat="${a.cat}" onclick="CommandHub.launch('${a.id}')">` +
                `<span class="chub-ico">${a.icon}</span>` +
                `<span class="chub-copy"><strong>${a.name}</strong><small>${a.desc}</small></span></button>`
            ).join('');
        },

        syncSearch(val) {
            const modal = document.querySelector('#game-popover .chub-modal');
            if (!modal) return;
            const cat = modal.dataset.cat || 'all';
            const grid = modal.querySelector('.chub-grid');
            if (grid) grid.innerHTML = this.renderGrid(val, cat);
        },

        setCat(cat) {
            const modal = document.querySelector('#game-popover .chub-modal');
            if (!modal) return;
            modal.dataset.cat = cat;
            modal.querySelectorAll('.chub-tab').forEach(b => b.classList.toggle('is-on', b.dataset.c === cat));
            const q = modal.querySelector('.chub-search')?.value || '';
            const grid = modal.querySelector('.chub-grid');
            if (grid) grid.innerHTML = this.renderGrid(q, cat);
        },

        syncHouseButton() {
            const bar = document.querySelector('#s-house .room-quick-bar');
            if (!bar) return;
            let btn = document.getElementById('pg-house-hub-btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'pg-house-hub-btn';
                btn.className = 'rq-btn chub-house-btn';
                btn.onclick = () => this.openModal();
                bar.prepend(btn);
            }
            btn.textContent = '⚡ Hub [K]';
            btn.title = `Universal Command Hub [K] — Search & launch all ${ACTIONS.length} Veteran systems (👑 Season III · 420/420 Systems CROWNED [100%!] · 439 Waves [1 to 440!] · 104 Acts · 227 Modes · 235/235 QA!)`;
        },

        openModal(cat = 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const tabs = [
                { id: 'all', lbl: `All (${ACTIONS.length})` },
                { id: 'progression', lbl: '⚔️ Progression' },
                { id: 'deck', lbl: '🎴 Deck & Forge' },
                { id: 'archive', lbl: '📜 Lore & Replay' },
                { id: 'modes', lbl: '🧩 Modes & Lab' }
            ].map(t => `<button type="button" class="chub-tab${cat === t.id ? ' is-on' : ''}" data-c="${t.id}" onclick="CommandHub.setCat('${t.id}')">${t.lbl}</button>`).join('');

            G.popShow('⚡ Veteran Command Hub · Quick-Launcher [K]',
                `<section class="chub-modal" data-cat="${cat}">` +
                `<div class="chub-top"><input type="search" class="chub-search" placeholder="Search ${ACTIONS.length} Veteran systems (e.g. Wave 200, Art Director, Tier List, Foley, Solver)…" oninput="CommandHub.syncSearch(this.value)" /></div>` +
                `<div class="chub-tabs">${tabs}</div>` +
                `<div class="chub-grid">${this.renderGrid('', cat)}</div>` +
                `</section>`, null, 'Close Hub');
            SFX.play?.('click');
            return true;
        }
    };

    window.CommandHub = CommandHub;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CommandHub.bindHotkey(), { once: true });
    } else {
        CommandHub.bindHotkey();
    }
})();
