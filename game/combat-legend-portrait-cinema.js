/* Wave CDLXXXIII (483!) — Combat Legend Icon, Flash & Stage Portrait Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatLegendPortraitCinema = {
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
            document.documentElement.classList.remove('clfc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('clfc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLegendPortrait() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('clfc-pulse');
            void root.offsetWidth;
            root.classList.add('clfc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatLegendPortraitCinema = CombatLegendPortraitCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatLegendPortraitCinema.boot(), { once: true });
    } else {
        CombatLegendPortraitCinema.boot();
    }
})();
