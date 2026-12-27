/* Wave CCCII (302!) — House Ritual Readiness Glow */
(() => {
    'use strict';

    const HouseRitualCinema = {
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
            document.documentElement.classList.remove('hrc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hrc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseRitual() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hrc-pulse');
            void root.offsetWidth;
            root.classList.add('hrc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseRitualCinema = HouseRitualCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseRitualCinema.boot(), { once: true });
    } else {
        HouseRitualCinema.boot();
    }
})();
