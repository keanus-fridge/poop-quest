/* Wave DXCI (591!) — Map SVG, Nodes & Route Brief Amethyst-Platinum Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const MapNodesPlatinumCinema = {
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
            document.documentElement.classList.remove('m560-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('m560-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMapPlatinum() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('m560-pulse');
            void root.offsetWidth;
            root.classList.add('m560-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapNodesPlatinumCinema = MapNodesPlatinumCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapNodesPlatinumCinema.boot(), { once: true });
    } else {
        MapNodesPlatinumCinema.boot();
    }
})();
