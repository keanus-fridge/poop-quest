/* Wave DXXXIX (539!) — 510th Giga-Wave! Combat Cue, Life, Pounce & Log Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatWave510CuePounceCinema = {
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
            document.documentElement.classList.remove('c510-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c510-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWave510() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c510-pulse');
            void root.offsetWidth;
            root.classList.add('c510-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatWave510CuePounceCinema = CombatWave510CuePounceCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatWave510CuePounceCinema.boot(), { once: true });
    } else {
        CombatWave510CuePounceCinema.boot();
    }
})();
