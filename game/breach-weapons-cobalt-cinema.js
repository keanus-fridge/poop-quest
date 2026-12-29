/* Wave DLXXXV (585!) — Breach Weapons, Legacy Kit & Party Royal Cobalt-Indigo Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachWeaponsCobaltCinema = {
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
            document.documentElement.classList.remove('b540-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('b540-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachCobalt() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('b540-pulse');
            void root.offsetWidth;
            root.classList.add('b540-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachWeaponsCobaltCinema = BreachWeaponsCobaltCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachWeaponsCobaltCinema.boot(), { once: true });
    } else {
        BreachWeaponsCobaltCinema.boot();
    }
})();
