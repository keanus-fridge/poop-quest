/* Wave CCCLVIII (358!) — Corridor & House Interact HUD Cinema */
(() => {
    'use strict';

    const InteractHudCinema = {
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
            document.documentElement.classList.remove('ihc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('ihc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseInteract() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('ihc-pulse');
            void root.offsetWidth;
            root.classList.add('ihc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.InteractHudCinema = InteractHudCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => InteractHudCinema.boot(), { once: true });
    } else {
        InteractHudCinema.boot();
    }
})();
