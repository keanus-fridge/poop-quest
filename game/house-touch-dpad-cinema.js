/* Wave CDXCI (491!) — House Touch D-Pad Directional Gleam Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseTouchDpadCinema = {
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
            document.documentElement.classList.remove('htdc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('htdc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTouchDpad() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('htdc-pulse');
            void root.offsetWidth;
            root.classList.add('htdc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseTouchDpadCinema = HouseTouchDpadCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseTouchDpadCinema.boot(), { once: true });
    } else {
        HouseTouchDpadCinema.boot();
    }
})();
