/* Wave CCCXCVIII (398!) — House Sidebar Cards & Meta Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseCardsCinema = {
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
            document.documentElement.classList.remove('hcc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hcc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCards() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hcc-pulse');
            void root.offsetWidth;
            root.classList.add('hcc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseCardsCinema = HouseCardsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseCardsCinema.boot(), { once: true });
    } else {
        HouseCardsCinema.boot();
    }
})();
