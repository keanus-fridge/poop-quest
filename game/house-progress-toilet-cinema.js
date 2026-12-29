/* Wave DXXXI (531!) — House Progress Fill, Grade & Sacred Throne Button Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseProgressToiletCinema = {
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
            document.documentElement.classList.remove('hpmc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hpmc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseProgressToilet() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hpmc-pulse');
            void root.offsetWidth;
            root.classList.add('hpmc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseProgressToiletCinema = HouseProgressToiletCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseProgressToiletCinema.boot(), { once: true });
    } else {
        HouseProgressToiletCinema.boot();
    }
})();
