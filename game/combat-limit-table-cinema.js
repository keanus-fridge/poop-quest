/* Wave DXXIII (523!) — Combat Limit Table, Ultimate Dock & Riposte Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatLimitTableCinema = {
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
            document.documentElement.classList.remove('cltc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cltc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLimitTable() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cltc-pulse');
            void root.offsetWidth;
            root.classList.add('cltc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatLimitTableCinema = CombatLimitTableCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatLimitTableCinema.boot(), { once: true });
    } else {
        CombatLimitTableCinema.boot();
    }
})();
