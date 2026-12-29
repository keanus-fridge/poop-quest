/* Wave DLXXXI (581!) — House Ritual, Deck & Readyline Forest-Emerald Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HouseRitualDeckEmeraldCinema = {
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
            document.documentElement.classList.remove('h555-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('h555-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHouseEmerald() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('h555-pulse');
            void root.offsetWidth;
            root.classList.add('h555-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HouseRitualDeckEmeraldCinema = HouseRitualDeckEmeraldCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseRitualDeckEmeraldCinema.boot(), { once: true });
    } else {
        HouseRitualDeckEmeraldCinema.boot();
    }
})();
