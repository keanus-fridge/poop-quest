/* Wave CDVII (407!) — Combat Victory Loot Rim & Bristol Desc Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatVictoryLootCinema = {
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
            document.documentElement.classList.remove('cvlc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cvlc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseVictoryLoot() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cvlc-pulse');
            void root.offsetWidth;
            root.classList.add('cvlc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatVictoryLootCinema = CombatVictoryLootCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatVictoryLootCinema.boot(), { once: true });
    } else {
        CombatVictoryLootCinema.boot();
    }
})();
