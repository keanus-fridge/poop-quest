/* Wave DLVII (557!) — House Floor Badge, HUD Frame, Title & Actions Copper-Amber Sheen Cinema (zero-shift!) */
(() => {
    'use strict';

    const HouseFloorHudCinema = {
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
            document.documentElement.classList.remove('h26m-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('h26m-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseFloorHud() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('h26m-pulse');
            void root.offsetWidth;
            root.classList.add('h26m-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseFloorHudCinema = HouseFloorHudCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseFloorHudCinema.boot(), { once: true });
    } else {
        HouseFloorHudCinema.boot();
    }
})();
