// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCIX — ACT XII · 70 WAVES!)
// SOVEREIGN COMMAND CENTER & PINNED FAVORITES DOCK FOR [K] HUB
// Pin Your Favorite Tools Inside ⚡ Hub [K] · Persisted in Progression!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DEFAULT_PINS = ['jukebox', 'synergy_web', 'combat_calc', 'boss_theater', 'deck_doctor', 'career_passport'];

    const HubFavorites = {
        DEFAULT_PINS,
        stats: { opens: 0, toggles: 0 },

        getPins() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            return Array.isArray(d.hubPins) && d.hubPins.length ? d.hubPins : [...DEFAULT_PINS];
        },

        isPinned(id) {
            return this.getPins().includes(id);
        },

        togglePin(id) {
            if (!id || typeof Progression === 'undefined') return false;
            const cur = Progression.read();
            const pins = Array.isArray(cur.hubPins) && cur.hubPins.length ? [...cur.hubPins] : [...DEFAULT_PINS];
            const idx = pins.indexOf(id);
            if (idx >= 0) pins.splice(idx, 1);
            else if (pins.length < 12) pins.push(id);
            cur.hubPins = pins;
            Progression.write(cur);
            this.stats.toggles++;
            SFX.play?.('click');
            if (document.querySelector('#game-popover .hf-modal')) this.openModal();
            return idx < 0;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function' || typeof CommandHub === 'undefined') return false;
            this.stats.opens++;
            const pins = this.getPins();
            const actions = CommandHub.ACTIONS || [];
            const pinnedActs = pins.map(id => actions.find(a => a.id === id)).filter(Boolean);

            const dockHtml = pinnedActs.map(a =>
                `<button type="button" class="hf-qbtn" onclick="CommandHub.launch('${a.id}')">${a.icon} ${a.name}</button>`
            ).join('') || `<span class="hf-empty">Pin any tools below for 1-click quick launch!</span>`;

            const pickerHtml = actions.map(a => {
                const on = pins.includes(a.id);
                return `<button type="button" class="hf-pick${on ? ' is-on' : ''}" onclick="HubFavorites.togglePin('${a.id}')">${on ? '⭐' : '☆'} ${a.icon} ${a.name}</button>`;
            }).join('');

            G.popShow('⭐ 70-Wave Sovereign Favorites Dock & Hub Customizer',
                `<section class="hf-modal">` +
                `<div class="hf-banner"><strong>🏆 70 GIGA-WAVES COMPLETE · ${actions.length} VETERAN SYSTEMS IN ⚡ HUB [K]!</strong>` +
                `<span>Click any ⭐ Pinned Favorite to launch instantly, or customize up to 12 favorites below.</span></div>` +
                `<div class="hf-dock">${dockHtml}</div>` +
                `<div class="hf-phead">Customize Your Pinned Favorites (${pins.length}/12)</div>` +
                `<div class="hf-picker">${pickerHtml}</div>` +
                `</section>`, null, 'Close Favorites');
            SFX.play?.('click');
            return true;
        }
    };

    window.HubFavorites = HubFavorites;
})();
