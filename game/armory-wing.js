// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XLVII)
// STARTING HOUSE WING #3: THE UNDERGROUND ARMORY
// Pre-Socket Starting Rune · Customize Field Kit Belt · Sign Veteran Pacts
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RUNES = Object.freeze([
        { id: 'none',     icon: '—',  name: 'No Starting Rune', desc: 'Standard un-runed starting deck.' },
        { id: 'ember',    icon: '🔥', name: 'Ember Rune',       desc: 'Auto-socket 🔥 Ember (+4 DMG & arms Oil & Spark) on your 1st Attack.' },
        { id: 'venom',    icon: '☠️', name: 'Venom Rune',       desc: 'Auto-socket ☠️ Venom (+3 Poison) on your 1st Attack.' },
        { id: 'aegis',    icon: '🛡', name: 'Aegis Rune',       desc: 'Auto-socket 🛡 Aegis (+5 Block) on your 1st Block card.' },
        { id: 'surge',    icon: '⚡', name: 'Surge Rune',       desc: 'Auto-socket ⚡ Surge (+1 Limit Charge) on your 1st Attack.' },
        { id: 'pierce',   icon: '🎯', name: 'Piercing Rune',    desc: 'Auto-socket 🎯 Piercing (Strips 6 Block +1 Vuln) on your 1st Attack.' },
        { id: 'siphon',   icon: '🩸', name: 'Siphon Rune',      desc: 'Auto-socket 🩸 Siphon (Heals +2 HP) on your 1st Attack.' }
    ]);

    const BELTS = Object.freeze([
        { id: 'standard', icon: '🎒', name: 'Standard Medic',   kit: { potion: 1, phoenix: 1, aegis: 1, espresso: 0 }, desc: '1🧪 Gut Potion · 1🔥 Phoenix Plunger · 1🛡 Aegis Flask' },
        { id: 'breacher', icon: '⚡', name: 'Blitz Breacher',   kit: { potion: 0, phoenix: 1, aegis: 1, espresso: 2 }, desc: '0🧪 Potion · 1🔥 Phoenix · 1🛡 Aegis · 2⚡ Espresso Shots!' },
        { id: 'warden',   icon: '🛡', name: 'Fortress Warden',  kit: { potion: 1, phoenix: 1, aegis: 2, espresso: 0 }, desc: '1🧪 Potion · 1🔥 Phoenix · 2🛡 Aegis Flasks!' }
    ]);

    const PACTS = Object.freeze([
        { id: 'none',           icon: '⚖️', name: 'No Veteran Pact', xpPct: 0,  desc: 'Standard run rules · No extra risk or XP bonus.' },
        { id: 'blood_oath',     icon: '🩸', name: 'Blood Oath Pact', xpPct: 35, desc: 'Start −4 Max HP · Gain +2 Permanent STR & +35% Veteran XP!' },
        { id: 'glass_vanguard', icon: '⚡', name: 'Glass Vanguard',  xpPct: 30, desc: 'Start every fight +1⚡ Turn-1 Energy · Enemies +1 ATK & +30% XP!' },
        { id: 'cursed_vault',   icon: '💰', name: 'Cursed Treasury', xpPct: 25, desc: 'Start with +120 ATP · Campfires heal −2 HP & +25% Veteran XP!' }
    ]);

    const ArmoryWing = {
        RUNES, BELTS, PACTS,

        read() {
            const def = { rune: 'none', belt: 'standard', pact: 'none' };
            if (typeof Progression === 'undefined') return def;
            const raw = Progression.read().armory;
            if (!raw || typeof raw !== 'object') return def;
            return {
                rune: RUNES.some(r => r.id === raw.rune) ? raw.rune : 'none',
                belt: BELTS.some(b => b.id === raw.belt) ? raw.belt : 'standard',
                pact: PACTS.some(p => p.id === raw.pact) ? raw.pact : 'none'
            };
        },

        set(field, value) {
            if (typeof Progression === 'undefined') return false;
            const cur = this.read();
            if (field === 'rune' && !RUNES.some(r => r.id === value)) return false;
            if (field === 'belt' && !BELTS.some(b => b.id === value)) return false;
            if (field === 'pact' && !PACTS.some(p => p.id === value)) return false;
            cur[field] = value;
            const d = Progression.read();
            Progression.write({ ...d, armory: cur });
            SFX.play?.('click');
            this.syncHouseButton();
            return true;
        },

        xpMultiplier(state = (typeof S !== 'undefined' ? S : null)) {
            const pid = state?._armoryPact || this.read().pact;
            const p = PACTS.find(x => x.id === pid);
            return 1 + ((p?.xpPct || 0) / 100);
        },

        // Applied cleanly once when a run descends past Weapon Select!
        applyRunStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || state._armoryApplied) return false;
            const cfg = this.read();
            state._armoryApplied = true;
            state._armoryPact = cfg.pact;
            state._armoryBelt = cfg.belt;
            state._armoryRune = cfg.rune;

            // 1. Pre-Socket Starting Elemental Rune
            if (cfg.rune && cfg.rune !== 'none' && Array.isArray(state.deck) && typeof CardForge !== 'undefined') {
                const wantType = cfg.rune === 'aegis' ? 'block' : 'attack';
                const target = state.deck.find(c => !c.rune && CARDS[c.cid]?.type === wantType)
                    || state.deck.find(c => !c.rune);
                if (target) {
                    target.rune = cfg.rune;
                    G.addLog?.(`⚒️ Underground Armory: Pre-socketed ${RUNES.find(r => r.id === cfg.rune)?.icon || ''} ${cfg.rune.toUpperCase()} Rune onto ${CARDS[target.cid]?.name || target.cid}!`, 'heal');
                }
            }

            // 2. Customize Starting Field Kit Belt
            const belt = BELTS.find(b => b.id === cfg.belt);
            if (belt && cfg.belt !== 'standard' && typeof PartySurvival !== 'undefined') {
                PartySurvival.ensure(state);
                state.supplies = { ...belt.kit };
                G.addLog?.(`🎒 Underground Armory: Equipped ${belt.name} Field Belt!`, 'sys');
            }

            // 3. Apply Optional Veteran Pact
            if (cfg.pact === 'blood_oath') {
                state.hero.maxHp = Math.max(12, state.hero.maxHp - 4);
                state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
                state._armoryStrBonus = 2;
                G.addLog?.('🩸 Blood Oath Pact Active: −4 Max HP · +2 Permanent STR · +35% Veteran XP!', 'sys');
            } else if (cfg.pact === 'glass_vanguard') {
                state.enemyAttackBonus = (state.enemyAttackBonus || 0) + 1;
                G.addLog?.('⚡ Glass Vanguard Pact Active: +1 Turn-1 Energy · Enemies +1 ATK · +30% Veteran XP!', 'sys');
            } else if (cfg.pact === 'cursed_vault') {
                state.atp = (state.atp || 0) + 120;
                state._armoryRestPenalty = 2;
                G.addLog?.('💰 Cursed Treasury Pact Active: +120 Starting ATP · Campfires −2 HP · +25% Veteran XP!', 'sys');
            }
            return true;
        },

        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (state._armoryPact === 'blood_oath') {
                state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 2;
            }
            if (state._armoryPact === 'glass_vanguard') {
                state.energy = (state.energy || 0) + 1;
            }
        },

        syncHouseButton() {
            const bar = document.querySelector('#s-house .room-quick-bar');
            if (!bar) return;
            const cfg = this.read();
            let btn = document.getElementById('pg-house-armory-btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'pg-house-armory-btn';
                btn.className = 'rq-btn pg-wing-btn';
                btn.onclick = () => this.openModal();
                bar.append(btn);
            }
            const activeCount = (cfg.rune !== 'none' ? 1 : 0) + (cfg.belt !== 'standard' ? 1 : 0) + (cfg.pact !== 'none' ? 1 : 0);
            btn.textContent = activeCount > 0 ? `⚒️ Armory (${activeCount})` : '⚒️ Armory';
            btn.title = 'Starting House Wing #3: The Underground Armory — Pre-socket a Starting Rune, customize Field Kit Belt & sign Veteran Pacts!';
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const cfg = this.read();

            const runeHtml = RUNES.map(r =>
                `<button type="button" class="aw-opt${cfg.rune === r.id ? ' is-on' : ''}" onclick="ArmoryWing.set('rune','${r.id}');ArmoryWing.openModal()">` +
                `<strong>${r.icon} ${r.name}</strong><small>${r.desc}</small></button>`
            ).join('');

            const beltHtml = BELTS.map(b =>
                `<button type="button" class="aw-opt${cfg.belt === b.id ? ' is-on' : ''}" onclick="ArmoryWing.set('belt','${b.id}');ArmoryWing.openModal()">` +
                `<strong>${b.icon} ${b.name}</strong><small>${b.desc}</small></button>`
            ).join('');

            const pactHtml = PACTS.map(p =>
                `<button type="button" class="aw-opt aw-pact${cfg.pact === p.id ? ' is-on' : ''}" onclick="ArmoryWing.set('pact','${p.id}');ArmoryWing.openModal()">` +
                `<strong>${p.icon} ${p.name}${p.xpPct ? ` (+${p.xpPct}% XP)` : ''}</strong><small>${p.desc}</small></button>`
            ).join('');

            G.popShow('⚒️ Starting House Wing #3 · The Underground Armory',
                `<section class="aw-modal">` +
                `<p class="aw-sub">Customize your pre-descent tactical loadout below. All Armory choices apply automatically when you pick your weapon!</p>` +
                `<div class="aw-sec"><h4>1. Pre-Socket Starting Elemental Rune</h4><div class="aw-grid aw-runes">${runeHtml}</div></div>` +
                `<div class="aw-sec"><h4>2. Field Kit Belt Loadout</h4><div class="aw-grid aw-3">${beltHtml}</div></div>` +
                `<div class="aw-sec"><h4>3. Optional Risk / Reward Veteran Pact</h4><div class="aw-grid aw-4">${pactHtml}</div></div>` +
                `</section>`, null, 'Lock Loadout');
            SFX.play?.('click');
            return true;
        }
    };

    window.ArmoryWing = ArmoryWing;
})();
