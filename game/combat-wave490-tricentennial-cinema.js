/* Wave DXIX (519!) — 490th Giga-Wave! Combat Hand, End Turn, Flush & Plan Turn Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatWave490TricentennialCinema = {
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
            document.documentElement.classList.remove('c490-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c490-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWave490() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c490-pulse');
            void root.offsetWidth;
            root.classList.add('c490-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatWave490TricentennialCinema = CombatWave490TricentennialCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatWave490TricentennialCinema.boot(), { once: true });
    } else {
        CombatWave490TricentennialCinema.boot();
    }
})();
