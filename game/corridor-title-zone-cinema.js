/* Wave DX (510!) — Corridor Header, Title, Zone & Dash Glow Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CorridorTitleZoneCinema = {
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
            document.documentElement.classList.remove('ctpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ctpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseTitleZone() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ctpc-pulse');
            void root.offsetWidth;
            root.classList.add('ctpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CorridorTitleZoneCinema = CorridorTitleZoneCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorTitleZoneCinema.boot(), { once: true });
    } else {
        CorridorTitleZoneCinema.boot();
    }
})();
