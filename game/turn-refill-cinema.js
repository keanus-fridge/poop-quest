/* Wave CCLXXVIII — Energy Refill Dawn Sweep & Hand Gleam */
(() => {
    'use strict';

    const TurnRefillCinema = {
        _enabled: true,
        _hooked: false,
        _lastEnergy: null,
        _timer: 0,
        stats: {
            refills: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('chip-nrg')?.classList.remove('trc-refill');
            document.getElementById('hand-area')?.classList.remove('trc-dawn');
        },

        pulseRefill() {
            this.stats.refills++;
            if (!this._enabled || this.reducedMotion()) return true;
            const orb = document.getElementById('chip-nrg');
            const hand = document.getElementById('hand-area');
            this.clear();
            if (orb) {
                void orb.offsetWidth;
                orb.classList.add('trc-refill');
            }
            if (hand) {
                void hand.offsetWidth;
                hand.classList.add('trc-dawn');
            }
            this._timer = setTimeout(() => this.clear(), 340);
            return true;
        },

        sync() {
            const cur = (typeof S !== 'undefined' && typeof S.energy === 'number') ? Number(S.energy) : null;
            if (cur !== null && this._lastEnergy !== null && cur > this._lastEnergy) {
                this.pulseRefill();
            }
            if (cur !== null) this._lastEnergy = cur;
            return cur;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { TurnRefillCinema.sync(); } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.sync();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.TurnRefillCinema = TurnRefillCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TurnRefillCinema.boot(), { once: true });
    } else {
        TurnRefillCinema.boot();
    }
})();
