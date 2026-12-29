/* Wave DXC (590!) — Title Royal Seals, Bestiary & Start Diamond-Platinum Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const TitleBestiaryPlatinumCinema = {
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
            document.documentElement.classList.remove('t560-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('t560-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitlePlatinum() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('t560-pulse');
            void root.offsetWidth;
            root.classList.add('t560-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.TitleBestiaryPlatinumCinema = TitleBestiaryPlatinumCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleBestiaryPlatinumCinema.boot(), { once: true });
    } else {
        TitleBestiaryPlatinumCinema.boot();
    }
})();
