/* Wave CDLV (455!) — Combat Duel, Log, Settings & Energy Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatDuelBtnCinema = {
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
            document.documentElement.classList.remove('cdbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cdbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDuelBtn() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cdbc-pulse');
            void root.offsetWidth;
            root.classList.add('cdbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatDuelBtnCinema = CombatDuelBtnCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatDuelBtnCinema.boot(), { once: true });
    } else {
        CombatDuelBtnCinema.boot();
    }
})();
