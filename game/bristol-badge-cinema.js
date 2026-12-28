/* Wave CCCLVII (357!) — Bristol Form Badge & Active Segment Cinema (zero layout edits!) */
(() => {
    'use strict';

    const BristolBadgeCinema = {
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
            document.documentElement.classList.remove('bbc2-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bbc2-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBadge() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bbc2-pulse');
            void root.offsetWidth;
            root.classList.add('bbc2-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BristolBadgeCinema = BristolBadgeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BristolBadgeCinema.boot(), { once: true });
    } else {
        BristolBadgeCinema.boot();
    }
})();
