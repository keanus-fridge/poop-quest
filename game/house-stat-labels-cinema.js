/* Wave CDLXV (465!) — House Stat Labels, Deck Preview & Party Arrow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseStatLabelsCinema = {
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
            document.documentElement.classList.remove('hslc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hslc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseLabels() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hslc-pulse');
            void root.offsetWidth;
            root.classList.add('hslc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseStatLabelsCinema = HouseStatLabelsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseStatLabelsCinema.boot(), { once: true });
    } else {
        HouseStatLabelsCinema.boot();
    }
})();
