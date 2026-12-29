/* Wave DXLIII (543!) — Combat Riposte Guard/Counter & Party Lineup Aura Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatRiposteLineupCinema = {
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
            document.documentElement.classList.remove('crpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('crpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseRiposteLineup() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('crpc-pulse');
            void root.offsetWidth;
            root.classList.add('crpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatRiposteLineupCinema = CombatRiposteLineupCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatRiposteLineupCinema.boot(), { once: true });
    } else {
        CombatRiposteLineupCinema.boot();
    }
})();
