/* Wave CDVI (406!) — House Scene Halo & Sigil Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseSceneFrameCinema = {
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
            document.documentElement.classList.remove('hsfc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hsfc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseScene() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hsfc-pulse');
            void root.offsetWidth;
            root.classList.add('hsfc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseSceneFrameCinema = HouseSceneFrameCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseSceneFrameCinema.boot(), { once: true });
    } else {
        HouseSceneFrameCinema.boot();
    }
})();
