/* Wave CCCXI (311!) — Unified Modal Crown & CTA Polish (zero size/position edits on #game-popover!) */
(() => {
    'use strict';

    const PopoverActionCinema = {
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
            document.documentElement.classList.remove('pac-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('pac-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulsePopover() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('pac-pulse');
            void root.offsetWidth;
            root.classList.add('pac-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.PopoverActionCinema = PopoverActionCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PopoverActionCinema.boot(), { once: true });
    } else {
        PopoverActionCinema.boot();
    }
})();
