/* Wave DLVIII (558!) — Fame Party, Weapon, List, Museum Grid & Bounty Bronze-Champagne Sheen Cinema (zero-shift!) */
(() => {
    'use strict';

    const FameMuseumGridCinema = {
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
            document.documentElement.classList.remove('f26m-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('f26m-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMuseumGrid() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('f26m-pulse');
            void root.offsetWidth;
            root.classList.add('f26m-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameMuseumGridCinema = FameMuseumGridCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameMuseumGridCinema.boot(), { once: true });
    } else {
        FameMuseumGridCinema.boot();
    }
})();
