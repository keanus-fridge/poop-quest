/* Wave CDXIII (413!) — Homecoming Seal Halo & Epilogue CTA Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HomecomingSealCinema = {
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
            document.documentElement.classList.remove('hosc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hosc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHomecomingSeal() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hosc-pulse');
            void root.offsetWidth;
            root.classList.add('hosc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HomecomingSealCinema = HomecomingSealCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HomecomingSealCinema.boot(), { once: true });
    } else {
        HomecomingSealCinema.boot();
    }
})();
