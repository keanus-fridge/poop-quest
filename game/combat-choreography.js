// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXCIV)
// ⚔️ AAA COMBAT CHOREOGRAPHY & CAMERA IMPACT ENGINE
// Anticipation, Lunge, Hit-Stop Flash, Zoom Punch, Shield Dome & Ribbons!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function reduced() {
        return !!document.documentElement?.classList?.contains('user-reduced-motion');
    }

    function replayClass(el, cls, ms = 420) {
        if (!el || reduced()) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
        setTimeout(() => el.classList.remove(cls), ms);
    }

    const CombatChoreography = {
        enabled: true,
        _hooked: false,
        stats: { strikes: 0, guards: 0, cameraPunches: 0, ribbons: 0 },

        setEnabled(on) {
            this.enabled = !!on;
            document.documentElement?.classList?.toggle('cc-choreo-off', !this.enabled);
            return this.enabled;
        },

        spawnRibbon(kind = 'attack') {
            if (!this.enabled || reduced()) return false;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            this.stats.ribbons++;
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('viewBox', '0 0 1000 320');
            svg.setAttribute('preserveAspectRatio', 'none');
            svg.setAttribute('class', 'cch-ribbon');
            svg.setAttribute('aria-hidden', 'true');
            const color = kind === 'block' ? '#6ef2d6' : kind === 'skill' ? '#c892ff' : '#ffd866';
            const path = kind === 'block'
                ? 'M 480 300 Q 380 180 280 170'
                : 'M 300 220 Q 520 70 760 155';
            svg.innerHTML = `<path d="${path}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="160 120" style="filter:drop-shadow(0 0 10px ${color})"/>`;
            arena.appendChild(svg);
            setTimeout(() => svg.remove(), 380);
            return true;
        },

        playHeroStrike(power = 1) {
            if (!this.enabled) return false;
            this.stats.strikes++;
            if (reduced()) return true;
            replayClass(document.getElementById('hero-fight-sprite'), 'cch-hero-strike', 400);
            replayClass(document.getElementById('enemy-sprite'), 'cch-target-hit', 280);
            this.spawnRibbon('attack');
            if (power >= 1.2) {
                this.stats.cameraPunches++;
                replayClass(document.querySelector('#s-fight .f-arena'), 'cch-arena-punch', 250);
            }
            return true;
        },

        playEnemyStrike() {
            if (!this.enabled) return false;
            if (reduced()) return true;
            replayClass(document.getElementById('enemy-sprite'), 'cch-enemy-strike', 400);
            replayClass(document.getElementById('hero-fight-sprite'), 'cch-target-hit', 280);
            return true;
        },

        playGuardRipple(color = '#6ef2d6') {
            if (!this.enabled) return false;
            this.stats.guards++;
            if (reduced()) return true;
            const heroBox = document.getElementById('hero-box');
            if (!heroBox) return true;
            const dome = document.createElement('i');
            dome.className = 'cch-shield-dome';
            dome.style.setProperty('--cch-ink', color);
            dome.setAttribute('aria-hidden', 'true');
            heroBox.appendChild(dome);
            this.spawnRibbon('block');
            setTimeout(() => dome.remove(), 560);
            return true;
        },

        previewCombo() {
            this.playHeroStrike(1.4);
            setTimeout(() => this.playGuardRipple('#6ef2d6'), 180);
            return true;
        },

        hook() {
            if (this._hooked) return;
            this._hooked = true;
            document.addEventListener('click', (e) => {
                if (!this.enabled) return;
                const cardEl = e.target?.closest?.('#hand-area .card:not(.unafford)');
                if (!cardEl) return;
                const cid = cardEl.dataset?.cid || cardEl.dataset?.cardId || '';
                const type = (typeof CARDS !== 'undefined' && CARDS[cid]?.type) || '';
                if (type === 'block') this.playGuardRipple('#6ef2d6');
                else if (type === 'skill') this.spawnRibbon('skill');
                else if (type === 'attack') this.playHeroStrike(1.0);
            }, { passive: true });
        }
    };

    window.CombatChoreography = CombatChoreography;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatChoreography.hook(), { once: true });
    } else {
        CombatChoreography.hook();
    }
})();
