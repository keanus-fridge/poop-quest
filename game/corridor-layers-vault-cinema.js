/* Wave DXXXVII (537!) — Corridor Vault Flow & Parallax Layers Depth Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorLayersVaultCinema = {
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
            document.documentElement.classList.remove('cflw-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cflw-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLayersVault() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cflw-pulse');
            void root.offsetWidth;
            root.classList.add('cflw-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorLayersVaultCinema = CorridorLayersVaultCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorLayersVaultCinema.boot(), { once: true });
    } else {
        CorridorLayersVaultCinema.boot();
    }
})();
