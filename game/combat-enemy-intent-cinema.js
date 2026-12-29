/* Wave DXV (515!) — Combat Enemy Box, Name, Intent & Energy Chip Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatEnemyIntentCinema = {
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
            document.documentElement.classList.remove('cbpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cbpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseEnemyIntent() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cbpc-pulse');
            void root.offsetWidth;
            root.classList.add('cbpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatEnemyIntentCinema = CombatEnemyIntentCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatEnemyIntentCinema.boot(), { once: true });
    } else {
        CombatEnemyIntentCinema.boot();
    }
})();
