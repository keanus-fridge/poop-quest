/* Wave CCXC (290!) — Overkill / Paw-Slam & Flush Charge Aura Cinema */
(() => {
    'use strict';

    const PounceOverdriveCinema = {
        _enabled: true,
        _hooked: false,
        _previewing: false,
        _timer: 0,
        stats: {
            syncs: 0,
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.sync();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('btn-pounce')?.classList.remove('poc-armed', 'poc-charging');
            document.getElementById('btn-flush')?.classList.remove('poc-flush-ready');
        },

        sync() {
            this.stats.syncs++;
            const pounce = document.getElementById('btn-pounce');
            const flush = document.getElementById('btn-flush');
            if (pounce) pounce.classList.remove('poc-armed', 'poc-charging');
            if (flush) flush.classList.remove('poc-flush-ready');
            if (!this._enabled) return false;

            const cardsPlayed = (typeof S !== 'undefined' && typeof S.cardsPlayedThisTurn === 'number')
                ? Number(S.cardsPlayedThisTurn)
                : 0;

            if (pounce) {
                if (!pounce.disabled || this._previewing) {
                    pounce.classList.add('poc-armed');
                } else if (cardsPlayed >= 2) {
                    pounce.classList.add('poc-charging');
                }
            }
            if (flush && (!flush.disabled || this._previewing)) {
                flush.classList.add('poc-flush-ready');
            }
            return true;
        },

        previewArmed() {
            this.stats.previews++;
            if (!this._enabled) return false;
            this._previewing = true;
            this.sync();
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                this._previewing = false;
                this.sync();
            }, 1100);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { PounceOverdriveCinema.sync(); } catch (_) {}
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

    window.PounceOverdriveCinema = PounceOverdriveCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PounceOverdriveCinema.boot(), { once: true });
    } else {
        PounceOverdriveCinema.boot();
    }
})();
