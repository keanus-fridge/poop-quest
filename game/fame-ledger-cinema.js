/* Wave CCCXLII (342!) — Fame Archive Ledger & Plaque Cinema */
(() => {
    'use strict';

    const FameLedgerCinema = {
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
            document.documentElement.classList.remove('flc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('flc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseLedger() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('flc-pulse');
            void root.offsetWidth;
            root.classList.add('flc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameLedgerCinema = FameLedgerCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameLedgerCinema.boot(), { once: true });
    } else {
        FameLedgerCinema.boot();
    }
})();
