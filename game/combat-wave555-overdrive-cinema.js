/* Wave DLV (555!) — Triple-Five! Combat Duel, Ascension Badge, Biome & Battle Log Overdrive Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatWave555OverdriveCinema = {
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
            document.documentElement.classList.remove('c26v-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c26v-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseWave555Overdrive() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c26v-pulse');
            void root.offsetWidth;
            root.classList.add('c26v-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatWave555OverdriveCinema = CombatWave555OverdriveCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatWave555OverdriveCinema.boot(), { once: true });
    } else {
        CombatWave555OverdriveCinema.boot();
    }
})();
