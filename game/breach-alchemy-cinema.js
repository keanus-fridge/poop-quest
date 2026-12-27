/* Wave CCCLIII (353!) — Breach Gastro-Alchemy & Ritual Panel Cinema */
(() => {
    'use strict';

    const BreachAlchemyCinema = {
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
            document.documentElement.classList.remove('bac-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bac-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseAlchemy() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bac-pulse');
            void root.offsetWidth;
            root.classList.add('bac-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachAlchemyCinema = BreachAlchemyCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachAlchemyCinema.boot(), { once: true });
    } else {
        BreachAlchemyCinema.boot();
    }
})();
