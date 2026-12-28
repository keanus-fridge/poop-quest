/* Wave CDXV (415!) — Ultimate Stage Rim & Portrait Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatUltimateLiveCinema = {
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
            document.documentElement.classList.remove('culc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('culc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseUltimateStage() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('culc-pulse');
            void root.offsetWidth;
            root.classList.add('culc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatUltimateLiveCinema = CombatUltimateLiveCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatUltimateLiveCinema.boot(), { once: true });
    } else {
        CombatUltimateLiveCinema.boot();
    }
})();
