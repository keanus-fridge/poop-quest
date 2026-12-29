/* Wave DXIV (514!) — Map Header, Nodes, Route SVG & Status Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const MapHdrStatusCinema = {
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
            document.documentElement.classList.remove('mbpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('mbpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMapStatus() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('mbpc-pulse');
            void root.offsetWidth;
            root.classList.add('mbpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapHdrStatusCinema = MapHdrStatusCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapHdrStatusCinema.boot(), { once: true });
    } else {
        MapHdrStatusCinema.boot();
    }
})();
