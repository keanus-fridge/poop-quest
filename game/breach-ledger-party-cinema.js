/* Wave DVI (506!) — Breach Heading, Ledger & Party Count Sheen Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachLedgerPartyCinema = {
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
            document.documentElement.classList.remove('brlc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('brlc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachLedger() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('brlc-pulse');
            void root.offsetWidth;
            root.classList.add('brlc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachLedgerPartyCinema = BreachLedgerPartyCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachLedgerPartyCinema.boot(), { once: true });
    } else {
        BreachLedgerPartyCinema.boot();
    }
})();
