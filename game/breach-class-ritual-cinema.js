/* Wave DXLI (541!) — Breach Class, Stats, Ritual Grid & Badge Sheen Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachClassRitualCinema = {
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
            document.documentElement.classList.remove('bclc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bclc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseClassRitual() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bclc-pulse');
            void root.offsetWidth;
            root.classList.add('bclc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachClassRitualCinema = BreachClassRitualCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachClassRitualCinema.boot(), { once: true });
    } else {
        BreachClassRitualCinema.boot();
    }
})();
