/* Wave DXLII (542!) — Result Chronicle Count, Stops, Hint & Stats Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const ResultChronicleHintCinema = {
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
            document.documentElement.classList.remove('rchc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('rchc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseChronicleHint() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('rchc-pulse');
            void root.offsetWidth;
            root.classList.add('rchc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ResultChronicleHintCinema = ResultChronicleHintCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ResultChronicleHintCinema.boot(), { once: true });
    } else {
        ResultChronicleHintCinema.boot();
    }
})();
