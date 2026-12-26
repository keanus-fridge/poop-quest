// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCV — ACT XI)
// GRAND WEAPON ARSENAL & EVOLUTION SHOWCASE (ALL 7 WEAPONS + MK I→ASCENDED)
// Inspect Passives, Evolution Tiers & 1-Click Equip Weapon Out of Combat!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CORE_WEAPONS = [
        { id: 'w_b1', icon: '🪠', name: 'Rusty Plunger',       role: 'Balanced Brawler',   ink: '#ffad58', passive: 'First Attack each turn grants +2 Block.' },
        { id: 'w_b2', icon: '🪥', name: 'Toilet Brush',        role: 'Fast Pressure',      ink: '#68dcff', passive: 'First Attack card each turn deals +2 bonus damage.' },
        { id: 'w_b3', icon: '🚿', name: 'Bidet Hose',          role: 'Control & Cleanse',  ink: '#72f0c8', passive: 'First Skill or Block each turn removes 1 Stress.' },
        { id: 'w_b4', icon: '☣️', name: 'Toxic Waste',         role: 'Plague Setup',       ink: '#7dff66', passive: 'First Attack each turn inflicts +1 Poison.' },
        { id: 'w_wrench',  icon: '🔧', name: 'Steam Pipe Wrench',    role: 'Veteran · Poise',    ink: '#ffd066', passive: 'First 2+ Cost Attack shaves −1 extra Poise & deals +3 DMG.' },
        { id: 'w_ladle',   icon: '🌶️', name: 'Volcanic Spice Ladle', role: 'Veteran · Pyro',     ink: '#ff6e42', passive: 'First Attack deals +2 Spice DMG & arms 🔥 OIL & SPARK.' },
        { id: 'w_scepter', icon: '👑', name: 'Porcelain Scepter',    role: 'Veteran · Squad',    ink: '#d29cff', passive: 'Start fights with +1 Limit Charge & Dual-Ally Assist +3 DMG.' }
    ];

    const WeaponCodex = {
        CORE_WEAPONS,
        stats: { opens: 0, equips: 0 },

        equip(id, state = (typeof S !== 'undefined' ? S : null)) {
            if (!CORE_WEAPONS.some(w => w.id === id) || !state) return false;
            state.weapon = id;
            this.stats.equips++;
            const meta = CORE_WEAPONS.find(w => w.id === id);
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('WEAPON EQUIPPED!', `${meta.icon} ${meta.name} armed for your run!`, '🗡️', meta.ink);
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .wc-modal')) this.openModal(state);
            return true;
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cur = state?.weapon || 'w_b1';
            const evo = typeof WeaponEvolution !== 'undefined' ? WeaponEvolution.ensure(state) : { tier: 1, pts: 0 };
            const tiers = typeof WeaponEvolution !== 'undefined' ? WeaponEvolution.TIERS : [];
            const canEquip = !!(state && state.screen !== 'fight');

            const tierStrip = tiers.map(t =>
                `<span class="wc-tier${evo.tier >= t.tier ? ' is-on' : ''}" style="border-color:${t.ink}"><b>${t.tag}</b> (${t.req} pts) · ${t.desc}</span>`
            ).join('');

            const cards = CORE_WEAPONS.map(w => {
                const isCur = cur === w.id;
                return `<article class="wc-card${isCur ? ' is-cur' : ''}" style="--wc-ink:${w.ink}">` +
                    `<div class="wc-chead"><strong>${w.icon} ${w.name}</strong><span>${isCur ? '✓ ARMED' : w.role}</span></div>` +
                    `<p>${w.passive}</p>` +
                    (canEquip ? `<button type="button" class="wc-eq" onclick="WeaponCodex.equip('${w.id}')">${isCur ? '🗡️ Currently Equipped' : '⚡ Equip Weapon'}</button>` : '') +
                    `</article>`;
            }).join('');

            G.popShow('🗡️ Grand Weapon Arsenal & Evolution Showcase (7/7)',
                `<section class="wc-modal">` +
                `<div class="wc-evo-bar"><strong>Run Weapon Mastery: ${evo.pts}/14 pts (Tier ${evo.tier}/3)</strong><div class="wc-tiers">${tierStrip}</div></div>` +
                `<div class="wc-grid">${cards}</div>` +
                `</section>`, null, 'Close Arsenal');
            SFX.play?.('click');
            return true;
        }
    };

    window.WeaponCodex = WeaponCodex;
})();
