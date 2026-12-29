/* Wave CDLXXVIII (478!) — Corridor Arch Frame, Vault Flow & Scouter Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorVaultFlowCinema = {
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
            document.documentElement.classList.remove('ccwc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ccwc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseVaultFlow() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ccwc-pulse');
            void root.offsetWidth;
            root.classList.add('ccwc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorVaultFlowCinema = CorridorVaultFlowCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorVaultFlowCinema.boot(), { once: true });
    } else {
        CorridorVaultFlowCinema.boot();
    }
})();
