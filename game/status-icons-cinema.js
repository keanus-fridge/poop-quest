/* Wave CCCXXVI (326!) — Fighter Vitals & Status-Icon Tray Cinema */
(() => {
    'use strict';

    const StatusIconsCinema = {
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
            document.documentElement.classList.remove('sic-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('sic-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseStats() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('sic-pulse');
            void root.offsetWidth;
            root.classList.add('sic-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.StatusIconsCinema = StatusIconsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => StatusIconsCinema.boot(), { once: true });
    } else {
        StatusIconsCinema.boot();
    }
})();
