/* Wave DLXV (565!) — 🎯 300th Live Mode! Map Constellation, Status & Route Brief Orchid-Gold Cinema (zero-shift!) */
(() => {
    'use strict';

    const MapMode300ConstellationCinema = {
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
            document.documentElement.classList.remove('m300-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('m300-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMode300Map() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('m300-pulse');
            void root.offsetWidth;
            root.classList.add('m300-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapMode300ConstellationCinema = MapMode300ConstellationCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapMode300ConstellationCinema.boot(), { once: true });
    } else {
        MapMode300ConstellationCinema.boot();
    }
})();
