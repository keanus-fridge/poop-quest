/* Wave CCCXXIII (323!) — Touch-Pad & Hint Bar Brass Polish */
(() => {
    'use strict';

    const TouchPadCinema = {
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
            document.documentElement.classList.remove('tpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseControls() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('tpc-pulse');
            void root.offsetWidth;
            root.classList.add('tpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TouchPadCinema = TouchPadCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TouchPadCinema.boot(), { once: true });
    } else {
        TouchPadCinema.boot();
    }
})();
