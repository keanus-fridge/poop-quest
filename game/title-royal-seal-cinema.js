/* Wave DLIII (553!) — Title Continue, Start, Royal Seal & Bestiary Glow Cinema (zero-shift!) */
(() => {
    'use strict';

    const TitleRoyalSealCinema = {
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
            document.documentElement.classList.remove('t26v-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('t26v-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleSeal() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('t26v-pulse');
            void root.offsetWidth;
            root.classList.add('t26v-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleRoyalSealCinema = TitleRoyalSealCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleRoyalSealCinema.boot(), { once: true });
    } else {
        TitleRoyalSealCinema.boot();
    }
})();
