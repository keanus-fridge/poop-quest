// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CVII — ACT XIV)
// 4-SLOT FULL VETERAN LOADOUT PRESETS (SKIN + WEAPON + DUO + ULT + FRAME)
// Zero new localStorage keys — persisted in Progression.read().loadoutPresets
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const LoadoutPresets = {
        MAX_SLOTS: 4,
        stats: { opens: 0, saved: 0, loaded: 0 },

        readSlots() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            return Array.isArray(d.loadoutPresets) ? d.loadoutPresets.slice(0, 4) : [];
        },

        saveSlot(slotIdx, label = '') {
            if (typeof Progression === 'undefined') return false;
            const idx = Math.max(0, Math.min(3, Number(slotIdx) || 0));
            const cur = Progression.read();
            const slots = Array.isArray(cur.loadoutPresets) ? [...cur.loadoutPresets] : [];
            while (slots.length < 4) slots.push(null);

            const comps = typeof S !== 'undefined' && Array.isArray(S.companions)
                ? S.companions.map(c => c?.id).filter(Boolean).slice(0, 2)
                : ['star_fox', 'moss_rabbit'];
            const weapon = (typeof S !== 'undefined' && S.weapon) || 'w_b1';
            const entry = {
                name: String(label || `Veteran Build #${idx + 1}`).trim().slice(0, 26),
                skin: cur.skin || 'veteran',
                weapon,
                duo: comps,
                limitStyle: cur.limitStyle || 'paw_slam',
                cardFrame: cur.cardFrame || 'default',
                savedAt: new Date().toISOString().slice(0, 10)
            };
            slots[idx] = entry;
            cur.loadoutPresets = slots;
            Progression.write(cur);
            this.stats.saved++;
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('LOADOUT PRESET SAVED!', `Slot #${idx + 1}: ${entry.name}`, '🧳', '#72f2b4');
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .lp-modal')) this.openModal(`✅ Saved active build to Slot #${idx + 1}!`);
            return entry;
        },

        loadSlot(slotIdx, state = (typeof S !== 'undefined' ? S : null)) {
            const idx = Math.max(0, Math.min(3, Number(slotIdx) || 0));
            const slot = this.readSlots()[idx];
            if (!slot || typeof Progression === 'undefined') return false;
            const cur = Progression.read();
            cur.skin = slot.skin || 'veteran';
            cur.limitStyle = slot.limitStyle || 'paw_slam';
            cur.cardFrame = slot.cardFrame || 'default';
            Progression.write(cur);
            Progression.applyHeroSkin?.();
            if (state) {
                if (slot.weapon) state.weapon = slot.weapon;
                if (Array.isArray(slot.duo) && typeof COMPANIONS !== 'undefined') {
                    const pair = slot.duo.map(id => COMPANIONS[id]).filter(Boolean);
                    if (pair.length) state.companions = pair;
                }
            }
            this.stats.loaded++;
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('LOADOUT PRESET EQUIPPED!', `${slot.name} armed (Skin + Weapon + Duo + Ult)!`, '⚡', '#ffd066');
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .lp-modal')) this.openModal(`⚡ Equipped Slot #${idx + 1}: ${slot.name}!`);
            return true;
        },

        openModal(notice = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const slots = this.readSlots();
            const cards = [0, 1, 2, 3].map(i => {
                const s = slots[i];
                if (!s) {
                    return `<article class="lp-card is-empty"><div class="lp-head"><strong>Slot #${i + 1} · Empty</strong><span>OPEN</span></div>` +
                        `<p>Save your current Hero Skin, Weapon, Companion Duo, Hero Ultimate &amp; Card Frame here.</p>` +
                        `<button type="button" class="lp-btn" onclick="LoadoutPresets.saveSlot(${i})">💾 Save Current Build</button></article>`;
                }
                const skinN = Progression?.SKINS?.[s.skin]?.name || s.skin;
                const weapN = WeaponCodex?.CORE_WEAPONS?.find(w => w.id === s.weapon)?.name || s.weapon;
                const duoN = (s.duo || []).map(id => (typeof COMPANIONS !== 'undefined' && COMPANIONS[id]) ? COMPANIONS[id].name : id).join(' + ');
                return `<article class="lp-card"><div class="lp-head"><strong>Slot #${i + 1} · ${s.name}</strong><span>${s.savedAt || 'SAVED'}</span></div>` +
                    `<div class="lp-meta"><span>🎭 ${skinN}</span><span>🗡️ ${weapN}</span><span>🐾 ${duoN}</span><span>☄️ ${s.limitStyle}</span></div>` +
                    `<div class="lp-acts"><button type="button" class="lp-btn is-gold" onclick="LoadoutPresets.loadSlot(${i})">⚡ Equip Build</button>` +
                    `<button type="button" class="lp-btn" onclick="LoadoutPresets.saveSlot(${i})">💾 Overwrite</button></div></article>`;
            }).join('');

            G.popShow('🧳 4-Slot Full Veteran Loadout Presets',
                `<section class="lp-modal">` +
                `<div class="lp-sub">${notice || 'Instant 1-click switching across Skin + Weapon + Companion Duo + Hero Ultimate + Card Frame!'}</div>` +
                `<div class="lp-grid">${cards}</div>` +
                `</section>`, null, 'Close Presets');
            SFX.play?.('click');
            return true;
        }
    };

    window.LoadoutPresets = LoadoutPresets;
})();
