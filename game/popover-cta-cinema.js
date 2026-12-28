/* Wave CCCLXV (365!) — Modal Popover CTA & Footer Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const PopoverCtaCinema = {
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
            document.documentElement.classList.remove('pcc2-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('pcc2-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseCta() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('pcc2-pulse');
            void root.offsetWidth;
            root.classList.add('pcc2-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.PopoverCtaCinema = PopoverCtaCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PopoverCtaCinema.boot(), { once: true });
    } else {
        PopoverCtaCinema.boot();
    }
})();
