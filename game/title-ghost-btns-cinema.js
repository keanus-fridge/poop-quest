/* Wave CDI (401!) — Title Seal Buttons & Volume Label Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const TitleGhostBtnsCinema = {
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
            document.documentElement.classList.remove('tgbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tgbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleBtns() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('tgbc-pulse');
            void root.offsetWidth;
            root.classList.add('tgbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleGhostBtnsCinema = TitleGhostBtnsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleGhostBtnsCinema.boot(), { once: true });
    } else {
        TitleGhostBtnsCinema.boot();
    }
})();
