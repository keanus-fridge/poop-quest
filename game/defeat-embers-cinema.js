/* Wave CCCXIII (313!) — Defeat Screen Embers Cinema */
(() => {
    'use strict';

    const DefeatEmbersCinema = {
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
            document.documentElement.classList.remove('dec-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('dec-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDefeat() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('dec-pulse');
            void root.offsetWidth;
            root.classList.add('dec-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.DefeatEmbersCinema = DefeatEmbersCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DefeatEmbersCinema.boot(), { once: true });
    } else {
        DefeatEmbersCinema.boot();
    }
})();
