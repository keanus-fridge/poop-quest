/* Wave CDLXXXVI (486!) — Corridor Status, Dash & Parallax Far Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorStatusFarCinema = {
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
            document.documentElement.classList.remove('csfc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('csfc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCorridorStatus() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('csfc-pulse');
            void root.offsetWidth;
            root.classList.add('csfc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorStatusFarCinema = CorridorStatusFarCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorStatusFarCinema.boot(), { once: true });
    } else {
        CorridorStatusFarCinema.boot();
    }
})();
