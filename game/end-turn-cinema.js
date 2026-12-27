/* Wave CCCXXIX (300th GIGA-WAVE!!) — Smart End-Turn Beacon Cinema (zero layout edits!) */
(() => {
    'use strict';

    const CLASSES = ['etc-ready', 'etc-spent', 'etc-hold'];

    const EndTurnCinema = {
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

        _classify() {
            if (typeof S === 'undefined' || !S) return 'etc-hold';
            const nrg = Number(S.energy);
            if (!Number.isFinite(nrg)) return 'etc-hold';
            if (nrg <= 0) return 'etc-ready';
            if (nrg === 1) return 'etc-spent';
            return 'etc-hold';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('btn-end-turn')?.classList.remove(...CLASSES, 'etc-preview');
        },

        sync() {
            this.stats.syncs++;
            const el = document.getElementById('btn-end-turn');
            if (!el) return false;
            el.classList.remove(...CLASSES, 'etc-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'etc-ready' : this._classify();
            el.classList.add(cls);
            if (this._previewing) el.classList.add('etc-preview');
            return cls;
        },

        previewReady() {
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
                    try { EndTurnCinema.sync(); } catch (_) {}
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

    window.EndTurnCinema = EndTurnCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => EndTurnCinema.boot(), { once: true });
    } else {
        EndTurnCinema.boot();
    }
})();
