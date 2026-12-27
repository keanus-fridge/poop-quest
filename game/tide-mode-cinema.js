/* Wave CCCXXXIII (333!) — Title Difficulty Mode & Continue-Run Cinema */
(() => {
    'use strict';

    const TideModeCinema = {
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
            document.documentElement.classList.remove('tmc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tmc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseModes() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('tmc-pulse');
            void root.offsetWidth;
            root.classList.add('tmc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TideModeCinema = TideModeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TideModeCinema.boot(), { once: true });
    } else {
        TideModeCinema.boot();
    }
})();
