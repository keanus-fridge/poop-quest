/* Wave CCLXXIII — Playable Card Energy Glow & Unplayable Dimming */
(() => {
    'use strict';

    const CardAffordCinema = {
        _enabled: true,
        _hooked: false,
        _obs: null,
        stats: {
            syncs: 0,
            playable: 0,
            locked: 0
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
            document.querySelectorAll('#hand-area .card').forEach(el => {
                el.classList.remove('cac-playable', 'cac-locked');
            });
            this.stats.playable = 0;
            this.stats.locked = 0;
        },

        _readEnergy() {
            if (typeof S !== 'undefined' && typeof S.energy === 'number') {
                return Math.max(0, Number(S.energy) || 0);
            }
            const txt = document.getElementById('chip-nrg')?.textContent || '';
            const m = txt.match(/(\d+)\s*\//);
            return m ? Number(m[1]) : 3;
        },

        sync() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return { playable: 0, locked: 0 };
            }
            const energy = this._readEnergy();
            let playable = 0;
            let locked = 0;
            document.querySelectorAll('#hand-area .card').forEach(el => {
                const costTxt = el.querySelector('.card-cost')?.textContent || '0';
                const cost = parseInt(costTxt, 10);
                const c = Number.isFinite(cost) ? cost : 0;
                const canPlay = c <= energy;
                el.classList.toggle('cac-playable', canPlay);
                el.classList.toggle('cac-locked', !canPlay);
                if (canPlay) playable++;
                else locked++;
            });
            this.stats.playable = playable;
            this.stats.locked = locked;
            return { playable, locked };
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { CardAffordCinema.sync(); } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.sync();
            const hand = document.getElementById('hand-area');
            if (hand && !this._obs) {
                this._obs = new MutationObserver(() => this.sync());
                this._obs.observe(hand, { childList: true });
            }
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.CardAffordCinema = CardAffordCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CardAffordCinema.boot(), { once: true });
    } else {
        CardAffordCinema.boot();
    }
})();
