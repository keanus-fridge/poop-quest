// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CIX — ACT XV)
// 9/9 GRITTY COMPANION ROSTER & TALENT SYNERGY STUDIO
// Inspect All 9 Companions, Skill Specs, Affinity Ranks & Roles Side-by-Side
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SquadStudio = {
        _role: 'all',
        stats: { opens: 0 },

        roster() {
            if (typeof COMPANIONS === 'undefined') return [];
            return Object.values(COMPANIONS).filter(c => c && c.id).map(c => {
                const txt = `${c.role || ''} ${c.buffDesc || ''}`.toLowerCase();
                const cat = /block|warden|sapper|brawler|tank/.test(txt) ? 'tank'
                    : /poison|assassin|alchemist|burst|storm/.test(txt) ? 'burst'
                        : 'tempo';
                return { ...c, cat };
            });
        },

        filter(cat = 'all') {
            const list = this.roster();
            return cat === 'all' ? list : list.filter(c => c.cat === cat);
        },

        setRole(cat) {
            this._role = cat;
            this.openModal(cat);
        },

        openModal(cat = this._role || 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this._role = cat;
            this.stats.opens++;
            const all = this.roster();
            const prog = typeof Progression !== 'undefined' ? Progression.read() : {};
            const specs = prog.compSpecs || {};

            const tabs = [
                { id: 'all',   lbl: `All (${all.length})` },
                { id: 'tank',  lbl: '🛡 Tank / Block' },
                { id: 'burst', lbl: '☠️ Burst / Poison' },
                { id: 'tempo', lbl: '⚡ Tempo / Support' }
            ].map(t => `<button type="button" class="sqs-tab${cat === t.id ? ' is-on' : ''}" onclick="SquadStudio.setRole('${t.id}')">${t.lbl}</button>`).join('');

            const cards = this.filter(cat).map(c => {
                const rank = typeof AffinityCodex !== 'undefined' ? (AffinityCodex.rankOf?.(c.id) || 1) : 1;
                const spec = specs[c.id] || 'Base Spec';
                const hp = typeof PartySurvival !== 'undefined' ? (PartySurvival.maxHpFor?.(c.id) || 18) : 18;
                return `<article class="sqs-card" style="--sqs-ink:${c.accent || '#ffd066'}">` +
                    `<div class="sqs-head"><strong>${c.em} ${c.name}</strong><span>♥ ${hp} HP · Lv.${rank}</span></div>` +
                    `<div class="sqs-role">${c.role || 'Veteran Ally'}</div>` +
                    `<p>${c.buffDesc || 'Loyal bathroom-badass companion.'}</p>` +
                    `<div class="sqs-foot"><span>Branch: <b>${spec}</b></span></div></article>`;
            }).join('');

            G.popShow(`🐾 9/9 Gritty Companion Roster & Talent Studio`,
                `<section class="sqs-modal">` +
                `<div class="sqs-top"><div class="sqs-tabs">${tabs}</div>` +
                `<div class="sqs-jumps"><button type="button" onclick="CompanionTrees?.openModal?.()">🌳 Skill Trees</button>` +
                `<button type="button" onclick="DuoMatrix?.openModal?.()">💞 36 Duos</button></div></div>` +
                `<div class="sqs-grid">${cards}</div>` +
                `</section>`, null, 'Close Studio');
            SFX.play?.('click');
            return true;
        }
    };

    window.SquadStudio = SquadStudio;
})();
