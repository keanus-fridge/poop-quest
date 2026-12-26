// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXIII — ACT III)
// INTERACTIVE LORE CODEX & COMPANION AFFINITY STORY CUTSCENES (9/9 ALLIES!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const LORE_CHAPTERS = Object.freeze([
        { id: 'schism',  icon: '📜', title: 'The Great Clog Schism',        body: 'Before the Royal Plumbing fell, the Upper Cistern and Abyssal Catacombs flowed in harmony. Then The Mega Cat hoarded every gilded plunger in the realm, sealing the Ninth Stall behind two royal keys.' },
        { id: 'megacat', icon: '🐱', title: 'Rise of The Mega Cat',          body: 'Once a pampered house tyrant, the Fat Evil Monarch grew colossal on midnight tacos and stolen royal lint—forging Phase II Feline Fury from pressurized boiler steam.' },
        { id: 'koi',     icon: '🐠', title: 'The Unflushable Koi Dynasty',   body: 'Goldie survived seven industrial flushes and emerged in lacquered samurai scale-mail, commanding Koi Palace as an honorable rival who still respects a flawless Crown Fusion.' },
        { id: 'plunger', icon: '🪠', title: 'Order of the Golden Plunger',   body: 'Scarred veterans of the Gut Dimension carry bathroom relics not for vanity, but because iron porcelain and brass suction cups are the only weapons that survive acid mist.' },
        { id: 'stall',   icon: '🌑', title: 'Secrets of the Ninth Stall',    body: 'The Hush guards the threshold between mortal runs and true ascension. Only duelists who fuse twin card echoes can shatter its silence.' },
        { id: 'emperor', icon: '👑', title: 'Prophecy of Emperor Clog',      body: 'Beneath Floor III lies the Abyssal Septic Catacombs—where Emperor Clog waits in three molten phases for a challenger bearing three Throne Keys or an S-Rank crown.' }
    ]);

    const COMP_STORIES = Object.freeze({
        cat_basic:    { name: 'Stray Cat', icon: '🐱', ink: '#ffb468', lines: ['Rank 1: “Keep your eye-patch tight, Boss. Down here the tiles bite back.”', 'Rank 2: “Split a cold taco by the campfire—best alley brawl partner I’ve ever had.”', 'Rank 3: “Nine lives? I’d burn eight of ’em covering your flank.”', 'Rank 4: “We started with rusty plungers; now bosses flinch when we walk in.”', 'Rank 5 ★ SWORN BROTHER: “Through Catacombs and Endless Loops—our claws strike as one!”'] },
        star_fox:     { name: 'Solara',    icon: '🦊', ink: '#c88cff', lines: ['Rank 1: “My cosmic TP-roll staff reads starlight… and terrible enemy decisions.”', 'Rank 2: “Yes, the rubber duck is a certified arcane focus. Stop smirking.”', 'Rank 3: “Your combos bend fate almost as neatly as my constellations.”', 'Rank 4: “At the edge of the Ninth Stall, our starfall burned brighter than any Eclipse.”', 'Rank 5 ★ ASTRAL BOND: “Across every seed and timeline, my Starfall answers your call!”'] },
        moss_rabbit:  { name: 'Bramble',   icon: '🐰', ink: '#7ef8b0', lines: ['Rank 1: “Don’t laugh at the toilet-seat shield—it stopped a Troll club yesterday!”', 'Rank 2: “Plunger mace polished, roots watered. Ready to hold the front line.”', 'Rank 3: “You actually watch my HP bar and intercept for me. That means everything.”', 'Rank 4: “Even Emperor Clog’s hammers crack against our Porcelain Bastion.”', 'Rank 5 ★ ETERNAL WARDEN: “Stand behind me, Captain—nothing breaks our squad!”'] },
        storm_owl:    { name: 'Volt',      icon: '🦉', ink: '#66e4ff', lines: ['Rank 1: “Goggles strapped, Bidet Arc Cannon humming at 10,000 volts.”', 'Rank 2: “Even-numbered turns? That’s when the capacitor sings, friend.”', 'Rank 3: “Your tempo chains let me overload the whole ceiling grid!”', 'Rank 4: “We’ve turned boss arenas into private lightning rods.”', 'Rank 5 ★ THUNDER SOVEREIGN: “Call the storm anytime—I’ll split the sky for you!”'] },
        paper_mouse:  { name: 'Pip',       icon: '🐭', ink: '#78e6d8', lines: ['Rank 1: “Tidekeeper on duty! Poison, Dizzy, Tummy Knot—I scrub it all.”', 'Rank 2: “One clean spin cycle saves more runs than a dozen greedy attacks.”', 'Rank 3: “Never thought a little drain mouse would stand beside a Throne Breaker.”', 'Rank 4: “Every spotless victory makes the pipes shine a little brighter.”', 'Rank 5 ★ SANCTIFIED KEEPER: “No curse in the Catacombs will ever touch our banner!”'] },
        iron_boar:    { name: 'Grit',      icon: '🐗', ink: '#ff9658', lines: ['Rank 1: “Manhole shield’s heavy, brass knuckles are heavier. Let’s smash.”', 'Rank 2: “You don’t flinch in Pro Hard. Respect, whisker.”', 'Rank 3: “I crack their guard, you drop the Throne Breaker—pure poetry.”', 'Rank 4: “Fifteen Colosseum bosses couldn’t dent these tusks.”', 'Rank 5 ★ IRON VANGUARD: “Point at the biggest monster in the room—I’ll go first!”'] },
        plague_crow:  { name: 'Vex',       icon: '🐦‍⬛', ink: '#a6f070', lines: ['Rank 1: “A plague mask isn’t fashion down here—it’s basic hygiene.”', 'Rank 2: “Watch how Venom Rupture sings once my censer primes the air.”', 'Rank 3: “You appreciate a well-brewed toxin. Rare taste in a commander.”', 'Rank 4: “Together we’ve turned the Abyssal Catacombs into our private lab.”', 'Rank 5 ★ PLAGUE CONFIDANT: “To rot our enemies and keep our friends breathing—cheers!”'] },
        sewer_croc:   { name: 'Tank',      icon: '🐊', ink: '#62e07c', lines: ['Rank 1: “Sapper Tank reporting! Got armor plates? Not for long.”', 'Rank 2: “Iron Jaw Clamp chews straight through royal porcelain shields.”', 'Rank 3: “Never had a squad that lets a croc eat first at the campfire.”', 'Rank 4: “Pipe Demolition rattled the whole Royal Express!”', 'Rank 5 ★ SAPPER LEGEND: “No wall, boss, or seal can hold back our jaws!”'] },
        phantom_moth: { name: 'Nyx',       icon: '🦋', ink: '#d29cff', lines: ['Rank 1: “Quiet footsteps. Bleach-tipped blades. Zero wasted Energy.”', 'Rank 2: “My TP-silk cloak drifts where even The Hush cannot see.”', 'Rank 3: “You read enemy intents three turns ahead—impressive.”', 'Rank 4: “Shadow Veil Blitz leaves nothing standing by Turn 2.”', 'Rank 5 ★ PHANTOM SHADOW: “Whenever the lights go out, my blades are already at your side.”'] }
    });

    const AffinityCodex = {
        LORE_CHAPTERS,
        COMP_STORIES,
        stats: { scenesViewed: 0 },

        points(compId) {
            if (typeof Progression === 'undefined') return 0;
            const map = Progression.read().affinity || {};
            return Math.max(0, Math.floor(Number(map[compId]) || 0));
        },

        rank(compId) {
            const pts = this.points(compId);
            if (pts >= 100) return 5;
            if (pts >= 70) return 4;
            if (pts >= 45) return 3;
            if (pts >= 20) return 2;
            return 1;
        },

        award(compId, pts = 10) {
            if (!COMP_STORIES[compId] || typeof Progression === 'undefined' || pts <= 0) return 0;
            const d = Progression.read();
            const map = { ...(d.affinity || {}) };
            const prevRank = this.rank(compId);
            map[compId] = Math.min(120, (Number(map[compId]) || 0) + pts);
            Progression.write({ ...d, affinity: map });
            const newRank = this.rank(compId);
            if (newRank > prevRank) {
                const st = COMP_STORIES[compId];
                G.addLog?.(`💖 AFFINITY RANK UP · ${st.icon} ${st.name} reached Rank ${newRank}/5! New Campfire Story unlocked!`, 'heal');
                if (typeof MilestoneToast !== 'undefined') MilestoneToast.push(`AFFINITY RANK ${newRank}/5 · ${st.name}!`, 'New Campfire Bond Story unlocked in Lore Codex!', '💖', st.ink);
            }
            return map[compId];
        },

        onFightWon(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !Array.isArray(state.companions)) return;
            const gain = state.enemy?.isBoss ? 25 : 10;
            state.companions.forEach(c => { if (c?.id) this.award(c.id, gain); });
        },

        viewScene(compId) {
            const st = COMP_STORIES[compId];
            if (!st || typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const rk = this.rank(compId);
            const pts = this.points(compId);
            this.stats.scenesViewed++;
            const scenesHtml = st.lines.map((txt, idx) => {
                const unlocked = (idx + 1) <= rk;
                return `<div class="ac-scene${unlocked ? ' is-open' : ''}">` +
                    `<strong>${unlocked ? '✦' : '🔒'} Affinity Rank ${idx + 1}</strong>` +
                    `<p>${unlocked ? txt : `Fight alongside ${st.name} to reach Rank ${idx + 1} and unlock this Campfire Cutscene!`}</p></div>`;
            }).join('');

            G.popShow(`💖 Campfire Bond Story · ${st.icon} ${st.name} (Rank ${rk}/5)`,
                `<section class="ac-scene-modal" style="--ac-ink:${st.ink}">` +
                `<div class="ac-scene-head"><span>Current Bond XP: <b>${pts} / 100</b> · Rank <b>${rk} / 5</b></span>` +
                `<button type="button" class="ac-back-btn" onclick="AffinityCodex.openModal('bonds')">← Back to Codex</button></div>` +
                `<div class="ac-scene-list">${scenesHtml}</div>` +
                `</section>`, null, 'Close');
            SFX.play?.('click');
            return true;
        },

        openModal(tab = 'bonds') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const bodyHtml = tab === 'lore'
                ? `<div class="ac-lore-grid">${LORE_CHAPTERS.map(ch =>
                    `<article class="ac-lore-card"><strong>${ch.icon} ${ch.title}</strong><p>${ch.body}</p></article>`
                ).join('')}</div>`
                : `<div class="ac-bond-grid">${Object.entries(COMP_STORIES).map(([id, st]) => {
                    const rk = this.rank(id);
                    const pts = this.points(id);
                    const stars = '★'.repeat(rk) + '☆'.repeat(5 - rk);
                    return `<button type="button" class="ac-bond-card" style="--ac-ink:${st.ink}" onclick="AffinityCodex.viewScene('${id}')">` +
                        `<div class="ac-bond-top"><strong>${st.icon} ${st.name}</strong><span>${stars}</span></div>` +
                        `<small>Rank ${rk}/5 (${pts} Bond XP) · Tap to read Campfire Cutscenes</small></button>`;
                }).join('')}</div>`;

            G.popShow('📖 Lore Codex & Companion Affinity Bonds (9/9 Allies)',
                `<section class="ac-modal">` +
                `<div class="ac-tabs">` +
                `<button type="button" class="ac-tab${tab === 'bonds' ? ' is-on' : ''}" onclick="AffinityCodex.openModal('bonds')">💖 9/9 Companion Bonds</button>` +
                `<button type="button" class="ac-tab${tab === 'lore' ? ' is-on' : ''}" onclick="AffinityCodex.openModal('lore')">📜 6 World Lore Chronicles</button>` +
                `</div>${bodyHtml}</section>`, null, 'Close Codex');
            SFX.play?.('click');
            return true;
        }
    };

    window.AffinityCodex = AffinityCodex;
})();
