/* Wave CDLXXIV (474!) — Fame Museum Note, Counter & Key Hints Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const FameMuseumNoteCinema = {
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
            document.documentElement.classList.remove('fmnc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fmnc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMuseumNote() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fmnc-pulse');
            void root.offsetWidth;
            root.classList.add('fmnc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameMuseumNoteCinema = FameMuseumNoteCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameMuseumNoteCinema.boot(), { once: true });
    } else {
        FameMuseumNoteCinema.boot();
    }
})();
