/* Wave CCXXXIX — Arena Foreground Vignette & Pillar Torchlight Flicker */
(() => {
    'use strict';

    const THEMES = ['cathedral', 'abyssal', 'moonlit', 'astral'];

    const ArenaTorchlightFx = {
        THEMES,
        _enabled: true,
        _hooked: false,
        _pinnedTheme: null,
        stats: {
            syncs: 0,
            theme: 'cathedral'
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('atf-torchlight-layer');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (this._enabled) this.sync();
            return this._enabled;
        },

        _ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let layer = document.getElementById('atf-torchlight-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'atf-torchlight-layer';
                layer.className = 'atf-torchlight-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="atf-torch atf-torch-left"></div>' +
                    '<div class="atf-torch atf-torch-right"></div>' +
                    '<div class="atf-vignette"></div>';
                arena.prepend(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            return layer;
        },

        _detectTheme() {
            const floor = Number(typeof S !== 'undefined' ? (S.floor || 1) : 1);
            const cls = `${document.getElementById('s-fight')?.className || ''} ${document.getElementById('fight-title')?.textContent || ''}`.toLowerCase();
            if (cls.includes('astral') || cls.includes('breach') || cls.includes('emperor') || cls.includes('seraph')) return 'astral';
            if (floor >= 4 || cls.includes('abyss') || cls.includes('catacomb')) return 'abyssal';
            if (floor === 3 || cls.includes('moon') || cls.includes('sewer') || cls.includes('sanctum')) return 'moonlit';
            return 'cathedral';
        },

        setTheme(theme = 'cathedral', pin = true) {
            const key = THEMES.includes(theme) ? theme : 'cathedral';
            if (pin) this._pinnedTheme = key;
            this.stats.theme = key;
            const layer = this._ensureLayer();
            if (layer) layer.dataset.theme = key;
            return key;
        },

        sync() {
            this.stats.syncs++;
            const target = this._pinnedTheme || this._detectTheme();
            return this.setTheme(target, false);
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.startFight === 'function') {
                const orig = G.startFight.bind(G);
                G.startFight = function (...args) {
                    const res = orig(...args);
                    try {
                        ArenaTorchlightFx._pinnedTheme = null;
                        ArenaTorchlightFx.sync();
                    } catch (_) {}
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

    window.ArenaTorchlightFx = ArenaTorchlightFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ArenaTorchlightFx.boot(), { once: true });
    } else {
        ArenaTorchlightFx.boot();
    }
})();
