/* Wave DLXXVII (577!) — Map Run Status, Kit & Save-Return Burgundy-Wine Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const MapRunStatusWineCinema = {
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
            document.documentElement.classList.remove('m550-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('m550-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMapWine() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('m550-pulse');
            void root.offsetWidth;
            root.classList.add('m550-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.MapRunStatusWineCinema = MapRunStatusWineCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapRunStatusWineCinema.boot(), { once: true });
    } else {
        MapRunStatusWineCinema.boot();
    }
})();
