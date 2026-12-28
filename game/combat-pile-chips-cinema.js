/* Wave CDXXXIX (439!) — Combat Pile Chips, Log & Turn Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatPileChipsCinema = {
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
            document.documentElement.classList.remove('cpcc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cpcc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulsePileChips() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cpcc-pulse');
            void root.offsetWidth;
            root.classList.add('cpcc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatPileChipsCinema = CombatPileChipsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatPileChipsCinema.boot(), { once: true });
    } else {
        CombatPileChipsCinema.boot();
    }
})();
