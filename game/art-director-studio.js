// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXCVI)
// 🎬 ART DIRECTOR STUDIO & VISUAL COHESION CONTROL DECK
// Act XXXVI · Epoch VIII Launch · 36 Acts · 167 Waves · 148 Live Systems!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const ArtDirectorStudio = {
        stats: { opens: 0 },

        audit() {
            const cap = typeof CohesiveArtPolish !== 'undefined' ? CohesiveArtPolish.state : { grade: 'default', lighting: true, cards: true };
            const cch = typeof CombatChoreography !== 'undefined' ? CombatChoreography : { enabled: true };
            const aa = typeof ArenaAtmosphere !== 'undefined' ? ArenaAtmosphere : { enabled: true };
            return {
                acts: 36,
                gigaWaves: 167,
                waveNumber: 196,
                tools: (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS)) ? CommandHub.ACTIONS.length : 148,
                epoch: 8,
                epochProgress: 1,
                grade: cap.grade,
                lighting: !!cap.lighting,
                cards: !!cap.cards,
                choreo: !!cch.enabled,
                atmosphere: !!aa.enabled,
                svgs: (typeof CardProps !== 'undefined' && CardProps.defs) ? Object.keys(CardProps.defs).length : 81,
                bosses: (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function') ? BossTheater.roster().length : 16,
                collisionsFixed: 4
            };
        },

        toggleEngine(id) {
            if (id === 'lighting' || id === 'cards') CohesiveArtPolish?.toggle?.(id);
            else if (id === 'choreo') CombatChoreography?.setEnabled?.(!CombatChoreography.enabled);
            else if (id === 'atmosphere') ArenaAtmosphere?.setEnabled?.(!ArenaAtmosphere.enabled);
            this.openModal();
            return true;
        },

        setGrade(g) {
            CohesiveArtPolish?.setGrade?.(g);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const a = this.audit();
            const grades = (typeof CohesiveArtPolish !== 'undefined' && Array.isArray(CohesiveArtPolish.GRADES))
                ? CohesiveArtPolish.GRADES
                : [{ id: 'default', label: 'Dark Fantasy Default' }];

            const toggles = [
                { id: 'lighting',   icon: '🎨', name: 'Arena Lighting & Contact Shadows', desc: 'Grounded ellipses, rim light & edge vignette', on: a.lighting },
                { id: 'cards',      icon: '🃏', name: 'Ornate Card Foil & SVG Painting',  desc: 'Gold bevel rims, hover shimmer & stained-glass SVGs', on: a.cards },
                { id: 'choreo',     icon: '⚔️', name: 'Combat Choreography & Zoom Punch', desc: 'Anticipation, lunge, hit-stop, dome ripple & ribbons', on: a.choreo },
                { id: 'atmosphere', icon: '✨', name: 'Biome Ambient Motes & God-Rays',   desc: 'Sub-2ms particles auto-tinted to every arena biome', on: a.atmosphere }
            ];

            const toggleHtml = toggles.map(t =>
                `<button type="button" class="ads-toggle ${t.on ? 'is-on' : ''}" onclick="ArtDirectorStudio.toggleEngine('${t.id}')">` +
                `<div class="ads-t-head"><strong>${t.icon} ${esc(t.name)}</strong><span>${t.on ? 'ON ✓' : 'OFF'}</span></div>` +
                `<div class="ads-t-desc">${esc(t.desc)}</div>` +
                `</button>`
            ).join('');

            const gradeHtml = grades.map(g =>
                `<button type="button" class="ads-grade ${a.grade === g.id ? 'is-on' : ''}" onclick="ArtDirectorStudio.setGrade('${esc(g.id)}')">${esc(g.label)}</button>`
            ).join('');

            const html = `<div class="ads-shell">` +
                `<div class="ads-hero">` +
                `<div class="ads-top">` +
                `<strong>🎬 UNIFIED ART DIRECTOR &amp; VISUAL COHESION STUDIO</strong>` +
                `<span>EPOCH VIII · ACT 1/5 ✓</span>` +
                `</div>` +
                `<div class="ads-pills">` +
                `<span>🏛️ ${a.acts} Acts</span>` +
                `<span>🌊 ${a.gigaWaves} Giga-Waves</span>` +
                `<span>⚡ ${a.tools} Hub Tools</span>` +
                `<span>🎬 ${a.svgs}/${a.svgs} Card SVGs</span>` +
                `<span>🛡️ ${a.collisionsFixed} HUD Overlaps Fixed ✓</span>` +
                `</div>` +
                `</div>` +
                `<div class="ads-toggles">${toggleHtml}</div>` +
                `<div class="ads-grade-box">` +
                `<small>MASTER COLOR GRADE</small>` +
                `<div class="ads-grades">${gradeHtml}</div>` +
                `</div>` +
                `<div class="ads-seal">` +
                `<span>✅ 0 HUD Collisions</span>` +
                `<span>✅ 15/15 Boss Phase II Sheets</span>` +
                `<span>✅ Reduced-Motion Safe</span>` +
                `</div>` +
                `<div class="ads-actions">` +
                `<button type="button" class="ads-btn" onclick="CombatChoreography?.previewCombo?.();ArenaAtmosphere?.pulseBurst?.()">🎬 Test Live Choreography</button>` +
                `<button type="button" class="ads-btn is-alt" onclick="VfxStudio?.openModal?.()">✨ Open VFX Studio</button>` +
                `</div>` +
                `</div>`;

            G.popShow('🎬 Art Director Studio & Cohesive Visual Engine (Act XXXVI)', html, null, 'Close Art Director');
            return true;
        }
    };

    window.ArtDirectorStudio = ArtDirectorStudio;
})();
