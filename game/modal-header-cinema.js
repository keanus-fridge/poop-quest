/* Wave CCCLIX (359!) — Popover Title, Result Flavor & Squad Banner Cinema */
(() => {
    'use strict';

    const ModalHeaderCinema = {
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
            document.documentElement.classList.remove('mhc2-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('mhc2-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHeader() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('mhc2-pulse');
            void root.offsetWidth;
            root.classList.add('mhc2-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ModalHeaderCinema = ModalHeaderCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ModalHeaderCinema.boot(), { once: true });
    } else {
        ModalHeaderCinema.boot();
    }
})();
