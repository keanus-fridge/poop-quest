/* Wave CDX (410!) — Breach Weapons Grid & Choice Halo Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachWeaponsGridCinema = {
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
            document.documentElement.classList.remove('bwgc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bwgc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWeaponsGrid() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bwgc-pulse');
            void root.offsetWidth;
            root.classList.add('bwgc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachWeaponsGridCinema = BreachWeaponsGridCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachWeaponsGridCinema.boot(), { once: true });
    } else {
        BreachWeaponsGridCinema.boot();
    }
})();
