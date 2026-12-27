/* Wave CCCXLV (345!) — Battle Biome Scout & Last-Ply Cinema (zero layout edits!) */
(() => {
    'use strict';

    const BattleBiomeCinema = {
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
            document.documentElement.classList.remove('bbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        previewScout() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bbc-pulse');
            void root.offsetWidth;
            root.classList.add('bbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BattleBiomeCinema = BattleBiomeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BattleBiomeCinema.boot(), { once: true });
    } else {
        BattleBiomeCinema.boot();
    }
})();
