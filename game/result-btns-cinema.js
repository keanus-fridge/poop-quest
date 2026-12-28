/* Wave CCCLXXXI (381!) — Result Rating & Trophy Buttons Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const ResultBtnsCinema = {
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
            document.documentElement.classList.remove('rbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('rbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseResultBtns() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('rbc-pulse');
            void root.offsetWidth;
            root.classList.add('rbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ResultBtnsCinema = ResultBtnsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ResultBtnsCinema.boot(), { once: true });
    } else {
        ResultBtnsCinema.boot();
    }
})();
