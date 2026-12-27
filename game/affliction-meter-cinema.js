/* Wave CCCI (301!) — Affliction Telemetry Cinema */
(() => {
    'use strict';

    const CLASSES = ['amc-clear', 'amc-warn', 'amc-severe'];

    const AfflictionMeterCinema = {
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

        _countAfflictions(el) {
            if (typeof S !== 'undefined' && Array.isArray(S.afflictions)) {
                return S.afflictions.length;
            }
            const txt = String(el?.textContent || '').trim();
            if (!txt || /no afflictions/i.test(txt)) return 0;
            return txt.split(/[,·•|]/).filter(s => s.trim().length > 0).length || 1;
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            const el = document.getElementById('affliction-disp');
            if (el) el.classList.remove(...CLASSES, 'amc-preview');
        },

        sync() {
            this.stats.syncs++;
            const el = document.getElementById('affliction-disp');
            if (!el) return false;
            el.classList.remove(...CLASSES, 'amc-preview');
            if (!this._enabled) return false;
            const count = this._previewing ? 2 : this._countAfflictions(el);
            const cls = count >= 2 ? 'amc-severe' : (count === 1 ? 'amc-warn' : 'amc-clear');
            el.classList.add(cls);
            if (this._previewing) el.classList.add('amc-preview');
            return cls;
        },

        previewSevere() {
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
                    try { AfflictionMeterCinema.sync(); } catch (_) {}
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

    window.AfflictionMeterCinema = AfflictionMeterCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AfflictionMeterCinema.boot(), { once: true });
    } else {
        AfflictionMeterCinema.boot();
    }
})();
