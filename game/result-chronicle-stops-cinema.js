/* Wave CDXLVI (446!) — Result Chronicle Sheen & Winner Halo Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const ResultChronicleStopsCinema = {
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
            document.documentElement.classList.remove('rcsc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('rcsc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseChronicleStops() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('rcsc-pulse');
            void root.offsetWidth;
            root.classList.add('rcsc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ResultChronicleStopsCinema = ResultChronicleStopsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ResultChronicleStopsCinema.boot(), { once: true });
    } else {
        ResultChronicleStopsCinema.boot();
    }
})();
