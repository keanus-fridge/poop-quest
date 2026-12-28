/* Wave CCCLXXVII (377!) — Breach Descent Heading Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachHeadingCinema = {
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
            document.documentElement.classList.remove('bhc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bhc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHeading() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bhc-pulse');
            void root.offsetWidth;
            root.classList.add('bhc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachHeadingCinema = BreachHeadingCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachHeadingCinema.boot(), { once: true });
    } else {
        BreachHeadingCinema.boot();
    }
})();
