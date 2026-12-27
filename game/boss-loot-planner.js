// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXV)
// 🎁 BOSS CRATE, KEY & SUPPLY DROP PLANNER
// Compare Floor I–IV ATP, Throne Keys, Supply Crates & Relic Odds!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DIFFS = Object.freeze({
        normal: { label: 'Normal',      mult: 1.0,  rareBonus: 0 },
        hard:   { label: 'Pro Hard',    mult: 1.25, rareBonus: 10 },
        asc10:  { label: 'Ascension X', mult: 1.55, rareBonus: 20 }
    });

    const FLOORS = Object.freeze([
        { floor: 'Floor I',   icon: '🧱', boss: 'Small Intestine Boss',           baseAtp: 65,  key: '1 Throne Key',                crate: '+1 Gut Potion & +1 Aegis Flask',      rareOdds: 35, relicOdds: 60 },
        { floor: 'Floor II',  icon: '🌊', boss: 'Large Intestine Boss',           baseAtp: 90,  key: '1 Throne Key',                crate: '+1 Phoenix Plunger & +1 Espresso',    rareOdds: 55, relicOdds: 75 },
        { floor: 'Floor III', icon: '👑', boss: 'Mega Cat Sovereign',             baseAtp: 130, key: '1 Throne Key + S-Rank Seal',  crate: 'Full Supply Refill (2 Items)',        rareOdds: 80, relicOdds: 100 },
        { floor: 'Floor IV',  icon: '☠️', boss: 'Abyssal Catacombs (Emperor Clog)', baseAtp: 200, key: 'True Sovereign Crown',       crate: 'Mythic Boss Crate + 2 Phoenix',       rareOdds: 100, relicOdds: 100 }
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = { diff: 'hard' };

    const BossLootPlanner = {
        DIFFS,
        FLOORS,
        cfg,
        stats: { opens: 0, calcs: 0 },

        compute(diff = cfg.diff) {
            this.stats.calcs++;
            const dKey = DIFFS[diff] ? diff : 'hard';
            const d = DIFFS[dKey];
            const rows = FLOORS.map(f => ({
                ...f,
                atp: Math.round(f.baseAtp * d.mult),
                rarePct: Math.min(100, f.rareOdds + d.rareBonus),
                relicPct: Math.min(100, f.relicOdds + Math.round(d.rareBonus * 0.5))
            }));
            const totalAtp = rows.reduce((s, r) => s + r.atp, 0);
            return { diffKey: dKey, diffLabel: d.label, totalAtp, totalKeys: 3, totalCrates: 4, rows };
        },

        setDiff(d) {
            if (!DIFFS[d]) return false;
            cfg.diff = d;
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();

            const diffBtns = Object.entries(DIFFS).map(([k, d]) =>
                `<button type="button" class="blp-diff ${k === r.diffKey ? 'is-on' : ''}" onclick="BossLootPlanner.setDiff('${k}')">${esc(d.label)}</button>`
            ).join('');

            const cardsHtml = r.rows.map(f =>
                `<div class="blp-floor">` +
                `<div class="blp-head"><strong>${f.icon} ${esc(f.floor)} · ${esc(f.boss)}</strong><span class="blp-atp">+${f.atp} ATP</span></div>` +
                `<div class="blp-line"><b>Key Drop:</b> ${esc(f.key)}</div>` +
                `<div class="blp-line"><b>Supply Crate:</b> ${esc(f.crate)}</div>` +
                `<div class="blp-odds"><span>Rare Card: <b>${f.rarePct}%</b></span><span>Relic: <b>${f.relicPct}%</b></span></div>` +
                `</div>`
            ).join('');

            const html = `<div class="blp-shell">` +
                `<div class="blp-bar">` +
                `<div class="blp-diffs">${diffBtns}</div>` +
                `<button type="button" class="blp-btn" onclick="LootOdds?.openModal?.()">📦 Open Economy &amp; Drop Almanac</button>` +
                `</div>` +
                `<div class="blp-kpis">` +
                `<span><b>4-Floor Total ATP:</b> ${r.totalAtp}</span>` +
                `<span><b>Throne Keys:</b> ${r.totalKeys}</span>` +
                `<span><b>Boss Supply Crates:</b> ${r.totalCrates}</span>` +
                `<span><b>Mode:</b> ${esc(r.diffLabel)}</span>` +
                `</div>` +
                `<div class="blp-grid">${cardsHtml}</div>` +
                `</div>`;

            G.popShow('🎁 Boss Crate, Key & Supply Drop Planner', html, null, 'Close Loot Planner');
            return true;
        }
    };

    window.BossLootPlanner = BossLootPlanner;
})();
