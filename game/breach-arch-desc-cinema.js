/* Wave DXXX (530!) — Breach Archetype Panel, Name, Tag & Desc Opal Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachArchDescCinema = {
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
            document.documentElement.classList.remove('bpwc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bpwc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseArchDesc() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bpwc-pulse');
            void root.offsetWidth;
            root.classList.add('bpwc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachArchDescCinema = BreachArchDescCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachArchDescCinema.boot(), { once: true });
    } else {
        BreachArchDescCinema.boot();
    }
})();
