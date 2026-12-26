// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXI)
// 🏠 PRE-RUN STARTING HOUSE & 3-WING PREP COCKPIT
// Unified readiness check across Kitchen/Diet, Wardrobe/Squad & Armory!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const StartingHousePlanner = {
        stats: { opens: 0 },

        snapshot(state = (typeof S !== 'undefined' ? S : null)) {
            const prog = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? (Progression.read() || {}) : {};
            const foods = Array.isArray(state?.foods) ? state.foods : [];
            const comps = Array.isArray(state?.companions) ? state.companions : [];
            const wins = Number(prog.wins || 0);
            const armory = prog.armory || {};
            const rune = armory.rune || 'none';
            const belt = armory.belt || 'standard';
            const pact = armory.pact || 'none';
            const skinId = prog.skin || 'veteran';
            const skinName = (typeof Progression !== 'undefined' && Progression.SKINS?.[skinId]?.name) || skinId;
            const presetsCount = Array.isArray(prog.presets) ? prog.presets.length : 0;

            const basementUnlocked = wins >= 1 || !!(prog.basementUnlocked);
            const rooftopUnlocked = wins >= 3 || !!(prog.rooftopUnlocked);

            const wings = [
                {
                    id: 'kitchen',
                    icon: '🍽️',
                    title: 'Kitchen & Diet Wing',
                    items: [
                        { label: `Meals Selected: ${foods.length ? foods.join(', ') : 'None yet (Default Gut)'}`, ready: foods.length > 0 },
                        { label: `House Wings: Kitchen ✓ · Basement ${basementUnlocked ? '✓' : '🔒'} · Rooftop ${rooftopUnlocked ? '✓' : '🔒'}`, ready: basementUnlocked },
                        { label: `Bristol Target: ${state?.archetype?.name || 'Balanced'}`, ready: true }
                    ],
                    actions: [
                        { label: '🍽️ Open Diet Lab', fn: 'DietLab?.openModal?.()' }
                    ]
                },
                {
                    id: 'wardrobe',
                    icon: '🎭',
                    title: 'Wardrobe & Squad Wing',
                    items: [
                        { label: `Active Skin: ${skinName}`, ready: true },
                        { label: `Active Duo: ${comps.length ? comps.map(c => c.name || c.id).slice(0, 2).join(' + ') : 'Draft pending'}`, ready: comps.length >= 2 },
                        { label: `Career Wins: ${wins} · XP: ${Number(prog.xp || 0)}`, ready: wins > 0 || Number(prog.xp || 0) > 0 }
                    ],
                    actions: [
                        { label: '🎭 Skin Wardrobe', fn: 'SkinWardrobe?.openModal?.()' },
                        { label: '💞 9×9 Duo Matrix', fn: 'DuoMatrix?.openModal?.()' }
                    ]
                },
                {
                    id: 'armory',
                    icon: '⚒️',
                    title: 'Armory & Presets Wing',
                    items: [
                        { label: `Starting Rune: ${rune === 'none' ? 'Empty Socket' : rune}`, ready: rune !== 'none' },
                        { label: `Utility Belt: ${belt}`, ready: true },
                        { label: `Pact: ${pact === 'none' ? 'Standard' : pact} · Saved Presets: ${presetsCount}/4`, ready: presetsCount > 0 || pact !== 'none' }
                    ],
                    actions: [
                        { label: '⚒️ Armory Wing', fn: 'ArmoryWing?.openModal?.()' },
                        { label: '🧳 Loadout Presets', fn: 'LoadoutPresets?.openModal?.()' }
                    ]
                }
            ];

            const flat = wings.flatMap(w => w.items);
            const readyCount = flat.filter(i => i.ready).length;
            const readinessPct = Math.round((readyCount / Math.max(1, flat.length)) * 100);

            return { wings, readyCount, totalChecks: flat.length, readinessPct };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const snap = this.snapshot(state);

            const wingHtml = snap.wings.map(w => {
                const items = w.items.map(it =>
                    `<li class="${it.ready ? 'is-ready' : 'is-pending'}">${it.ready ? '✅' : '○'} ${esc(it.label)}</li>`
                ).join('');
                const btns = w.actions.map(a =>
                    `<button type="button" class="shp-btn" onclick="${a.fn}">${esc(a.label)}</button>`
                ).join('');
                return `<section class="shp-wing">` +
                    `<h4>${w.icon} ${esc(w.title)}</h4>` +
                    `<ul class="shp-list">${items}</ul>` +
                    `<div class="shp-actions">${btns}</div>` +
                    `</section>`;
            }).join('');

            const html = `<div class="shp-shell">` +
                `<div class="shp-hero">` +
                `<div class="shp-hero-top">` +
                `<strong>🏠 Starting House Pre-Run Readiness</strong>` +
                `<span>${snap.readinessPct}% READY (${snap.readyCount}/${snap.totalChecks} Checks)</span>` +
                `</div>` +
                `<div class="shp-track"><i style="width:${snap.readinessPct}%"></i></div>` +
                `</div>` +
                `<div class="shp-grid">${wingHtml}</div>` +
                `</div>`;

            G.popShow('🏠 Pre-Run Starting House & 3-Wing Prep Cockpit', html, null, 'Close House Cockpit');
            return true;
        }
    };

    window.StartingHousePlanner = StartingHousePlanner;
})();
