/* Wave CCCXXXVII (337!) — Gut Dungeon Map Header & Route Controls Cinema */
(() => {
    'use strict';

    const MapHeaderCinema = {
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
            document.documentElement.classList.remove('mhc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('mhc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHeader() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('mhc-pulse');
            void root.offsetWidth;
            root.classList.add('mhc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapHeaderCinema = MapHeaderCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapHeaderCinema.boot(), { once: true });
    } else {
        MapHeaderCinema.boot();
    }
})();
