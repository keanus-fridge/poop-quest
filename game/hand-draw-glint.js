/* Wave CCLXXXVI — Hand Draw Gold Glint FX */
(() => {
    'use strict';

    const HandDrawGlint = {
        _enabled: true,
        _hookedRender: false,
        _hookedVitals: false,
        _lastCount: 0,
        _timer: 0,
        stats: {
            syncs: 0,
            glints: 0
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
            const hand = document.getElementById('hand-area');
            if (hand) hand.classList.remove('hdg-glint');
            document.querySelectorAll('#hand-area .card.hdg-glint').forEach(c => c.classList.remove('hdg-glint'));
        },

        glintHand() {
            this.stats.glints++;
            if (!this._enabled || this.reducedMotion()) return true;
            this.clear();
            const hand = document.getElementById('hand-area');
            if (hand) {
                void hand.offsetWidth;
                hand.classList.add('hdg-glint');
            }
            const cards = document.querySelectorAll('#hand-area .card');
            cards.forEach(c => {
                void c.offsetWidth;
                c.classList.add('hdg-glint');
            });
            this._timer = setTimeout(() => this.clear(), 440);
            return true;
        },

        sync() {
            this.stats.syncs++;
            const count = document.querySelectorAll('#hand-area .card').length;
            if (count > this._lastCount && this._lastCount >= 0) {
                this.glintHand();
            }
            this._lastCount = count;
            return count;
        },

        installHook() {
            if (!this._hookedRender && typeof G !== 'undefined' && typeof G.renderHand === 'function') {
                const origRender = G.renderHand.bind(G);
                G.renderHand = function (...args) {
                    const res = origRender(...args);
                    try { HandDrawGlint.sync(); } catch (_) {}
                    return res;
                };
                this._hookedRender = true;
            }
            if (!this._hookedVitals && typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const origVitals = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = origVitals(...args);
                    try { HandDrawGlint.sync(); } catch (_) {}
                    return res;
                };
                this._hookedVitals = true;
            }
            return this._hookedRender || this._hookedVitals;
        },

        boot() {
            this._lastCount = document.querySelectorAll('#hand-area .card').length;
            let tries = 0;
            const retry = () => {
                tries++;
                this.installHook();
                if ((!this._hookedRender || !this._hookedVitals) && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.HandDrawGlint = HandDrawGlint;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HandDrawGlint.boot(), { once: true });
    } else {
        HandDrawGlint.boot();
    }
})();
