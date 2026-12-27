/* Wave CCXVII — Cohesive Wet-Porcelain Specular Floor Depth & Directional Rim-Light Pools */
(() => {
    'use strict';

    const ArenaFloorDepth = {
        _enabled: true,
        _observer: null,
        stats: {
            syncs: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('afd-floor-layer');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            return this._enabled;
        },

        ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;

            let layer = document.getElementById('afd-floor-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'afd-floor-layer';
                layer.className = 'afd-floor-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="afd-horizon-mist"></div>' +
                    '<div class="afd-wet-sheen"></div>' +
                    '<div class="afd-pool-hero"></div>' +
                    '<div class="afd-pool-enemy"></div>';
                arena.prepend(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            return layer;
        },

        apply() {
            this.stats.syncs++;
            return !!this.ensureLayer();
        },

        boot() {
            this.ensureLayer();
            const fight = document.getElementById('s-fight');
            if (fight && !this._observer) {
                this._observer = new MutationObserver(() => this.ensureLayer());
                this._observer.observe(fight, { attributes: true, attributeFilter: ['class'] });
            }
        }
    };

    window.ArenaFloorDepth = ArenaFloorDepth;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ArenaFloorDepth.boot(), { once: true });
    } else {
        ArenaFloorDepth.boot();
    }
})();
