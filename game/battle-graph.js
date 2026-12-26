// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCIII — ACT XI)
// LIVE BATTLE TELEMETRY SPARKLINE & TURN EFFICIENCY ANALYZER
// Captures Per-Turn Hero/Enemy HP, Damage, Block & Energy Efficiency %
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const BattleGraph = {
        history: [],
        stats: { opens: 0, snapshots: 0 },

        reset() {
            this.history = [];
        },

        recordTurn(entry) {
            const snap = {
                turn: Math.max(1, Number(entry?.turn) || (this.history.length + 1)),
                heroHp: Math.max(0, Number(entry?.heroHp) || 0),
                heroMax: Math.max(1, Number(entry?.heroMax) || 20),
                enemyHp: Math.max(0, Number(entry?.enemyHp) || 0),
                enemyMax: Math.max(1, Number(entry?.enemyMax) || 40),
                dmg: Math.max(0, Number(entry?.dmg) || 0),
                blk: Math.max(0, Number(entry?.blk) || 0),
                effPct: Math.max(0, Math.min(100, Math.round(Number(entry?.effPct) || 0)))
            };
            const idx = this.history.findIndex(x => x.turn === snap.turn);
            if (idx >= 0) this.history[idx] = snap;
            else this.history.push(snap);
            this.stats.snapshots++;
            return snap;
        },

        renderSvg() {
            const data = this.history.length ? this.history : [
                { turn: 1, heroHp: 22, heroMax: 22, enemyHp: 60, enemyMax: 60, dmg: 0, blk: 0, effPct: 100 }
            ];
            const W = 720, H = 210, padL = 36, padR = 20, padT = 18, padB = 28;
            const plotW = W - padL - padR, plotH = H - padT - padB;
            const xAt = (i) => data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW;
            const yAt = (pct) => padT + (1 - Math.max(0, Math.min(1, pct))) * plotH;

            const heroPts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.heroHp / d.heroMax).toFixed(1)}`).join(' ');
            const enemyPts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.enemyHp / d.enemyMax).toFixed(1)}`).join(' ');

            const grid = [0, 0.25, 0.5, 0.75, 1].map(p => {
                const y = yAt(p).toFixed(1);
                return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.08)"/>` +
                    `<text x="${padL - 6}" y="${(Number(y) + 3).toFixed(1)}" text-anchor="end" fill="#8ea2bc" font-size="9" font-family="JetBrains Mono, monospace">${Math.round(p * 100)}%</text>`;
            }).join('');

            const dots = data.map((d, i) => {
                const x = xAt(i).toFixed(1);
                const yh = yAt(d.heroHp / d.heroMax).toFixed(1);
                const ye = yAt(d.enemyHp / d.enemyMax).toFixed(1);
                return `<circle cx="${x}" cy="${yh}" r="4" fill="#6ef2a8" stroke="#08101c" stroke-width="1.5"/>` +
                    `<circle cx="${x}" cy="${ye}" r="4" fill="#ff7268" stroke="#08101c" stroke-width="1.5"/>` +
                    `<text x="${x}" y="${H - 8}" text-anchor="middle" fill="#c2d2e4" font-size="9.5" font-family="JetBrains Mono, monospace">T${d.turn}</text>`;
            }).join('');

            return `<svg class="bg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Battle HP Telemetry Sparkline">` +
                grid +
                `<polyline fill="none" stroke="#ff7268" stroke-width="2.6" stroke-linejoin="round" points="${enemyPts}"/>` +
                `<polyline fill="none" stroke="#6ef2a8" stroke-width="2.6" stroke-linejoin="round" points="${heroPts}"/>` +
                dots +
                `</svg>`;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const data = this.history;
            const peakBurst = data.reduce((m, d) => Math.max(m, d.dmg), 0);
            const totalBlk = data.reduce((s, d) => s + d.blk, 0);
            const avgEff = data.length ? Math.round(data.reduce((s, d) => s + d.effPct, 0) / data.length) : 0;

            const rows = data.map(d =>
                `<tr><td>Turn ${d.turn}</td><td>${d.heroHp}/${d.heroMax}</td><td>${d.enemyHp}/${d.enemyMax}</td>` +
                `<td>${d.dmg} DMG</td><td>${d.blk} Blk</td><td class="${d.effPct >= 90 ? 'is-pro' : ''}">${d.effPct}%${d.effPct >= 90 ? ' ★' : ''}</td></tr>`
            ).join('') || `<tr><td colspan="6" style="text-align:center;color:#9eb2c8">Play turns in combat to populate the live Battle Telemetry Graph!</td></tr>`;

            G.popShow('📉 Live Battle Telemetry Sparkline & Turn Efficiency',
                `<section class="bg-modal">` +
                `<div class="bg-kpis">` +
                `<span><b>${data.length}</b>Turns Logged</span>` +
                `<span><b>${peakBurst} DMG</b>Peak Turn Burst</span>` +
                `<span><b>${totalBlk} Blk</b>Total Mitigated</span>` +
                `<span><b>${avgEff}%</b>Avg Efficiency</span>` +
                `</div>` +
                `<div class="bg-chart">${this.renderSvg()}<div class="bg-leg"><i class="is-h"></i>Hero HP % <i class="is-e"></i>Enemy HP %</div></div>` +
                `<div class="bg-twrap"><table class="bg-table"><thead><tr><th>Turn</th><th>Hero HP</th><th>Enemy HP</th><th>Burst</th><th>Block</th><th>Efficiency</th></tr></thead><tbody>${rows}</tbody></table></div>` +
                `</section>`, null, 'Close Graph');
            SFX.play?.('click');
            return true;
        }
    };

    window.BattleGraph = BattleGraph;
})();
