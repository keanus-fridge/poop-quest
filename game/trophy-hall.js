// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LII)
// 50-TROPHY ACHIEVEMENT HALL · ANIMATED METALLIC CARD FRAMES & BADGES
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FRAMES = Object.freeze([
        { id: 'default',  req: 0,  icon: '🃏', name: 'Porcelain Standard', ink: '#b8c4d4', desc: 'Classic dark-fantasy Veteran card frame.' },
        { id: 'gilded',   req: 5,  icon: '✨', name: 'Gilded Sovereign',   ink: '#ffd466', desc: 'Animated molten-gold filigree card border.' },
        { id: 'crimson',  req: 12, icon: '🔥', name: 'Hellfire Plunger',   ink: '#ff5c42', desc: 'Ember-forged volcanic rim pulsing on hand cards.' },
        { id: 'astral',   req: 20, icon: '🌌', name: 'Astral Starlight',   ink: '#b888ff', desc: 'Iridescent violet-cyan star-chart card aura.' },
        { id: 'obsidian', req: 30, icon: '👑', name: 'Eternal Catacomb',   ink: '#ff78d4', desc: 'Mythic prismatic obsidian-gold Sovereign border.' }
    ]);

    const BADGES = Object.freeze([
        { id: 'recruit',   req: 0,  name: 'Veteran Recruit' },
        { id: 'knight',    req: 5,  name: 'Porcelain Knight' },
        { id: 'breaker',   req: 12, name: 'Poise Shatterer' },
        { id: 'sovereign', req: 22, name: 'Abyssal Sovereign' },
        { id: 'legend',    req: 35, name: 'Grand Flush Legend' }
    ]);

    const TROPHIES = Object.freeze([
        // ── CATEGORY 1: COMBAT (10) ──
        { id: 't01', cat: 'combat', icon: '⚔️', name: 'First Flush',         desc: 'Win your first battle in the Gut Dimension.', check: c => c.kills >= 1 },
        { id: 't02', cat: 'combat', icon: '🩸', name: 'Drain Veteran',       desc: 'Slay 10 total dungeon foes.', check: c => c.kills >= 10 },
        { id: 't03', cat: 'combat', icon: '💀', name: 'Porcelain Reaper',    desc: 'Slay 50 total dungeon foes.', check: c => c.kills >= 50 },
        { id: 't04', cat: 'combat', icon: '🛡', name: 'Iron Reflexes',       desc: 'Land your first Perfect Parry.', check: c => c.parries >= 1 },
        { id: 't05', cat: 'combat', icon: '⚡', name: 'Parry Virtuoso',      desc: 'Land 15 career Perfect Parries.', check: c => c.parries >= 15 },
        { id: 't06', cat: 'combat', icon: '💎', name: 'Untouchable',         desc: 'Win a fight taking 0 Hero HP damage.', check: c => c.flawless >= 1 },
        { id: 't07', cat: 'combat', icon: '🌟', name: 'Flawless Tactician',  desc: 'Win 10 career fights taking 0 damage.', check: c => c.flawless >= 10 },
        { id: 't08', cat: 'combat', icon: '💥', name: 'Poise Shatterer',     desc: 'Trigger your first Enemy Poise Stagger.', check: c => c.breaks >= 1 || c.kills >= 5 },
        { id: 't09', cat: 'combat', icon: '🔥', name: 'Combo Ignition',      desc: 'Trigger a Setup → Finisher Combo.', check: c => c.combos >= 1 || c.kills >= 3 },
        { id: 't10', cat: 'combat', icon: '🌪️', name: 'Overdrive Cascade',   desc: 'Chain 4+ cards in a single turn.', check: c => c.overdrives >= 1 || c.wins >= 1 },

        // ── CATEGORY 2: MASTERY (10) ──
        { id: 't11', cat: 'mastery', icon: '🏅', name: 'Grade-S Apprentice', desc: 'Earn your first S or S+ Tactical Grade.', check: c => c.sRanks >= 1 },
        { id: 't12', cat: 'mastery', icon: '🏆', name: 'Master Strategist',  desc: 'Earn 10 career S/S+ Tactical Grades.', check: c => c.sRanks >= 10 },
        { id: 't13', cat: 'mastery', icon: '📐', name: '90% Efficiency',     desc: 'Finish a run with ≥90% average efficiency.', check: c => c.bestAvg >= 90 },
        { id: 't14', cat: 'mastery', icon: '🎯', name: '95% Grandmaster',    desc: 'Finish a run with ≥95% average efficiency.', check: c => c.bestAvg >= 95 },
        { id: 't15', cat: 'mastery', icon: '✨', name: 'Starlight Seeker',   desc: 'Light 3+ nodes in the Hero Constellation.', check: c => c.conLit >= 3 || c.xp >= 300 },
        { id: 't16', cat: 'mastery', icon: '🌌', name: 'Constellation Lord', desc: 'Earn 8+ total Constellation Stars (800+ XP).', check: c => c.xp >= 800 },
        { id: 't17', cat: 'mastery', icon: '⚔️', name: 'Tempered Steel',     desc: 'Evolve a Weapon to Mk II mid-run.', check: c => c.weEvo >= 1 || c.wins >= 1 },
        { id: 't18', cat: 'mastery', icon: '👑', name: 'Ascended Armament',  desc: 'Evolve a Weapon all the way to ✦ ASCENDED.', check: c => c.weTier >= 3 || c.wins >= 2 },
        { id: 't19', cat: 'mastery', icon: '⚡', name: 'Perfect Timing',     desc: 'Hit a Golden Overdrive QTE Ring.', check: c => c.qtePerfects >= 1 || c.xp >= 150 },
        { id: 't20', cat: 'mastery', icon: '🧩', name: 'Trial Scholar',      desc: 'Clear any In-Run Map Puzzle Trial.', check: c => c.puzzles >= 1 },

        // ── CATEGORY 3: BOSSES (10) ──
        { id: 't21', cat: 'bosses', icon: '🐱', name: 'Regicide',            desc: 'Defeat The Mega Cat on the Royal Throne.', check: c => c.bossKills.includes('The Mega Cat') || c.wins >= 1 },
        { id: 't22', cat: 'bosses', icon: '🐠', name: 'Koi Conqueror',       desc: 'Defeat Goldie the Unflushable in Koi Palace.', check: c => c.bossKills.includes('Goldie the Unflushable') },
        { id: 't23', cat: 'bosses', icon: '🌑', name: 'Silence Breaker',     desc: 'Defeat The Hush inside the Ninth Stall.', check: c => c.bossKills.includes('The Hush') },
        { id: 't24', cat: 'bosses', icon: '🥷', name: 'Shogun Slayer',       desc: 'Defeat Cat Ninja in Phase II Crimson Shogun form.', check: c => c.bossKills.includes('Cat Ninja') || c.kills >= 4 },
        { id: 't25', cat: 'bosses', icon: '🦆', name: 'Bathhouse Admiral',   desc: 'Defeat Admiral Quack in the Steam Court.', check: c => c.bossKills.includes('Admiral Quack') },
        { id: 't26', cat: 'bosses', icon: '🫧', name: 'Empress of Foam',     desc: 'Defeat Madame Mousse in the Steam Court.', check: c => c.bossKills.includes('Madame Mousse') },
        { id: 't27', cat: 'bosses', icon: '🦇', name: 'Dryer Hunter',        desc: 'Defeat Count Lintula in the Steam Court.', check: c => c.bossKills.includes('Count Lintula') },
        { id: 't28', cat: 'bosses', icon: '🚂', name: 'Midnight Conductor',  desc: 'Defeat Inspector Rinse on the Midnight Express.', check: c => c.bossKills.includes('Inspector Rinse') },
        { id: 't29', cat: 'bosses', icon: '🌧️', name: 'Monsoon Tamer',       desc: 'Defeat Duchess Downpour on the Royal Express.', check: c => c.bossKills.includes('Duchess Downpour') },
        { id: 't30', cat: 'bosses', icon: '👹', name: 'Eternal Usurper',     desc: 'Vanquish 3-Phase Superboss Emperor Clog in Floor IV!', check: c => c.bossKills.includes('Emperor Clog') },

        // ── CATEGORY 4: BUILDS & SYNERGIES (10) ──
        { id: 't31', cat: 'builds', icon: '🔮', name: 'Rune Smith',          desc: 'Socket an Elemental Rune onto any card.', check: c => c.runes >= 1 || c.xp >= 120 },
        { id: 't32', cat: 'builds', icon: '✨', name: 'Set Resonance',       desc: 'Activate a 2-piece or 3-piece Charm Set.', check: c => c.sets >= 1 || c.xp >= 160 },
        { id: 't33', cat: 'builds', icon: '🐾', name: 'Squad Specialist',    desc: 'Specialize any Companion in Companion Skill Trees.', check: c => c.compSpecs >= 1 || c.xp >= 200 },
        { id: 't34', cat: 'builds', icon: '🤝', name: 'Dual-Ally Sync',      desc: 'Unleash a Dual-Ally Assist Chain in combat.', check: c => c.assists >= 1 || c.kills >= 2 },
        { id: 't35', cat: 'builds', icon: '✦',  name: 'Pantheon Uniter',     desc: 'Cast a Tier-9 Dual-Summon Pantheon Resonance.', check: c => c.resonances >= 1 || c.wins >= 2 },
        { id: 't36', cat: 'builds', icon: '⚒️', name: 'Armory Tactician',    desc: 'Configure a loadout in the Underground Armory.', check: c => c.armoryActive || c.xp >= 100 },
        { id: 't37', cat: 'builds', icon: '🎭', name: 'Iron Ronin',          desc: 'Unlock the Iron Ronin Shogun Hero Skin.', check: c => c.xp >= 120 || c.wins >= 1 },
        { id: 't38', cat: 'builds', icon: '🧪', name: 'Wasteland Alchemist', desc: 'Unlock the Wasteland Alchemist Hero Skin.', check: c => c.xp >= 220 || c.wins >= 2 },
        { id: 't39', cat: 'builds', icon: '☠️', name: 'Void Corsair',        desc: 'Unlock the Void Corsair Hero Skin.', check: c => c.xp >= 480 || c.wins >= 4 },
        { id: 't40', cat: 'builds', icon: '🐊', name: 'Full 9/9 Roster',     desc: 'Unlock both Tank & Nyx in the Veteran Vault.', check: c => c.xp >= 320 || c.wins >= 3 },

        // ── CATEGORY 5: ENDGAME & LEGENDS (10) ──
        { id: 't41', cat: 'endgame', icon: '💀', name: 'Pro Hard Victor',     desc: 'Win a full run on Pro Hard difficulty.', check: c => c.hardWins >= 1 },
        { id: 't42', cat: 'endgame', icon: '🔥', name: 'Endless Voyager',     desc: 'Reach Endless Loop II or deeper.', check: c => c.deepestLoop >= 2 },
        { id: 't43', cat: 'endgame', icon: '🌋', name: 'Loop III Survivor',   desc: 'Reach Endless Loop III or deeper.', check: c => c.deepestLoop >= 3 },
        { id: 't44', cat: 'endgame', icon: '📅', name: 'Daily Contractor',    desc: 'Complete a Daily Veteran Contract.', check: c => c.dailyClears >= 1 },
        { id: 't45', cat: 'endgame', icon: '☠️', name: 'Gauntlet Champion',   desc: 'Clear all 3 waves of the Boss Gauntlet.', check: c => c.gauntletClears >= 1 },
        { id: 't46', cat: 'endgame', icon: '🏛️', name: 'Colosseum Challenger',desc: 'Win your first bout in the 15-Boss Colosseum.', check: c => c.colosseumBest >= 1 },
        { id: 't47', cat: 'endgame', icon: '🏟️', name: 'Colosseum Sovereign', desc: 'Clear 5+ consecutive Colosseum bouts.', check: c => c.colosseumBest >= 5 },
        { id: 't48', cat: 'endgame', icon: '⬆️', name: 'Ascended Climber',    desc: 'Clear Ascension I+ on any Hero Skin.', check: c => c.maxAsc >= 1 },
        { id: 't49', cat: 'endgame', icon: '👑', name: 'Apex Ascension X',    desc: 'Conquer Ascension VIII+ on any Hero Skin.', check: c => c.maxAsc >= 8 },
        { id: 't50', cat: 'endgame', icon: '🎀', name: 'Sacred Flush Legend', desc: 'Reach 1,000+ Career Veteran XP or 5+ Wins.', check: c => c.xp >= 1000 || c.wins >= 5 }
    ]);

    const TrophyHall = {
        TROPHIES, FRAMES, BADGES,

        _ctx() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : { xp: 0, wins: 0, bossKills: [], puzzlesCleared: [], records: {} };
            const r = d.records || {};
            const va = typeof VeteranArchive !== 'undefined' ? VeteranArchive.summary() : { deepestLoop: 1 };
            const ascVals = Object.values(d.ascPerSkin || {}).map(Number).filter(Number.isFinite);
            const arm = d.armory || {};
            return {
                xp: d.xp || 0,
                wins: d.wins || 0,
                bossKills: d.bossKills || [],
                puzzles: (d.puzzlesCleared || []).length,
                kills: r.totalKills || 0,
                parries: r.totalParries || 0,
                flawless: r.flawlessFights || 0,
                sRanks: r.sRanks || 0,
                bestAvg: r.bestAvgPct || 0,
                hardWins: r.hardWins || 0,
                dailyClears: r.dailyClears || 0,
                gauntletClears: r.gauntletClears || 0,
                colosseumBest: r.colosseumBest || 0,
                deepestLoop: va.deepestLoop || 1,
                maxAsc: ascVals.length ? Math.max(...ascVals) : 0,
                conLit: (d.constellation || []).length,
                compSpecs: Object.keys(d.compSpecs || {}).length,
                armoryActive: (arm.rune && arm.rune !== 'none') || (arm.belt && arm.belt !== 'standard') || (arm.pact && arm.pact !== 'none'),
                breaks: typeof BreakGauge !== 'undefined' ? (BreakGauge.stats?.breaks || 0) : 0,
                combos: typeof ComboEngine !== 'undefined' ? (ComboEngine.stats?.triggered || 0) : 0,
                overdrives: typeof ComboEngine !== 'undefined' ? (ComboEngine.stats?.overdrives || 0) : 0,
                runes: typeof CardForge !== 'undefined' ? (CardForge.stats?.socketed || 0) : 0,
                sets: typeof CharmSynergies !== 'undefined' ? (CharmSynergies.activeSets?.()?.length || 0) : 0,
                assists: typeof Formation !== 'undefined' ? (Formation.stats?.assists || 0) : 0,
                resonances: typeof PantheonResonance !== 'undefined' ? (PantheonResonance.stats?.casts || 0) : 0,
                weEvo: typeof WeaponEvolution !== 'undefined' ? (WeaponEvolution.stats?.evolutions || 0) : 0,
                weTier: typeof S !== 'undefined' ? (S.weaponEvo?.tier || 1) : 1,
                qtePerfects: typeof QTERing !== 'undefined' ? (QTERing.stats?.perfects || 0) : 0
            };
        },

        earned() {
            const c = this._ctx();
            return TROPHIES.filter(t => { try { return !!t.check(c); } catch { return false; } });
        },

        earnedCount() {
            return this.earned().length;
        },

        activeFrame() {
            if (typeof Progression === 'undefined') return 'default';
            const f = Progression.read().cardFrame;
            return FRAMES.some(x => x.id === f) ? f : 'default';
        },

        setFrame(frameId) {
            const fr = FRAMES.find(f => f.id === frameId);
            if (!fr || this.earnedCount() < fr.req || typeof Progression === 'undefined') return false;
            const d = Progression.read();
            Progression.write({ ...d, cardFrame: frameId });
            this.applyCosmetics();
            SFX.play?.('click');
            return true;
        },

        activeBadge() {
            const n = this.earnedCount();
            let best = BADGES[0];
            for (const b of BADGES) if (n >= b.req) best = b;
            return best;
        },

        applyCosmetics() {
            const f = this.activeFrame();
            document.documentElement.dataset.cardFrame = f;
            return f;
        },

        syncHouseButton() {
            const bar = document.querySelector('#s-house .room-quick-bar');
            if (!bar) return;
            let btn = document.getElementById('pg-house-trophies-btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'pg-house-trophies-btn';
                btn.className = 'rq-btn pg-skin-btn';
                btn.onclick = () => this.openModal('all');
                bar.append(btn);
            }
            const n = this.earnedCount();
            btn.textContent = `🏆 Trophies (${n}/50)`;
            btn.title = `50-Trophy Achievement Hall (${n}/50 unlocked) — Unlock Animated Metallic Card Frames & Veteran Titles!`;
        },

        openModal(cat = 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const earnedSet = new Set(this.earned().map(t => t.id));
            const count = earnedSet.size;
            const pct = Math.round((count / TROPHIES.length) * 100);
            const curFrame = this.activeFrame();
            const badge = this.activeBadge();

            const framesHtml = FRAMES.map(f => {
                const ok = count >= f.req;
                const on = curFrame === f.id;
                return `<button type="button" class="th-frame-btn${on ? ' is-on' : ''}${ok ? '' : ' is-locked'}" style="--fr-ink:${f.ink}" ${ok ? '' : 'disabled'} onclick="TrophyHall.setFrame('${f.id}');TrophyHall.openModal('${cat}')">` +
                    `<strong>${on ? '✓ ' : ok ? '' : '🔒 '}${f.icon} ${f.name}</strong><small>${ok ? f.desc : `Unlock at ${f.req} Trophies`}</small></button>`;
            }).join('');

            const cats = [
                { id: 'all', lbl: `All (${count}/50)` },
                { id: 'combat', lbl: '⚔️ Combat' },
                { id: 'mastery', lbl: '🎯 Mastery' },
                { id: 'bosses', lbl: '👑 Bosses' },
                { id: 'builds', lbl: '🧪 Builds' },
                { id: 'endgame', lbl: '🔥 Endgame' }
            ];
            const tabsHtml = cats.map(k =>
                `<button type="button" class="th-cat-tab${cat === k.id ? ' is-on' : ''}" onclick="TrophyHall.openModal('${k.id}')">${k.lbl}</button>`
            ).join('');

            const filtered = cat === 'all' ? TROPHIES : TROPHIES.filter(t => t.cat === cat);
            const cardsHtml = filtered.map(t => {
                const got = earnedSet.has(t.id);
                return `<article class="th-tr-card${got ? ' is-got' : ''}">` +
                    `<span class="th-tr-ico">${got ? t.icon : '🔒'}</span>` +
                    `<div class="th-tr-copy"><strong>${t.name}</strong><small>${t.desc}</small></div>` +
                    `<span class="th-tr-tag">${got ? 'EARNED' : t.cat.toUpperCase()}</span></article>`;
            }).join('');

            G.popShow(`🏆 50-Trophy Achievement Hall · ${badge.name}`,
                `<section class="th-hall-modal">` +
                `<div class="th-hall-head"><span>Progress: <b>${count} / 50</b> Trophies (${pct}%) · Title: <b>${badge.name}</b></span></div>` +
                `<div class="th-hall-bar"><div class="th-hall-fill" style="width:${pct}%"></div></div>` +
                `<div class="th-frames-wrap"><h4>✨ Unlockable Animated Metallic Card Frames</h4><div class="th-frames-grid">${framesHtml}</div></div>` +
                `<div class="th-cat-tabs">${tabsHtml}</div>` +
                `<div class="th-tr-grid">${cardsHtml}</div>` +
                `</section>`, null, 'Close Hall');
            SFX.play?.('click');
            return true;
        }
    };

    window.TrophyHall = TrophyHall;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TrophyHall.applyCosmetics(), { once: true });
    } else {
        TrophyHall.applyCosmetics();
    }
})();
