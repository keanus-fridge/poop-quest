/* Wave CCCLXVII (367!) — Fighter Vitals & Chips Zero-Shift Cinema */
(() => {
    'use strict';

    const FighterChipsCinema = {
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
            document.documentElement.classList.remove('fcc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fcc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseChips() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fcc-pulse');
            void root.offsetWidth;
            root.classList.add('fcc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FighterChipsCinema = FighterChipsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FighterChipsCinema.boot(), { once: true });
    } else {
        FighterChipsCinema.boot();
    }
})();
