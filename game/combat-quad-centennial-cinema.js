/* Wave CDXXIX (429! · 400th Giga-Wave!!) — Combat Vitals & Bars Quad-Centennial Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatQuadCentennialCinema = {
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
            document.documentElement.classList.remove('cqcc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cqcc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseQuadCentennial() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cqcc-pulse');
            void root.offsetWidth;
            root.classList.add('cqcc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatQuadCentennialCinema = CombatQuadCentennialCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatQuadCentennialCinema.boot(), { once: true });
    } else {
        CombatQuadCentennialCinema.boot();
    }
})();
