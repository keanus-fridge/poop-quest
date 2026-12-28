/* Wave CDIX (409! · 380th Giga-Wave!) — Combat Endgame Rail & Sigil Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatEndgameRailCinema = {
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
            document.documentElement.classList.remove('cerc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cerc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseEndgameRail() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cerc-pulse');
            void root.offsetWidth;
            root.classList.add('cerc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatEndgameRailCinema = CombatEndgameRailCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatEndgameRailCinema.boot(), { once: true });
    } else {
        CombatEndgameRailCinema.boot();
    }
})();
