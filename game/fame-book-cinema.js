/* Wave CCCXC (390!) — Hall of Fame Book Title Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const FameBookCinema = {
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
            document.documentElement.classList.remove('fbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBook() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fbc-pulse');
            void root.offsetWidth;
            root.classList.add('fbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameBookCinema = FameBookCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameBookCinema.boot(), { once: true });
    } else {
        FameBookCinema.boot();
    }
})();
