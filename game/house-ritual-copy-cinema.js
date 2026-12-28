/* Wave CDL (450!) — House Ritual Sheen & Readyline Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseRitualCopyCinema = {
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
            document.documentElement.classList.remove('hrcc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hrcc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseRitualCopy() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hrcc-pulse');
            void root.offsetWidth;
            root.classList.add('hrcc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseRitualCopyCinema = HouseRitualCopyCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseRitualCopyCinema.boot(), { once: true });
    } else {
        HouseRitualCopyCinema.boot();
    }
})();
