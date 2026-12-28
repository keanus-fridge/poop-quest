/* Wave CCCLXXXV (385!) — Corridor Omen & Throne Beacon Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorOmenCinema = {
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
            document.documentElement.classList.remove('coc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('coc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseOmen() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('coc-pulse');
            void root.offsetWidth;
            root.classList.add('coc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorOmenCinema = CorridorOmenCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorOmenCinema.boot(), { once: true });
    } else {
        CorridorOmenCinema.boot();
    }
})();
