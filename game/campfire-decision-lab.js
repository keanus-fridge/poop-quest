// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXVII)
// 🔥 CAMPFIRE REST VS SMITH (+) VS FREE RUNE ROI LAB
// Compare all 3 Porcelain Campfire options using live run state math!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        hpPct: 62,
        fightsToBoss: 2,
        injuredAllies: 1,
        unetchedCore: 3
    };

    const CampfireDecisionLab = {
        cfg,
        stats: { opens: 0, calcs: 0 },

        compute(override) {
            this.stats.calcs++;
            const s = { ...cfg, ...(override || {}) };

            const restScore = Math.max(5, Math.min(100, Math.round((100 - s.hpPct) * 1.05 + s.injuredAllies * 18 + (s.fightsToBoss <= 1 ? 14 : 0))));
            const smithScore = Math.max(5, Math.min(100, Math.round(42 + s.unetchedCore * 12 + s.fightsToBoss * 6 - (s.hpPct < 45 ? 25 : 0))));
            const runeScore = Math.max(5, Math.min(100, Math.round(48 + s.fightsToBoss * 8 + (s.unetchedCore >= 2 ? 12 : 0) - (s.hpPct < 40 ? 28 : 0))));

            const options = [
                { id: 'rest',  icon: '❤️', title: 'Rest & Triage',      score: restScore,  effect: 'Heal HP & patch injured/down Allies before the next fight.' },
                { id: 'smith', icon: '⚒️', title: 'Smith Etching (+)',  score: smithScore, effect: 'Permanent +2 DMG / Block on a core deck card forever.' },
                { id: 'rune',  icon: '💎', title: 'Free Rune Forge',    score: runeScore,  effect: 'Socket Ember, Venom, Aegis, Surge, Pierce or Siphon for 0 ATP.' }
            ];

            const best = options.slice().sort((a, b) => b.score - a.score)[0];
            return { ...s, options, best };
        },

        setField(k, v) {
            if (!(k in cfg)) return false;
            cfg[k] = Number(v);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();

            const cardsHtml = r.options.map(o => {
                const win = o.id === r.best.id;
                return `<div class="cdl-opt ${win ? 'is-best' : ''}">` +
                    `<div class="cdl-o-head"><strong>${o.icon} ${esc(o.title)}</strong><span>${win ? '★ BEST · ' : ''}${o.score}</span></div>` +
                    `<div class="cdl-track"><i style="width:${o.score}%"></i></div>` +
                    `<p class="cdl-eff">${esc(o.effect)}</p>` +
                    `</div>`;
            }).join('');

            const html = `<div class="cdl-shell">` +
                `<div class="cdl-controls">` +
                `<label class="cdl-field"><span>Current Hero HP: <b>${r.hpPct}%</b></span><input type="range" min="15" max="100" value="${r.hpPct}" oninput="CampfireDecisionLab.setField('hpPct', this.value)"></label>` +
                `<label class="cdl-field"><span>Fights Until Boss: <b>${r.fightsToBoss}</b></span><input type="range" min="1" max="4" value="${r.fightsToBoss}" oninput="CampfireDecisionLab.setField('fightsToBoss', this.value)"></label>` +
                `<label class="cdl-field"><span>Injured / Down Allies: <b>${r.injuredAllies}</b></span><input type="range" min="0" max="2" value="${r.injuredAllies}" oninput="CampfireDecisionLab.setField('injuredAllies', this.value)"></label>` +
                `<label class="cdl-field"><span>Un-Etched Core Cards: <b>${r.unetchedCore}</b></span><input type="range" min="0" max="6" value="${r.unetchedCore}" oninput="CampfireDecisionLab.setField('unetchedCore', this.value)"></label>` +
                `</div>` +
                `<div class="cdl-grid">${cardsHtml}</div>` +
                `<div class="cdl-actions">` +
                `<button type="button" class="cdl-btn" onclick="CardUpgradeLab?.openModal?.(S)">⚒️ Smith &amp; Rune Lab</button>` +
                `<button type="button" class="cdl-btn is-alt" onclick="HealingBudget?.openModal?.()">❤️ Survival Budget</button>` +
                `</div>` +
                `</div>`;

            G.popShow('🔥 Campfire Rest vs Smith (+) vs Free Rune ROI Lab', html, null, 'Close Campfire Lab');
            return true;
        }
    };

    window.CampfireDecisionLab = CampfireDecisionLab;
})();
