/* Wave CCCXXV (325!) — Pile Counter Reshuffle Cinema (zero layout edits!) */
(() => {
    'use strict';

    const DRAW_CLASSES = ['pcc-reshuffle', 'pcc-low', 'pcc-full'];

    const PileCounterCinema = {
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

        _readCount(arr, el) {
            if (Array.isArray(arr)) return arr.length;
            if (!el) return 0;
            const m = String(el.textContent || '').match(/\d+/);
            return m ? parseInt(m[0], 10) : 0;
        },

        _classify(drawCount) {
            if (drawCount <= 2) return 'pcc-reshuffle';
            if (drawCount <= 5) return 'pcc-low';
            return 'pcc-full';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('pile-draw')?.classList.remove(...DRAW_CLASSES, 'pcc-preview');
            document.getElementById('pile-disc')?.classList.remove('pcc-disc-ready', 'pcc-preview');
        },

        sync() {
            this.stats.syncs++;
            const drawEl = document.getElementById('pile-draw');
            const discEl = document.getElementById('pile-disc');
            if (!drawEl && !discEl) return false;

            drawEl?.classList.remove(...DRAW_CLASSES, 'pcc-preview');
            discEl?.classList.remove('pcc-disc-ready', 'pcc-preview');
            if (!this._enabled) return false;

            const drawCount = typeof S !== 'undefined' ? this._readCount(S?.deck, drawEl) : this._readCount(null, drawEl);
            const discCount = typeof S !== 'undefined' ? this._readCount(S?.discard, discEl) : this._readCount(null, discEl);
            const cls = this._previewing ? 'pcc-reshuffle' : this._classify(drawCount);

            if (drawEl) {
                drawEl.classList.add(cls);
                if (this._previewing) drawEl.classList.add('pcc-preview');
            }
            if (discEl && (this._previewing || discCount > 0)) {
                discEl.classList.add('pcc-disc-ready');
                if (this._previewing) discEl.classList.add('pcc-preview');
            }
            return cls;
        },

        previewReshuffle() {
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
                    try { PileCounterCinema.sync(); } catch (_) {}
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

    window.PileCounterCinema = PileCounterCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PileCounterCinema.boot(), { once: true });
    } else {
        PileCounterCinema.boot();
    }
})();
