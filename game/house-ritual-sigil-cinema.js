/* Wave CDLXXVII (477!) — House Ritual Sigil, Scene & HUD Title Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseRitualSigilCinema = {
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
            document.documentElement.classList.remove('hrwc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hrwc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseSigil() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hrwc-pulse');
            void root.offsetWidth;
            root.classList.add('hrwc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseRitualSigilCinema = HouseRitualSigilCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseRitualSigilCinema.boot(), { once: true });
    } else {
        HouseRitualSigilCinema.boot();
    }
})();
