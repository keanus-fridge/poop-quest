/* Wave DV (505!) — Corridor Interact Button & HUD Text Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorInteractBtnCinema = {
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
            document.documentElement.classList.remove('cihc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cihc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseInteractBtn() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cihc-pulse');
            void root.offsetWidth;
            root.classList.add('cihc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorInteractBtnCinema = CorridorInteractBtnCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorInteractBtnCinema.boot(), { once: true });
    } else {
        CorridorInteractBtnCinema.boot();
    }
})();
