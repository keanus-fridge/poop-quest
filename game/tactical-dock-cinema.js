/* Wave CCCXXX (330!) — Tactical Dock & Keycap Brass Polish */
(() => {
    'use strict';

    const TacticalDockCinema = {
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
            document.documentElement.classList.remove('tdc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tdc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDock() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('tdc-pulse');
            void root.offsetWidth;
            root.classList.add('tdc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TacticalDockCinema = TacticalDockCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TacticalDockCinema.boot(), { once: true });
    } else {
        TacticalDockCinema.boot();
    }
})();
