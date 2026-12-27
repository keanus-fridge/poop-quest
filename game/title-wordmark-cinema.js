/* Wave CCCXLIX (349!) — Title Wordmark & Subline Rose-Quartz Cinema */
(() => {
    'use strict';

    const TitleWordmarkCinema = {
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
            document.documentElement.classList.remove('twc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('twc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWordmark() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('twc-pulse');
            void root.offsetWidth;
            root.classList.add('twc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleWordmarkCinema = TitleWordmarkCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleWordmarkCinema.boot(), { once: true });
    } else {
        TitleWordmarkCinema.boot();
    }
})();
