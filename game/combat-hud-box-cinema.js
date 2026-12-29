/* Wave DIII (503!) — Combat HUD Labels, Settings & Hero Box Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatHudBoxCinema = {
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
            document.documentElement.classList.remove('chbc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('chbc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseHudBox() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('chbc-pulse');
            void root.offsetWidth;
            root.classList.add('chbc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatHudBoxCinema = CombatHudBoxCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatHudBoxCinema.boot(), { once: true });
    } else {
        CombatHudBoxCinema.boot();
    }
})();
