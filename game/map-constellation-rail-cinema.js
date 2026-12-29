/* Wave DXXXIV (534!) — Map Constellation Header, Nodes & Status Rail Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const MapConstellationRailCinema = {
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
            document.documentElement.classList.remove('mrbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('mrbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMapRail() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('mrbc-pulse');
            void root.offsetWidth;
            root.classList.add('mrbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapConstellationRailCinema = MapConstellationRailCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapConstellationRailCinema.boot(), { once: true });
    } else {
        MapConstellationRailCinema.boot();
    }
})();
