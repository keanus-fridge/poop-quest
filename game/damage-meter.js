// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXIX — ACT V)
// LIVE COMBAT DAMAGE METER & PER-SOURCE DPS BREAKDOWN
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DamageMeter = {
        totalDmg: 0,
        totalBlk: 0,
        bySource: {},
        byCategory: { cards: 0, combos: 0, allies: 0, runes: 0, ultimates: 0 },
        stats: { opens: 0 },

        reset() {
            this.totalDmg = 0;
            this.totalBlk = 0;
            this.bySource = {};
            this.byCategory = { cards: 0, combos: 0, allies: 0, runes: 0, ultimates: 0 };
            this.syncPill();
        },

        recordDamage(amount, sourceName = 'Attack', category = 'cards') {
            const dmg = Math.max(0, Math.round(Number(amount) || 0));
            if (!dmg) return;
            this.totalDmg += dmg;
            const key = String(sourceName || 'Attack').slice(0, 32);
            this.bySource[key] = (this.bySource[key] || 0) + dmg;
            const cat = this.byCategory[category] !== undefined ? category : 'cards';
            this.byCategory[cat] += dmg;
            this.syncPill();
        },

        recordBlock(amount) {
            const blk = Math.max(0, Math.round(Number(amount) || 0));
            if (!blk) return;
            this.totalBlk += blk;
            this.syncPill();
        },

        mvp() {
            const entries = Object.entries(this.bySource).sort((a, b) => b[1] - a[1]);
            return entries.length ? { name: entries[0][0], dmg: entries[0][1] } : null;
        },

        syncPill() {
            const top = document.querySelector('#s-fight .f-top') || document.querySelector('#s-fight .f-arena');
            if (!top || (typeof S !== 'undefined' && (S._spin || S.screen !== 'fight'))) return;
            let pill = document.getElementById('dm-dps-pill');
            if (!pill) {
                pill = document.createElement('button');
                pill.type = 'button';
                pill.id = 'dm-dps-pill';
                pill.className = 'dm-dps-pill';
                pill.onclick = () => this.openModal();
                top.append(pill);
            }
            const topSrc = this.mvp();
            pill.textContent = topSrc
                ? `📈 ${this.totalDmg} DMG · MVP: ${topSrc.name}`
                : `📈 ${this.totalDmg} DMG · 🛡 ${this.totalBlk}`;
            pill.title = 'Live Combat Damage & Block Meter — Click for full Per-Source DPS Breakdown!';
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const ranked = Object.entries(this.bySource).sort((a, b) => b[1] - a[1]).slice(0, 8);
            const maxDmg = Math.max(1, ranked[0]?.[1] || 1);
            const rows = ranked.length ? ranked.map(([name, val], i) => {
                const pct = Math.round((val / Math.max(1, this.totalDmg)) * 100);
                const w = Math.max(6, Math.round((val / maxDmg) * 100));
                return `<div class="dm-row"><div class="dm-rhead"><strong>#${i + 1} ${name}</strong><span>${val} DMG (${pct}%)</span></div><div class="dm-track"><div class="dm-fill" style="width:${w}%"></div></div></div>`;
            }).join('') : `<p class="dm-empty">Deal damage in combat to populate the live per-source DPS breakdown!</p>`;

            const c = this.byCategory;
            G.popShow('📈 Live Combat Damage & Block Meter',
                `<section class="dm-modal">` +
                `<div class="dm-kpis">` +
                `<span><b>${this.totalDmg}</b>Total Damage</span>` +
                `<span><b>${this.totalBlk}</b>Total Block</span>` +
                `<span><b>${c.combos}</b>Combo DMG</span>` +
                `<span><b>${c.allies + c.ultimates}</b>Squad &amp; Ult DMG</span>` +
                `</div>` +
                `<div class="dm-list"><h4>⚔️ Top Damage Sources This Battle</h4>${rows}</div>` +
                `</section>`, null, 'Close Meter');
            SFX.play?.('click');
            return true;
        }
    };

    window.DamageMeter = DamageMeter;
})();
