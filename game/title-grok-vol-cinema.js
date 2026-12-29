/* Wave DLXX (570!) — Title Tide Modes, Volume Control, Royal Seal & Start Solar-Opal Cinema (zero-shift!) */
(() => {
    'use strict';

    const TitleGrokVolCinema = {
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
            document.documentElement.classList.remove('t540-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('t540-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleVol() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('t540-pulse');
            void root.offsetWidth;
            root.classList.add('t540-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleGrokVolCinema = TitleGrokVolCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleGrokVolCinema.boot(), { once: true });
    } else {
        TitleGrokVolCinema.boot();
    }
})();
