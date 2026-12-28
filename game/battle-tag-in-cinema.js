/* Wave CCCLXXXIX (389! · 360th GIGA-WAVE!) — Combat Bar & Track Rail Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BattleTagInCinema = {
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
            document.documentElement.classList.remove('btic-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('btic-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseRails() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('btic-pulse');
            void root.offsetWidth;
            root.classList.add('btic-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BattleTagInCinema = BattleTagInCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BattleTagInCinema.boot(), { once: true });
    } else {
        BattleTagInCinema.boot();
    }
})();
