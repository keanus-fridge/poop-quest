/* Wave CDLXXXVII (487!) — Combat Duel Label, Ultimate Live & Sprite Rim Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const CombatDuelSpritesCinema = {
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
            document.documentElement.classList.remove('cefc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cefc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseDuelSprites() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('cefc-pulse');
            void root.offsetWidth;
            root.classList.add('cefc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatDuelSpritesCinema = CombatDuelSpritesCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatDuelSpritesCinema.boot(), { once: true });
    } else {
        CombatDuelSpritesCinema.boot();
    }
})();
