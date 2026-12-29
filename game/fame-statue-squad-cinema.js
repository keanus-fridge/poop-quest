/* Wave DLXXIV (574!) — Fame Statue, Squad, Count & Museum Toggle Glacier-Aqua Cinema (zero-shift!) */
(() => {
    'use strict';

    const FameStatueSquadCinema = {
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
            document.documentElement.classList.remove('f27v-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('f27v-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseFameSquad() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('f27v-pulse');
            void root.offsetWidth;
            root.classList.add('f27v-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameStatueSquadCinema = FameStatueSquadCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameStatueSquadCinema.boot(), { once: true });
    } else {
        FameStatueSquadCinema.boot();
    }
})();
