// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCI — ACT X)
// GRAND 10-ACT CHRONICLE & INTERACTIVE FEATURE LAUNCHER (62 GIGA-WAVES!)
// Guided Tour Across Acts I–X with 1-Click Direct System Launch
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ACTS = [
        { act: 'ACT I',    waves: 'XXIX–LIII',    title: '6-Pillar Veteran Engine',      desc: '60fps Physics, Poise Break, Floor IV Emperor Clog, 9/9 Squad, 81 Cards, 50 Trophies & FF9 Multi-Stem Audio.', launchId: 'constellation', btn: '✨ Constellation' },
        { act: 'ACT II',   waves: 'LIV–LX',       title: 'Beyond The Throne',            desc: 'Turn Replay Theater, Sewer Weather, Cursed Relic Fusion, Bounties, Sealed Draft, 2P Co-Op & JSON Mod Lab.', launchId: 'mods',          btn: '🧩 Mod Lab' },
        { act: 'ACT III',  waves: 'LXI–LXIII',    title: 'Next Horizon',                 desc: 'Deck Blueprints (PQBP:), Weekly Spire Seeds + 6 Boss Affixes & 9/9 Companion Affinity Campfire Cutscenes.', launchId: 'blueprints',    btn: '📐 Blueprints' },
        { act: 'ACT IV',   waves: 'LXIV–LXVII',   title: 'Tactical Masterclass',         desc: 'Universal Command Hub [K], Live Enemy Intent Coach, JRPG Milestone Toasts & Grand 81-Card Encyclopedia.', launchId: 'card_codex',    btn: '📚 81 Cards' },
        { act: 'ACT V',    waves: 'LXVIII–LXXI',  title: 'The Eternal Citadel',          desc: 'House Quick-Bar Polish, Live Combat DPS Meter, Monty’s Shady Black Market & 999 HP Sparring Automaton.', launchId: 'black_market',  btn: '🎩 Black Market' },
        { act: 'ACT VI',   waves: 'LXXII–LXXV',   title: 'Mastery & Pro Toolkit',        desc: 'Interactive SVG Synergy Web [Y], Speedrun LiveSplit HUD [Alt+T], Hotkey/A11y Deck & Tactical Field Manual.', launchId: 'synergy_web',   btn: '🕸️ Synergy Web' },
        { act: 'ACT VII',  waves: 'LXXVI–LXXIX',  title: '50-Wave Sovereign Milestone',  desc: 'Royal Chapel FF9 Jukebox [J], Card Mastery Prestige Foils, Deck Doctor & 6 Sovereign Challenge Packs.', launchId: 'jukebox',       btn: '🎵 FF9 Jukebox' },
        { act: 'ACT VIII', waves: 'LXXX–LXXXIII', title: 'Solver, Matrix & Theater',     desc: 'Exact Lethal Turn-Line Solver [Alt+L], 9×9 Duo Matrix, Portable PQSV1: Save Vault & 16-Boss Practice Theater.', launchId: 'boss_theater',  btn: '🏟️ Boss Theater' },
        { act: 'ACT IX',   waves: 'LXXXIV–LXXXVII', title: 'Vault, Route & Passport',    desc: 'Relic Compendium + Set Simulator, Live Run Route Planner, Photo Studio [Alt+P] & Veteran Career Passport.', launchId: 'career_passport', btn: '🪪 Passport' },
        { act: 'ACT X',    waves: 'LXXXVIII–XCI', title: 'The Grand Decade Edition',     desc: 'Grand Pantheon & Overdrive Shrine, Hypergeometric Draw Odds [Alt+O], Custom Gauntlet Architect & 10-Act Chronicle!', launchId: 'pantheon_codex', btn: '⚡ Pantheon' }
    ];

    const DecadeChronicle = {
        ACTS,
        stats: { opens: 0, jumps: 0 },

        jump(launchId) {
            this.stats.jumps++;
            return typeof CommandHub !== 'undefined' ? CommandHub.launch(launchId) : false;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const toolCount = typeof CommandHub !== 'undefined' ? CommandHub.ACTIONS.length : 43;
            const rows = ACTS.map(a =>
                `<article class="dc-act">` +
                `<div class="dc-ahead"><strong>${a.act} · ${a.title}</strong><span>Waves ${a.waves}</span></div>` +
                `<p>${a.desc}</p>` +
                `<button type="button" class="dc-go" onclick="DecadeChronicle.jump('${a.launchId}')">${a.btn} →</button>` +
                `</article>`
            ).join('');

            G.popShow('🏛️ Grand 10-Act Veteran Chronicle (62 Giga-Waves Shipped!)',
                `<section class="dc-modal">` +
                `<div class="dc-banner"><strong>🏆 ACTS I–X COMPLETE · 62 GIGA-WAVES · ${toolCount} VETERAN SYSTEMS</strong>` +
                `<span>81 Cards · 9 Companions · 36 Duos · 16 Bosses · 8 Summons · 6 Ultimates · 50 Trophies · 5/5 QA Green</span></div>` +
                `<div class="dc-grid">${rows}</div>` +
                `</section>`, null, 'Close Chronicle');
            SFX.play?.('click');
            return true;
        }
    };

    window.DecadeChronicle = DecadeChronicle;
})();
