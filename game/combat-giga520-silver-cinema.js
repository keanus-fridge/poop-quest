/* Wave DXLIX (549!) — 🏆 520th Giga-Wave! Combat Silver Turn, Bristol & Block Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatGiga520SilverCinema = {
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
            document.documentElement.classList.remove('c520-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c520-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseGiga520Silver() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c520-pulse');
            void root.offsetWidth;
            root.classList.add('c520-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatGiga520SilverCinema = CombatGiga520SilverCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatGiga520SilverCinema.boot(), { once: true });
    } else {
        CombatGiga520SilverCinema.boot();
    }
})();
