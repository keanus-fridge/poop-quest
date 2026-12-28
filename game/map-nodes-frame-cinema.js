/* Wave CDV (405!) — Map Nodes Frame & Route Halo Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const MapNodesFrameCinema = {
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
            document.documentElement.classList.remove('mnfc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('mnfc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMapNodes() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('mnfc-pulse');
            void root.offsetWidth;
            root.classList.add('mnfc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapNodesFrameCinema = MapNodesFrameCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapNodesFrameCinema.boot(), { once: true });
    } else {
        MapNodesFrameCinema.boot();
    }
})();
