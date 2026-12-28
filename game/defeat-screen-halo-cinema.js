/* Wave CDXVIII (418!) — Defeat Halo, House Main & Breach Wrap Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const DefeatScreenHaloCinema = {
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
            document.documentElement.classList.remove('dshc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('dshc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDefeatHalo() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('dshc-pulse');
            void root.offsetWidth;
            root.classList.add('dshc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.DefeatScreenHaloCinema = DefeatScreenHaloCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DefeatScreenHaloCinema.boot(), { once: true });
    } else {
        DefeatScreenHaloCinema.boot();
    }
})();
