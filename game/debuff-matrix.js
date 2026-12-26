// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXVI — ACT XXIX · S2)
// COMPLETE STATUS EFFECT, MULTIPLIER & STACKING INTERACTION MATRIX
// Exact Additive vs Multiplicative Order + Live Stacking Proof Example!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const MATRIX = [
        { icon: '🎯', name: 'Vulnerable',       type: 'MULTIPLICATIVE', val: '× 1.50',      decay: '-1/turn',      note: 'Applied after flat STR & Ember Rune bonuses; stacks multiplicatively with Stagger!' },
        { icon: '💥', name: 'Poise Staggered',  type: 'MULTIPLICATIVE', val: '× 1.35',      decay: '1 turn',       note: 'Cancels enemy action + multiplies every hit (+35%) during the break window.' },
        { icon: '🌪️', name: 'Combo Momentum',   type: 'MULTIPLICATIVE', val: '× 1.15–1.50', decay: 'Resets/fight', note: 'Chain Setup → Finisher cards to climb Heated → Unstoppable → 1.50× Overdrive!' },
        { icon: '⬇️', name: 'Weak',             type: 'MULTIPLICATIVE', val: '× 0.75',      decay: '-1/turn',      note: 'Reduces outgoing attack damage by 25% — devastating against Enemy Multi-Hit turns!' },
        { icon: '💪', name: 'Hero Strength',    type: 'ADDITIVE',       val: '+1 / hit',    decay: 'Persists',     note: 'Added to EVERY hit of Multi-Hit cards BEFORE Vulnerable/Stagger multipliers!' },
        { icon: '☠️', name: 'Poison',           type: 'ARMOR-BYPASS',   val: '100% True',   decay: '-1/turn',      note: 'Ignores Enemy Block completely; detonated at 1.5× via Venom Rupture!' },
        { icon: '🔥', name: 'Scoville Burn',    type: 'ELEMENTAL DOT',  val: '+Burn DMG',   decay: 'Ticks/turn',   note: 'Synergizes with Spice Pyromancer Set & Oil-and-Spark combos.' },
        { icon: '🌊', name: 'Undertow / Strip', type: 'PRE-HIT STRIP',  val: '-N Block',    decay: 'Instant',      note: 'Removes target Block BEFORE damage lands — always over-block Strip telegraphs!' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const DebuffMatrix = {
        MATRIX,
        stats: { opens: 0 },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cards = MATRIX.map(m =>
                `<article class="dm8-card">` +
                `<div class="dm8-head"><strong>${m.icon} ${esc(m.name)}</strong><span class="dm8-val">${esc(m.val)}</span></div>` +
                `<div class="dm8-sub"><b>${esc(m.type)}</b><span>Decay: ${esc(m.decay)}</span></div>` +
                `<p>${esc(m.note)}</p></article>`
            ).join('');

            const html = `<div class="dm8-shell">` +
                `<div class="dm8-formula"><strong>⚡ EXACT STACKING ORDER:</strong> <code>((Base + STR + Rune) × Vuln 1.50 × Stagger 1.35 × Overdrive 1.50)</code> → Example: <b>20 Base → 61 DMG!</b></div>` +
                `<div class="dm8-grid">${cards}</div>` +
                `</div>`;

            G.popShow('📐 Complete Status Effect, Multiplier & Stacking Matrix', html, null, 'Close Status Matrix');
            return true;
        }
    };

    window.DebuffMatrix = DebuffMatrix;
})();
