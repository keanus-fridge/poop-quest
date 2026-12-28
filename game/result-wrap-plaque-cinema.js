/* Wave CDXI (411!) — Result Plaque & Fame Wrap Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const ResultWrapPlaqueCinema = {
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
            document.documentElement.classList.remove('rwpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('rwpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseResultPlaque() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('rwpc-pulse');
            void root.offsetWidth;
            root.classList.add('rwpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ResultWrapPlaqueCinema = ResultWrapPlaqueCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ResultWrapPlaqueCinema.boot(), { once: true });
    } else {
        ResultWrapPlaqueCinema.boot();
    }
})();
