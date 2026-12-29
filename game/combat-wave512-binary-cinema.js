/* Wave DIX (509!) — 480th Giga-Wave! Combat Wave 512 Binary HUD & Victory Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatWave512BinaryCinema = {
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
            document.documentElement.classList.remove('c512-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c512-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWave512Binary() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c512-pulse');
            void root.offsetWidth;
            root.classList.add('c512-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatWave512BinaryCinema = CombatWave512BinaryCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatWave512BinaryCinema.boot(), { once: true });
    } else {
        CombatWave512BinaryCinema.boot();
    }
})();
