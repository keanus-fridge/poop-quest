/* Wave DLXXXVI (586!) — Fame Title, Museum Bounty & List Celestial Ice-Periwinkle Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const FameBountyPeriwinkleCinema = {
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
            document.documentElement.classList.remove('f540-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('f540-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseFamePeriwinkle() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('f540-pulse');
            void root.offsetWidth;
            root.classList.add('f540-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameBountyPeriwinkleCinema = FameBountyPeriwinkleCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameBountyPeriwinkleCinema.boot(), { once: true });
    } else {
        FameBountyPeriwinkleCinema.boot();
    }
})();
