/* Wave CDXXI (421!) — Title Content Aura & Volume Slider Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const TitleContentAuraCinema = {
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
            document.documentElement.classList.remove('tcac-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tcac-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleContent() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('tcac-pulse');
            void root.offsetWidth;
            root.classList.add('tcac-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleContentAuraCinema = TitleContentAuraCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleContentAuraCinema.boot(), { once: true });
    } else {
        TitleContentAuraCinema.boot();
    }
})();
