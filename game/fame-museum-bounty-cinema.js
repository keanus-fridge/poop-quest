/* Wave CDXLV (445!) — Fame Museum Halo & Bounty Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const FameMuseumBountyCinema = {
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
            document.documentElement.classList.remove('fmbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fmbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseFameMuseum() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fmbc-pulse');
            void root.offsetWidth;
            root.classList.add('fmbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameMuseumBountyCinema = FameMuseumBountyCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameMuseumBountyCinema.boot(), { once: true });
    } else {
        FameMuseumBountyCinema.boot();
    }
})();
