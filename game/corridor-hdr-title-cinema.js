/* Wave CDLVII (457!) — Corridor Title Glow & Footer Status Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorHdrTitleCinema = {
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
            document.documentElement.classList.remove('chtc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('chtc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCorridorTitle() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('chtc-pulse');
            void root.offsetWidth;
            root.classList.add('chtc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorHdrTitleCinema = CorridorHdrTitleCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorHdrTitleCinema.boot(), { once: true });
    } else {
        CorridorHdrTitleCinema.boot();
    }
})();
