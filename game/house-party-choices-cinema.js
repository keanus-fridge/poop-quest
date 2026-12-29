/* Wave DXXXVIII (538!) — House Party Status, Choices, Deck & Hint Sheen Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const HousePartyChoicesCinema = {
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
            document.documentElement.classList.remove('hbpc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hbpc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulsePartyChoices() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('hbpc-pulse');
            void root.offsetWidth;
            root.classList.add('hbpc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.HousePartyChoicesCinema = HousePartyChoicesCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HousePartyChoicesCinema.boot(), { once: true });
    } else {
        HousePartyChoicesCinema.boot();
    }
})();
