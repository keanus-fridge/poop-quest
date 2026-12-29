/* Wave CDLXXXIX (489! · 460th Giga-Wave!) — 460th-Wave Ultimate Cinema, Warp & Ascension Badge FX (zero layout shifts!) */
(() => {
    'use strict';

    const CombatUltimateCinemaFx = {
        _enabled: true,
        _timer: 0,
        stats: {
            syncs: 0,
            pulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.documentElement.classList.remove('cucc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cucc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseUltimateCinema() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cucc-pulse');
            void root.offsetWidth;
            root.classList.add('cucc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatUltimateCinemaFx = CombatUltimateCinemaFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatUltimateCinemaFx.boot(), { once: true });
    } else {
        CombatUltimateCinemaFx.boot();
    }
})();
