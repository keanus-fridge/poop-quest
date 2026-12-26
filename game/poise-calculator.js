// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXII — ACT XXVIII · S2)
// LIVE BOSS POISE-SHIELD BREAK TURN PLANNER
// Visually Shatter 3→6 Boss Poise Pips & Verify Stagger (+35% Vuln)!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TARGETS = [
        { id: 'elite',   name: 'Floor I–II Elite',    poise: 3, weak: 'SPICE / COMBO' },
        { id: 'boss',    name: 'Two-Phase Boss',      poise: 4, weak: 'HEAVY / SPICE' },
        { id: 'megacat', name: 'Mega Cat Phase II',   poise: 5, weak: 'HEAVY / POISON' },
        { id: 'clog',    name: 'Emperor Clog Phase III', poise: 6, weak: 'HEAVY / SPICE / COMBO' }
    ];

    const BREAKERS = [
        { id: 'cleaver',  icon: '🪓', name: 'Poise Cleaver',          shave: 2, cost: 2 },
        { id: 'breaker',  icon: '🔨', name: 'Throne Breaker',         shave: 2, cost: 2 },
        { id: 'capsaicin', icon: '🌶️', name: 'Capsaicin Burst',       shave: 1, cost: 2 },
        { id: 'assist',   icon: '🤝', name: 'Dual-Ally Assist Chain', shave: 1, cost: 0 },
        { id: 'behemoth', icon: '🌋', name: 'Behemoth Summon',        shave: 3, cost: 0 },
        { id: 'waltz',    icon: '💃', name: 'Stance Waltz (Combo)',   shave: 1, cost: 1 }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const PoiseCalculator = {
        TARGETS,
        BREAKERS,
        stats: { opens: 0, hits: 0 },
        _targetId: 'clog',
        _shaved: 4,
        _energyUsed: 4,

        selectTarget(id) {
            this._targetId = id || 'clog';
            this._shaved = 0;
            this._energyUsed = 0;
            this.openModal();
        },

        apply(bid) {
            const b = BREAKERS.find(x => x.id === bid);
            if (!b) return false;
            const t = TARGETS.find(x => x.id === this._targetId) || TARGETS[3];
            this._shaved = Math.min(t.poise, this._shaved + b.shave);
            this._energyUsed += b.cost;
            this.stats.hits++;
            if (this._shaved >= t.poise) {
                try { Soundscape?.playSfx?.('parryRing'); } catch (_) {}
            }
            this.openModal();
            return this._shaved >= t.poise;
        },

        reset() {
            this._shaved = 0;
            this._energyUsed = 0;
            this.openModal();
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const t = TARGETS.find(x => x.id === this._targetId) || TARGETS[3];
            const rem = Math.max(0, t.poise - this._shaved);
            const broken = rem === 0;

            const tBtns = TARGETS.map(x =>
                `<button type="button" class="pc-pill${x.id === t.id ? ' on' : ''}" onclick="PoiseCalculator.selectTarget('${x.id}')">${esc(x.name)} (${x.poise})</button>`
            ).join('');

            const pips = Array.from({ length: t.poise }, (_, i) =>
                `<span class="pc-pip${i < rem ? ' intact' : ' broken'}">${i < rem ? '🛡️' : '💥'}</span>`
            ).join('');

            const brBtns = BREAKERS.map(b =>
                `<button type="button" class="pc-br" onclick="PoiseCalculator.apply('${b.id}')">` +
                `<strong>${b.icon} ${esc(b.name)}</strong><span>-${b.shave} Poise · ${b.cost}⚡</span></button>`
            ).join('');

            const html = `<div class="pc-shell">` +
                `<div class="pc-bar"><div class="pc-pills">${tBtns}</div><button type="button" class="pc-rst" onclick="PoiseCalculator.reset()">↺ Reset Shields</button></div>` +
                `<div class="pc-stage${broken ? ' broken' : ''}">` +
                `<div class="pc-shead"><strong>${esc(t.name)} · Weak: ${esc(t.weak)}</strong><span>Energy Used: <b>${this._energyUsed}⚡</b></span></div>` +
                `<div class="pc-pips">${pips}</div>` +
                `<div class="pc-status">${broken ? '💥 STAGGERED! Enemy Turn Skipped + All Hits Deal +35% Bonus DMG!' : `${rem} / ${t.poise} Poise Shields Remaining — Click Breakers Below!`}</div>` +
                `</div>` +
                `<div class="pc-grid">${brBtns}</div>` +
                `</div>`;

            G.popShow('🛡️ Live Boss Poise-Shield Break Turn Planner', html, null, 'Close Poise Planner');
            return true;
        }
    };

    window.PoiseCalculator = PoiseCalculator;
})();
