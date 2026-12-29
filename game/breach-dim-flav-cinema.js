/* Wave CDLXXXII (482!) — Breach Dimension, Flavor & Roster Sheen Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachDimFlavCinema = {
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
            document.documentElement.classList.remove('mbdc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('mbdc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachDim() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('mbdc-pulse');
            void root.offsetWidth;
            root.classList.add('mbdc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachDimFlavCinema = BreachDimFlavCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachDimFlavCinema.boot(), { once: true });
    } else {
        BreachDimFlavCinema.boot();
    }
})();
