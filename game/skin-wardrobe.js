// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCVII — ACT XII)
// ROYAL THRONE WARDROBE & HERO SKIN PERK COMPARATOR (5/5 SKINS!)
// Live Portraits, Ascension Peak Per Skin & 1-Click Skin Switching
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SkinWardrobe = {
        stats: { opens: 0, equips: 0 },

        isUnlocked(skin, prog) {
            if (!skin) return false;
            if (skin.id === 'veteran') return true;
            if (skin.easter) return !!(prog.easterFound || (prog.puzzlesCleared?.length || 0) >= (skin.reqPuzzles || 3));
            return (prog.xp || 0) >= (skin.reqXp || 0) || (prog.wins || 0) >= (skin.reqWins || 99);
        },

        equip(skinId) {
            if (typeof Progression === 'undefined' || !Progression.SKINS?.[skinId]) return false;
            const prog = Progression.read();
            if (!this.isUnlocked(Progression.SKINS[skinId], prog)) return false;
            prog.skin = skinId;
            Progression.write(prog);
            Progression.applyHeroSkin?.();
            this.stats.equips++;
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('HERO SKIN EQUIPPED!', `${Progression.SKINS[skinId].name} armed!`, '🎭', '#ffd066');
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .swd-modal')) this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function' || typeof Progression === 'undefined') return false;
            this.stats.opens++;
            const prog = Progression.read();
            const skins = Object.values(Progression.SKINS || {});
            const unlockedCnt = skins.filter(s => this.isUnlocked(s, prog)).length;

            const cards = skins.map(s => {
                const unl = this.isUnlocked(s, prog);
                const cur = prog.skin === s.id;
                const asc = Number(prog.ascPerSkin?.[s.id]) || 0;
                return `<article class="swd-card${cur ? ' is-cur' : ''}${unl ? '' : ' is-lock'}" style="--swd-glow:${s.glow || 'rgba(255,208,102,.4)'}">` +
                    `<div class="swd-head"><img class="swd-port" src="${s.portrait}" alt="${s.name}" />` +
                    `<div class="swd-meta"><strong>${s.name}</strong><span>${s.tag}</span><small>🔥 Best Ascension: ${asc}/10</small></div></div>` +
                    `<p class="swd-perk">⚡ ${s.perk}</p>` +
                    `<p class="swd-lore">${s.lore}</p>` +
                    `<div class="swd-foot">` +
                    (cur ? `<span class="swd-badge is-cur">✓ CURRENTLY EQUIPPED</span>`
                        : unl ? `<button type="button" class="swd-eq" onclick="SkinWardrobe.equip('${s.id}')">🎭 Equip Skin</button>`
                            : `<span class="swd-badge">🔒 ${s.reqLabel}</span>`) +
                    `</div></article>`;
            }).join('');

            G.popShow(`🎭 Royal Throne Wardrobe & Hero Skin Comparator (${unlockedCnt}/${skins.length})`,
                `<section class="swd-modal"><div class="swd-grid">${cards}</div></section>`,
                null, 'Close Wardrobe');
            SFX.play?.('click');
            return true;
        }
    };

    window.SkinWardrobe = SkinWardrobe;
})();
