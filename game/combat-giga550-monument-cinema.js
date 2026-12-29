/* Wave DLXXIX (579 — 550th GIGA-WAVE!!) — Hand, Ultimate Dock, End-Turn, Flush & Limit Table Champagne-Gold Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatGiga550MonumentCinema = {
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
            document.documentElement.classList.remove('c550-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c550-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseGiga550() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c550-pulse');
            void root.offsetWidth;
            root.classList.add('c550-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatGiga550MonumentCinema = CombatGiga550MonumentCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatGiga550MonumentCinema.boot(), { once: true });
    } else {
        CombatGiga550MonumentCinema.boot();
    }
})();
