/* Wave CCXCIX — Gilded Milestone & Achievement Toast Polish */
(() => {
    'use strict';

    const AchievementToastCinema = {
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
            document.documentElement.classList.remove('atc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('atc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseToast() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('atc-pulse');
            void root.offsetWidth;
            root.classList.add('atc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.AchievementToastCinema = AchievementToastCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AchievementToastCinema.boot(), { once: true });
    } else {
        AchievementToastCinema.boot();
    }
})();
