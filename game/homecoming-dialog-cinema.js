/* Wave CCCX (310!) — Homecoming Epilogue & Run Chronicle Cinema */
(() => {
    'use strict';

    const HomecomingDialogCinema = {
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
            document.documentElement.classList.remove('hdc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hdc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHomecoming() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hdc-pulse');
            void root.offsetWidth;
            root.classList.add('hdc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HomecomingDialogCinema = HomecomingDialogCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HomecomingDialogCinema.boot(), { once: true });
    } else {
        HomecomingDialogCinema.boot();
    }
})();
