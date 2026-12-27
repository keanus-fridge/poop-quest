/* Wave CCLVIII — Gut Dungeon Map Node Constellation Glow & Boss Pulse */
(() => {
    'use strict';

    const MapConstellationFx = {
        _enabled: true,
        _hooked: false,
        _obs: null,
        _timer: 0,
        stats: {
            pulses: 0,
            syncs: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                this.clear();
                document.getElementById('s-map')?.classList.remove('mcf-active-map');
            } else {
                this.apply();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('map-svg')?.classList.remove('mcf-pulse');
            document.getElementById('map-nodes')?.classList.remove('mcf-pulse');
        },

        apply() {
            this.stats.syncs++;
            if (!this._enabled) return false;
            document.getElementById('s-map')?.classList.add('mcf-active-map');
            return true;
        },

        pulseMap() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            ['map-svg', 'map-nodes'].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                el.classList.remove('mcf-pulse');
                void el.offsetWidth;
                el.classList.add('mcf-pulse');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 420);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.show === 'function') {
                const orig = G.show.bind(G);
                G.show = function (...args) {
                    const res = orig(...args);
                    try { MapConstellationFx.apply(); } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.apply();
            const nodes = document.getElementById('map-nodes');
            if (nodes && !this._obs) {
                this._obs = new MutationObserver(() => this.apply());
                this._obs.observe(nodes, { childList: true });
            }
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.MapConstellationFx = MapConstellationFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MapConstellationFx.boot(), { once: true });
    } else {
        MapConstellationFx.boot();
    }
})();
