/* Wave DXLV (545!) — House Ritual Preview, Readyline & Sanctuary Action Sheen Cinema (zero-shift!) */
(() => {
    'use strict';

    const HouseRitualPreviewCinema = {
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
            document.documentElement.classList.remove('h500-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('h500-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseRitualPreview() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('h500-pulse');
            void root.offsetWidth;
            root.classList.add('h500-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseRitualPreviewCinema = HouseRitualPreviewCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseRitualPreviewCinema.boot(), { once: true });
    } else {
        HouseRitualPreviewCinema.boot();
    }
})();
