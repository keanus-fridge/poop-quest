/* Wave CCCIII (303!) — Breach Armory Rim Polish (zero layout change!) */
(() => {
    'use strict';

    const BreachWeaponCinema = {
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
            document.documentElement.classList.remove('bwc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bwc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseArmory() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bwc-pulse');
            void root.offsetWidth;
            root.classList.add('bwc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachWeaponCinema = BreachWeaponCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachWeaponCinema.boot(), { once: true });
    } else {
        BreachWeaponCinema.boot();
    }
})();
