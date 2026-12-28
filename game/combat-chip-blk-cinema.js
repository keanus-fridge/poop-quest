/* Wave CDLIX (459! · 430th Giga-Wave!) — 430th-Wave Block Chip & Dock Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatChipBlkCinema = {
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
            document.documentElement.classList.remove('ccbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ccbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseChipBlk() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ccbc-pulse');
            void root.offsetWidth;
            root.classList.add('ccbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatChipBlkCinema = CombatChipBlkCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatChipBlkCinema.boot(), { once: true });
    } else {
        CombatChipBlkCinema.boot();
    }
})();
