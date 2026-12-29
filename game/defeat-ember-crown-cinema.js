/* Wave DLXVI (566!) — Defeat Ember & House Diet Telemetry Plum-Gold Sheen Cinema (zero-shift!) */
(() => {
    'use strict';

    const DefeatEmberCrownCinema = {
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
            document.documentElement.classList.remove('d300-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('d300-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDefeatCrown() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('d300-pulse');
            void root.offsetWidth;
            root.classList.add('d300-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.DefeatEmberCrownCinema = DefeatEmberCrownCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DefeatEmberCrownCinema.boot(), { once: true });
    } else {
        DefeatEmberCrownCinema.boot();
    }
})();
