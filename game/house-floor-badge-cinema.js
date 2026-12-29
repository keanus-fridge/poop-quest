/* Wave CDLXXI (471!) — House Floor Badge, Outer Frame & Choices Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseFloorBadgeCinema = {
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
            document.documentElement.classList.remove('hfbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hfbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseFloorBadge() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hfbc-pulse');
            void root.offsetWidth;
            root.classList.add('hfbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseFloorBadgeCinema = HouseFloorBadgeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseFloorBadgeCinema.boot(), { once: true });
    } else {
        HouseFloorBadgeCinema.boot();
    }
})();
