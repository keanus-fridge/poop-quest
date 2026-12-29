/* Wave CDLXXXV (485!) — House HUD, Player Shadow & Rec Badge Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseTouchRecCinema = {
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
            document.documentElement.classList.remove('htpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('htpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseTouch() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('htpc-pulse');
            void root.offsetWidth;
            root.classList.add('htpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseTouchRecCinema = HouseTouchRecCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseTouchRecCinema.boot(), { once: true });
    } else {
        HouseTouchRecCinema.boot();
    }
})();
