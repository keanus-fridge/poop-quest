/* Wave DII (502!) — Fame Wrap, Statue & Museum Count Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const FameWrapStatueCinema = {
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
            document.documentElement.classList.remove('frwc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('frwc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseFameWrap() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('frwc-pulse');
            void root.offsetWidth;
            root.classList.add('frwc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameWrapStatueCinema = FameWrapStatueCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameWrapStatueCinema.boot(), { once: true });
    } else {
        FameWrapStatueCinema.boot();
    }
})();
