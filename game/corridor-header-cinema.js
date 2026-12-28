/* Wave CCCLXIX (369!) — Corridor Header & Status Banner Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorHeaderCinema = {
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
            document.documentElement.classList.remove('chc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('chc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCorridor() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('chc-pulse');
            void root.offsetWidth;
            root.classList.add('chc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorHeaderCinema = CorridorHeaderCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorHeaderCinema.boot(), { once: true });
    } else {
        CorridorHeaderCinema.boot();
    }
})();
