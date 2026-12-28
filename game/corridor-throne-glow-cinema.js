/* Wave CDXXXIV (434!) — Corridor Throne Glow & Vault Depth Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorThroneGlowCinema = {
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
            document.documentElement.classList.remove('ctgc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ctgc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseThroneGlow() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ctgc-pulse');
            void root.offsetWidth;
            root.classList.add('ctgc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorThroneGlowCinema = CorridorThroneGlowCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorThroneGlowCinema.boot(), { once: true });
    } else {
        CorridorThroneGlowCinema.boot();
    }
})();
