/* Wave DLXXXIX (589 — 560th GIGA-WAVE!!) — Hero/Enemy Box, Victory & Ultimate Dock Jubilee Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatGiga560JubileeCinema = {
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
            document.documentElement.classList.remove('c560-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c560-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseGiga560() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c560-pulse');
            void root.offsetWidth;
            root.classList.add('c560-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatGiga560JubileeCinema = CombatGiga560JubileeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatGiga560JubileeCinema.boot(), { once: true });
    } else {
        CombatGiga560JubileeCinema.boot();
    }
})();
