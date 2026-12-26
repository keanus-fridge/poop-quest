// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CIII — ACT XIII)
// PRO HARD IRONMAN CONTRACT ROLLER (INFINITE CHALLENGE GENERATOR!)
// Rolls Skin + Weapon + Duo + Ascension + Objective + PQIC1: Share Code!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const OBJECTIVES = [
        'Defeat Goldie in Koi Palace before Floor III',
        'Win with a lean deck of ≤ 14 total cards',
        'Zero Gut Potions consumed across the entire run',
        'Land 3+ Boss Poise Staggers on your ascent',
        'Clear Royal Throne under 04:30 on LiveSplit HUD',
        'Forge at least 1 Mythic Hybrid Cursed Relic'
    ];

    const IronmanRoller = {
        OBJECTIVES,
        current: null,
        stats: { opens: 0, rolls: 0, accepted: 0 },

        roll(seedVal = Date.now()) {
            let h = Math.imul(Number(seedVal) || Date.now(), 2654435761) >>> 0;
            const pick = (arr) => {
                h = (Math.imul(h ^ (h >>> 15), 2246822519) + 1) >>> 0;
                return arr[h % arr.length];
            };
            const skins = ['veteran', 'ronin', 'alchemist', 'corsair'];
            const weapons = typeof WeaponCodex !== 'undefined' ? WeaponCodex.CORE_WEAPONS.map(w => w.id) : ['w_b1', 'w_wrench', 'w_ladle', 'w_scepter'];
            const comps = typeof COMPANIONS !== 'undefined' ? Object.keys(COMPANIONS) : ['star_fox', 'moss_rabbit', 'iron_boar', 'plague_crow', 'sewer_croc', 'phantom_moth'];
            const c1 = pick(comps);
            const c2 = pick(comps.filter(x => x !== c1));
            const asc = 1 + (h % 10);
            const obj = pick(OBJECTIVES);
            const stars = asc >= 8 ? 5 : asc >= 5 ? 4 : 3;
            const xpMult = 100 + asc * 15;
            const code = `PQIC1:${pick(skins)}|${pick(weapons)}|${c1},${c2}|A${asc}`;
            const [skin, weapon] = code.slice(6).split('|');
            this.current = { skin, weapon, duo: [c1, c2], asc, obj, stars, xpMult, code };
            this.stats.rolls++;
            if (document.querySelector('#game-popover .im-modal')) this.openModal();
            return this.current;
        },

        accept(state = (typeof S !== 'undefined' ? S : null)) {
            if (!this.current) this.roll();
            const c = this.current;
            if (!state) return false;
            state.weapon = c.weapon;
            if (typeof COMPANIONS !== 'undefined') {
                const pair = c.duo.map(id => COMPANIONS[id]).filter(Boolean);
                if (pair.length === 2) state.companions = pair;
            }
            state._ironmanContract = c;
            if (typeof SeedStudio !== 'undefined') SeedStudio.armSeed(c.code.slice(0, 18));
            this.stats.accepted++;
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('IRONMAN CONTRACT SIGNED!', `Ascension ${c.asc} · +${c.xpMult}% Prestige XP · ${c.obj}`, '🎲', '#ff9268');
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .im-modal')) this.openModal('✅ Ironman Contract signed & loaded into active run!');
            return true;
        },

        openModal(notice = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (!this.current) this.roll(20261226);
            const c = this.current;
            const skinName = Progression?.SKINS?.[c.skin]?.name || c.skin;
            const weapName = WeaponCodex?.CORE_WEAPONS?.find(w => w.id === c.weapon)?.name || c.weapon;
            const duoNames = c.duo.map(id => (typeof COMPANIONS !== 'undefined' && COMPANIONS[id]) ? `${COMPANIONS[id].em} ${COMPANIONS[id].name}` : id).join(' + ');

            G.popShow('🎲 Pro Hard Ironman Contract Roller (Infinite Challenges)',
                `<section class="im-modal">` +
                `<div class="im-hero"><div><span>DIFFICULTY RATING</span><strong>${'★'.repeat(c.stars)}${'☆'.repeat(5 - c.stars)} · ASCENSION ${c.asc}</strong></div>` +
                `<div class="im-mult">+${c.xpMult}% Prestige XP</div></div>` +
                `<div class="im-grid">` +
                `<span><b>🎭 Hero Skin</b>${skinName}</span>` +
                `<span><b>🗡️ Weapon</b>${weapName}</span>` +
                `<span><b>🐾 Squad Duo</b>${duoNames}</span>` +
                `<span><b>🎯 Bonus Objective</b>${c.obj}</span>` +
                `</div>` +
                `<div class="im-code-row"><code>${c.code}</code><span>${notice || 'Share this PQIC1: code with friends to race the exact same Ironman loadout!'}</span></div>` +
                `<div class="im-acts">` +
                `<button type="button" class="im-btn" onclick="IronmanRoller.roll()">🎲 Re-Roll Contract</button>` +
                `<button type="button" class="im-btn is-gold" onclick="IronmanRoller.accept()">⚔️ Sign &amp; Load Ironman Contract</button>` +
                `</div></section>`, null, 'Close Roller');
            SFX.play?.('click');
            return true;
        }
    };

    window.IronmanRoller = IronmanRoller;
})();
