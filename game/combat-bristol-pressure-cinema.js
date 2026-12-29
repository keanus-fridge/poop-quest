/* Wave DXXVII (527!) — Combat Pressure Bar, Bristol Gauge & Banner Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatBristolPressureCinema = {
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
            document.documentElement.classList.remove('cprc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cprc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBristolPressure() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cprc-pulse');
            void root.offsetWidth;
            root.classList.add('cprc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatBristolPressureCinema = CombatBristolPressureCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatBristolPressureCinema.boot(), { once: true });
    } else {
        CombatBristolPressureCinema.boot();
    }
})();
