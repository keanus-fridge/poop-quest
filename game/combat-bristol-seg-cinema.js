/* Wave CDXXXV (435!) — Bristol Segment, Morale & Chip Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatBristolSegCinema = {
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
            document.documentElement.classList.remove('cbsc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cbsc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBristolSegs() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cbsc-pulse');
            void root.offsetWidth;
            root.classList.add('cbsc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatBristolSegCinema = CombatBristolSegCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatBristolSegCinema.boot(), { once: true });
    } else {
        CombatBristolSegCinema.boot();
    }
})();
