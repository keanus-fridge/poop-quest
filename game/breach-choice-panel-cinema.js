/* Wave CDLI (451!) — Breach Choice Halo & Panel Kicker Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachChoicePanelCinema = {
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
            document.documentElement.classList.remove('bcpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bcpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachChoice() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bcpc-pulse');
            void root.offsetWidth;
            root.classList.add('bcpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachChoicePanelCinema = BreachChoicePanelCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachChoicePanelCinema.boot(), { once: true });
    } else {
        BreachChoicePanelCinema.boot();
    }
})();
