/* Wave DLXIII (563!) — 2⁷ Binary Stage! Combat Intro, Combo, Victory Loot & Sphincter Banner Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatBinary128StageCinema = {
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
            document.documentElement.classList.remove('c128-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c128-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBinary128Stage() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c128-pulse');
            void root.offsetWidth;
            root.classList.add('c128-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatBinary128StageCinema = CombatBinary128StageCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatBinary128StageCinema.boot(), { once: true });
    } else {
        CombatBinary128StageCinema.boot();
    }
})();
