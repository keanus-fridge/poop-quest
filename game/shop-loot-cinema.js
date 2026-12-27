/* Wave CCLXXXI — Shop & Victory Loot Card Rim Cinema */
(() => {
    'use strict';

    const ShopLootCinema = {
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
            document.documentElement.classList.remove('slc-pulse');
            document.querySelectorAll('.slc-pulsed').forEach(el => el.classList.remove('slc-pulsed'));
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('slc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLoot() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('slc-pulse');
            void root.offsetWidth;
            root.classList.add('slc-pulse');
            const nodes = document.querySelectorAll('#victory-loot > *, .shop-item, .loot-card, .reward-card, #throne-shop-message');
            nodes.forEach(el => {
                el.classList.remove('slc-pulsed');
                void el.offsetWidth;
                el.classList.add('slc-pulsed');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.ShopLootCinema = ShopLootCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ShopLootCinema.boot(), { once: true });
    } else {
        ShopLootCinema.boot();
    }
})();
