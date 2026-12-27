/* Wave CCCLV (355!) — Bristol Stance Nameplate Cinema (zero layout edits!) */
(() => {
    'use strict';

    const CLASSES = ['bnc-zen', 'bnc-pebble', 'bnc-surge'];

    const BristolNameCinema = {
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

        _classify(el) {
            const b = (typeof S !== 'undefined' && S) ? Number(S.bristol) : NaN;
            if (Number.isFinite(b)) {
                if (b === 3 || b === 4) return 'bnc-zen';
                if (b <= 2) return 'bnc-pebble';
                return 'bnc-surge';
            }
            const txt = String(el?.textContent || '').toUpperCase();
            if (txt.includes('SACRED LOG') || txt.includes('3-4')) return 'bnc-zen';
            if (txt.includes('PEBBLE') || txt.includes('1-2')) return 'bnc-pebble';
            return 'bnc-surge';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.documentElement.classList.remove('bnc-enhanced');
            document.getElementById('bristol-name')?.classList.remove(...CLASSES, 'bnc-preview');
        },

        sync() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bnc-enhanced', !!this._enabled);
            const el = document.getElementById('bristol-name');
            if (!el) return false;
            el.classList.remove(...CLASSES, 'bnc-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'bnc-zen' : this._classify(el);
            el.classList.add(cls);
            if (this._previewing) el.classList.add('bnc-preview');
            return cls;
        },

        previewZen() {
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
                    try { BristolNameCinema.sync(); } catch (_) {}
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

    window.BristolNameCinema = BristolNameCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BristolNameCinema.boot(), { once: true });
    } else {
        BristolNameCinema.boot();
    }
})();
