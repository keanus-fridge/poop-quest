/* Wave CDXXVI (426!) — House Ritual Grid & Player Halo Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseFloorAuraCinema = {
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
            document.documentElement.classList.remove('hfac-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hfac-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseAura() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hfac-pulse');
            void root.offsetWidth;
            root.classList.add('hfac-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseFloorAuraCinema = HouseFloorAuraCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseFloorAuraCinema.boot(), { once: true });
    } else {
        HouseFloorAuraCinema.boot();
    }
})();
