/* Wave CCCXXXVIII (338!) — Descent Breach Profile & Stats Cinema */
(() => {
    'use strict';

    const BreachProfileCinema = {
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
            document.documentElement.classList.remove('bpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseProfile() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bpc-pulse');
            void root.offsetWidth;
            root.classList.add('bpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachProfileCinema = BreachProfileCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachProfileCinema.boot(), { once: true });
    } else {
        BreachProfileCinema.boot();
    }
})();
