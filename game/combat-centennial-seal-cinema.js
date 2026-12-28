/* Wave CDXLIX (449! · 420th Giga-Wave!) — 420th-Wave Centennial Seal & Hall Frame Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatCentennialSealCinema = {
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
            document.documentElement.classList.remove('ccsc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ccsc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCentennialSeal() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ccsc-pulse');
            void root.offsetWidth;
            root.classList.add('ccsc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatCentennialSealCinema = CombatCentennialSealCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatCentennialSealCinema.boot(), { once: true });
    } else {
        CombatCentennialSealCinema.boot();
    }
})();
