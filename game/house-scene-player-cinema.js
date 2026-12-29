/* Wave DLXXI (571!) — House Scene, Player Halo, Progress Bar, Grade & Throne Button Crimson-Gold Cinema (zero-shift!) */
(() => {
    'use strict';

    const HouseScenePlayerCinema = {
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
            document.documentElement.classList.remove('h540-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('h540-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHousePlayer() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('h540-pulse');
            void root.offsetWidth;
            root.classList.add('h540-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseScenePlayerCinema = HouseScenePlayerCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseScenePlayerCinema.boot(), { once: true });
    } else {
        HouseScenePlayerCinema.boot();
    }
})();
