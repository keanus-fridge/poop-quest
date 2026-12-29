/* Wave DLIV (554!) — Breach Loadout Count, Companions, Party & Weapon Heading Sheen Cinema (zero-shift!) */
(() => {
    'use strict';

    const BreachLoadoutCompanionsCinema = {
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
            document.documentElement.classList.remove('b26v-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('b26v-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachLoadout() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('b26v-pulse');
            void root.offsetWidth;
            root.classList.add('b26v-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachLoadoutCompanionsCinema = BreachLoadoutCompanionsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachLoadoutCompanionsCinema.boot(), { once: true });
    } else {
        BreachLoadoutCompanionsCinema.boot();
    }
})();
