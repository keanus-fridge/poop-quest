// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CL [150!] — ACT XXV)
// PRO HARD 95% EFFICIENCY & S+ RANK MASTERY COACH
// Exact S+ Formula Simulator + Career S-Rank, Parry & Flawless Telemetry!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SRankCoach = {
        stats: { opens: 0, updates: 0 },
        sim: { energyPct: 95, hpLost: 0, parries: 2, poiseBreaks: 1, combos: 2 },

        set(k, v) {
            this.sim[k] = Number(v);
            this.stats.updates++;
            this.openModal();
        },

        score() {
            const s = this.sim;
            const raw = Math.round(s.energyPct * 0.78 - s.hpLost * 1.4 + s.parries * 6 + s.poiseBreaks * 7 + s.combos * 4);
            const finalPct = Math.max(0, Math.min(100, raw));
            const rank = finalPct >= 95 ? 'S+' : finalPct >= 88 ? 'S' : finalPct >= 78 ? 'A' : finalPct >= 66 ? 'B' : 'C';
            const unlocksFloor4 = rank === 'S+' || rank === 'S';
            return { finalPct, rank, unlocksFloor4 };
        },

        career() {
            const rec = (typeof Progression !== 'undefined' && typeof Progression.read === 'function')
                ? (Progression.read().records || {}) : {};
            return {
                bestAvgPct: Number(rec.bestAvgPct || 0),
                sRanks: Number(rec.sRanks || 0),
                flawless: Number(rec.flawlessFights || 0),
                parries: Number(rec.totalParries || 0)
            };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const res = this.score();
            const car = this.career();
            const s = this.sim;

            const html = `<div class="src-shell">` +
                `<div class="src-hero">` +
                `<div class="src-rank r-${res.rank.replace('+', 'p')}"><span>${res.rank}</span><small>${res.finalPct}% SCORE</small></div>` +
                `<div class="src-kpis">` +
                `<div><strong>${car.bestAvgPct}%</strong><span>Career Best Efficiency</span></div>` +
                `<div><strong>${car.sRanks}</strong><span>Career S / S+ Ranks</span></div>` +
                `<div><strong>${car.flawless}</strong><span>Flawless Battles</span></div>` +
                `<div class="${res.unlocksFloor4 ? 'ok' : ''}"><strong>${res.unlocksFloor4 ? 'UNLOCKS F4 ✓' : 'NEEDS S/S+'}</strong><span>Mega Cat Floor IV Gate</span></div>` +
                `</div></div>` +
                `<div class="src-sliders">` +
                `<label>Energy Spent %: <b>${s.energyPct}%</b><input type="range" min="40" max="100" value="${s.energyPct}" oninput="SRankCoach.set('energyPct',this.value)"></label>` +
                `<label>Hero HP Lost: <b>${s.hpLost} HP</b><input type="range" min="0" max="25" value="${s.hpLost}" oninput="SRankCoach.set('hpLost',this.value)"></label>` +
                `<label>Perfect Parries: <b>${s.parries}</b><input type="range" min="0" max="6" value="${s.parries}" oninput="SRankCoach.set('parries',this.value)"></label>` +
                `<label>Poise Breaks: <b>${s.poiseBreaks}</b><input type="range" min="0" max="4" value="${s.poiseBreaks}" oninput="SRankCoach.set('poiseBreaks',this.value)"></label>` +
                `</div>` +
                `<div class="src-tip">💡 <b>S+ Secret:</b> Spending 90–95% of your Energy + landing 2 Perfect Parries & 1 Poise Break guarantees <b>S+ Rank</b> even on Pro Hard — automatically unsealing Floor IV Emperor Clog!</div>` +
                `</div>`;

            G.popShow('🏆 Wave CL (150!) · Pro Hard 95% Efficiency & S+ Rank Coach', html, null, 'Close S+ Coach');
            return true;
        }
    };

    window.SRankCoach = SRankCoach;
})();
