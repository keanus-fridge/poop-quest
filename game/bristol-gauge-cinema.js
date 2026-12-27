/* Wave CCXLIX — Living Bristol-Stance Zen Glow & Stress Gauge Cinema */
(() => {
    'use strict';

    const STANCES = ['pebble', 'log', 'spasm', 'purge'];

    const BristolGaugeCinema = {
        STANCES,
        _enabled: true,
        _hooked: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            stance: 'log'
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const gauge = document.getElementById('bristol-gauge');
            if (gauge && !this._enabled) {
                gauge.classList.remove('bgc-enhanced');
                gauge.removeAttribute('data-bgc-stance');
            } else if (this._enabled) {
                this.sync();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _detectStance() {
            const gauge = document.getElementById('bristol-gauge');
            const name = String(document.getElementById('bristol-name')?.textContent || '').toLowerCase();
            if (gauge?.classList.contains('stance-pebble') || name.includes('pebble') || name.includes('1-2')) return 'pebble';
            if (gauge?.classList.contains('stance-purge') || name.includes('purge') || name.includes('type 7')) return 'purge';
            if (gauge?.classList.contains('stance-spasm') || name.includes('spasm') || name.includes('5-6')) return 'spasm';
            return 'log';
        },

        _apply(key) {
            const stance = STANCES.includes(key) ? key : 'log';
            this.stats.stance = stance;
            const gauge = document.getElementById('bristol-gauge');
            if (gauge && this._enabled) {
                gauge.classList.add('bgc-enhanced');
                gauge.dataset.bgcStance = stance;
            }
            return stance;
        },

        sync() {
            this.stats.syncs++;
            return this._apply(this._detectStance());
        },

        previewStance(key = 'log') {
            const chosen = this._apply(key);
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.sync(), 1200);
            return chosen;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { BristolGaugeCinema.sync(); } catch (_) {}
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

    window.BristolGaugeCinema = BristolGaugeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BristolGaugeCinema.boot(), { once: true });
    } else {
        BristolGaugeCinema.boot();
    }
})();
