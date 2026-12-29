/* Wave DLXI (561!) — Result Winner, Rating, Score, Flavor & Chronicle Title Sapphire-Gold Sheen Cinema (zero-shift!) */
(() => {
    'use strict';

    const ResultWinnerScoreCinema = {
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
            document.documentElement.classList.remove('r128-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('r128-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWinnerScore() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('r128-pulse');
            void root.offsetWidth;
            root.classList.add('r128-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ResultWinnerScoreCinema = ResultWinnerScoreCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ResultWinnerScoreCinema.boot(), { once: true });
    } else {
        ResultWinnerScoreCinema.boot();
    }
})();
