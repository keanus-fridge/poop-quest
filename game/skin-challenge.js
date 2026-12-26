// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXVII — ACT XXIX · S2)
// 5/5 HERO SKIN ASCENSION MASTERY & PERK SYNERGY MATRIX
// Live Ascension I→X Progress Bars Per Hero Skin + Optimal Loadout Guide!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SKINS = [
        { id: 'veteran',   icon: '⚔️', name: 'Scarred Veteran',  perk: '+2 Opening Block & Balanced Mastery', best: 'Rusty Plunger · Solara + Bramble' },
        { id: 'ronin',     icon: '🥷', name: 'Porcelain Ronin',  perk: '+2 First-Hit Crit Burst & Fast Tempo', best: 'Steam Pipe Wrench · Grit + Tank' },
        { id: 'knight',    icon: '🛡️', name: 'Porcelain Knight', perk: '+3 Squad Intercept & Armored Bastion', best: 'Rusty Plunger · Tank + Bramble' },
        { id: 'alchemist', icon: '☣️', name: 'Plague Alchemist', perk: '+1 Bonus Poison on Every Debuff Card', best: 'Toxic Waste · Nyx + Bramble' },
        { id: 'chef',      icon: '🔥', name: 'Inferno Chef',     perk: '+2 Scoville Burn & Early Spasm Surge', best: 'Volcanic Spice Ladle · Solara + Grit' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const SkinChallenge = {
        SKINS,
        stats: { opens: 0 },

        rows() {
            const d = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? Progression.read() : {};
            const map = d.ascPerSkin || {};
            const equipped = d.skin || 'veteran';
            return SKINS.map(s => {
                const asc = Math.max(0, Math.min(10, Number(map[s.id] || 0)));
                return { ...s, asc, pct: asc * 10, equipped: equipped === s.id };
            });
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.rows();
            const totalAsc = list.reduce((s, x) => s + x.asc, 0);

            const cards = list.map(s =>
                `<article class="sc5-card${s.equipped ? ' eq' : ''}">` +
                `<div class="sc5-head"><strong>${s.icon} ${esc(s.name)}${s.equipped ? ' (EQUIPPED)' : ''}</strong><span>Asc ${s.asc} / 10</span></div>` +
                `<div class="sc5-track"><i style="width:${s.pct}%"></i></div>` +
                `<div class="sc5-perk">${esc(s.perk)}</div>` +
                `<div class="sc5-best">🎯 Best Pairing: <b>${esc(s.best)}</b></div>` +
                `</article>`
            ).join('');

            const html = `<div class="sc5-shell">` +
                `<div class="sc5-bar"><span>Total Skin Ascension Stars: <b>${totalAsc} / 50</b></span>` +
                `<div class="sc5-btns"><button type="button" onclick="SkinWardrobe?.openModal?.()">🎭 Open Skin Wardrobe</button><button type="button" onclick="AscensionLadder?.openSelector?.()">🔥 Ascension Ladder</button></div></div>` +
                `<div class="sc5-grid">${cards}</div>` +
                `</div>`;

            G.popShow('🎭 5/5 Hero Skin Ascension Mastery & Perk Synergy Matrix', html, null, 'Close Skin Mastery');
            return true;
        }
    };

    window.SkinChallenge = SkinChallenge;
})();
