/* Wave DLXXVIII (578!) — Corridor Vault Flow, Hero Sprite & HUD Blush-Opal Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorVaultHeroCinema = {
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
            document.documentElement.classList.remove('k550-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('k550-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseVaultHero() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('k550-pulse');
            void root.offsetWidth;
            root.classList.add('k550-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorVaultHeroCinema = CorridorVaultHeroCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorVaultHeroCinema.boot(), { once: true });
    } else {
        CorridorVaultHeroCinema.boot();
    }
})();
