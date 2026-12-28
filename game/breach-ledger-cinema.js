/* Wave CCCXCVII (397!) — Breach Ledger Sun-Gold Framing Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachLedgerCinema = {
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
            document.documentElement.classList.remove('blc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('blc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLedger() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('blc-pulse');
            void root.offsetWidth;
            root.classList.add('blc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachLedgerCinema = BreachLedgerCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachLedgerCinema.boot(), { once: true });
    } else {
        BreachLedgerCinema.boot();
    }
})();
