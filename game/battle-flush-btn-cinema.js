/* Wave CCCLXXIX (379! · 350th GIGA-WAVE!) — Sacred Flush Action Rail Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BattleFlushBtnCinema = {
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
            document.documentElement.classList.remove('bfbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bfbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseFlush() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bfbc-pulse');
            void root.offsetWidth;
            root.classList.add('bfbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BattleFlushBtnCinema = BattleFlushBtnCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BattleFlushBtnCinema.boot(), { once: true });
    } else {
        BattleFlushBtnCinema.boot();
    }
})();
