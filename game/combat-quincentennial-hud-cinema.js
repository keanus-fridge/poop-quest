/* Wave CDXCIX (499! · 470th Giga-Wave!) — 470th-Wave Quincentennial Combat Layout, HUD & Biome Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatQuincentennialHudCinema = {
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
            document.documentElement.classList.remove('cq5c-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cq5c-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseQuincentennialHud() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cq5c-pulse');
            void root.offsetWidth;
            root.classList.add('cq5c-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatQuincentennialHudCinema = CombatQuincentennialHudCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatQuincentennialHudCinema.boot(), { once: true });
    } else {
        CombatQuincentennialHudCinema.boot();
    }
})();
