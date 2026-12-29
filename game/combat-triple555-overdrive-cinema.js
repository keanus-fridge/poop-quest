/* Wave DLXXXIII (583!) — 555 Triple-Five Combo, Bristol & Pounce Overdrive Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatTriple555OverdriveCinema = {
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
            document.documentElement.classList.remove('c555-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c555-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTriple555() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c555-pulse');
            void root.offsetWidth;
            root.classList.add('c555-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatTriple555OverdriveCinema = CombatTriple555OverdriveCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatTriple555OverdriveCinema.boot(), { once: true });
    } else {
        CombatTriple555OverdriveCinema.boot();
    }
})();
