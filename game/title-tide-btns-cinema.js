/* Wave DXIII (513!) — Title Tide Modes, Wordmark & Action Buttons Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const TitleTideBtnsCinema = {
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
            document.documentElement.classList.remove('tmbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tmbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleTide() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('tmbc-pulse');
            void root.offsetWidth;
            root.classList.add('tmbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleTideBtnsCinema = TitleTideBtnsCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleTideBtnsCinema.boot(), { once: true });
    } else {
        TitleTideBtnsCinema.boot();
    }
})();
