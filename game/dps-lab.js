// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CIV — ACT XIV)
// INTERACTIVE DAMAGE FORMULA & CRIT MULTIPLIER SANDBOX ("DPS SCALING LAB")
// Live Sliders & Toggles for STR/INT, Multi-Hit, Vuln, Stagger & Momentum
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DpsLab = {
        cfg: { base: 14, stat: 3, hits: 2, vuln: true, stagger: true, weak: false, ember: true, momentum: 1.3, enemyBlk: 10 },
        stats: { opens: 0, calcs: 0 },

        compute(c = this.cfg) {
            this.stats.calcs++;
            const statBonus = (Number(c.stat) || 0) * 2;
            const runeAdd = c.ember ? 4 : 0;
            const mult = (c.vuln ? 1.5 : 1) * (c.stagger ? 1.35 : 1) * (c.weak ? 0.75 : 1) * (Number(c.momentum) || 1);
            const perHit = Math.floor(Math.max(0, (Number(c.base) || 0) + statBonus + runeAdd) * mult);
            const gross = perHit * Math.max(1, Math.min(5, Math.floor(Number(c.hits) || 1)));
            const blk = Math.max(0, Math.floor(Number(c.enemyBlk) || 0));
            const netHp = Math.max(0, gross - blk);
            const verdict = netHp >= 120 ? '👑 ONE-SHOTS BOSS PHASE II THRESHOLD!'
                : netHp >= 75 ? '💥 SHATTERS ELITES & PUSHES BOSS PHASE II!'
                    : netHp >= 40 ? '⚔️ STRONG PRO HARD BURST TURN!'
                        : '🛡 MODERATE POKE — STACK STAGGER OR VULN FOR CRIT!';
            return { perHit, gross, netHp, mult: Number(mult.toFixed(2)), verdict };
        },

        set(key, val) {
            if (!(key in this.cfg)) return;
            this.cfg[key] = val;
            if (document.querySelector('#game-popover .dpsl-modal')) this.openModal();
        },

        toggle(key) {
            if (typeof this.cfg[key] !== 'boolean') return;
            this.cfg[key] = !this.cfg[key];
            if (document.querySelector('#game-popover .dpsl-modal')) this.openModal();
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const c = this.cfg;
            const r = this.compute(c);
            const momBtns = [1.0, 1.15, 1.3, 1.5].map(m =>
                `<button type="button" class="dpsl-mbtn${c.momentum === m ? ' is-on' : ''}" onclick="DpsLab.set('momentum', ${m})">${m.toFixed(2)}×</button>`
            ).join('');

            G.popShow('🔬 Interactive Damage Formula & Crit Multiplier Lab',
                `<section class="dpsl-modal">` +
                `<div class="dpsl-hero"><div><strong>${r.netHp} NET HP DMG</strong><small>${r.perHit} × ${c.hits} hits = ${r.gross} Gross (${c.enemyBlk} Blk) · Total Mult ${r.mult}×</small></div>` +
                `<span class="dpsl-verd">${r.verdict}</span></div>` +
                `<div class="dpsl-sliders">` +
                `<label>Base Card DMG: <b>${c.base}</b><input type="range" min="4" max="45" value="${c.base}" oninput="DpsLab.set('base', Number(this.value))"/></label>` +
                `<label>Hero STR / INT: <b>+${c.stat} (+${c.stat * 2} DMG)</b><input type="range" min="0" max="10" value="${c.stat}" oninput="DpsLab.set('stat', Number(this.value))"/></label>` +
                `<label>Multi-Hit Count: <b>${c.hits}×</b><input type="range" min="1" max="5" value="${c.hits}" oninput="DpsLab.set('hits', Number(this.value))"/></label>` +
                `<label>Enemy Block: <b>${c.enemyBlk}🛡</b><input type="range" min="0" max="30" value="${c.enemyBlk}" oninput="DpsLab.set('enemyBlk', Number(this.value))"/></label>` +
                `</div>` +
                `<div class="dpsl-togs">` +
                `<button type="button" class="dpsl-tog${c.vuln ? ' is-on' : ''}" onclick="DpsLab.toggle('vuln')">🎯 Vulnerable (1.50×)</button>` +
                `<button type="button" class="dpsl-tog${c.stagger ? ' is-on' : ''}" onclick="DpsLab.toggle('stagger')">💥 Staggered (1.35×)</button>` +
                `<button type="button" class="dpsl-tog${c.ember ? ' is-on' : ''}" onclick="DpsLab.toggle('ember')">🔥 Ember Rune (+4)</button>` +
                `<button type="button" class="dpsl-tog${c.weak ? ' is-bad' : ''}" onclick="DpsLab.toggle('weak')">⬇️ Hero Weak (0.75×)</button>` +
                `</div>` +
                `<div class="dpsl-mom"><span>🔥 Combo Momentum Tier:</span><div>${momBtns}</div></div>` +
                `</section>`, null, 'Close Lab');
            SFX.play?.('click');
            return true;
        }
    };

    window.DpsLab = DpsLab;
})();
