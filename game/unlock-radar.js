// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXV — ACT XVI · 86 WAVES!)
// NEXT-UNLOCK RADAR & PROGRESSION MILESTONE COMPASS
// Ranks Closest Locked Vault Items, Next Constellation Star & Foil Target!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const UnlockRadar = {
        stats: { opens: 0 },

        scan() {
            const prog = typeof Progression !== 'undefined' ? Progression.read() : { xp: 0, wins: 0, constellation: [] };
            const xp = Number(prog.xp) || 0;
            const wins = Number(prog.wins) || 0;
            const unlocks = typeof Progression !== 'undefined' && Array.isArray(Progression.UNLOCKS) ? Progression.UNLOCKS : [];

            const unlocked = [];
            const locked = [];
            unlocks.forEach(u => {
                const isOpen = u.easter
                    ? !!(prog.easterFound || (prog.puzzlesCleared?.length || 0) >= (u.reqPuzzles || 3))
                    : (xp >= (u.reqXp || 0) || wins >= (u.reqWins || 99));
                if (isOpen) unlocked.push(u);
                else {
                    const needXp = Math.max(0, (u.reqXp || 0) - xp);
                    const pct = u.reqXp ? Math.min(99, Math.round((xp / u.reqXp) * 100)) : 0;
                    locked.push({ ...u, needXp, pct });
                }
            });
            locked.sort((a, b) => a.needXp - b.needXp);

            const nextStarIn = 100 - (xp % 100);
            const spentStars = Array.isArray(prog.constellation) ? prog.constellation.length : 0;
            const totalStars = Math.min(18, Math.floor(xp / 100));
            const unspentStars = Math.max(0, totalStars - spentStars);

            // Closest card to next Mastery Foil tier
            let closestFoil = null;
            if (typeof CardMastery !== 'undefined') {
                const s = CardMastery.summary();
                const cands = s.entries.filter(e => e.next).map(e => ({ name: e.name, plays: e.plays, req: e.next.req, need: e.next.req - e.plays, tier: e.next.name }))
                    .sort((a, b) => a.need - b.need);
                closestFoil = cands[0] || null;
            }

            return { xp, wins, totalVault: unlocks.length, unlockedCount: unlocked.length, nextVault: locked.slice(0, 6), nextStarIn, unspentStars, closestFoil };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.scan();
            const rows = r.nextVault.length
                ? r.nextVault.map(u =>
                    `<div class="ur-row"><div class="ur-head"><strong>${u.name} <em>(${u.kind.toUpperCase()})</em></strong><span>${u.needXp} XP away · ${u.pct}%</span></div>` +
                    `<div class="ur-bar"><i style="width:${Math.max(4, u.pct)}%"></i></div><small>${u.desc}</small></div>`
                ).join('')
                : `<div class="ur-all">👑 ALL ${r.totalVault}/${r.totalVault} VAULT UNLOCKS MASTERED!! Push Ascension X, Floor IV Emperor Clog & 50/50 Trophies!</div>`;

            const foilTxt = r.closestFoil
                ? `🌟 Closest Prestige Foil: <b>${r.closestFoil.name}</b> (${r.closestFoil.plays}/${r.closestFoil.req} plays → ${r.closestFoil.tier})`
                : '🌟 Play any card 3× to begin earning Bronze → Gold Holo → ✦ Mythic Prismatic Foils!';

            G.popShow('📡 Next-Unlock Radar & Milestone Compass',
                `<section class="ur-modal">` +
                `<div class="ur-kpis">` +
                `<span><b>${r.unlockedCount}/${r.totalVault}</b>Vault Unlocked</span>` +
                `<span><b>${r.xp} XP</b>Veteran XP</span>` +
                `<span><b>${r.nextStarIn} XP</b>Next Star</span>` +
                `<span><b>${r.unspentStars}</b>Unspent Stars</span>` +
                `</div>` +
                `<div class="ur-foil">${foilTxt}</div>` +
                `<div class="ur-list">${rows}</div>` +
                `</section>`, null, 'Close Radar');
            SFX.play?.('click');
            return true;
        }
    };

    window.UnlockRadar = UnlockRadar;
})();
