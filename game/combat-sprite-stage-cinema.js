/* Wave CDXIX (419! · 390th Giga-Wave!) — Combat Sprite Stage & Nameplates Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatSpriteStageCinema = {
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
            document.documentElement.classList.remove('cssc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cssc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseSpriteStage() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cssc-pulse');
            void root.offsetWidth;
            root.classList.add('cssc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatSpriteStageCinema = CombatSpriteStageCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatSpriteStageCinema.boot(), { once: true });
    } else {
        CombatSpriteStageCinema.boot();
    }
})();
