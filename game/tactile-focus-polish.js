/* Wave CCLXXV — Unified Tactile Press & Gilded Keyboard Focus Rings */
(() => {
    'use strict';

    const TactileFocusPolish = {
        _enabled: true,
        stats: {
            syncs: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.apply();
            return this._enabled;
        },

        clear() {
            document.documentElement.classList.remove('tfp-enhanced');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('tfp-enhanced', this._enabled);
            return this._enabled;
        },

        boot() {
            this.apply();
        }
    };

    window.TactileFocusPolish = TactileFocusPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TactileFocusPolish.boot(), { once: true });
    } else {
        TactileFocusPolish.boot();
    }
})();
