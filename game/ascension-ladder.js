// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXVI)
// 10-TIER ASCENSION MASTERY LADDER (ASCENSION I → X · PER HERO SKIN!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TIERS = Object.freeze([
        { lv: 1,  roman: 'I',    name: 'Hardened Pipes',    ink: '#ffd27a', desc: 'All enemies gain +10% Max HP (+10% Veteran XP).' },
        { lv: 2,  roman: 'II',   name: 'Sharp Plungers',    ink: '#ffb85c', desc: 'All enemies gain +1 Attack damage.' },
        { lv: 3,  roman: 'III',  name: 'Iron Plated',       ink: '#ff9e48', desc: 'Elites & Bosses start every fight with +4 Opening Block.' },
        { lv: 4,  roman: 'IV',   name: 'Brittle Shields',   ink: '#ff8440', desc: 'Player Block cards grant −1 Block (min 1).' },
        { lv: 5,  roman: 'V',    name: 'Heavy Poise',       ink: '#ff6c48', desc: 'Elites & Bosses gain +1 Max Poise Shield.' },
        { lv: 6,  roman: 'VI',   name: 'Double-Tax Shop',   ink: '#ff5862', desc: 'Monty’s Shop prices increase by +20%.' },
        { lv: 7,  roman: 'VII',  name: 'Pressure Leak',     ink: '#ff4a7c', desc: 'Start every fight with +2.0 Stress.' },
        { lv: 8,  roman: 'VIII', name: 'Relentless Phase II', ink: '#e24aff', desc: 'Boss Phase II transformations gain +1 STR & +6 extra Block.' },
        { lv: 9,  roman: 'IX',   name: 'Thin Rations',      ink: '#c858ff', desc: 'Start every run with −2 Max HP.' },
        { lv: 10, roman: 'X',    name: 'Apex Sovereign',    ink: '#ffe066', desc: 'All enemies start with +1 STR · +100% Bonus Veteran XP & 👑 A10 Crown!' }
    ]);

    const AscensionLadder = {
        TIERS,
        selected: 0, // 0 = Off, 1..10 = Ascension I..X

        unlockedForSkin(skinId) {
            if (typeof Progression === 'undefined') return 1;
            const d = Progression.read();
            const map = d.ascPerSkin || {};
            const cleared = Math.max(0, Math.min(10, Number(map[skinId || d.skin || 'veteran']) || 0));
            // Level 1 is always available to challenge; each clear unlocks the next tier up to 10!
            return Math.min(10, Math.max(1, cleared + 1));
        },

        highestCleared(skinId) {
            if (typeof Progression === 'undefined') return 0;
            const d = Progression.read();
            const map = d.ascPerSkin || {};
            return Math.max(0, Math.min(10, Number(map[skinId || d.skin || 'veteran']) || 0));
        },

        activeLevel(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 0;
            const lv = Number(state.ascensionTier ?? this.selected) || 0;
            return Math.max(0, Math.min(10, Math.floor(lv)));
        },

        xpMultiplier(state = (typeof S !== 'undefined' ? S : null)) {
            const lv = this.activeLevel(state);
            return lv <= 0 ? 1 : (lv >= 10 ? 2.0 : 1 + lv * 0.1);
        },

        shopPriceMultiplier(state = (typeof S !== 'undefined' ? S : null)) {
            return this.activeLevel(state) >= 6 ? 1.2 : 1;
        },

        setLevel(lv) {
            const skinId = typeof Progression !== 'undefined' ? Progression.activeSkin().id : 'veteran';
            const maxAvail = this.unlockedForSkin(skinId);
            this.selected = Math.max(0, Math.min(maxAvail, Math.floor(Number(lv) || 0)));
            if (typeof S !== 'undefined') S.ascensionTier = this.selected;
            this.syncHouseButton();
            SFX.play?.('click');
            return this.selected;
        },

        // Apply run-start Ascension IX (-2 Max HP) once per run
        onRunStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            state.ascensionTier = this.selected;
            if (this.activeLevel(state) >= 9 && !state._asc9Applied) {
                state._asc9Applied = true;
                state.hero.maxHp = Math.max(10, state.hero.maxHp - 2);
                state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
            }
        },

        // Apply fight-start Ascension modifiers (A1, A2, A3, A5, A7, A10!)
        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            const lv = this.activeLevel(state);
            if (!lv || !state?.enemy) return;
            const foe = state.enemy;
            if (lv >= 1) {
                const extra = Math.max(2, Math.round(foe.maxHp * 0.10));
                foe.maxHp += extra;
                foe.hp += extra;
            }
            if (lv >= 2) {
                foe.ascensionAttackBonus = (foe.ascensionAttackBonus || 0) + 1;
            }
            if (lv >= 3 && (foe.isElite || foe.isBoss)) {
                foe.block = (foe.block || 0) + 4;
            }
            if (lv >= 5 && (foe.isElite || foe.isBoss) && typeof BreakGauge !== 'undefined') {
                BreakGauge.ensure(foe);
                foe._maxPoise = Math.min(7, (foe._maxPoise || 4) + 1);
                foe._poise = foe._maxPoise;
                BreakGauge.render();
            }
            if (lv >= 7) {
                state.stress = Math.min(15, Math.round(((state.stress || 0) + 2) * 10) / 10);
            }
            if (lv >= 10 && foe.buffs) {
                foe.buffs.strength = (foe.buffs.strength || 0) + 1;
            }
            const t = TIERS[lv - 1];
            G.addLog?.(`🔥 ASCENSION ${t.roman} (${t.name}): Escalated modifiers active!`, 'sys');
        },

        // A4 Brittle Shields (-1 Block on Block cards, min 1)
        adjustBlock(blk, state = (typeof S !== 'undefined' ? S : null)) {
            if (this.activeLevel(state) >= 4) return Math.max(1, blk - 1);
            return blk;
        },

        // A8 Relentless Phase II (+1 STR & +6 extra Block on Boss Phase II!)
        onBossPhaseTwo(enemy, state = (typeof S !== 'undefined' ? S : null)) {
            if (this.activeLevel(state) < 8 || !enemy) return;
            enemy.block = (enemy.block || 0) + 6;
            if (enemy.buffs) enemy.buffs.strength = (enemy.buffs.strength || 0) + 1;
            G.addLog?.('🔥 Ascension VIII (Relentless Phase II): Boss gained +6 Block & +1 STR!', 'dmg');
        },

        // Record permanent clear per Hero Skin upon defeating The Mega Cat!
        recordWin(state = (typeof S !== 'undefined' ? S : null)) {
            const lv = this.activeLevel(state);
            if (!lv || typeof Progression === 'undefined') return 0;
            const d = Progression.read();
            const skinId = state?._activeSkinId || d.skin || 'veteran';
            const map = { ...(d.ascPerSkin || {}) };
            if (lv > (map[skinId] || 0)) {
                map[skinId] = lv;
                Progression.write({ ...d, ascPerSkin: map });
            }
            return map[skinId] || lv;
        },

        // Mount Ascension selector button in Starting House prep bar
        syncHouseButton() {
            const bar = document.querySelector('#s-house .house-top-actions') || document.querySelector('#s-house .prep-actions') || document.getElementById('pg-house-skin-btn')?.parentElement;
            if (!bar) return;
            let btn = document.getElementById('asc-house-btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'asc-house-btn';
                btn.className = 'rq-btn asc-house-btn';
                btn.onclick = () => this.openSelector();
                bar.append(btn);
            }
            const lv = this.selected;
            const t = lv > 0 ? TIERS[lv - 1] : null;
            btn.classList.toggle('is-active', lv > 0);
            btn.textContent = lv > 0 ? `🔥 Asc ${t.roman}` : '🔥 Asc Off';
            btn.title = lv > 0
                ? `Ascension ${t.roman} (${t.name}) Active — +${Math.round((this.xpMultiplier({ ascensionTier: lv }) - 1) * 100)}% XP. Click to change tier.`
                : '10-Tier Ascension Mastery Ladder (I → X): Click to arm escalating challenge tiers!';
        },

        // Panoramic 10-Tier Ascension Selector Modal
        openSelector() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const skin = typeof Progression !== 'undefined' ? Progression.activeSkin() : { id: 'veteran', name: 'Scarred Veteran' };
            const maxAvail = this.unlockedForSkin(skin.id);
            const best = this.highestCleared(skin.id);

            const rows = TIERS.map(t => {
                const locked = t.lv > maxAvail;
                const active = this.selected === t.lv;
                const cleared = t.lv <= best;
                return `<button type="button" class="asc-row${active ? ' is-on' : ''}${locked ? ' is-locked' : ''}${cleared ? ' is-cleared' : ''}" style="--asc-ink:${t.ink}" ${locked ? 'disabled' : ''} onclick="AscensionLadder.setLevel(${t.lv});AscensionLadder.openSelector()">` +
                    `<span class="asc-num">${locked ? '🔒' : cleared ? '👑' : '🔥'} A${t.roman}</span>` +
                    `<span class="asc-copy"><strong>${t.name}</strong><small>${t.desc}</small></span>` +
                    `<span class="asc-tag">${active ? '✓ ARMED' : cleared ? 'CLEARED' : locked ? `Clear A${TIERS[t.lv - 2].roman}` : 'SELECT'}</span>` +
                    `</button>`;
            }).join('');

            G.popShow(`🔥 10-Tier Ascension Mastery Ladder · ${skin.name}`,
                `<section class="asc-modal">` +
                `<div class="asc-head">` +
                `<span>Skin Record: <b>${best > 0 ? `Ascension ${TIERS[best - 1].roman} Cleared` : 'None yet'}</b> · Modifiers stack cumulatively!</span>` +
                `<button type="button" class="asc-off-btn${this.selected === 0 ? ' is-on' : ''}" onclick="AscensionLadder.setLevel(0);AscensionLadder.openSelector()">Turn Off (Base Run)</button>` +
                `</div>` +
                `<div class="asc-grid">${rows}</div>` +
                `</section>`, null, 'Confirm');
            SFX.play?.('click');
            return true;
        },

        // Sync live Ascension badge in Map & Fight HUD
        syncHudBadge(container, id) {
            if (!container) return;
            let el = document.getElementById(id);
            const lv = this.activeLevel(S);
            if (!lv) { el?.remove(); return; }
            const t = TIERS[lv - 1];
            if (!el) {
                el = document.createElement('span');
                el.id = id;
                el.className = 'asc-hud-pill';
                container.prepend(el);
            }
            el.style.setProperty('--asc-ink', t.ink);
            el.textContent = `🔥 ASC ${t.roman}`;
            el.title = `Ascension ${t.roman} (${t.name}): All tiers A1–A${t.roman} active! (+${Math.round((this.xpMultiplier(S) - 1) * 100)}% XP)`;
        }
    };

    window.AscensionLadder = AscensionLadder;
})();
