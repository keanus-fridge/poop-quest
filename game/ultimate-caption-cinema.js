/* Wave CCXCVIII — Ultimate & Fight-Intro Caption Theater */
(() => {
    'use strict';

    const UltimateCaptionCinema = {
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
            document.documentElement.classList.remove('ucc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ucc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCaption() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ucc-pulse');
            void root.offsetWidth;
            root.classList.add('ucc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.UltimateCaptionCinema = UltimateCaptionCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => UltimateCaptionCinema.boot(), { once: true });
    } else {
        UltimateCaptionCinema.boot();
    }
})();
