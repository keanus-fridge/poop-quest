/* Wave CDIII (403!) — Combat Vitals Rail & Hand Trim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatVitalsRailCinema = {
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
            document.documentElement.classList.remove('cvrc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cvrc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseVitalsRail() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cvrc-pulse');
            void root.offsetWidth;
            root.classList.add('cvrc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatVitalsRailCinema = CombatVitalsRailCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatVitalsRailCinema.boot(), { once: true });
    } else {
        CombatVitalsRailCinema.boot();
    }
})();
