/* Wave CCCLXXIV (374!) — Hall of Fame Plate & Toggle Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const FamePlateCinema = {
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
            document.documentElement.classList.remove('fpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulsePlate() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fpc-pulse');
            void root.offsetWidth;
            root.classList.add('fpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FamePlateCinema = FamePlateCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FamePlateCinema.boot(), { once: true });
    } else {
        FamePlateCinema.boot();
    }
})();
