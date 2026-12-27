/* Wave CCCXIV (314!) — Hall of Fame Pedestal Spotlight */
(() => {
    'use strict';

    const FameStatueCinema = {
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
            document.documentElement.classList.remove('fsc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fsc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulsePedestal() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fsc-pulse');
            void root.offsetWidth;
            root.classList.add('fsc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameStatueCinema = FameStatueCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameStatueCinema.boot(), { once: true });
    } else {
        FameStatueCinema.boot();
    }
})();
