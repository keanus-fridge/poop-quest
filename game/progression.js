// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: VETERAN'S CUT — SLAY-THE-SPIRE PROGRESSION, SKINS,
// UNLOCKABLE CARDS / CHARMS / COMPANIONS / SUMMONS / HOUSE WINGS,
// 2-KEY ROYAL THRONE GATE & IN-RUN MAP PUZZLE TRIALS!
// ═══════════════════════════════════════════════════════════════════════
const Progression = {
    STORAGE_KEY: 'pq_unlocks_v1',
    _savedRun: null,
    _activeMapPuzzle: null,

    SKINS: {
        veteran: {
            id: 'veteran', name: 'Scarred Veteran', tag: 'DEFAULT · EYE-PATCH BRAWLER',
            reqXp: 0, reqWins: 0, reqLabel: 'Unlocked by default',
            sheet: 'assets/sprites/hero_cat_veteran_frames.webp',
            portrait: 'assets/sprites/hero_cat_veteran_portrait.webp',
            glow: 'rgba(255, 134, 62, .62)',
            lore: 'Notched ear, leather eye-patch, spiked pauldron, and a brass-studded battle plunger. Zero Disney nonsense.',
            perk: 'Classic Veteran · Pure baseline stats with full weapon synergy'
        },
        ronin: {
            id: 'ronin', name: 'Iron Ronin Shogun', tag: 'ARMOR BREAKER',
            reqXp: 120, reqWins: 1, reqLabel: '120 Veteran XP or 1 Win',
            sheet: 'assets/sprites/hero_skin_ronin_frames.webp',
            portrait: 'assets/sprites/hero_skin_ronin_portrait.webp',
            glow: 'rgba(255, 76, 68, .66)',
            lore: 'Cracked crimson samurai lacquer and a broken golden kabuto—forged to duel Goldie on equal footing.',
            perk: '+3 Opening Block every fight · Attacks pierce 3 Enemy Block'
        },
        alchemist: {
            id: 'alchemist', name: 'Wasteland Alchemist', tag: 'SPICE & VENOM',
            reqXp: 220, reqWins: 2, reqLabel: '220 Veteran XP or 2 Wins',
            sheet: 'assets/sprites/hero_skin_alchemist_frames.webp',
            portrait: 'assets/sprites/hero_skin_alchemist_portrait.webp',
            glow: 'rgba(116, 255, 92, .62)',
            lore: 'Cracked neon-green goggles, volatile hot-sauce vials, and a pressurized chemical plunger flamethrower.',
            perk: '+2 INT · Spice & Poison cards deal +3 bonus dmg · 1st Skill/turn refunds +1 Energy'
        },
        corsair: {
            id: 'corsair', name: 'Void Corsair', tag: 'GLASS CANNON CRIT',
            reqXp: 480, reqWins: 4, reqLabel: '480 Veteran XP or 4 Wins',
            sheet: 'assets/sprites/hero_skin_corsair_frames.webp',
            portrait: 'assets/sprites/hero_skin_corsair_portrait.webp',
            glow: 'rgba(182, 108, 255, .68)',
            lore: 'Midnight-furred dark-fantasy mercenary wielding a violet lightning halberd from the Ninth Stall.',
            perk: '+1 Energy on Turn 1 · 1st Attack/turn deals +5 bonus dmg · −2 Max HP'
        },
        easter_storybook: {
            id: 'easter_storybook', name: 'Storybook Kitten', tag: '🎀 SECRET EASTER EGG · CLASSIC 2026',
            easter: true,
            reqXp: 600, reqWins: 99, reqPuzzles: 3, reqLabel: 'Secret: Clear 3 Map Trials or tap SACRED FLUSH 5×',
            sheet: 'assets/sprites/hero_skin_easter_kitten_frames.webp',
            portrait: 'assets/sprites/hero_skin_easter_kitten_portrait.webp',
            glow: 'rgba(255, 152, 214, .72)',
            lore: 'The forbidden original children’s-book kitten from the 2026 alpha build. Too adorable to be legal in the Gut Dimension.',
            perk: '🎀 Too Cute to Hit: +2 Max HP · +2 Turn-1 Block · +20% Bonus ATP every win'
        }
    },

    UNLOCKS: [
        { id: 'card_shiv_barrage', kind: 'card', target: 'shiv_barrage', name: 'Rust-Pipe Flurry', reqXp: 60, reqWins: 1, reqLabel: '60 XP or 1 Win', desc: '1⚡ Attack · Deal 4 damage × 3 and inflict 1 Vulnerable.' },
        { id: 'charm_rusty_knuckles', kind: 'charm', target: 'rusty_knuckles', name: 'Brass Knuckles', reqXp: 60, reqWins: 1, reqLabel: '60 XP or 1 Win', desc: 'Trinket · Attacks pierce 3 Enemy Block and deal +2 bonus damage.' },
        { id: 'skin_ronin', kind: 'skin', target: 'ronin', name: 'Iron Ronin Shogun', reqXp: 120, reqWins: 1, reqLabel: '120 XP or 1 Win', desc: 'Hero Skin · +3 Opening Block/fight & Attacks pierce 3 Armor.' },
        { id: 'comp_iron_boar', kind: 'companion', target: 'iron_boar', name: 'Grit · Gutter Brawler', reqXp: 120, reqWins: 1, reqLabel: '120 XP or 1 Win', desc: 'Playable Ally · Spiked-knuckle boar tank with Manhole Shield & Iron Wrecking Ball.' },
        { id: 'wing_basement', kind: 'wing', target: 'basement', name: 'Basement Smokehouse', reqXp: 120, reqWins: 1, reqLabel: '120 XP or 1 Win', desc: 'House Wing · Unlocks Ghost Jerky, Bone Broth & Iron Punching Bag starter builds.' },
        { id: 'card_iron_headbutt', kind: 'card', target: 'iron_headbutt', name: 'Skullcracker Guard', reqXp: 220, reqWins: 2, reqLabel: '220 XP or 2 Wins', desc: '2⚡ Attack · Deal 11 damage and gain 9 Block in one brutal smash.' },
        { id: 'skin_alchemist', kind: 'skin', target: 'alchemist', name: 'Wasteland Alchemist', reqXp: 220, reqWins: 2, reqLabel: '220 XP or 2 Wins', desc: 'Hero Skin · +2 INT, +3 Spice/Poison dmg & 1st Skill refunds 1 Energy.' },
        { id: 'comp_plague_crow', kind: 'companion', target: 'plague_crow', name: 'Vex · Plague Alchemist', reqXp: 220, reqWins: 2, reqLabel: '220 XP or 2 Wins', desc: 'Playable Ally · Brass-masked venom crow with Plague Flask & Miasma Cataclysm.' },
        { id: 'comp_sewer_croc', kind: 'companion', target: 'sewer_croc', name: 'Tank · Sewer Croc Sapper', reqXp: 260, reqWins: 2, reqLabel: '260 XP or 2 Wins', desc: 'Playable Ally · Armored drain-croc sapper with Iron Jaw Clamp & Pipe Demolition.' },
        { id: 'comp_phantom_moth', kind: 'companion', target: 'phantom_moth', name: 'Nyx · Phantom Moth Assassin', reqXp: 320, reqWins: 3, reqLabel: '320 XP or 3 Wins', desc: 'Playable Ally · TP-silk cloak assassin with Bleach Veil Strike & Shadow Blitz.' },
        { id: 'charm_flask_of_fury', kind: 'charm', target: 'flask_of_fury', name: 'Moonshine Canteen', reqXp: 220, reqWins: 2, reqLabel: '220 XP or 2 Wins', desc: 'Trinket · First time HP drops ≤50% per fight, gain +3 STR & +10 Block.' },
        { id: 'card_volatile_brew', kind: 'card', target: 'volatile_brew', name: 'Molotov Laxative', reqXp: 340, reqWins: 3, reqLabel: '340 XP or 3 Wins', desc: '1⚡ Attack · Deal 10 damage + 4 Poison (+1.5 Stress).' },
        { id: 'wing_rooftop', kind: 'wing', target: 'rooftop', name: 'Rooftop Brew Lab', reqXp: 340, reqWins: 3, reqLabel: '340 XP or 3 Wins', desc: 'House Wing · Unlocks Sludge Espresso, Midnight Moonshine & Black-Market Stash.' },
        { id: 'summon_kraken', kind: 'summon', target: 'kraken', name: 'Drain Kraken Summon', reqXp: 340, reqWins: 3, reqLabel: '340 XP or 3 Wins', desc: '4th Duel Summon · Any 2 echoes → 22 dmg, shatters ALL Block & +2 Vulnerable!' },
        { id: 'card_blood_oath', kind: 'card', target: 'blood_oath', name: 'Veteran’s Grit', reqXp: 480, reqWins: 4, reqLabel: '480 XP or 4 Wins', desc: '0⚡ Skill · Pay 2 HP to gain +2 Energy and Draw 2 cards.' },
        { id: 'skin_corsair', kind: 'skin', target: 'corsair', name: 'Void Corsair', reqXp: 480, reqWins: 4, reqLabel: '480 XP or 4 Wins', desc: 'Hero Skin · +1 Turn-1 Energy & +5 dmg on 1st Attack/turn (−2 Max HP).' },
        { id: 'limit_overkill', kind: 'limit', target: 'veteran_overkill', name: 'Veteran Overkill Limit', reqXp: 480, reqWins: 4, reqLabel: '480 XP or 4 Wins', desc: 'Upgrades Paw-Slam into a 26 true-damage + 6 Block + 1 Vulnerable finisher!' },
        { id: 'charm_skull_plunger', kind: 'charm', target: 'skull_plunger', name: 'Grim Plunger', reqXp: 480, reqWins: 4, reqLabel: '480 XP or 4 Wins', desc: 'Trinket · Winning any fight restores +4 HP and grants +1 Limit Charge next fight.' },
        { id: 'card_aegis_bulwark', kind: 'card', target: 'aegis_bulwark', name: 'Porcelain Bulwark', reqXp: 90, reqWins: 1, reqLabel: '90 XP or 1 Win', desc: '2⚡ Block · +14 Block; if an Ally is targeted, heal them 3 HP & +1 Energy next turn.' },
        { id: 'charm_porcelain_bell', kind: 'charm', target: 'porcelain_bell', name: 'Throne Bell', reqXp: 90, reqWins: 1, reqLabel: '90 XP or 1 Win', desc: 'Trinket · First time an Ally drops ≤50% HP each fight, gain +8 Emergency Block.' },
        { id: 'card_shatter_guard', kind: 'card', target: 'shatter_guard', name: 'Shatter Guard', reqXp: 160, reqWins: 2, reqLabel: '160 XP or 2 Wins', desc: '1⚡ Attack · Deal 8 damage, strip ALL Enemy Block & inflict 2 Vulnerable.' },
        { id: 'charm_phoenix_feather', kind: 'charm', target: 'phoenix_feather', name: 'Cinder Plume', reqXp: 160, reqWins: 2, reqLabel: '160 XP or 2 Wins', desc: 'Trinket · Reviving an Ally or triggering Squad Intercept grants +4 Block & Draw 1.' },
        { id: 'card_plunger_vendetta', kind: 'card', target: 'plunger_vendetta', name: 'Plunger Vendetta', reqXp: 280, reqWins: 3, reqLabel: '280 XP or 3 Wins', desc: '1⚡ Attack · Deal 6 damage + 3 per 5 missing Party HP (Hero + Allies).' },
        { id: 'charm_phase_breaker', kind: 'charm', target: 'phase_breaker', name: 'Leviathan Fang', reqXp: 280, reqWins: 3, reqLabel: '280 XP or 3 Wins', desc: 'Trinket · Breaking any Boss into Phase II deals 10 bonus damage & grants +1 Energy.' },
        { id: 'card_royal_triage', kind: 'card', target: 'royal_triage', name: 'Royal Triage', reqXp: 420, reqWins: 4, reqLabel: '420 XP or 4 Wins', desc: '2⚡ Skill (RARE) · Restore 4 HP to Hero & 4 HP to every living Ally.' },
        { id: 'summon_golem', kind: 'summon', target: 'golem', name: 'Iron Porcelain Golem', reqXp: 150, reqWins: 2, reqLabel: '150 XP or 2 Wins', desc: '5th Duel Summon · Any 2 echoes → +16 Anchored Block & heal Hero + ALL living Allies +3 HP!' },
        { id: 'limit_flushstorm', kind: 'limit', target: 'flushstorm', name: 'Abyssal Flushstorm Limit', reqXp: 260, reqWins: 2, reqLabel: '260 XP or 2 Wins', desc: 'Hero Ultimate · 5-hit storm barrage (30+ dmg), inflicts 3 Poison & 2 Weak!' },
        { id: 'summon_valkyrie', kind: 'summon', target: 'valkyrie', name: 'Plunger Valkyrie Summon', reqXp: 560, reqWins: 5, reqLabel: '560 XP or 5 Wins', desc: '6th Duel Summon · Any 2 echoes → 4-hit storm spear (28–40 dmg), strips 8 Block & revives a KO Ally (or +1⚡ & Draw 1)!' },
        { id: 'limit_thronefall', kind: 'limit', target: 'thronefall', name: 'Cataclysmic Thronefall Limit', reqXp: 640, reqWins: 5, reqLabel: '640 XP or 5 Wins', desc: 'Hero Ultimate · 38+ meteor plunger slam, shatters ALL Block, +2 Vuln, +10 Block & −3 Stress!' },
        { id: 'limit_void_requiem', kind: 'limit', target: 'void_requiem', name: 'Void Siphon Requiem Limit', reqXp: 360, reqWins: 3, reqLabel: '360 XP or 3 Wins', desc: 'Hero Ultimate · 24 + 2×INT astral drain, strips 10 Block, heals Hero & ALL living Allies +5 HP & +1 Energy!' },
        { id: 'summon_seraph', kind: 'summon', target: 'seraph', name: 'Sovereign Bidet Seraph', reqXp: 380, reqWins: 3, reqLabel: '380 XP or 3 Wins', desc: '7th Duel Summon · Any 2 echoes → Cleanse ALL Hero debuffs & −4 Stress, +12 Block, +1 Energy & +2 STR!' },
        { id: 'summon_behemoth', kind: 'summon', target: 'behemoth', name: 'Obsidian Sewer Behemoth', reqXp: 720, reqWins: 6, reqLabel: '720 XP or 6 Wins', desc: '8th Duel Summon · Any 2 echoes → 2-hit volcanic cleave (30–46 dmg!), +3 Poison, +2 Weak & arms 🔥 Oil & Spark!' },
        { id: 'limit_solar_supernova', kind: 'limit', target: 'solar_supernova', name: 'Solar Porcelain Supernova Limit', reqXp: 800, reqWins: 6, reqLabel: '800 XP or 6 Wins', desc: 'Hero Ultimate · 3-hit meteor trinity (45+ dmg!), shatters ALL Block, +2 Vuln, +2 Weak, +3 Poison & +12 Anchored Block!' },
        { id: 'skin_easter_storybook', kind: 'skin', target: 'easter_storybook', easter: true, name: 'Storybook Kitten (Easter Egg)', reqXp: 600, reqWins: 99, reqPuzzles: 3, reqLabel: 'Clear 3 Map Trials or tap Title Logo 5×', desc: 'Secret Classic Skin · +2 Max HP, +2 Turn-1 Block & +20% Bonus ATP every win!' }
    ],

    WINGS: {
        basement: {
            id: 'basement', name: 'Basement Smokehouse', em: '🔥', reqLabel: '120 XP or 1 Win',
            desc: 'Gritty underground smoker & rusty punching bag—built for aggressive brawler & bleed decks.',
            items: [
                { kind: 'food', food: 'Ghost Jerky', em: '🥩', desc: 'Adds Spicy Surprise, Rust-Pipe Flurry & Capsaicin Burst to your starter deck.' },
                { kind: 'food', food: 'Bone Broth', em: '🍖', desc: 'Adds Skullcracker Guard, Fiber Shield & Warmth for a bruiser block-smash deck.' },
                { kind: 'lifestyle', evIdx: 7, name: 'Iron Punching Bag', em: '🥊', desc: 'Start the run with +2 Strength (−2 Max HP).' }
            ]
        },
        rooftop: {
            id: 'rooftop', name: 'Rooftop Brew Lab', em: '🧪', reqLabel: '340 XP or 3 Wins',
            desc: 'Illicit moonshine still & black-market stash—built for high-risk poison, tempo & berserker runs.',
            items: [
                { kind: 'food', food: 'Sludge Espresso', em: '☣️', desc: 'Adds Overclock, Molotov Laxative & Jitter Strike for turbo poison-tempo turns.' },
                { kind: 'food', food: 'Midnight Moonshine', em: '🥃', desc: 'Adds Veteran’s Grit, Rage Strike & Liquid Courage for reckless high-burst combos.' },
                { kind: 'lifestyle', evIdx: 8, name: 'Black-Market Stash', em: '💼', desc: 'Start with +45 ATP and 1 random Run Charm.' }
            ]
        }
    },

    read() {
        try {
            const raw = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '{}');
            const rec = raw.records && typeof raw.records === 'object' ? raw.records : {};
            const kills = rec.kills && typeof rec.kills === 'object' ? rec.kills : {};
            return {
                xp: Math.max(0, Math.floor(Number(raw.xp) || 0)),
                wins: Math.max(0, Math.floor(Number(raw.wins) || 0)),
                bossKills: Array.isArray(raw.bossKills) ? [...new Set(raw.bossKills)] : [],
                puzzlesCleared: Array.isArray(raw.puzzlesCleared) ? [...new Set(raw.puzzlesCleared.map(Number))] : [],
                skin: this.SKINS[raw.skin] ? raw.skin : 'veteran',
                limitStyle: ['veteran_overkill', 'flushstorm', 'thronefall', 'void_requiem', 'solar_supernova'].includes(raw.limitStyle) ? raw.limitStyle : 'paw_slam',
                ascPerSkin: raw.ascPerSkin && typeof raw.ascPerSkin === 'object' ? { ...raw.ascPerSkin } : {},
                compSpecs: raw.compSpecs && typeof raw.compSpecs === 'object' ? { ...raw.compSpecs } : {},
                constellation: Array.isArray(raw.constellation) ? [...new Set(raw.constellation)] : [],
                armory: raw.armory && typeof raw.armory === 'object' ? { ...raw.armory } : { rune: 'none', belt: 'standard', pact: 'none' },
                cardFrame: typeof raw.cardFrame === 'string' ? raw.cardFrame : 'default',
                blueprints: Array.isArray(raw.blueprints) ? raw.blueprints.slice(0, 4) : [],
                affinity: raw.affinity && typeof raw.affinity === 'object' ? { ...raw.affinity } : {},
                easterFound: !!raw.easterFound,
                classicCards: !!raw.classicCards,
                classicSquad: !!raw.classicSquad,
                records: {
                    runs: Math.max(0, Math.floor(Number(rec.runs) || 0)),
                    hardWins: Math.max(0, Math.floor(Number(rec.hardWins) || 0)),
                    totalKills: Math.max(0, Math.floor(Number(rec.totalKills) || 0)),
                    totalParries: Math.max(0, Math.floor(Number(rec.totalParries) || 0)),
                    flawlessFights: Math.max(0, Math.floor(Number(rec.flawlessFights) || 0)),
                    sRanks: Math.max(0, Math.floor(Number(rec.sRanks) || 0)),
                    bestAvgPct: Math.max(0, Math.min(100, Math.floor(Number(rec.bestAvgPct) || 0))),
                    gauntletBest: Math.max(0, Math.min(3, Math.floor(Number(rec.gauntletBest) || 0))),
                    gauntletClears: Math.max(0, Math.floor(Number(rec.gauntletClears) || 0)),
                    colosseumBest: Math.max(0, Math.min(15, Math.floor(Number(rec.colosseumBest) || 0))),
                    dailyClears: Math.max(0, Math.floor(Number(rec.dailyClears) || 0)),
                    lastDailyDate: typeof rec.lastDailyDate === 'string' ? rec.lastDailyDate : '',
                    kills: Object.fromEntries(Object.entries(kills).map(([k, v]) => [k, Math.max(0, Math.floor(Number(v) || 0))]))
                }
            };
        } catch {
            return {
                xp: 0, wins: 0, bossKills: [], puzzlesCleared: [], skin: 'veteran', limitStyle: 'paw_slam',
                easterFound: false, classicCards: false, classicSquad: false,
                records: { runs: 0, hardWins: 0, totalKills: 0, totalParries: 0, flawlessFights: 0, sRanks: 0, bestAvgPct: 0, gauntletBest: 0, gauntletClears: 0, dailyClears: 0, lastDailyDate: '', kills: {} }
            };
        }
    },

    // ── DAILY VETERAN CONTRACT (Deterministic Seeded Daily Challenge + Mutator!) ──
    DAILY_MUTATORS: [
        { id: 'glass_plunger', em: '🩸', name: 'Glass Plunger', desc: 'Start every fight with +3 Strength & +1 Turn-1 Energy, but −4 Max HP.' },
        { id: 'iron_counter', em: '🛡', name: 'Iron Counter', desc: 'Every Riposte Parry heals +3 HP & +1 Limit Charge; enemies start with +6 Block.' },
        { id: 'scoville_overdrive', em: '🔥', name: 'Scoville Overdrive', desc: 'Spice & Poison cards deal +4 bonus damage; Stress climbs +0.5 faster each turn.' },
        { id: 'hyper_tempo', em: '⚡', name: 'Hyper Tempo', desc: 'Draw +1 extra card/turn & 0-cost cards grant +2 Block; enemies have +25% HP.' },
        { id: 'monarchs_tax', em: '👑', name: 'Monarch’s Tax', desc: 'Start with +100 ATP, 1 random Run Charm & 1/2 Royal Throne Keys already unsealed!' }
    ],

    dailySeedKey(dateObj = new Date()) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    },

    todayContract(dateObj = new Date()) {
        const key = this.dailySeedKey(dateObj);
        let h = 2166136261;
        for (let i = 0; i < key.length; i++) {
            h ^= key.charCodeAt(i);
            h = Math.imul(h, 16777619) >>> 0;
        }
        const skinPool = ['veteran', 'ronin', 'alchemist', 'corsair'];
        const allyPairs = [
            ['iron_boar', 'plague_crow'],
            ['star_fox', 'moss_rabbit'],
            ['iron_boar', 'star_fox'],
            ['plague_crow', 'moss_rabbit']
        ];
        const foodPairs = [
            ['Taco', 'Salad'],
            ['Ghost Jerky', 'Coffee'],
            ['Burger', 'Fiber Bowl'],
            ['Sludge Espresso', 'Bone Broth']
        ];
        const skinId = skinPool[h % skinPool.length];
        const mutator = this.DAILY_MUTATORS[(h >>> 3) % this.DAILY_MUTATORS.length];
        const allies = allyPairs[(h >>> 6) % allyPairs.length];
        const foods = foodPairs[(h >>> 9) % foodPairs.length];
        const difficulty = ((h >>> 12) % 2 === 0) ? 'panic' : 'chill';
        const clearedToday = this.read().records.lastDailyDate === key;
        return { key, skinId, skin: this.SKINS[skinId], mutator, allies, foods, difficulty, clearedToday };
    },

    hasMutator(id, state = typeof S !== 'undefined' ? S : null) {
        if (!state || state._spin) return false;
        return state._dailyMutator === id || (Array.isArray(state._customMutators) && state._customMutators.includes(id));
    },

    activeMutators(state = typeof S !== 'undefined' ? S : null) {
        if (!state || state._spin) return [];
        const ids = new Set();
        if (state._dailyMutator) ids.add(state._dailyMutator);
        if (Array.isArray(state._customMutators)) state._customMutators.forEach(m => ids.add(m));
        return this.DAILY_MUTATORS.filter(m => ids.has(m.id));
    },

    _customDraft: { mutators: ['glass_plunger', 'hyper_tempo'], difficulty: 'chill' },

    toggleCustomMutator(id) {
        const list = this._customDraft.mutators;
        const idx = list.indexOf(id);
        if (idx >= 0) list.splice(idx, 1); else list.push(id);
        SFX.play?.('click');
        this.openVault('records');
    },

    setCustomDiff(diff) {
        this._customDraft.difficulty = diff === 'panic' ? 'panic' : 'chill';
        SFX.play?.('click');
        this.openVault('records');
    },

    startCustomSandbox() {
        const chosen = this._customDraft.mutators.filter(id => this.DAILY_MUTATORS.some(m => m.id === id));
        if (!chosen.length) return false;
        document.getElementById('game-popover')?.hidePopover?.();
        document.getElementById('pq-homecoming')?.close?.();
        const d = this.read();
        S = newState();
        window.S = S;
        const throneMeta = readThroneMeta();
        S._throneLevels = throneMeta.levels;
        S.difficulty = this._customDraft.difficulty === 'panic' ? 'panic' : 'chill';
        Legacy.begin(throneMeta);
        S.trial = 0;
        S.foods = ['Taco', 'Salad'];
        S.lifestyles = [0, 3];
        const compIds = [];
        if (this.isUnlocked('companion', 'iron_boar', d) && COMPANIONS.iron_boar) compIds.push('iron_boar');
        if (this.isUnlocked('companion', 'plague_crow', d) && COMPANIONS.plague_crow) compIds.push('plague_crow');
        ['star_fox', 'moss_rabbit'].forEach(id => { if (compIds.length < 2 && COMPANIONS[id]) compIds.push(id); });
        S.companions = compIds.slice(0, 2).map(id => COMPANIONS[id]).filter(Boolean);
        S._partyChosen = true;
        S.heroClass = 'Sandbox Veteran';
        S._customMutators = chosen.slice();
        const bonusPct = chosen.length * 25;
        S.dietaryArchetype = {
            name: `🧪 Sandbox (${chosen.length} Mutator${chosen.length === 1 ? '' : 's'})`,
            tag: `+${bonusPct}% XP`,
            desc: chosen.map(id => this.DAILY_MUTATORS.find(m => m.id === id)?.name).filter(Boolean).join(' + ')
        };
        S._weaponChoices = Journey.weapons('Veteran', S.dietaryArchetype);
        const w = S._weaponChoices[0];
        S.weapon = w.id;
        const foodCards = S.foods.flatMap(f => FOOD_CARDS[f] || []);
        const partyCards = S.companions.map(comp => comp.starterCard).filter(Boolean);
        S.deck = [...w.cards, ...foodCards, ...partyCards].filter(cid => !!CARDS[cid]).map(cid => mkInst(cid));
        G.shuffle(S.deck);
        S.lifestyles.forEach(l => EVENTS[l]?.apply?.(S));
        if (chosen.includes('hyper_tempo')) S.maxDraw = (S.maxDraw || 4) + 1;
        if (chosen.includes('monarchs_tax')) {
            S.atp = (S.atp || 0) + 100;
            S._runPuzzleKey = true;
            const locked = this.lockedCharms(d);
            const charmPool = Object.keys(RUN_CHARMS || {}).filter(id => !locked.has(id));
            if (charmPool.length) S.charms = [charmPool[Math.floor(Math.random() * charmPool.length)]];
        }
        G.applyHeroWeaponArt();
        G.showMap();
        SFX.play?.('click');
        return true;
    },

    startDailyContract() {
        document.getElementById('game-popover')?.hidePopover?.();
        document.getElementById('pq-homecoming')?.close?.();
        const c = this.todayContract();
        S = newState();
        window.S = S;
        const throneMeta = readThroneMeta();
        S._throneLevels = throneMeta.levels;
        S.difficulty = c.difficulty;
        Legacy.begin(throneMeta);
        S.trial = 0;
        S.foods = c.foods.slice();
        S.lifestyles = [0, 3];
        S.companions = c.allies.map(id => COMPANIONS[id]).filter(Boolean);
        S._partyChosen = true;
        S.heroClass = 'Daily Contractor';
        S.dietaryArchetype = { name: `📅 ${c.mutator.name}`, tag: 'DAILY CONTRACT', desc: c.mutator.desc };
        S._dailyContract = c.key;
        S._dailyMutator = c.mutator.id;
        S._dailySkinOverride = c.skinId;
        S._weaponChoices = Journey.weapons('Veteran', S.dietaryArchetype);
        const w = S._weaponChoices[0];
        S.weapon = w.id;
        const foodCards = S.foods.flatMap(f => FOOD_CARDS[f] || []);
        const partyCards = S.companions.map(comp => comp.starterCard).filter(Boolean);
        S.deck = [...w.cards, ...foodCards, ...partyCards].filter(cid => !!CARDS[cid]).map(cid => mkInst(cid));
        G.shuffle(S.deck);
        S.lifestyles.forEach(l => EVENTS[l]?.apply?.(S));
        if (c.mutator.id === 'hyper_tempo') S.maxDraw = (S.maxDraw || 4) + 1;
        if (c.mutator.id === 'monarchs_tax') {
            S.atp = (S.atp || 0) + 100;
            S._runPuzzleKey = true;
            const locked = this.lockedCharms();
            const charmPool = Object.keys(RUN_CHARMS || {}).filter(id => !locked.has(id));
            if (charmPool.length) S.charms = [charmPool[Math.abs(c.key.charCodeAt(c.key.length - 1)) % charmPool.length]];
        }
        G.applyHeroWeaponArt();
        G.showMap();
        SFX.play?.('click');
        return true;
    },

    write(data) {
        try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data)); } catch {}
        return data;
    },

    isUnlocked(kind, target, data = this.read()) {
        if (kind === 'skin' && target === 'veteran') return true;
        const item = this.UNLOCKS.find(u => u.kind === kind && u.target === target);
        if (!item) return true;
        if (item.easter) {
            return !!data.easterFound || (data.puzzlesCleared?.length || 0) >= (item.reqPuzzles || 3) || data.xp >= item.reqXp;
        }
        return data.xp >= item.reqXp || data.wins >= item.reqWins;
    },

    unlockEasterEgg() {
        const d = this.read();
        if (d.easterFound) return false;
        d.easterFound = true;
        this.write(d);
        this.syncTitleButton();
        SFX.victoryFanfare?.('S+');
        G.popShow('🎀 Secret Easter Egg Unlocked!',
            `<div class="pg-trials-banner" style="border-color:#ff9ee0;background:linear-gradient(135deg,rgba(56,18,62,.95),rgba(20,16,38,.95))">` +
            `You unearthed the forbidden <b>Storybook Kitten (Classic 2026)</b> skin! Equip it anytime in the <b>Veteran’s Vault</b> for <b>+2 Max HP, +2 Turn-1 Block &amp; +20% Bonus ATP</b>!</div>`,
            null, 'Nice!');
        return true;
    },

    unlockedCards(data = this.read()) {
        return this.UNLOCKS.filter(u => u.kind === 'card' && this.isUnlocked('card', u.target, data)).map(u => u.target);
    },

    lockedCards(data = this.read()) {
        return new Set(this.UNLOCKS.filter(u => u.kind === 'card' && !this.isUnlocked('card', u.target, data)).map(u => u.target));
    },

    lockedCharms(data = this.read()) {
        return new Set(this.UNLOCKS.filter(u => u.kind === 'charm' && !this.isUnlocked('charm', u.target, data)).map(u => u.target));
    },

    activeSkin(data = this.read()) {
        if (typeof S !== 'undefined' && S?._dailySkinOverride && this.SKINS[S._dailySkinOverride]) {
            return this.SKINS[S._dailySkinOverride];
        }
        const id = this.isUnlocked('skin', data.skin, data) ? data.skin : 'veteran';
        return this.SKINS[id] || this.SKINS.veteran;
    },

    // Single source of truth for hero sprite sheet across Combat, Cutscenes, Replays, Countercall & Lineups
    heroSheet(weapon) {
        const skin = this.activeSkin();
        if (skin && skin.id !== 'veteran') return skin.sheet;
        return weapon?.visualSheet || skin?.sheet || 'assets/sprites/hero_cat_veteran_frames.webp';
    },

    equipSkin(skinId) {
        const d = this.read();
        if (!this.SKINS[skinId] || !this.isUnlocked('skin', skinId, d)) return false;
        d.skin = skinId;
        this.write(d);
        this.applySkinVisuals();
        this.syncHouseUI();
        SFX.play?.('click');
        return true;
    },

    useClassicCards(data = this.read()) {
        return !!data.classicCards && this.isUnlocked('skin', 'easter_storybook', data);
    },

    toggleClassicCards() {
        const d = this.read();
        if (!this.isUnlocked('skin', 'easter_storybook', d)) return false;
        d.classicCards = !d.classicCards;
        this.write(d);
        if (typeof Folio !== 'undefined') Folio.index = null;
        if (typeof G !== 'undefined' && S.screen === 'fight') G.renderHand?.();
        SFX.play?.('click');
        return true;
    },

    useClassicSquad(data = this.read()) {
        return !!data.classicSquad && this.isUnlocked('skin', 'easter_storybook', data);
    },

    toggleClassicSquad() {
        const d = this.read();
        if (!this.isUnlocked('skin', 'easter_storybook', d)) return false;
        d.classicSquad = !d.classicSquad;
        this.write(d);
        this.applySkinVisuals();
        SFX.play?.('click');
        return true;
    },

    toggleLimitStyle(target = 'veteran_overkill') {
        const d = this.read();
        if (!this.isUnlocked('limit', target, d)) return false;
        d.limitStyle = d.limitStyle === target ? 'paw_slam' : target;
        this.write(d);
        SFX.play?.('click');
        return true;
    },

    awardXp(amount, reason = '', opts = {}) {
        const before = this.read();
        const prevUnlocked = new Set(this.UNLOCKS.filter(u => this.isUnlocked(u.kind, u.target, before)).map(u => u.id));
        const next = { ...before, xp: before.xp + Math.max(0, Math.round(amount || 0)) };
        if (opts.win) next.wins++;
        if (opts.boss && !next.bossKills.includes(opts.boss)) next.bossKills = [...next.bossKills, opts.boss];
        if (Number.isInteger(opts.puzzle) && !next.puzzlesCleared.includes(opts.puzzle)) {
            next.puzzlesCleared = [...next.puzzlesCleared, opts.puzzle];
        }
        this.write(next);
        const newly = this.UNLOCKS.filter(u => !prevUnlocked.has(u.id) && this.isUnlocked(u.kind, u.target, next));
        return { xpGained: amount, totalXp: next.xp, newly, reason };
    },

    // Apply equipped skin (or badass weapon sheet on default veteran) to House, Corridor, Combat & Portrait!
    applySkinVisuals(weapon) {
        const skin = this.activeSkin();
        const activeWeapon = weapon || (typeof S !== 'undefined' ? (S._weaponChoices || []).find(w => w.id === S.weapon) : null);
        const sheet = this.heroSheet(activeWeapon);
        const url = `url('${sheet}')`;
        const hsPlayer = document.getElementById('hs-player');
        if (hsPlayer) hsPlayer.style.backgroundImage = `url('${skin.sheet}')`;
        ['hero-fight-sprite', 'hero-sprite'].forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            el.style.setProperty('--hero-sheet-image', url);
            el.style.setProperty('--hero-weapon-glow', skin.id !== 'veteran' ? skin.glow : (activeWeapon?.visualGlow || skin.glow));
            el.dataset.heroSkin = skin.id;
        });
        if (typeof FIGHT_BOX_ART !== 'undefined' && FIGHT_BOX_ART.hero) {
            FIGHT_BOX_ART.hero.art = skin.portrait;
        }
        document.documentElement.classList.toggle('pg-classic-squad', this.useClassicSquad());
    },

    // Combat Hooks for Gameplay-Altering Skins & Unlockable Charms / Companions
    onFightStart() {
        if (S._spin) return;
        const skin = this.activeSkin();
        S._activeSkinId = skin.id;
        S._canteenTriggered = false;
        S._alchSkillRefunded = false;
        S._corsairCritReady = false;
        S._boarVulnReady = false;
        S._crowDrawReady = false;

        if (!S._skinRunApplied) {
            S._skinRunApplied = true;
            if (skin.id === 'alchemist') { S.hero.int = (S.hero.int || 0) + 2; }
            if (skin.id === 'corsair') { S.hero.maxHp = Math.max(8, S.hero.maxHp - 2); S.hero.hp = Math.min(S.hero.hp, S.hero.maxHp); }
            if (skin.id === 'easter_storybook') { S.hero.maxHp += 2; S.hero.hp += 2; }
            if (S.dietaryArchetype?.tag === 'IRON GRIT') {
                S.hero.str = (S.hero.str || 0) + 1;
            }
            if (S.dietaryArchetype?.tag === 'TOXIC TEMPO') {
                S.hero.int = (S.hero.int || 0) + 1;
            }
        }
        if (skin.id === 'easter_storybook') {
            S.block += 2;
            G.addLog('🎀 Storybook Kitten (Easter Egg): +2 opening Block & +20% ATP!', 'heal');
        }
        if (S.dietaryArchetype?.tag === 'IRON GRIT') {
            S.block += 4;
            G.addLog('🔥 Smokehouse Brawler: +4 opening Block!', 'blk');
        }
        if (S.dietaryArchetype?.tag === 'TOXIC TEMPO') {
            S.energy = (S.energy || 0) + 1;
            G.addLog('☣️ Moonshine Alchemist: +1 Turn-1 Energy!', 'heal');
        }
        if (skin.id === 'ronin') {
            S.block += 3;
            G.addLog('⛩ Iron Ronin Skin: +3 opening Block & attacks pierce 3 Armor.', 'sys');
        }
        if (skin.id === 'corsair') {
            S.energy = (S.energy || 0) + 1;
            G.addLog('☠ Void Corsair Skin: +1 Turn-1 Energy & +5 bonus damage on 1st Attack.', 'sys');
        }
        if (S._skullPlungerNextLimit) {
            S._skullPlungerNextLimit = false;
            S.pounceCharge = Math.min(4, (S.pounceCharge || 0) + 1);
            G.addLog('🪠 Grim Plunger: +1 starting Limit charge!', 'sys');
        }
        // New Unlockable Companion Start-of-Fight Passives (skip if KO'd!)
        const isKo = (id) => typeof PartySurvival !== 'undefined' && PartySurvival.isKo(id);
        if ((S.companions || []).some(c => c.id === 'iron_boar') && !isKo('iron_boar')) {
            S.block += 3;
            S.hero.buffs.strength = (S.hero.buffs.strength || 0) + 1;
            G.addLog('🐗 Grit (Gutter Brawler): +3 opening Block & +1 Strength!', 'sys');
        }
        if ((S.companions || []).some(c => c.id === 'plague_crow') && !isKo('plague_crow') && S.enemy) {
            S.enemy.buffs.poison = Math.min(12, (S.enemy.buffs.poison || 0) + 2);
            G.addLog('🐦‍⬛ Vex (Plague Alchemist): Inflicts 2 opening Poison!', 'sys');
        }
        if ((S.companions || []).some(c => c.id === 'sewer_croc') && !isKo('sewer_croc')) {
            S.block += 4;
            G.addLog('🐊 Tank (Sewer Sapper): +4 opening Sapper Block!', 'sys');
        }
        if ((S.companions || []).some(c => c.id === 'phantom_moth') && !isKo('phantom_moth') && S.enemy) {
            S.enemy.buffs.poison = Math.min(12, (S.enemy.buffs.poison || 0) + 1);
            S.enemy.buffs.weak = (S.enemy.buffs.weak || 0) + 1;
            G.addLog('🦋 Nyx (Phantom Moth): Inflicts +1 Poison & +1 Weak from the shadows!', 'sys');
        }
        // Daily / Custom Sandbox Mutator Fight Hooks
        if (this.hasMutator('glass_plunger')) {
            if (!S._dailyGlassHpApplied) {
                S._dailyGlassHpApplied = true;
                S.hero.maxHp = Math.max(10, S.hero.maxHp - 4);
                S.hero.hp = Math.min(S.hero.hp, S.hero.maxHp);
            }
            S.hero.buffs.strength = (S.hero.buffs.strength || 0) + 3;
            S.energy = (S.energy || 0) + 1;
            G.addLog('🩸 Glass Plunger Mutator: +3 STR & +1 Turn-1 Energy (−4 Max HP)!', 'sys');
        }
        if (this.hasMutator('iron_counter') && S.enemy) {
            S.enemy.block = (S.enemy.block || 0) + 6;
            G.addLog('🛡 Iron Counter Mutator: Enemy +6 Block · Parries heal +3 HP & +1 Limit!', 'sys');
        }
        if (this.hasMutator('hyper_tempo') && S.enemy) {
            const extra = Math.round(S.enemy.maxHp * 0.25);
            S.enemy.maxHp += extra;
            S.enemy.hp += extra;
            G.addLog('⚡ Hyper Tempo Mutator: +1 Draw & 0-cost cards +2 Block (Enemy +25% HP)!', 'sys');
        }
    },

    onTurnStart() {
        if (S._spin) return;
        const isKo = (id) => typeof PartySurvival !== 'undefined' && PartySurvival.isKo(id);
        S._alchSkillRefunded = false;
        S._corsairCritReady = S._activeSkinId === 'corsair';
        S._boarVulnReady = (S.companions || []).some(c => c.id === 'iron_boar') && !isKo('iron_boar');
        S._crowDrawReady = (S.companions || []).some(c => c.id === 'plague_crow') && !isKo('plague_crow');
        S._crocStripReady = (S.companions || []).some(c => c.id === 'sewer_croc') && !isKo('sewer_croc');
        S._mothVenomReady = (S.companions || []).some(c => c.id === 'phantom_moth') && !isKo('phantom_moth');
        if (this.hasMutator('scoville_overdrive') && S.turn > 1) {
            S.stress = Math.min(15, Math.round(((S.stress || 0) + 0.5) * 10) / 10);
        }
    },

    onAfterCard(card, ctx = Folio.live()) {
        const st = ctx.S;
        if (st._spin) return;
        if (this.hasMutator('hyper_tempo', st) && Number(card.cost) === 0) {
            st.block = (st.block || 0) + 2;
            if (!ctx.preview) ctx.G.addLog('⚡ Hyper Tempo Mutator: 0-cost card granted +2 Block!', 'blk');
        }
        // Wasteland Alchemist: 1st Skill/turn refunds +1 Energy
        if (st._activeSkinId === 'alchemist' && !st._alchSkillRefunded && card.type === 'skill') {
            st._alchSkillRefunded = true;
            st.energy += 1;
            if (!ctx.preview) ctx.G.addLog('🧪 Wasteland Alchemist: +1 Energy refunded!', 'heal');
        }
        // Grit Gear: 1st Attack/turn applies 1 Vulnerable
        if (st._boarVulnReady && card.type === 'attack' && st.enemy?.hp > 0) {
            st._boarVulnReady = false;
            st.enemy.buffs.vuln = (st.enemy.buffs.vuln || 0) + 1;
            if (!ctx.preview) {
                ctx.G.addLog('🐗 Grit’s Spiked Knuckles: +1 Vulnerable!', 'sys');
                G.pulsePartyCompanion?.('iron_boar');
            }
        }
        // Vex Gear: 1st Poison/Debuff card draws 1
        if (st._crowDrawReady && ['poison3', 'weak2', 'vuln2', 'glass_dart', 'plague_flask', 'volatile_brew', 'vibe_scan', 'toxic_miasma', 'moth_veil'].includes(card.sp)) {
            st._crowDrawReady = false;
            ctx.G.drawCards(1);
            if (!ctx.preview) {
                ctx.G.addLog('🐦‍⬛ Vex’s Venom Censer: Draw 1 card!', 'sys');
                G.pulsePartyCompanion?.('plague_crow');
            }
        }
        // Tank Gear: 1st Attack/turn strips 4 Enemy Block
        if (st._crocStripReady && card.type === 'attack' && st.enemy?.hp > 0) {
            st._crocStripReady = false;
            if (st.enemy.block > 0) {
                const strip = Math.min(4, st.enemy.block);
                st.enemy.block -= strip;
                if (!ctx.preview) {
                    ctx.G.addLog(`🐊 Tank’s Sewer Clamp: Stripped ${strip} Enemy Block!`, 'sys');
                    G.pulsePartyCompanion?.('sewer_croc');
                }
            }
        }
        // Nyx Gear: 1st Attack vs Poisoned enemy deals +3 Bonus DMG
        if (st._mothVenomReady && card.type === 'attack' && st.enemy?.hp > 0 && (st.enemy.buffs?.poison || 0) > 0) {
            st._mothVenomReady = false;
            ctx.G.dealDmg(3, { ...card, name: 'Nyx Venom Blade' });
            if (!ctx.preview) {
                ctx.G.addLog('🦋 Nyx’s Twin Bleach Daggers: +3 Bonus DMG vs Poisoned foe!', 'dmg');
                G.pulsePartyCompanion?.('phantom_moth');
            }
        }
    },

    // Check Moonshine Canteen charm when hero HP drops <= 50%
    checkLowHpCharm() {
        if (S._spin || S._canteenTriggered || !S.charms?.includes('flask_of_fury')) return;
        if (S.hero && S.hero.hp > 0 && S.hero.hp <= S.hero.maxHp * 0.5) {
            S._canteenTriggered = true;
            S.hero.buffs.strength = (S.hero.buffs.strength || 0) + 3;
            S.block += 10;
            G.addLog('🥃 Moonshine Canteen triggered! +3 STR & +10 Block!', 'heal');
            G.spawnFloatingText?.('hero-box', '🥃 +3 STR · +10 BLK', 'ft-heal');
        }
    },

    // ── 2-KEY ROYAL THRONE GATE (Harder path to The Mega Cat!) ──
    KEY_NODES: ['n6', 'n14', 'n11', 'n10'],
    throneKeys(state = S) {
        const cleared = state?.mapCleared || [];
        let keys = 0;
        this.KEY_NODES.forEach(id => { if (cleared.includes(id)) keys++; });
        if (typeof Legacy !== 'undefined' && Array.isArray(Legacy.foes)) {
            Legacy.foes.forEach(f => { if (cleared.includes(f.line)) keys++; });
        }
        if (state?._runPuzzleKey) keys++;
        return keys;
    },

    bossUnlocked(state = S) {
        return this.throneKeys(state) >= 2;
    },

    // Decorate Map Header & Boss Node with Keys, Puzzle Shrine & Vault!
    decorateMap() {
        const keys = this.throneKeys();
        const unlocked = keys >= 2;
        const status = document.getElementById('map-status');
        if (status && !status.querySelector('.pg-map-keys')) {
            const muts = this.activeMutators();
            const dailyChip = muts.length
                ? (S._customMutators?.length
                    ? ` &nbsp;·&nbsp; <span class="pg-map-daily" title="${muts.map(m => m.em + ' ' + m.name + ': ' + m.desc).join(' | ')}">🧪 ${muts.map(m => m.em).join('')} Sandbox (+${muts.length * 25}% XP)</span>`
                    : ` &nbsp;·&nbsp; <span class="pg-map-daily" title="${muts[0].desc}">📅 ${muts[0].em} ${muts[0].name}</span>`)
                : '';
            status.insertAdjacentHTML('beforeend',
                ` &nbsp;·&nbsp; <button type="button" class="pg-map-keys pg-map-keys-btn" onclick="Progression.openKeyTracker()" style="color:${unlocked ? '#8cf8be' : '#ff9da6'}" title="Click to inspect all Throne Key sources for unsealing The Mega Cat!">🔑 Keys ${Math.min(keys, 2)}/2</button>${dailyChip}`);
        }
        const bossNode = document.getElementById('mnode-n9');
        if (bossNode) {
            bossNode.querySelector('.pg-boss-lock')?.remove();
            const badge = document.createElement('span');
            badge.className = 'pg-boss-lock' + (unlocked ? ' open' : '');
            badge.textContent = unlocked ? '🔓 UNSEALED' : `🔐 ${keys}/2 KEYS`;
            bossNode.append(badge);
            if (!unlocked) {
                bossNode.title = `Mega Cat Sealed (${keys}/2 Throne Keys). Click Keys ${keys}/2 or clear Elites, Koi Palace, Steam Court, Ninth Stall, or Map Tactical Trials!`;
            }
        }
        const tools = document.querySelector('#s-map .route-tools');
        if (tools) {
            let trialsBtn = document.getElementById('map-trials-btn');
            if (!trialsBtn) {
                trialsBtn = document.createElement('button');
                trialsBtn.type = 'button';
                trialsBtn.id = 'map-trials-btn';
                trialsBtn.className = 'map-bestiary';
                trialsBtn.onclick = () => this.openMapTrials();
                tools.prepend(trialsBtn);
            }
            const clearedCount = this.read().puzzlesCleared.length;
            const totalTrials = this.allPuzzles().length || 23;
            trialsBtn.textContent = `🧩 Trials (${clearedCount}/${totalTrials})${S._runPuzzleKey ? ' ✓' : ' +KEY'}`;
            trialsBtn.title = 'Play tactical one-turn puzzles during your run for +35 ATP, +1 Throne Key, Card Upgrade & Veteran XP!';

            let vaultBtn = document.getElementById('map-vault-btn');
            if (!vaultBtn) {
                vaultBtn = document.createElement('button');
                vaultBtn.type = 'button';
                vaultBtn.id = 'map-vault-btn';
                vaultBtn.className = 'map-bestiary';
                vaultBtn.onclick = () => this.openVault();
                tools.append(vaultBtn);
            }
            vaultBtn.textContent = `🏆 Vault (${this.read().xp} XP)`;
        }
    },

    syncFightHud() {
        const hud = document.querySelector('#s-fight .f-hud');
        if (!hud) return;
        let gPill = hud.querySelector('.pg-gauntlet-hud');
        const activeMuts = this.activeMutators();
        if (S.screen === 'fight' && (S._gauntlet || activeMuts.length) && S.enemy && S.enemy.hp > 0) {
            if (!gPill) {
                gPill = document.createElement('span');
                gPill.className = 'pg-gauntlet-hud';
                const turnEl = document.getElementById('hud-turn');
                if (turnEl) turnEl.before(gPill); else hud.prepend(gPill);
            }
            if (S._gauntlet) {
                gPill.classList.remove('is-daily');
                gPill.textContent = `☠️ GAUNTLET · WAVE ${S._gauntlet.wave + 1}/3`;
                gPill.title = '3-Boss Endgame Gauntlet: Cat Ninja → Goldie the Unflushable → The Mega Cat (+1 🧪 Gut Potion between waves, +150 XP & +3 Royal Seals on clear!)';
            } else if (S._customMutators?.length) {
                gPill.classList.add('is-daily');
                gPill.textContent = `🧪 SANDBOX · ${activeMuts.map(m => m.em).join('')} (+${activeMuts.length * 25}% XP)`;
                gPill.title = activeMuts.map(m => `${m.em} ${m.name}: ${m.desc}`).join('\n');
            } else {
                const mut = activeMuts[0];
                gPill.classList.add('is-daily');
                gPill.textContent = `📅 DAILY · ${mut ? mut.em + ' ' + mut.name : 'CONTRACT'}`;
                gPill.title = mut ? `Daily Veteran Contract (${S._dailyContract}): ${mut.desc}` : 'Daily Veteran Contract';
            }
        } else {
            gPill?.remove();
        }
        let pill = hud.querySelector('.pg-skin-hud');
        if (S.screen !== 'fight' || S._spin || S._finished || !S.enemy || S.enemy.hp <= 0) {
            pill?.remove();
            return;
        }
        const id = S._activeSkinId || this.activeSkin().id;
        if (id === 'veteran') { pill?.remove(); return; }
        if (!pill) {
            pill = document.createElement('span');
            pill.className = 'pg-skin-hud';
            const rankEl = hud.querySelector('.th-live-rank') || document.getElementById('hud-turn');
            if (rankEl) rankEl.after(pill); else hud.append(pill);
        }
        let label = '', ink = '#ff9c54', spent = false, tip = '';
        if (id === 'ronin') {
            label = '⛩ RONIN · PIERCE 3'; ink = '#ff6860';
            tip = 'Iron Ronin Shogun: +3 opening Block every fight & all Attacks pierce 3 Enemy Block.';
        } else if (id === 'alchemist') {
            spent = !!S._alchSkillRefunded;
            label = spent ? '🧪 ALCH · +1⚡ USED' : '🧪 ALCH · SKILL +1⚡';
            ink = '#78ff62';
            tip = 'Wasteland Alchemist: +2 INT, +3 Spice/Poison dmg & 1st Skill each turn refunds +1 Energy.';
        } else if (id === 'corsair') {
            spent = !S._corsairCritReady;
            label = spent ? '☠ CORSAIR · CRIT USED' : '☠ CORSAIR · +5 CRIT';
            ink = '#b872ff';
            tip = 'Void Corsair: +1 Turn-1 Energy & 1st Attack each turn deals +5 bonus Crit damage.';
        } else if (id === 'easter_storybook') {
            label = '🎀 CLASSIC · +20% ATP';
            ink = '#ff9ee0';
            tip = 'Secret Easter Egg Skin (Storybook Kitten): +2 Max HP, +2 Turn-1 Block & +20% Bonus ATP every win!';
        }
        pill.style.setProperty('--pg-ink', ink);
        pill.classList.toggle('spent', spent);
        pill.textContent = label;
        pill.title = tip;
    },

    openKeyTracker() {
        const cleared = S.mapCleared || [];
        const keys = this.throneKeys();
        const sources = [
            { name: '✦ Gurgleworks Elite (Floor 3)', done: cleared.includes('n6') },
            { name: '🐟 Koi Palace — Goldie the Unflushable', done: cleared.includes('n14') },
            { name: '♨️ Steam Court — Optional Duel Rival', done: cleared.includes('n11') },
            { name: '◉ Ninth Stall — The Hush', done: cleared.includes('n10') },
            { name: '🧩 Dungeon Tactical Trials (Map Puzzle)', done: !!S._runPuzzleKey }
        ];
        const rows = sources.map(s =>
            `<div class="pg-key-row${s.done ? ' done' : ''}"><span>${s.name}</span><b>${s.done ? '✓ KEY EARNED' : '○ +1 KEY'}</b></div>`
        ).join('');
        G.popShow(`🔑 Royal Throne Keys · ${Math.min(keys, 2)} / 2`,
            `<section class="pg-keys-modal">` +
            `<p style="margin:0;color:#dfd4be;font-size:.86rem">${keys >= 2 ? 'The Royal Throne is <b>UNSEALED</b>! Advance to Floor 4 to challenge The Mega Cat.' : 'Earn any <b>2 Throne Keys</b> from major encounters or Map Tactical Trials to break the seal on The Mega Cat’s throne!'}</p>` +
            rows +
            (!S._runPuzzleKey ? `<button type="button" class="pg-btn" onclick="Progression.openMapTrials()">🧩 Enter Map Tactical Trials (+1 Key) →</button>` : '') +
            `</section>`, null, 'Back to Map');
    },

    // ── IN-RUN TACTICAL PUZZLE SHRINE (Embedded inside Map Exploration!) ──
    allPuzzles() {
        const list = [];
        if (typeof Spin !== 'undefined' && Array.isArray(Spin.jobs)) {
            Spin.jobs.forEach((j, idx) => list.push({ id: idx, series: 'Laundry Night', title: j.title, foe: j.foe, brief: j.brief }));
        }
        if (typeof Encore !== 'undefined' && Array.isArray(Encore.acts)) {
            Encore.acts.forEach((j, idx) => list.push({ id: 3 + idx, series: 'Grand Finale', title: j.title, foe: j.foe, brief: j.brief }));
        }
        if (typeof Overture !== 'undefined' && Array.isArray(Overture.shows)) {
            Overture.shows.forEach((j, idx) => list.push({ id: Overture.first + idx, series: 'Double Feature', title: j.title, foe: j.foe, brief: j.brief }));
        }
        return list;
    },

    openMapTrials() {
        const data = this.read();
        const clearedSet = new Set(data.puzzlesCleared);
        const list = this.allPuzzles();
        const runLootClaimed = !!S._runPuzzleKey;
        const rows = list.map(p => {
            const done = clearedSet.has(p.id);
            return `<article class="pg-trial-item${done ? ' cleared' : ''}">` +
                `<header><span>${p.series}</span><span>${done ? '✓ CLEARED' : '+40 XP · +1 SEAL'}</span></header>` +
                `<strong>${p.title} · vs ${p.foe}</strong>` +
                `<small>${p.brief}</small>` +
                `<button type="button" class="pg-btn" onclick="Progression.launchMapPuzzle(${p.id})">${done ? 'Replay Trial' : 'Enter Trial →'}</button>` +
                `</article>`;
        }).join('');
        G.popShow('🧩 Dungeon Tactical Trials',
            `<section class="pg-trials-modal">` +
            `<div class="pg-trials-banner">` +
            (runLootClaimed
                ? `<b>Run Trial Bounty Claimed!</b> You already earned this run’s <b>+1 Throne Key</b>, <b>+35 ATP</b> &amp; Card Polish. Clear any remaining unsolved puzzles for permanent <b>+40 Veteran XP</b> &amp; <b>+1 Royal Seal</b> each!`
                : `Solve any 1-turn tactical puzzle right from the dungeon map without losing your run! Winning awards <b>+1 Throne Key</b> (unseals Mega Cat), <b>+35 ATP</b>, a free <b>Card Polish ★</b>, plus permanent <b>+40 Veteran XP</b> &amp; <b>+1 Royal Seal</b>!`) +
            `</div><div class="pg-trial-grid">${rows}</div></section>`, null, 'Back to Map');
    },

    async launchMapPuzzle(index) {
        if (typeof Spin === 'undefined') return false;
        document.getElementById('game-popover')?.hidePopover?.();
        this._savedRun = S;
        this._activeMapPuzzle = index;
        Spin.open(index);
        await Spin.start(index);
        return !!S._spin;
    },

    restoreMapAfterPuzzle(won) {
        if (!this._savedRun) return false;
        const puzzleIdx = this._activeMapPuzzle;
        const saved = this._savedRun;
        this._savedRun = null;
        this._activeMapPuzzle = null;

        // Clean up spin fight UI & restore exact active campaign state!
        if (typeof Spin !== 'undefined') {
            Spin.panel?.close?.();
            const btn = document.getElementById('btn-flush');
            if (btn && Spin.flushLabel) { btn.textContent = Spin.flushLabel; btn.title = Spin.flushTitle || ''; }
        }
        document.getElementById('s-fight')?.classList.remove('wash-attempt');
        Dojo?.stopActor?.();
        Director?.hideCard?.();
        if (typeof Director !== 'undefined') Director.queueList = [];

        S = saved;
        window.S = S;
        G.showMap();
        this.applySkinVisuals();

        if (won && Number.isInteger(puzzleIdx)) {
            const firstClear = !this.read().puzzlesCleared.includes(puzzleIdx);
            const msgs = [];
            if (!S._runPuzzleKey) {
                S._runPuzzleKey = true;
                S.atp = (S.atp || 0) + 35;
                msgs.push('🔑 +1 Throne Key', '💰 +35 ATP');
                const unupgraded = [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])].find(c => !c.upgraded);
                if (unupgraded) {
                    unupgraded.upgraded = true;
                    msgs.push(`★ Polished ${CARDS[unupgraded.cid]?.name || 'Card'}`);
                }
            }
            if (firstClear) {
                G.earnRoyalSeals?.(1);
                S._royalSealsEarned = (S._royalSealsEarned || 0) + 1;
                const award = this.awardXp(40, 'Tactical Trial cleared', { puzzle: puzzleIdx });
                msgs.push('👑 +1 Royal Seal', '⭐ +40 Veteran XP');
                if (award.newly.length) msgs.push(`🎉 UNLOCKED: ${award.newly.map(u => u.name).join(', ')}`);
            } else {
                this.awardXp(10, 'Trial practice');
                msgs.push('⭐ +10 Veteran XP');
            }
            G.buildMap();
            SFX.victoryFanfare?.('S');
            G.popShow('🧩 Tactical Trial Conquered!',
                `<div class="pg-trials-banner"><b>Victory!</b> Your run continues with fresh rewards:<br><br><b>${msgs.join(' &nbsp;·&nbsp; ')}</b></div>`,
                null, 'Continue Run');
        }
        return true;
    },

    // ── UNLOCKABLE STARTING HOUSE WINGS & SKIN SELECTOR ──
    syncHouseUI() {
        const bar = document.querySelector('#s-house .room-quick-bar');
        if (!bar) return;
        const data = this.read();
        ['basement', 'rooftop'].forEach(wId => {
            const wing = this.WINGS[wId];
            const unlocked = this.isUnlocked('wing', wId, data);
            let btn = document.getElementById(`pg-wing-${wId}`);
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = `pg-wing-${wId}`;
                btn.className = 'rq-btn pg-wing-btn';
                bar.append(btn);
            }
            btn.classList.toggle('locked', !unlocked);
            btn.textContent = unlocked ? `${wing.em} ${wing.name.split(' ')[1]}` : `🔒 ${wing.name.split(' ')[1]}`;
            btn.title = unlocked ? `${wing.name}: ${wing.desc}` : `Locked — Unlock at ${wing.reqLabel} in the Vault!`;
            btn.onclick = () => unlocked ? this.openHouseWing(wId) : this.openVault('wings');
        });

        let skinBtn = document.getElementById('pg-house-skin-btn');
        if (!skinBtn) {
            skinBtn = document.createElement('button');
            skinBtn.type = 'button';
            skinBtn.id = 'pg-house-skin-btn';
            skinBtn.className = 'rq-btn pg-skin-btn';
            skinBtn.onclick = () => this.openVault('skins');
            bar.append(skinBtn);
        }
        const skin = this.activeSkin(data);
        skinBtn.textContent = `🎭 ${skin.name.split(' ')[0]}`;
        skinBtn.title = `Active Hero Skin: ${skin.name} — ${skin.perk}. Click to open Vault & swap skins!`;

        let contractBtn = document.getElementById('pg-house-contracts-btn');
        if (!contractBtn) {
            contractBtn = document.createElement('button');
            contractBtn.type = 'button';
            contractBtn.id = 'pg-house-contracts-btn';
            contractBtn.className = 'rq-btn pg-skin-btn';
            contractBtn.onclick = () => this.openVault('records');
            bar.append(contractBtn);
        }
        const daily = this.todayContract();
        contractBtn.textContent = daily.clearedToday ? '☠️ Contracts' : '📅 Contracts';
        contractBtn.title = 'In-game Run Contracts: Daily Veteran Contract, 3-Boss Gauntlet & Custom Mutator Sandbox!';
        if (typeof AscensionLadder !== 'undefined') AscensionLadder.syncHouseButton();
        if (typeof ArmoryWing !== 'undefined') ArmoryWing.syncHouseButton();
        if (typeof TrophyHall !== 'undefined') TrophyHall.syncHouseButton();
        if (typeof CoopHotseat !== 'undefined') {
            let b = document.getElementById('pg-house-coop-btn');
            if (!b) {
                b = document.createElement('button');
                b.type = 'button'; b.id = 'pg-house-coop-btn'; b.className = 'rq-btn pg-skin-btn';
                b.onclick = () => CoopHotseat.openModal();
                bar.append(b);
            }
            b.textContent = CoopHotseat.enabled ? '🤝 2P ON' : '🤝 2P Co-Op';
        }
        if (typeof ModSandbox !== 'undefined') {
            let m = document.getElementById('pg-house-mod-btn');
            if (!m) {
                m = document.createElement('button');
                m.type = 'button'; m.id = 'pg-house-mod-btn'; m.className = 'rq-btn pg-skin-btn';
                m.onclick = () => ModSandbox.openModal();
                bar.append(m);
            }
            m.textContent = '🧩 Mod Lab';
        }
        if (typeof WeeklySpire !== 'undefined') {
            let w = document.getElementById('pg-house-weekly-btn');
            if (!w) {
                w = document.createElement('button');
                w.type = 'button'; w.id = 'pg-house-weekly-btn'; w.className = 'rq-btn pg-skin-btn';
                w.onclick = () => WeeklySpire.openModal();
                bar.append(w);
            }
            w.textContent = '📅 Weekly';
        }
        if (typeof AffinityCodex !== 'undefined') {
            let l = document.getElementById('pg-house-lore-btn');
            if (!l) {
                l = document.createElement('button');
                l.type = 'button'; l.id = 'pg-house-lore-btn'; l.className = 'rq-btn pg-skin-btn';
                l.onclick = () => AffinityCodex.openModal('bonds');
                bar.append(l);
            }
            l.textContent = '📖 Lore';
        }
        if (typeof CommandHub !== 'undefined') CommandHub.syncHouseButton();
        if (typeof Constellation !== 'undefined') {
            let conBtn = document.getElementById('pg-house-constellation-btn');
            if (!conBtn) {
                conBtn = document.createElement('button');
                conBtn.type = 'button';
                conBtn.id = 'pg-house-constellation-btn';
                conBtn.className = 'rq-btn pg-skin-btn';
                conBtn.onclick = () => Constellation.openModal();
                bar.append(conBtn);
            }
            const left = Constellation.pointsLeft();
            conBtn.textContent = left > 0 ? `✨ Stars (${left})` : '✨ Stars';
            conBtn.title = '18-Node Hero Talent Constellation Star-Chart (1 Star per 100 Veteran XP · Free Respec)!';
        }
        if (typeof CompanionTrees !== 'undefined') {
            let ctBtn = document.getElementById('pg-house-trees-btn');
            if (!ctBtn) {
                ctBtn = document.createElement('button');
                ctBtn.type = 'button';
                ctBtn.id = 'pg-house-trees-btn';
                ctBtn.className = 'rq-btn pg-skin-btn';
                ctBtn.onclick = () => CompanionTrees.openModal();
                bar.append(ctBtn);
            }
            ctBtn.textContent = '🐾 Trees';
            ctBtn.title = 'Divergent Skill Trees for all 7/7 Companions!';
        }
        this.applySkinVisuals();
    },

    openHouseWing(wingId) {
        const wing = this.WINGS[wingId];
        if (!wing) return;
        const choices = wing.items.map((item, idx) => {
            const taken = item.kind === 'food'
                ? (S.foods || []).includes(item.food)
                : (S.lifestyles || []).includes(item.evIdx);
            const full = item.kind === 'food' ? (S.foods || []).length >= 2 : (S.lifestyles || []).length >= 2;
            const disabled = taken || full;
            const status = taken ? '✓ Sealed in loadout' : full ? 'Slot full (2/2)' : 'Click to add to starter build';
            return `<button type="button" class="pg-wing-choice" ${disabled ? 'disabled' : ''} onclick="Progression.pickWingItem('${wingId}',${idx})">` +
                `<strong>${item.em} ${item.kind === 'food' ? item.food : item.name}</strong>` +
                `<small>${item.desc}</small><em>${status}</em></button>`;
        }).join('');
        G.popShow(`${wing.em} ${wing.name}`,
            `<section class="pg-wing-modal"><p style="margin:0;color:#dfd4be;font-size:.86rem">${wing.desc}</p>` +
            `<div class="pg-wing-choices">${choices}</div></section>`, null, 'Close');
    },

    pickWingItem(wingId, idx) {
        const wing = this.WINGS[wingId];
        const item = wing?.items?.[idx];
        if (!item) return;
        if (item.kind === 'food') {
            if ((S.foods || []).length >= 2 || S.foods.includes(item.food)) return;
            S.foods.push(item.food);
        } else {
            if ((S.lifestyles || []).length >= 2 || S.lifestyles.includes(item.evIdx)) return;
            S.lifestyles.push(item.evIdx);
        }
        SFX.play?.('loot');
        G.updateHouseSidebar?.();
        this.openHouseWing(wingId);
    },

    // ── TITLE SCREEN VAULT BUTTON (Zero side-challenges on Title — everything lives inside the main run!) ──
    mountTitleButton() {
        const btns = document.querySelector('#s-title .t-btns');
        if (!btns || document.getElementById('btn-spire-vault')) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'btn-spire-vault';
        btn.className = 'btn-ghost';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.setAttribute('aria-controls', 'game-popover');
        btn.onclick = () => this.openVault('skins');
        const throneBtn = btns.querySelector('.throne-title-button');
        if (throneBtn) throneBtn.after(btn); else btns.append(btn);
        this.syncTitleButton();
    },

    syncTitleButton() {
        const btn = document.getElementById('btn-spire-vault');
        const d = this.read();
        if (btn) {
            const unlocked = this.UNLOCKS.filter(u => this.isUnlocked(u.kind, u.target, d)).length;
            btn.innerHTML = `🏆 VAULT &amp; SKINS <span>${unlocked}/${this.UNLOCKS.length} · ${d.xp} XP</span>`;
        }
    },

    // ── SPIRE UNLOCK VAULT & ARMORY MODAL ──
    openVault(tab = 'skins') {
        const d = this.read();
        const unlockedCount = this.UNLOCKS.filter(u => this.isUnlocked(u.kind, u.target, d)).length;
        const nextLocked = this.UNLOCKS.find(u => !this.isUnlocked(u.kind, u.target, d));
        const maxXp = 800;
        const pct = Math.min(100, Math.round((d.xp / maxXp) * 100));

        const renderSkins = () => {
            const skinCards = Object.values(this.SKINS).map(skin => {
                const ok = this.isUnlocked('skin', skin.id, d);
                const eq = d.skin === skin.id;
                const hidden = !!skin.easter && !ok;
                return `<article class="pg-card${skin.easter ? ' pg-easter' : ''}${ok ? '' : ' locked'}${eq ? ' equipped' : ''}">` +
                    `<div class="pg-card-top"><span class="pg-portrait"><img src="${skin.portrait}" alt="${hidden ? 'Secret Easter Egg' : skin.name}"></span>` +
                    `<div class="pg-card-copy"><strong>${hidden ? '??? · Secret Easter Egg' : skin.name}</strong><small class="${skin.easter ? 'pg-easter-tag' : ''}">${hidden ? '🎀 CLASSIC ARCHIVE' : skin.tag}</small></div></div>` +
                    `<p class="pg-card-desc">${hidden ? 'An ancient, dangerously adorable relic from the 2026 alpha build. Rumor says tapping the Title logo 5 times—or clearing 3 Map Trials—wakes it up.' : skin.lore}</p>` +
                    `<div class="pg-card-perk">${hidden ? '??? · Unlocks classic skin + bonus ATP perk' : skin.perk}</div>` +
                    `<button type="button" class="pg-btn${eq ? ' is-on' : ''}" ${!ok || eq ? 'disabled' : ''} onclick="if(Progression.equipSkin('${skin.id}'))Progression.openVault('skins')">${eq ? '✓ Equipped' : ok ? 'Equip Skin' : `🔒 ${skin.reqLabel}`}</button>` +
                    `</article>`;
            });
            const easterOk = this.isUnlocked('skin', 'easter_storybook', d);
            const ccOn = easterOk && !!d.classicCards;
            const csOn = easterOk && !!d.classicSquad;
            skinCards.push(
                `<article class="pg-card pg-easter${easterOk ? '' : ' locked'}${ccOn ? ' equipped' : ''}">` +
                `<div class="pg-card-copy"><strong>${easterOk ? '🃏 Classic 2026 Card Art' : '??? · Classic Card Templates'}</strong><small class="pg-easter-tag">🎀 SECRET EASTER EGG</small></div>` +
                `<p class="pg-card-desc">${easterOk ? 'Swap all 24 Veteran character cards back to the original 2026 storybook card illustrations anytime.' : 'Unlock the Secret Easter Egg (tap SACRED FLUSH 5× or clear 3 Map Trials) to toggle the original 2026 card templates.'}</p>` +
                `<div class="pg-card-perk">${ccOn ? 'Active: Classic 2026 Storybook Card Folio' : 'Default: Gritty Veteran Dark-Fantasy Card Folio'}</div>` +
                `<button type="button" class="pg-btn${ccOn ? ' is-on' : ''}" ${easterOk ? '' : 'disabled'} onclick="if(Progression.toggleClassicCards())Progression.openVault('skins')">${!easterOk ? '🔒 Secret Easter Egg' : ccOn ? '✓ Classic Cards ON (Click for Veteran)' : 'Enable Classic 2026 Cards'}</button>` +
                `</article>`
            );
            skinCards.push(
                `<article class="pg-card pg-easter${easterOk ? '' : ' locked'}${csOn ? ' equipped' : ''}">` +
                `<div class="pg-card-copy"><strong>${easterOk ? '🐾 Classic 2026 Cute Squad' : '??? · Classic 2026 Companion Art'}</strong><small class="pg-easter-tag">🎀 SECRET EASTER EGG</small></div>` +
                `<p class="pg-card-desc">${easterOk ? 'Swap all 5 original companions (Solara, Bramble, Stray Cat, Volt &amp; Pip) back to their adorable 2026 storybook alpha sprites.' : 'Unlock the Secret Easter Egg (tap SACRED FLUSH 5× or clear 3 Map Trials) to toggle the original 2026 cute companion art.'}</p>` +
                `<div class="pg-card-perk">${csOn ? 'Active: Classic 2026 Cute Companion Sprites' : 'Default: 7/7 Gritty Veteran Dark-Fantasy Squad'}</div>` +
                `<button type="button" class="pg-btn${csOn ? ' is-on' : ''}" ${easterOk ? '' : 'disabled'} onclick="if(Progression.toggleClassicSquad())Progression.openVault('skins')">${!easterOk ? '🔒 Secret Easter Egg' : csOn ? '✓ Classic Squad ON (Click for Veteran)' : 'Enable Classic 2026 Squad'}</button>` +
                `</article>`
            );
            return skinCards.join('');
        };

        const renderWings = () => {
            const comps = [
                { id: 'iron_boar', name: 'Grit · Gutter Brawler', tag: 'PLAYABLE ALLY', img: 'assets/sprites/companion_iron_boar.webp', desc: 'Scarred punk iron-tusked boar tank with Brass Knuckles & Manhole Riot Shield.', perk: '+3 Opening Block & +1 STR · 1st Attack/turn inflicts 1 Vulnerable · Ult: Iron Wrecking Ball', req: '120 XP or 1 Win' },
                { id: 'plague_crow', name: 'Vex · Plague Alchemist', tag: 'PLAYABLE ALLY', img: 'assets/sprites/companion_plague_crow.webp', desc: 'Brass-masked dark-fantasy crow mercenary slinging toxic flasks & venom censer.', perk: '2 Opening Poison · 1st Poison/Debuff card draws 1 · Ult: Miasma Cataclysm', req: '220 XP or 2 Wins' }
            ].map(c => {
                const ok = this.isUnlocked('companion', c.id, d);
                return `<article class="pg-card${ok ? '' : ' locked'}">` +
                    `<div class="pg-card-top"><span class="pg-portrait"><img src="${c.img}" alt="${c.name}"></span>` +
                    `<div class="pg-card-copy"><strong>${c.name}</strong><small>${c.tag}</small></div></div>` +
                    `<p class="pg-card-desc">${c.desc}</p><div class="pg-card-perk">${c.perk}</div>` +
                    `<button type="button" class="pg-btn${ok ? ' is-on' : ''}" disabled>${ok ? '✓ Available in Party Draft' : `🔒 ${c.req}`}</button></article>`;
            });
            const wings = Object.values(this.WINGS).map(w => {
                const ok = this.isUnlocked('wing', w.id, d);
                return `<article class="pg-card${ok ? '' : ' locked'}">` +
                    `<div class="pg-card-copy"><strong>${w.em} ${w.name}</strong><small>STARTING HOUSE WING</small></div>` +
                    `<p class="pg-card-desc">${w.desc}</p>` +
                    `<div class="pg-card-perk">${w.items.map(i => i.em + ' ' + (i.food || i.name)).join(' · ')}</div>` +
                    `<button type="button" class="pg-btn${ok ? ' is-on' : ''}" disabled>${ok ? '✓ Unlocked in Sim House' : `🔒 ${w.reqLabel}`}</button></article>`;
            });
            return [...comps, ...wings].join('');
        };

        const renderArsenal = () => this.UNLOCKS.filter(u => ['card', 'charm', 'summon', 'limit'].includes(u.kind)).map(u => {
            const ok = this.isUnlocked(u.kind, u.target, d);
            const isLimit = u.kind === 'limit';
            const armed = isLimit && d.limitStyle === u.target;
            return `<article class="pg-card${ok ? '' : ' locked'}${armed ? ' equipped' : ''}">` +
                `<div class="pg-card-copy"><strong>${u.name}</strong><small>${u.kind.toUpperCase()}</small></div>` +
                `<p class="pg-card-desc">${u.desc}</p>` +
                (isLimit
                    ? `<button type="button" class="pg-btn${armed ? ' is-on' : ''}" ${ok ? '' : 'disabled'} onclick="Progression.toggleLimitStyle('${u.target}');Progression.openVault('arsenal')">${!ok ? `🔒 ${u.reqLabel}` : armed ? `✓ Armed (${u.name.replace(' Limit', '')})` : `Arm ${u.name.replace(' Limit', '')}`}</button>`
                    : `<button type="button" class="pg-btn${ok ? ' is-on' : ''}" disabled>${ok ? '✓ Unlocked in Run Pool' : `🔒 ${u.reqLabel}`}</button>`) +
                `</article>`;
        }).join('');

        const renderRecords = () => {
            const r = d.records;
            const daily = this.todayContract();
            const allyNames = daily.allies.map(id => COMPANIONS[id]?.name || id).join(' + ');
            const trophies = [
                { icon: '🐱', name: 'Cat Ninja Slayer', ok: (r.kills['Cat Ninja'] || 0) > 0 },
                { icon: '🐟', name: 'Koi Palace Conqueror', ok: d.bossKills.includes('Goldie the Unflushable') || (r.kills['Goldie the Unflushable'] || 0) > 0 },
                { icon: '◉', name: 'Ninth Stall Silencer', ok: d.bossKills.includes('The Hush') || (r.kills['The Hush'] || 0) > 0 },
                { icon: '👑', name: 'Porcelain Monarch', ok: d.wins > 0 || d.bossKills.includes('The Mega Cat') },
                { icon: '🔥', name: 'Pro Hard Legend', ok: r.hardWins > 0 },
                { icon: '☠️', name: 'Gauntlet Champion', ok: r.gauntletClears > 0 },
                { icon: '📅', name: 'Daily Contractor', ok: r.dailyClears > 0 }
            ];
            const topKills = Object.entries(r.kills).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]).slice(0, 8);
            const killsHtml = topKills.length
                ? topKills.map(([name, cnt]) => `<div class="pg-kill-row"><span>${name}</span><b>${cnt} slain</b></div>`).join('')
                : `<p class="pg-card-desc" style="opacity:.8">Win fights in Campaign, Daily Contract, or Boss Gauntlet to populate your lifetime kill ledger!</p>`;

            return `<div class="pg-rec-wrap">` +
                `<div class="pg-daily-card${daily.clearedToday ? ' done' : ''}">` +
                `<div class="pg-gauntlet-copy">` +
                `<small>📅 DAILY VETERAN CONTRACT · ${daily.key} · ${daily.difficulty === 'panic' ? 'PRO HARD' : 'NORMAL'}</small>` +
                `<strong>${daily.mutator.em} ${daily.mutator.name} · ${daily.skin.name} (${allyNames})</strong>` +
                `<p>${daily.mutator.desc} ${daily.clearedToday ? '<b>✓ Today’s Bounty Claimed!</b> (Replay anytime for practice)' : 'First clear today awards <b>+200 Veteran XP</b> &amp; <b>+3 Royal Seals</b>!'}</p>` +
                `</div>` +
                `<div class="pg-gauntlet-btns">` +
                `<button type="button" class="pg-btn pg-btn-daily" onclick="Progression.startDailyContract()">${daily.clearedToday ? '📅 Replay Daily Contract' : '📅 Launch Today’s Contract →'}</button>` +
                `</div></div>` +
                `<div class="pg-gauntlet-card">` +
                `<div class="pg-gauntlet-copy">` +
                `<small>☠️ ENDGAME ARENA · 3-BOSS BACK-TO-BACK CHALLENGE</small>` +
                `<strong>Boss Gauntlet: Cat Ninja → Goldie → The Mega Cat</strong>` +
                `<p>Enter with your equipped Hero Skin, top 2 allies, and a Veteran battle deck (+1 🧪 Gut Potion between waves — no free auto-heal!). Clearing all 3 bosses awards <b>+150 Veteran XP</b>, <b>+3 Royal Seals</b> &amp; the Gauntlet Crown! Best: <b>Wave ${r.gauntletBest}/3</b> (${r.gauntletClears} clear${r.gauntletClears === 1 ? '' : 's'}).</p>` +
                `</div>` +
                `<div class="pg-gauntlet-btns">` +
                `<button type="button" class="pg-btn" onclick="Progression.startGauntlet('chill')">⚔️ Launch Normal Gauntlet</button>` +
                `<button type="button" class="pg-btn pg-btn-hard" onclick="Progression.startGauntlet('panic')">🔥 Pro Hard Gauntlet</button>` +
                `</div></div>` +
                `<div class="pg-sandbox-card">` +
                `<div class="pg-sandbox-head"><div><small>🧪 CUSTOM MUTATOR LAB · STACK MODIFIERS FOR +25% XP EACH</small><strong>Build Your Own Multi-Mutator Run (+${this._customDraft.mutators.length * 25}% Bonus Veteran XP)</strong></div>` +
                `<div class="pg-sandbox-diff">` +
                `<button type="button" class="pg-tab${this._customDraft.difficulty === 'chill' ? ' active' : ''}" onclick="Progression.setCustomDiff('chill')">Normal</button>` +
                `<button type="button" class="pg-tab${this._customDraft.difficulty === 'panic' ? ' active' : ''}" onclick="Progression.setCustomDiff('panic')">Pro Hard</button>` +
                `</div></div>` +
                `<div class="pg-mut-chips">` +
                this.DAILY_MUTATORS.map(m => {
                    const on = this._customDraft.mutators.includes(m.id);
                    return `<button type="button" class="pg-mut-chip${on ? ' on' : ''}" title="${m.desc}" onclick="Progression.toggleCustomMutator('${m.id}')">${on ? '✓ ' : ''}${m.em} ${m.name}</button>`;
                }).join('') +
                `</div>` +
                `<div class="pg-sandbox-foot"><small>${this._customDraft.mutators.length ? this._customDraft.mutators.map(id => this.DAILY_MUTATORS.find(m => m.id === id)?.desc).filter(Boolean).join(' · ') : 'Pick at least 1 mutator above to launch a Custom Sandbox run!'}</small>` +
                `<button type="button" class="pg-btn pg-btn-sandbox" ${this._customDraft.mutators.length ? '' : 'disabled'} onclick="Progression.startCustomSandbox()">🧪 Launch Sandbox (+${this._customDraft.mutators.length * 25}% XP) →</button></div>` +
                `</div>` +
                `<div class="pg-kpi-grid">` +
                `<div class="pg-kpi"><strong>${r.runs}</strong><small>Runs Logged</small></div>` +
                `<div class="pg-kpi"><strong>${d.wins}</strong><small>Throne Wins (${r.hardWins} Hard)</small></div>` +
                `<div class="pg-kpi"><strong>${r.bestAvgPct ? r.bestAvgPct + '%' : '—'}</strong><small>Best Efficiency</small></div>` +
                `<div class="pg-kpi"><strong>${r.totalKills}</strong><small>Foes Defeated</small></div>` +
                `<div class="pg-kpi"><strong>${r.totalParries}</strong><small>Riposte Parries</small></div>` +
                `<div class="pg-kpi"><strong>${r.sRanks}</strong><small>S / S+ Fights (${r.flawlessFights} Flawless)</small></div>` +
                `</div>` +
                `<div class="pg-rec-cols">` +
                `<div class="pg-rec-box"><h4>🏆 Boss &amp; Endgame Trophies</h4><div class="pg-trophy-grid">` +
                trophies.map(t => `<span class="pg-trophy${t.ok ? ' earned' : ''}">${t.icon} ${t.name}</span>`).join('') +
                `</div></div>` +
                `<div class="pg-rec-box"><h4>💀 Lifetime Kill Log</h4><div class="pg-kill-list">${killsHtml}</div></div>` +
                `</div></div>`;
        };

        const bodyHtml = tab === 'wings' ? renderWings() : tab === 'arsenal' ? renderArsenal() : tab === 'records' ? renderRecords() : renderSkins();
        G.popShow('🏆 Veteran’s Vault & Armory',
            `<section class="pg-vault">` +
            `<div class="pg-xp-head">` +
            `<div class="pg-xp-row"><span>⭐ Veteran XP: ${d.xp} / ${maxXp}</span><span>🏆 Wins: ${d.wins} · 🧩 Trials: ${d.puzzlesCleared.length}/${this.allPuzzles().length || 23} · 🔓 ${unlockedCount}/${this.UNLOCKS.length}</span></div>` +
            `<div class="pg-xp-track"><div class="pg-xp-fill" style="width:${pct}%"></div></div>` +
            `<small style="color:#d6cbb8;font-size:11px">${nextLocked ? `Next milestone: <b>${nextLocked.name}</b> (${nextLocked.reqLabel}) — earn XP from fights, bosses, and Map Trials!` : 'All Veteran milestones unlocked! Every skin, mercenary, wing, card, charm & summon is yours.'}</small>` +
            `</div>` +
            `<div class="pg-tabs" role="tablist">` +
            `<button type="button" class="pg-tab${tab === 'skins' ? ' active' : ''}" onclick="Progression.openVault('skins')">🎭 Hero Skins (5)</button>` +
            `<button type="button" class="pg-tab${tab === 'wings' ? ' active' : ''}" onclick="Progression.openVault('wings')">🐾 Mercs &amp; House Wings (4)</button>` +
            `<button type="button" class="pg-tab${tab === 'arsenal' ? ' active' : ''}" onclick="Progression.openVault('arsenal')">🃏 Cards, Charms &amp; Summons (16)</button>` +
            `<button type="button" class="pg-tab${tab === 'records' ? ' active' : ''}" onclick="Progression.openVault('records')">☠️ Gauntlet &amp; Records</button>` +
            `</div>` +
            (tab === 'records' ? bodyHtml : `<div class="pg-grid${tab !== 'arsenal' ? ' pg-grid-2' : ''}">${bodyHtml}</div>`) +
            `</section>`, null, 'Close');
        this.syncTitleButton();
    },

    // ── 3-BOSS ENDGAME GAUNTLET MODE (Cat Ninja → Goldie → The Mega Cat) ──
    startGauntlet(difficulty = 'chill') {
        document.getElementById('game-popover')?.hidePopover?.();
        document.getElementById('pq-homecoming')?.close?.();
        const d = this.read();
        S = newState();
        window.S = S;
        const throneMeta = readThroneMeta();
        S._throneLevels = throneMeta.levels;
        S.difficulty = difficulty === 'panic' ? 'panic' : 'chill';
        Legacy.begin(throneMeta);
        S.trial = 0;
        S.foods = ['Taco', 'Salad'];
        S.lifestyles = [0, 3];
        const compIds = [];
        if (this.isUnlocked('companion', 'iron_boar', d) && COMPANIONS.iron_boar) compIds.push('iron_boar');
        if (this.isUnlocked('companion', 'plague_crow', d) && COMPANIONS.plague_crow) compIds.push('plague_crow');
        ['star_fox', 'moss_rabbit'].forEach(id => { if (compIds.length < 2 && COMPANIONS[id]) compIds.push(id); });
        S.companions = compIds.slice(0, 2).map(id => COMPANIONS[id]).filter(Boolean);
        S._partyChosen = true;
        S.heroClass = 'Gauntlet Veteran';
        S.dietaryArchetype = { name: '⚔️ Gauntlet Fury', tag: 'IRON GRIT', desc: 'Forged for back-to-back boss battles (+1 STR, +4 opening Block)' };
        S.hero.maxHp = 26;
        S.hero.hp = 26;
        S._weaponChoices = Journey.weapons('Veteran', S.dietaryArchetype);
        const w = S._weaponChoices[0];
        S.weapon = w.id;
        const baseDeck = ['basic_punch', 'guard_up', 'guard_up', 'hot_sauce', 'precision', 'overclock', 'fiber_shield', 'visual_analysis'];
        const unlockedBonus = this.unlockedCards(d).slice(0, 2);
        const partyCards = S.companions.map(c => c.starterCard).filter(Boolean);
        S.deck = [...baseDeck, ...unlockedBonus, ...partyCards].filter(cid => !!CARDS[cid]).map(cid => mkInst(cid));
        G.shuffle(S.deck);
        S._gauntlet = { wave: 0, total: 3, difficulty: S.difficulty };
        G.applyHeroWeaponArt();
        this.launchGauntletWave(0);
        SFX.play?.('click');
        return true;
    },

    launchGauntletWave(wave) {
        if (!S._gauntlet) return false;
        S._gauntlet.wave = wave;
        S._finished = false;
        S.deck.push(...(S.hand || []), ...(S.discard || []));
        S.hand = [];
        S.discard = [];
        G.shuffle(S.deck);
        if (wave > 0) {
            if (typeof PartySurvival !== 'undefined') {
                PartySurvival.ensure(S);
                S.supplies.potion = (S.supplies.potion || 0) + 1;
            }
            S.stress = Math.max(0, (S.stress || 0) - 3);
        }
        if (wave === 0) {
            S.mapCurrent = 'n0';
            S._corridorIsElite = true;
            S._corridorEnemy = ENEMIES.find(e => e.name === 'Cat Ninja') || ENEMIES[0];
            G.startFight(false, 'gauntlet-w1');
        } else if (wave === 1) {
            S.mapCurrent = 'n14';
            S._corridorIsElite = false;
            S._corridorEnemy = Palace.lord;
            G.startFight(false, 'gauntlet-w2');
        } else {
            S.mapCurrent = 'n9';
            S._corridorIsElite = false;
            S._corridorEnemy = null;
            G.startFight(true, 'gauntlet-w3');
        }
        G.addLog(`☠️ BOSS GAUNTLET — Wave ${wave + 1}/3: ${S.enemy?.name || 'Boss'}!`, 'sys');
        this.syncFightHud();
        return true;
    },

    advanceGauntlet() {
        if (!S._gauntlet) return false;
        const clearedWave = S._gauntlet.wave + 1;
        const d = this.read();
        if (clearedWave > d.records.gauntletBest) {
            d.records.gauntletBest = clearedWave;
            this.write(d);
        }
        if (clearedWave < 3) {
            this.launchGauntletWave(clearedWave);
            return true;
        }
        // All 3 Gauntlet Bosses Conquered!
        const next = this.read();
        next.records.gauntletBest = 3;
        next.records.gauntletClears++;
        this.write(next);
        G.earnRoyalSeals?.(3);
        S._royalSealsEarned = (S._royalSealsEarned || 0) + 3;
        const award = this.awardXp(150, '3-Boss Gauntlet Crown');
        S._runVeteranXp = (S._runVeteranXp || 0) + 150;
        if (award.newly.length) S._runNewUnlocks = [...(S._runNewUnlocks || []), ...award.newly.map(u => u.name)];
        G.calcResult('boss_win');
        return true;
    },

    // Award Veteran XP & log Career Records on combat victories
    onFightWon(enemy, lootCont) {
        if (S._spin || !enemy) return;
        const baseGain = enemy.isBoss ? (S.difficulty === 'panic' ? 200 : 120)
            : (enemy.name === 'Goldie the Unflushable' || enemy.name === 'The Hush' || enemy.rival) ? 60
            : enemy.isElite ? 45 : 25;
        const mutMult = S._customMutators?.length ? (1 + S._customMutators.length * 0.25) : 1;
        const armoryMult = typeof ArmoryWing !== 'undefined' ? ArmoryWing.xpMultiplier(S) : 1;
        const gain = Math.round(baseGain * mutMult * armoryMult);
        if (typeof WeaponEvolution !== 'undefined') {
            WeaponEvolution.gainMastery(enemy.isBoss || enemy.isElite ? 4 : 2, enemy.name, S);
        }
        const res = this.awardXp(gain, enemy.name, { win: !!enemy.isBoss, boss: enemy.isBoss || enemy.isElite || enemy.rival ? enemy.name : null });
        // Update Career Kill Log & Fight Mastery Stats
        const d = this.read();
        d.records.totalKills++;
        if (enemy.name) d.records.kills[enemy.name] = (d.records.kills[enemy.name] || 0) + 1;
        if (enemy.isBoss && S.difficulty === 'panic') d.records.hardWins++;
        if (typeof TacticsHUD !== 'undefined' && TacticsHUD.stats?.lastGrade) {
            const g = TacticsHUD.stats.lastGrade;
            if (g === 'S+' || g === 'S') d.records.sRanks++;
            if (TacticsHUD.fight && Math.max(0, TacticsHUD.fight.startHp - (S.hero?.hp || 0)) === 0) d.records.flawlessFights++;
            d.records.totalParries += TacticsHUD.fight?.parries || 0;
        }
        this.write(d);

        // Daily Contract First-Clear Bounty (+200 XP & +3 Royal Seals!)
        if (enemy.isBoss && S._dailyContract && d.records.lastDailyDate !== S._dailyContract) {
            d.records.lastDailyDate = S._dailyContract;
            d.records.dailyClears++;
            this.write(d);
            G.earnRoyalSeals?.(3);
            S._royalSealsEarned = (S._royalSealsEarned || 0) + 3;
            const dailyRes = this.awardXp(200, 'Daily Contract Bounty');
            S._runVeteranXp = (S._runVeteranXp || 0) + 200;
            if (dailyRes.newly.length) S._runNewUnlocks = [...(S._runNewUnlocks || []), ...dailyRes.newly.map(u => u.name)];
            if (lootCont) {
                const db = document.createElement('div');
                db.className = 'pg-victory-unlock';
                db.innerHTML = `<span>📅 DAILY CONTRACT COMPLETE! <b>+200 Veteran XP · +3 Royal Seals</b></span>`;
                lootCont.prepend(db);
            }
        }
        // Gauntlet Intermission Banner & Dynamic Next-Boss Continue CTA
        const contBtn = document.getElementById('victory-continue');
        if (contBtn) {
            if (S._gauntlet) {
                const nextNames = ['☠️ WAVE 2/3: FACE GOLDIE →', '👑 FINAL WAVE 3/3: THE MEGA CAT →', '🏆 CLAIM GAUNTLET CROWN'];
                contBtn.textContent = nextNames[Math.min(2, S._gauntlet.wave)] || 'CONTINUE';
                if (lootCont && S._gauntlet.wave < 2) {
                    const gb = document.createElement('div');
                    gb.className = 'pg-victory-unlock pg-gauntlet-inter';
                    gb.innerHTML = `<span>☠️ GAUNTLET WAVE ${S._gauntlet.wave + 1}/3 CLEARED · <b>+1 🧪 Gut Potion</b> added to Supplies (no free auto-heal!)</span>`;
                    lootCont.prepend(gb);
                }
            } else {
                contBtn.textContent = 'CONTINUE';
            }
        }

        // Elite / Optional Boss Supply Crate Drop (Aegis Flask or Espresso Shot!)
        if (!enemy.isBoss && (enemy.isElite || enemy.rival || enemy.name === 'Goldie the Unflushable' || enemy.name === 'The Hush') && typeof FieldKit !== 'undefined') {
            const crateLbl = FieldKit.grantBossCrate(S);
            if (crateLbl) {
                G.addLog(`🎁 Boss Supply Crate: ${crateLbl}!`, 'heal');
                if (lootCont) {
                    const cb = document.createElement('div');
                    cb.className = 'pg-victory-unlock';
                    cb.innerHTML = `<span>🎁 BOSS SUPPLY CRATE: <b>${crateLbl}</b> packed in your Field Belt!</span>`;
                    lootCont.prepend(cb);
                }
            }
        }
        S._runVeteranXp = (S._runVeteranXp || 0) + gain;
        S._runNewUnlocks = [...(S._runNewUnlocks || []), ...res.newly.map(u => u.name)];
        if (res.newly.length && lootCont) {
            const toast = document.createElement('div');
            toast.className = 'pg-victory-unlock';
            toast.innerHTML = `<span>🎉 NEW VETERAN UNLOCK: <b>${res.newly.map(u => u.name).join(' · ')}</b> (+${gain} XP)</span>` +
                `<button type="button" class="pg-btn" onclick="Progression.openVault()">🏆 Open Vault</button>`;
            lootCont.prepend(toast);
        }
        if (S._activeSkinId === 'easter_storybook') {
            const extraAtp = 5;
            S.atp = (S.atp || 0) + extraAtp;
            G.addLog(`🎀 Storybook Kitten Easter Egg: +${extraAtp} bonus ATP!`, 'heal');
        }
        if (S.charms?.includes('skull_plunger')) {
            const heal = Math.min(4, Math.max(0, S.hero.maxHp - S.hero.hp));
            if (heal) S.hero.hp += heal;
            S._skullPlungerNextLimit = true;
            G.addLog(`🪠 Grim Plunger: +${heal} HP & +1 Limit charge next fight!`, 'heal');
        }
        this.syncTitleButton();
    },

    onResult() {
        const statsEl = document.getElementById('res-stats');
        if (!statsEl) return;
        statsEl.parentElement?.querySelector('.pg-run-xp')?.remove();
        const d = this.read();
        if (!S._careerRunRecorded) {
            S._careerRunRecorded = true;
            d.records.runs++;
            const rt = S._runTactics;
            if (rt && rt.fights > 0) {
                const avg = Math.round(rt.pctSum / rt.fights);
                if (avg > d.records.bestAvgPct) d.records.bestAvgPct = avg;
            }
            this.write(d);
        }
        const gained = S._runVeteranXp || 0;
        const unlocked = [...new Set(S._runNewUnlocks || [])];
        const pct = Math.min(100, Math.round((d.xp / 480) * 100));
        const box = document.createElement('section');
        box.className = 'pg-run-xp';
        box.innerHTML =
            `<div class="pg-xp-row"><span>⭐ Veteran Progression · +${gained} XP This Run (${d.xp} Total)</span>` +
            `<button type="button" class="pg-btn" onclick="Progression.openVault('records')">🏆 Vault &amp; Records</button></div>` +
            `<div class="pg-xp-track"><div class="pg-xp-fill" style="width:${pct}%"></div></div>` +
            (unlocked.length ? `<div class="pg-run-xp-new">🎉 NEWLY UNLOCKED: ${unlocked.join(' · ')}</div>` : '');
        statsEl.before(box);
        const btns = document.querySelector('#s-result .res-btns');
        if (btns) {
            let rb = document.getElementById('btn-pg-rematch');
            if (!rb) {
                rb = document.createElement('button');
                rb.type = 'button';
                rb.id = 'btn-pg-rematch';
                rb.className = 'btn-gold';
                btns.prepend(rb);
            }
            rb.textContent = S._gauntlet ? '☠️ Rematch Boss Gauntlet' : '⚔️ Instant Rematch';
            rb.title = S._gauntlet
                ? 'Jump straight back into Wave 1 of the 3-Boss Gauntlet!'
                : 'Jump straight back to Floor 1 with your same loadout, Difficulty & latest Throne Perks!';
            rb.onclick = () => S._gauntlet ? this.startGauntlet(S._gauntlet.difficulty) : this.rematch();
        }
        this.syncTitleButton();
    },

    // Instant Rematch: immediately starts a fresh Floor-1 run with the same loadout & latest Throne Perks!
    rematch() {
        document.getElementById('game-popover')?.hidePopover?.();
        document.getElementById('pq-homecoming')?.close?.();
        const prevFoods = (S.foods || []).slice(0, 2);
        const prevLife = (S.lifestyles || []).slice(0, 2);
        const prevComps = (S.companions || []).map(c => c.id);
        const prevWeapon = S.weapon;
        const prevDiff = S.difficulty || 'chill';
        const prevTrial = S.trial || 0;
        const prevClass = S.heroClass || 'Veteran';
        const prevArch = S.dietaryArchetype || { name: '⚖️ Standard Digestion', tag: 'BALANCED', desc: 'Neutral peristaltic rhythm' };

        S = newState();
        window.S = S;
        const throneMeta = readThroneMeta();
        S._throneLevels = throneMeta.levels;
        S.difficulty = prevDiff;
        Legacy.begin(throneMeta);
        S.trial = prevTrial;
        S.foods = prevFoods.length ? prevFoods : ['Taco', 'Burger'];
        S.lifestyles = prevLife.length ? prevLife : [0, 3];
        S.companions = prevComps.map(id => COMPANIONS[id]).filter(Boolean);
        S._partyChosen = true;
        S.heroClass = prevClass;
        S.dietaryArchetype = prevArch;
        S._weaponChoices = Journey.weapons(prevClass, prevArch);
        const w = S._weaponChoices.find(item => item.id === prevWeapon) || S._weaponChoices[0];
        S.weapon = w.id;
        const foodCards = S.foods.flatMap(f => FOOD_CARDS[f] || []);
        const partyCards = S.companions.map(c => COMPANIONS[c.id]?.starterCard).filter(Boolean);
        S.deck = [...w.cards, ...foodCards, ...partyCards].map(c => mkInst(c));
        G.shuffle(S.deck);
        S.lifestyles.forEach(l => EVENTS[l]?.apply?.(S));
        if (S.dietaryArchetype?.tag === 'ZEN HARMONY') S.maxDraw = (S.maxDraw || 4) + 1;
        G.applyHeroWeaponArt();
        G.showMap();
        SFX.play?.('click');
        return true;
    },

    bindTitleEasterEgg() {
        const logo = document.querySelector('#s-title .t-main');
        if (!logo || logo.dataset.pgEasterBound) return;
        logo.dataset.pgEasterBound = '1';
        let taps = 0;
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', () => {
            taps++;
            if (taps >= 5) {
                taps = 0;
                this.unlockEasterEgg();
            } else {
                SFX.cardHover?.();
            }
        });
    }
};
window.Progression = Progression;
document.addEventListener('DOMContentLoaded', () => {
    Progression.mountTitleButton();
    Progression.applySkinVisuals();
    Progression.bindTitleEasterEgg();
});
