/* Wave CDLVIII (458!) — Breach Hero Sheen & Party Frame Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachHeroPanelCinema = {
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
            document.documentElement.classList.remove('bhpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bhpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachHero() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bhpc-pulse');
            void root.offsetWidth;
            root.classList.add('bhpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachHeroPanelCinema = BreachHeroPanelCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachHeroPanelCinema.boot(), { once: true });
    } else {
        BreachHeroPanelCinema.boot();
    }
})();
