/* Wave CCCLXX (370!) — House Readiness Progress & Choices Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseProgressCinema = {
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
            document.documentElement.classList.remove('hpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseProgress() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hpc-pulse');
            void root.offsetWidth;
            root.classList.add('hpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseProgressCinema = HouseProgressCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseProgressCinema.boot(), { once: true });
    } else {
        HouseProgressCinema.boot();
    }
})();
