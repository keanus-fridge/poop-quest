/* Wave CDXXX (430!) — Breach Lineup Frame & Archetype Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachLineupCinema = {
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
            document.documentElement.classList.remove('bluc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bluc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachLineup() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bluc-pulse');
            void root.offsetWidth;
            root.classList.add('bluc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachLineupCinema = BreachLineupCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachLineupCinema.boot(), { once: true });
    } else {
        BreachLineupCinema.boot();
    }
})();
