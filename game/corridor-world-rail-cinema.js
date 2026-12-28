/* Wave CDXIV (414!) — Corridor World Rail & Zone Label Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorWorldRailCinema = {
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
            document.documentElement.classList.remove('cwrc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cwrc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCorridorRail() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cwrc-pulse');
            void root.offsetWidth;
            root.classList.add('cwrc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorWorldRailCinema = CorridorWorldRailCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorWorldRailCinema.boot(), { once: true });
    } else {
        CorridorWorldRailCinema.boot();
    }
})();
