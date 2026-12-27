/* Wave CCXXXIV — Dynamic Bristol-Stance Reactive Stage Spotlights */
(() => {
    'use strict';

    const STANCES = ['pebble', 'log', 'spasm', 'purge'];

    const DynamicStageLighting = {
        STANCES,
        _enabled: true,
        _hooked: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            activeStance: 'log'
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('dsl-spotlight-layer');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (this._enabled) this.sync();
            return this._enabled;
        },

        _ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let layer = document.getElementById('dsl-spotlight-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'dsl-spotlight-layer';
                layer.className = 'dsl-spotlight-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML = '<div class="dsl-beam"></div><div class="dsl-wash"></div>';
                arena.prepend(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            return layer;
        },

        _detectStance() {
            const gauge = document.getElementById('bristol-gauge');
            const name = String(document.getElementById('bristol-name')?.textContent || '').toLowerCase();
            if (gauge?.classList.contains('stance-pebble') || name.includes('pebble') || name.includes('1-2')) return 'pebble';
            if (gauge?.classList.contains('stance-purge') || name.includes('purge') || name.includes('type 7')) return 'purge';
            if (gauge?.classList.contains('stance-spasm') || name.includes('spasm') || name.includes('5-6')) return 'spasm';
            return 'log';
        },

        _apply(stance) {
            const key = STANCES.includes(stance) ? stance : 'log';
            this.stats.activeStance = key;
            const layer = this._ensureLayer();
            if (layer) layer.dataset.stance = key;
            return key;
        },

        sync() {
            this.stats.syncs++;
            return this._apply(this._detectStance());
        },

        previewStance(key = 'purge') {
            const chosen = this._apply(key);
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.sync(), 1400);
            return chosen;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = orig();
                    try { DynamicStageLighting.sync(); } catch (_) {}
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

    window.DynamicStageLighting = DynamicStageLighting;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DynamicStageLighting.boot(), { once: true });
    } else {
        DynamicStageLighting.boot();
    }
})();
