/* Wave DI (501!) — Corridor Header, Scouter HUD & Interact Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorScouterHudCinema = {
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
            document.documentElement.classList.remove('chcc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('chcc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseScouterHud() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('chcc-pulse');
            void root.offsetWidth;
            root.classList.add('chcc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorScouterHudCinema = CorridorScouterHudCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorScouterHudCinema.boot(), { once: true });
    } else {
        CorridorScouterHudCinema.boot();
    }
})();
