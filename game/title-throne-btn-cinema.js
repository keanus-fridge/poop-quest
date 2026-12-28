/* Wave CDLIII (453!) — Title Throne, Settings & Tide Buttons Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const TitleThroneBtnCinema = {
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
            document.documentElement.classList.remove('ttbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ttbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleThrone() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ttbc-pulse');
            void root.offsetWidth;
            root.classList.add('ttbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleThroneBtnCinema = TitleThroneBtnCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleThroneBtnCinema.boot(), { once: true });
    } else {
        TitleThroneBtnCinema.boot();
    }
})();
