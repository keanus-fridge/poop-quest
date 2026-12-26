// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXIII — ACT XVI)
// 8-COMBO INTERACTIVE DOJO & LIVE SPARRING DRILL LAUNCHER
// Pre-Deals Exact Setup + Finisher Hand Into 999 HP Sparring Arena!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const COMBOS = [
        { id: 'oil_spark', icon: '🔥', name: 'Oil & Spark',      setup: 'Hot Sauce / Pyro Catalyst', finisher: 'Any Attack',        hand: ['hot_sauce', 'basic_punch', 'capsaicin_burst'],    effect: 'Explosive Spice burst scaling up to 1.50× Momentum!' },
        { id: 'bastion',   icon: '🛡', name: 'Bastion Counter',  setup: 'Guard Up / Block Card',     finisher: 'Any Attack',        hand: ['guard_up', 'bastion_slam', 'basic_punch'],        effect: 'Turns defensive Block into immediate bonus counter-damage + extra Block!' },
        { id: 'venom',     icon: '☠️', name: 'Venom Detonation', setup: 'Toxic Miasma / Poison',     finisher: 'Any Attack',        hand: ['toxic_miasma', 'venom_rupture', 'basic_punch'],   effect: 'Bursts bonus DMG equal to Enemy Poison WITHOUT removing stacks!' },
        { id: 'shatter',   icon: '💥', name: 'Crack & Shatter',  setup: 'Shatter Guard / Pierce',    finisher: 'Heavy / Any Attack',hand: ['shatter_guard', 'throne_breaker', 'poise_cleaver'], effect: 'Strips enemy Block clean & stacks heavy Poise break pressure!' },
        { id: 'overclock', icon: '⚡', name: 'Overclock Surge',  setup: 'Overclock / Tempo Skill',   finisher: 'Next Attack/Skill', hand: ['overclock', 'zero_spark', 'poise_cleaver'],       effect: 'Accelerates turn energy & fuels 4-Card Overdrive!' },
        { id: 'alley_oop', icon: '🐾', name: 'Squad Alley-Oop',  setup: 'Tag-In / Companion Card',   finisher: 'Hero Attack',       hand: ['tag_team_barrage', 'porcelain_bastion', 'basic_punch'], effect: 'Chains companion assist strikes into bonus Hero burst!' },
        { id: 'stance',    icon: '✨', name: 'Stance Harmony',   setup: 'Shift Bristol Stance',      finisher: 'Next Block/Skill',  hand: ['stance_waltz', 'guard_up', 'basic_punch'],        effect: 'Refunds +1 Energy & stabilizes Stress on stance transitions!' },
        { id: 'overdrive', icon: '🌪️', name: '4-Card Overdrive', setup: 'Play 3 Cards This Turn',    finisher: '4th Card Played',   hand: ['zero_spark', 'momentum_feint', 'guard_up', 'basic_punch'], effect: '4th card triggers Flow State (+3 Blk) & Energy/Momentum surge!' }
    ];

    const ComboTrainer = {
        COMBOS,
        stats: { opens: 0, drills: 0 },

        drill(id) {
            const cb = COMBOS.find(c => c.id === id);
            if (!cb || typeof TrainingDummy === 'undefined' || typeof mkInst !== 'function' || typeof S === 'undefined') return false;
            this.stats.drills++;
            TrainingDummy.enter();
            S.energy = 5;
            S.hand = cb.hand.filter(cid => typeof CARDS !== 'undefined' && CARDS[cid]).map(cid => mkInst(cid));
            if (id === 'venom' && S.enemy?.buffs) S.enemy.buffs.poison = 6;
            if (id === 'shatter' && S.enemy) S.enemy.block = 16;
            G.updateFightUI?.();
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push(`COMBO DRILL · ${cb.name.toUpperCase()}`, `Play ${cb.setup} → ${cb.finisher} on Automaton (5⚡)!`, cb.icon, '#ffd066');
            }
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cards = COMBOS.map(c =>
                `<article class="ct-card">` +
                `<div class="ct-head"><strong>${c.icon} ${c.name}</strong><button type="button" class="ct-go" onclick="ComboTrainer.drill('${c.id}')">🥊 Drill Live</button></div>` +
                `<div class="ct-rec"><span>${c.setup}</span> → <b>${c.finisher}</b></div>` +
                `<p>${c.effect}</p></article>`
            ).join('');

            G.popShow('🔥 8-Combo Setup → Finisher Dojo & Live Sparring Drills',
                `<section class="ct-modal">` +
                `<div class="ct-sub">Click <b>🥊 Drill Live</b> on any combo to spawn the 999 HP Automaton with the exact Setup + Finisher cards pre-dealt and 5⚡ ready!</div>` +
                `<div class="ct-grid">${cards}</div>` +
                `</section>`, null, 'Close Dojo');
            SFX.play?.('click');
            return true;
        }
    };

    window.ComboTrainer = ComboTrainer;
})();
