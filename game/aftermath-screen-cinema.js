/* Wave CCL (250!!) — Living Result, Fame & Defeat Hall Atmosphere (9/9 Living Screens!) */
(() => {
    'use strict';

    const SCREENS = [
        { id: 's-result', fxId: 'asc-result-fx', mode: 'gold' },
        { id: 's-fame',   fxId: 'asc-fame-fx',   mode: 'gold' },
        { id: 's-defeat', fxId: 'asc-defeat-fx', mode: 'ash'  }
    ];

    const AftermathScreenCinema = {
        _enabled: true,
        _hooked: false,
        stats: {
            mounts: 0,
            syncs: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            SCREENS.forEach(s => document.getElementById(s.fxId)?.remove());
            this.stats.mounts = 0;
        },

        _buildMotes(mode) {
            let html = '';
            for (let i = 0; i < 12; i++) {
                const left = 6 + ((i * 8.1) % 88);
                const delay = (i % 6) * 0.65;
                const dur = 5.4 + (i % 4) * 1.1;
                const size = 3 + (i % 3) * 1.5;
                html += `<span class="asc-mote is-${mode}" style="left:${left.toFixed(1)}%;width:${size}px;height:${size}px;animation-delay:${delay.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s;"></span>`;
            }
            return html;
        },

        apply() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return 0;
            }
            let mounted = 0;
            SCREENS.forEach(cfg => {
                const host = document.getElementById(cfg.id);
                if (!host) return;
                let fx = document.getElementById(cfg.fxId);
                if (!fx) {
                    fx = document.createElement('div');
                    fx.id = cfg.fxId;
                    fx.className = `asc-screen-fx is-${cfg.mode}`;
                    fx.setAttribute('aria-hidden', 'true');
                    fx.innerHTML =
                        '<div class="asc-wash"></div>' +
                        `<div class="asc-motes">${this._buildMotes(cfg.mode)}</div>`;
                    host.prepend(fx);
                }
                mounted++;
            });
            this.stats.mounts = mounted;
            return mounted;
        },

        previewAftermath() {
            return this.apply();
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.show === 'function') {
                const orig = G.show.bind(G);
                G.show = function (...args) {
                    const res = orig(...args);
                    try { AftermathScreenCinema.apply(); } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.apply();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.AftermathScreenCinema = AftermathScreenCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AftermathScreenCinema.boot(), { once: true });
    } else {
        AftermathScreenCinema.boot();
    }
})();
