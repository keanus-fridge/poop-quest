// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXVII — ACT IX)
// GILDED VETERAN CAREER PASSPORT & SOVEREIGN COMPLETION TRACKER
// Aggregates Live Progress Across All 9 Acts (58 Giga-Waves · 39 Systems)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RANKS = [
        { min: 85, crest: '👑', name: '✦ ETERNAL FLUSH GRANDMASTER', ink: '#ff90e8' },
        { min: 65, crest: '⚔️', name: 'ABYSSAL SOVEREIGN',          ink: '#ffe066' },
        { min: 45, crest: '🛡', name: 'ROYAL PORCELAIN WARDEN',     ink: '#68dcff' },
        { min: 20, crest: '🔥', name: 'GUTTER TACTICIAN',           ink: '#ff9c52' },
        { min: 0,  crest: '🪠', name: 'PORCELAIN INITIATE',         ink: '#b8c8dc' }
    ];

    const CareerPassport = {
        RANKS,
        stats: { opens: 0, copies: 0 },

        compute() {
            const p = typeof Progression !== 'undefined' ? Progression.read() : {};
            const xp = Number(p.xp) || 0;
            const wins = Number(p.wins) || 0;
            const stars = Array.isArray(p.constellation) ? p.constellation.length : 0;
            const drills = Array.isArray(p.manualSolved) ? p.manualSolved.length : 0;
            const trophyInfo = typeof TrophyHall !== 'undefined' && TrophyHall.summary ? TrophyHall.summary() : { unlocked: 0, total: 50 };
            const trophies = Number(trophyInfo.unlocked) || 0;
            const mastery = typeof CardMastery !== 'undefined' ? CardMastery.summary() : { totalCasts: 0, mastered: 0, mythics: 0 };
            const archive = typeof VeteranArchive !== 'undefined' ? VeteranArchive.summary() : { total: 0, wins: 0, deepestLoop: 1 };
            const pbMs = p.speedSplits?.pbTotalMs || 0;
            const pbStr = pbMs && typeof SpeedrunSplits !== 'undefined' ? SpeedrunSplits.fmt(pbMs) : '—';
            const bossKills = Object.keys(p.records?.kills || {}).length;
            const ascValues = Object.values(p.ascPerSkin || {}).map(Number).filter(Number.isFinite);
            const maxAsc = ascValues.length ? Math.max(...ascValues) : 0;

            const tracks = [
                { icon: '🏆', label: 'Trophies',      val: trophies,       max: 50 },
                { icon: '✨', label: 'Constellation', val: stars,          max: 18 },
                { icon: '📘', label: 'Field Drills',  val: drills,         max: 5 },
                { icon: '🌟', label: 'Gold+ Foils',   val: mastery.mastered, max: 12 },
                { icon: '🔥', label: 'Ascension Peak', val: maxAsc,        max: 10 },
                { icon: '🏟️', label: 'Boss Species',  val: bossKills,      max: 16 }
            ];
            const pct = Math.min(100, Math.round(
                tracks.reduce((sum, t) => sum + Math.min(1, t.val / Math.max(1, t.max)), 0) / tracks.length * 100
            ));
            const rank = RANKS.find(r => pct >= r.min) || RANKS[RANKS.length - 1];
            const summaryText = `POOP QUEST: SACRED FLUSH — VETERAN PASSPORT | ${rank.name} (${pct}%) | XP: ${xp} | Wins: ${wins} | Trophies: ${trophies}/50 | Foils: ${mastery.mastered} Gold+ (${mastery.mythics} Mythic) | Best Loop: ${archive.deepestLoop || 1} | Speedrun PB: ${pbStr}`;

            return { xp, wins, stars, drills, trophies, mastery, archive, pbStr, bossKills, maxAsc, tracks, pct, rank, summaryText };
        },

        copySummary() {
            const c = this.compute();
            this.stats.copies++;
            try { navigator.clipboard?.writeText?.(c.summaryText); } catch (_) {}
            const el = document.getElementById('cp-copy-msg');
            if (el) el.textContent = '📋 Career Passport copied to clipboard!';
            SFX.play?.('loot');
            return c.summaryText;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const c = this.compute();
            const bars = c.tracks.map(t => {
                const w = Math.min(100, Math.round((t.val / Math.max(1, t.max)) * 100));
                return `<div class="cp-track"><div class="cp-thead"><strong>${t.icon} ${t.label}</strong><span>${t.val}/${t.max}</span></div><div class="cp-bar"><i style="width:${w}%"></i></div></div>`;
            }).join('');

            G.popShow('🪪 Gilded Veteran Career Passport & Sovereign Completion',
                `<section class="cp-modal">` +
                `<div class="cp-hero" style="--cp-ink:${c.rank.ink}">` +
                `<div class="cp-crest">${c.rank.crest}</div>` +
                `<div class="cp-hcopy"><span>SOVEREIGN COMPLETION · ${c.pct}%</span><strong>${c.rank.name}</strong>` +
                `<small>Veteran XP: ${c.xp} · Career Wins: ${c.wins} · Lifetime Casts: ${c.mastery.totalCasts} · Speedrun PB: ${c.pbStr}</small></div>` +
                `<div class="cp-pct">${c.pct}%</div></div>` +
                `<div class="cp-tracks">${bars}</div>` +
                `<div class="cp-foot"><button type="button" class="cp-copy" onclick="CareerPassport.copySummary()">📋 Copy Shareable Passport</button>` +
                `<span id="cp-copy-msg">Acts I–IX · 58 Giga-Waves · 39 Veteran Systems Active</span></div>` +
                `</section>`, null, 'Close Passport');
            SFX.play?.('click');
            return true;
        }
    };

    window.CareerPassport = CareerPassport;
})();
