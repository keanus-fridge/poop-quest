/* Wave CDXXVII (427!) — Combat Stage Depth & Victory Scroll Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatStageParallaxCinema = {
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
            document.documentElement.classList.remove('cspc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cspc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseStageDepth() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cspc-pulse');
            void root.offsetWidth;
            root.classList.add('cspc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatStageParallaxCinema = CombatStageParallaxCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatStageParallaxCinema.boot(), { once: true });
    } else {
        CombatStageParallaxCinema.boot();
    }
})();
