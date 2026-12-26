// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CII — ACT XIII)
// SEARCHABLE TACTICAL KEYWORD & COMBAT FORMULA GLOSSARY (18 KEYWORDS)
// Exact Multipliers, Stacking Rules & Pro Counterplay Reference
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const KEYWORDS = [
        { id: 'poise',      icon: '◆', name: 'Poise Shields',       math: '2–6 Pips',    desc: 'Armor pips on Elites/Bosses cracked by highlighted Weak-Point cards (Spice, Poison, Heavy, Combo, Pierce).' },
        { id: 'stagger',    icon: '💥', name: 'Staggered',           math: '+35% DMG',    desc: 'Breaking the last Poise pip cancels the enemy’s attack AND boosts ALL damage dealt to them by +35% for 1 turn!' },
        { id: 'vuln',       icon: '🎯', name: 'Vulnerable',          math: '+50% DMG',    desc: 'Target takes 1.5× damage from attacks. Stacks multiplicatively with Stagger (+35%) for 2.025× total burst!' },
        { id: 'weak',       icon: '⬇️', name: 'Weak',                math: '−25% ATK',    desc: 'Afflicted unit deals 25% less attack damage (0.75×). Crucial against Phase II multi-hit boss volleys.' },
        { id: 'poison',     icon: '☠️', name: 'Poison / Blight',     math: 'True DMG/Turn', desc: 'Deals direct HP damage bypassing Block each turn. Venom Detonation bursts equal to stacks without removing them!' },
        { id: 'anchored',   icon: '⚓', name: 'Anchored Block',      math: 'Persists',    desc: 'Block that does NOT expire at the start of your next turn (granted by Iron Golem, Solar Supernova & Bastion 3-pc).' },
        { id: 'intercept',  icon: '🛡', name: 'Squad Intercept',     math: '+2+ Blk',     desc: 'Playing your first Block card while an Ally is targeted shields them AND grants bonus Squad Block!' },
        { id: 'momentum',   icon: '🔥', name: 'Combo Momentum',      math: '1.0× → 1.5×', desc: 'Chaining Setup → Finisher combos scales finisher burst from 1.0× → 1.15× → 1.30× → 1.50× OVERDRIVE!' },
        { id: 'oil_spark',  icon: '🎇', name: 'Oil & Spark',         math: 'Setup Combo', desc: 'Spice/Heat setup armed for an explosive bonus finisher strike on your next Attack card.' },
        { id: 'bastion_c',  icon: '🏰', name: 'Bastion Counter',     math: 'Setup Combo', desc: 'Playing Block arms a counter-burst + extra Block on your next Attack card.' },
        { id: 'zen',        icon: '🧘', name: 'Sacred Log (Zen)',    math: 'Bristol 3–4', desc: 'Optimal Bristol stance: Draw +1 extra card each turn & trigger a free Paw-Slam after 3 cards played!' },
        { id: 'surge',      icon: '⚡', name: 'Spastic Surge',       math: 'Bristol 5–6', desc: 'Makes 1-cost Attack cards cost 0 Energy at the risk of +1 Stress — lethal for combo finish turns!' },
        { id: 'etched',     icon: '✦', name: 'Etched (+)',          math: 'Campfire Upg', desc: 'Upgraded card version with boosted Damage/Block. Preserved when duplicated at Monty’s Black Market!' },
        { id: 'runes',      icon: '💎', name: 'Socketed Runes',      math: '6 Elements',  desc: 'Ember (+4 DMG), Venom (+3 Psn), Aegis (+5 Blk), Surge (+1 Draw/Limit), Pierce (−6 Blk/+1 Vuln), Siphon (+2 Party HP).' },
        { id: 'evolution',  icon: '⚔️', name: 'Weapon Evolution',    math: '6 / 14 pts',  desc: 'Earn Mastery points via Combos, Parries, Staggers & Kills to evolve your weapon Mk I → Mk II → ✦ ASCENDED!' },
        { id: 'phase2',     icon: '👑', name: 'Phase II Awakening',  math: '50% HP',      desc: 'All 15 Bosses & Elites transform mid-fight with new art & movesets. Emperor Clog has 3 full phases (66% & 33%)!' },
        { id: 'resonance',  icon: '✨', name: 'Tier-9 Resonance',    math: 'Dual Summon', desc: 'Four secret Crown Finishers unlocked by pairing matching Pantheon Summons inside the Duel Altar.' },
        { id: 'parry',      icon: '⭐', name: 'Perfect Parry',       math: '0 HP Leak',   desc: 'Blocking 100% of an incoming enemy attack triggers Riposte counters, Weapon Mastery & Trophy progress!' }
    ];

    const KeywordGlossary = {
        KEYWORDS,
        stats: { opens: 0 },

        filter(q = '') {
            const s = String(q || '').trim().toLowerCase();
            if (!s) return KEYWORDS;
            return KEYWORDS.filter(k => `${k.name} ${k.math} ${k.desc}`.toLowerCase().includes(s));
        },

        renderList(q = '') {
            const list = this.filter(q);
            if (!list.length) return `<p class="kg-empty">No combat keyword matched "${q}".</p>`;
            return list.map(k =>
                `<article class="kg-card"><div class="kg-head"><strong>${k.icon} ${k.name}</strong><span>${k.math}</span></div><p>${k.desc}</p></article>`
            ).join('');
        },

        syncSearch(val) {
            const grid = document.querySelector('#game-popover .kg-grid');
            if (grid) grid.innerHTML = this.renderList(val);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            G.popShow(`📖 Tactical Keyword & Combat Math Glossary (${KEYWORDS.length} Terms)`,
                `<section class="kg-modal">` +
                `<input type="search" class="kg-search" placeholder="Search keywords (e.g. Stagger, Vulnerable, Poison, Anchored, Zen, Resonance)…" oninput="KeywordGlossary.syncSearch(this.value)"/>` +
                `<div class="kg-grid">${this.renderList('')}</div>` +
                `</section>`, null, 'Close Glossary');
            SFX.play?.('click');
            return true;
        }
    };

    window.KeywordGlossary = KeywordGlossary;
})();
