/* Wave DLXVII (567!) — 300+ Modes Crown Stage Combat Sprites, Portrait & Intro Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatMode300CrownCinema = {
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
            document.documentElement.classList.remove('c300m-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('c300m-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseMode300Combat() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('c300m-pulse');
            void root.offsetWidth;
            root.classList.add('c300m-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatMode300CrownCinema = CombatMode300CrownCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatMode300CrownCinema.boot(), { once: true });
    } else {
        CombatMode300CrownCinema.boot();
    }
})();
