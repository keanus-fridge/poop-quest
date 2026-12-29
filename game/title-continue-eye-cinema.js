/* Wave CDXCIII (493!) — Title Continue, Eyebrow & Subline Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const TitleContinueEyeCinema = {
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
            document.documentElement.classList.remove('ttsc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ttsc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleContinue() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ttsc-pulse');
            void root.offsetWidth;
            root.classList.add('ttsc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleContinueEyeCinema = TitleContinueEyeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleContinueEyeCinema.boot(), { once: true });
    } else {
        TitleContinueEyeCinema.boot();
    }
})();
