/* Wave DXVII (517!) — Breach Weapons, Shared Note & Legacy Kit Sheen Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachLegacyKitCinema = {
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
            document.documentElement.classList.remove('bwhc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bwhc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLegacyKit() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bwhc-pulse');
            void root.offsetWidth;
            root.classList.add('bwhc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachLegacyKitCinema = BreachLegacyKitCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachLegacyKitCinema.boot(), { once: true });
    } else {
        BreachLegacyKitCinema.boot();
    }
})();
