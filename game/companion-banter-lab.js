// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXIII — ACT XXVIII · S2)
// 9/9 COMPANION AFFINITY & CAMPFIRE BOND PROGRESS TRACKER
// Live Rank 1→5 Bond Progress Bars Across All 9 Gritty Companions!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SQUAD = [
        { id: 'fox',    icon: '🦊', name: 'Solara',  title: 'Astral TP-Staff Sage',    perk: 'Lv.5: +2 Starfall DMG & Free Scry' },
        { id: 'rabbit', icon: '🐰', name: 'Bramble', title: 'Three-Ply Root Knight',   perk: 'Lv.5: +3 Rootwall Block & +2 Heal' },
        { id: 'owl',    icon: '🦉', name: 'Grit',    title: 'Iron Plunger Owl',        perk: 'Lv.5: +1 Armor Pierce on Assist' },
        { id: 'bard',   icon: '🦝', name: 'Pip',     title: 'Sewer Lute Troubadour',   perk: 'Lv.5: -1 Stress on 3rd Card Played' },
        { id: 'croc',   icon: '🐊', name: 'Tank',    title: 'Cast-Iron Sewer Gator',   perk: 'Lv.5: +4 Opening Squad Block' },
        { id: 'bat',    icon: '🦇', name: 'Nyx',     title: 'Bleach-Veil Stalker',     perk: 'Lv.5: +2 Bonus Poison on Strike' },
        { id: 'cinder', icon: '🔥', name: 'Cinder',  title: 'Scoville Pyro-Scout',     perk: 'Lv.5: +2 Burn Splash on Hit' },
        { id: 'moss',   icon: '🐸', name: 'Moss',    title: 'Chapel Medic Toad',       perk: 'Lv.5: +3 Campfire Triage Recovery' },
        { id: 'vex',    icon: '🦅', name: 'Vex',     title: 'Gilded Plunger Falcon',   perk: 'Lv.5: +1 Poise Break on Opener' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const CompanionBanterLab = {
        SQUAD,
        stats: { opens: 0 },

        rows() {
            const aff = (typeof Progression !== 'undefined' && typeof Progression.read === 'function')
                ? (Progression.read().affinity || {}) : {};
            return SQUAD.map(s => {
                const raw = Number(aff[s.id] || aff[s.name.toLowerCase()] || 1);
                const rank = Math.max(1, Math.min(5, Math.floor(raw >= 5 ? 5 : raw)));
                const pct = Math.round((rank / 5) * 100);
                return { ...s, rank, pct };
            });
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.rows();
            const maxed = list.filter(x => x.rank >= 5).length;

            const cards = list.map(c =>
                `<article class="cbl-card${c.rank >= 5 ? ' max' : ''}">` +
                `<div class="cbl-head"><strong>${c.icon} ${esc(c.name)}</strong><span>Rank ${c.rank}/5</span></div>` +
                `<div class="cbl-sub">${esc(c.title)}</div>` +
                `<div class="cbl-track"><i style="width:${c.pct}%"></i></div>` +
                `<div class="cbl-perk">${esc(c.perk)}</div>` +
                `</article>`
            ).join('');

            const html = `<div class="cbl-shell">` +
                `<div class="cbl-bar">` +
                `<span>Bonded Squad: <b>${list.length}/9 Companions</b> · Max Rank (Lv.5): <b>${maxed}/9</b></span>` +
                `<div class="cbl-btns"><button type="button" onclick="AffinityCodex?.openModal?.('bonds')">📖 Campfire Cutscenes</button><button type="button" onclick="CompanionTrees?.openModal?.()">🐾 Skill Trees</button></div>` +
                `</div>` +
                `<div class="cbl-grid">${cards}</div>` +
                `</div>`;

            G.popShow('💞 9/9 Companion Affinity & Campfire Bond Tracker', html, null, 'Close Bond Tracker');
            return true;
        }
    };

    window.CompanionBanterLab = CompanionBanterLab;
})();
