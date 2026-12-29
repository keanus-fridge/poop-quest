/* Wave DXXII (522!) — Defeat Message, Stats & Action Buttons Ember Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const DefeatStatsMsgCinema = {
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
            document.documentElement.classList.remove('dfhc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('dfhc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDefeatStats() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('dfhc-pulse');
            void root.offsetWidth;
            root.classList.add('dfhc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.DefeatStatsMsgCinema = DefeatStatsMsgCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DefeatStatsMsgCinema.boot(), { once: true });
    } else {
        DefeatStatsMsgCinema.boot();
    }
})();
