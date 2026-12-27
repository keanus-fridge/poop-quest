/* Wave CCLXXXV (256th GIGA-WAVE · 0x100!) — Stress Pulse Telemetry Cinema */
(() => {
    'use strict';

    const CLASSES = ['spc-calm', 'spc-rising', 'spc-danger', 'spc-crisis'];

    const StressPulseCinema = {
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

        _computeClass() {
            if (this._previewing) return 'spc-crisis';
            const banner = document.getElementById('sphincter-banner');
            const bannerVis = banner && banner.style.display && banner.style.display !== 'none';
            if (bannerVis) return 'spc-crisis';
            const ratio = (typeof S !== 'undefined' && typeof S.pressure === 'number')
                ? Number(S.pressure) / (Number(S.maxPressure) || 15)
                : 0;
            if (ratio >= 0.95) return 'spc-crisis';
            if (ratio >= 0.70) return 'spc-danger';
            if (ratio >= 0.40) return 'spc-rising';
            return 'spc-calm';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            const panel = document.querySelector('#s-fight .f-pressure');
            if (panel) panel.classList.remove(...CLASSES, 'spc-preview');
        },

        sync() {
            this.stats.syncs++;
            const panel = document.querySelector('#s-fight .f-pressure');
            if (!panel) return false;
            panel.classList.remove(...CLASSES, 'spc-preview');
            if (!this._enabled) return false;
            const cls = this._computeClass();
            panel.classList.add(cls);
            if (this._previewing) panel.classList.add('spc-preview');
            return cls;
        },

        previewCrisis() {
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
                    try { StressPulseCinema.sync(); } catch (_) {}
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

    window.StressPulseCinema = StressPulseCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => StressPulseCinema.boot(), { once: true });
    } else {
        StressPulseCinema.boot();
    }
})();
