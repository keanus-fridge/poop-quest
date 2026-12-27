/* Wave CCXIX — Ornate Rotating Sacred Arcane Floor Circles */
(() => {
    'use strict';

    const THEMES = {
        gold: { outer: '#f6cb6d', inner: '#fff1bc', glow: 'rgba(255, 206, 98, 0.65)' },
        aqua: { outer: '#5ee8ff', inner: '#e2fbff', glow: 'rgba(94, 232, 255, 0.65)' },
        crimson: { outer: '#ff6472', inner: '#ffd2b8', glow: 'rgba(255, 86, 92, 0.72)' },
        violet: { outer: '#c28aff', inner: '#f2e4ff', glow: 'rgba(194, 138, 255, 0.68)' }
    };

    const SummonCircleFx = {
        THEMES,
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            circles: 0,
            lastTheme: null
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) document.getElementById('scf-circle-fx')?.remove();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        playCircle(theme = 'gold', targetId = 'hero-box') {
            const key = THEMES[theme] ? theme : 'gold';
            const pal = THEMES[key];
            this.stats.circles++;
            this.stats.lastTheme = key;

            if (!this._enabled || this.reducedMotion()) return key;

            const host = document.getElementById(targetId) || document.getElementById('s-fight');
            if (!host) return key;

            document.getElementById('scf-circle-fx')?.remove();
            clearTimeout(this._timer);

            const fx = document.createElement('div');
            fx.id = 'scf-circle-fx';
            fx.className = 'scf-circle-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.style.setProperty('--scf-glow', pal.glow);
            fx.innerHTML =
                `<svg viewBox="0 0 220 220" width="220" height="220">` +
                `  <circle cx="110" cy="110" r="100" fill="none" stroke="${pal.outer}" stroke-width="2.5" stroke-dasharray="10 6"/>` +
                `  <circle cx="110" cy="110" r="88" fill="none" stroke="${pal.inner}" stroke-width="1.4" opacity="0.85"/>` +
                `  <polygon points="110,24 184,152 36,152" fill="none" stroke="${pal.outer}" stroke-width="2" opacity="0.9"/>` +
                `  <polygon points="110,196 184,68 36,68" fill="none" stroke="${pal.inner}" stroke-width="1.8" opacity="0.85"/>` +
                `  <circle cx="110" cy="110" r="38" fill="none" stroke="${pal.outer}" stroke-width="2"/>` +
                `  <circle cx="110" cy="110" r="10" fill="${pal.inner}" opacity="0.9"/>` +
                `</svg>`;

            host.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 1160);
            return key;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof CombatEntrances !== 'undefined' && typeof CombatEntrances.playPhaseShatter === 'function') {
                const orig = CombatEntrances.playPhaseShatter.bind(CombatEntrances);
                CombatEntrances.playPhaseShatter = function (title) {
                    const res = orig(title);
                    try {
                        SummonCircleFx.playCircle('crimson', 'enemy-box');
                    } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.SummonCircleFx = SummonCircleFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => SummonCircleFx.boot(), { once: true });
    } else {
        SummonCircleFx.boot();
    }
})();
