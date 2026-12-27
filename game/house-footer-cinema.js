/* Wave CCCXIX (290th GIGA-WAVE!) — Starting House Hearth Footer & Party Entry FX */
(() => {
    'use strict';

    const HouseFooterCinema = {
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
            document.documentElement.classList.remove('hfc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hfc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHearth() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hfc-pulse');
            void root.offsetWidth;
            root.classList.add('hfc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseFooterCinema = HouseFooterCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseFooterCinema.boot(), { once: true });
    } else {
        HouseFooterCinema.boot();
    }
})();
