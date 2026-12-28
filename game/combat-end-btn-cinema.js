/* Wave CDXLIII (443!) — Combat End-Turn, HUD Label & Status Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatEndBtnCinema = {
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
            document.documentElement.classList.remove('cebc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cebc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseEndBtn() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cebc-pulse');
            void root.offsetWidth;
            root.classList.add('cebc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatEndBtnCinema = CombatEndBtnCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatEndBtnCinema.boot(), { once: true });
    } else {
        CombatEndBtnCinema.boot();
    }
})();
