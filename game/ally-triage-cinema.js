/* Wave CCLXI — Companion Squad HP Triage Glow & Danger Pulse */
(() => {
    'use strict';

    const CLASSES = ['atc-healthy', 'atc-wounded', 'atc-critical', 'atc-ko'];

    const AllyTriageCinema = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            syncs: 0,
            criticalCount: 0,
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
            document.querySelectorAll('#hero-companions .tag-button, #battle-party .battle-ally').forEach(el => {
                el.classList.remove(...CLASSES);
            });
            this.stats.criticalCount = 0;
        },

        _classify(el) {
            const m = String(el.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
            if (!m) return 'atc-healthy';
            const cur = Number(m[1]);
            const max = Math.max(1, Number(m[2]));
            if (cur <= 0) return 'atc-ko';
            const pct = cur / max;
            if (pct <= 0.35) return 'atc-critical';
            if (pct <= 0.74) return 'atc-wounded';
            return 'atc-healthy';
        },

        sync() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return 0;
            }
            let crits = 0;
            document.querySelectorAll('#hero-companions .tag-button, #battle-party .battle-ally').forEach(el => {
                const cls = this._classify(el);
                el.classList.remove(...CLASSES);
                el.classList.add(cls);
                if (cls === 'atc-critical' || cls === 'atc-ko') crits++;
            });
            this.stats.criticalCount = crits;
            return crits;
        },

        previewCritical() {
            this.stats.previews++;
            if (!this._enabled) return true;
            const first = document.querySelector('#hero-companions .tag-button, #battle-party .battle-ally');
            if (first) {
                first.classList.remove(...CLASSES);
                first.classList.add('atc-critical');
                clearTimeout(this._timer);
                this._timer = setTimeout(() => this.sync(), 1000);
            }
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { AllyTriageCinema.sync(); } catch (_) {}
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

    window.AllyTriageCinema = AllyTriageCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AllyTriageCinema.boot(), { once: true });
    } else {
        AllyTriageCinema.boot();
    }
})();
