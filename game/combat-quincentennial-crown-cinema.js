/* Wave DXLVII (547!) — Combat 500 Quincentennial Crown Hero Box & Tags Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatQuincentennialCrownCinema = {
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
            document.documentElement.classList.remove('c500q-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c500q-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseQuincentennialCrown() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c500q-pulse');
            void root.offsetWidth;
            root.classList.add('c500q-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatQuincentennialCrownCinema = CombatQuincentennialCrownCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatQuincentennialCrownCinema.boot(), { once: true });
    } else {
        CombatQuincentennialCrownCinema.boot();
    }
})();
