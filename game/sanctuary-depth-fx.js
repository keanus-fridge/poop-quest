/* Wave CCLXIII — Starting House & Corridor Portal Depth Polish */
(() => {
    'use strict';

    const IDS = ['s-house', 'hs-hud', 's-corridor', 'corr-hud'];

    const SanctuaryDepthFx = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            syncs: 0,
            pulses: 0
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
            clearTimeout(this._timer);
            IDS.forEach(id => {
                document.getElementById(id)?.classList.remove('sdf-polished', 'sdf-pulse');
            });
        },

        apply() {
            this.stats.syncs++;
            if (!this._enabled) return false;
            IDS.forEach(id => document.getElementById(id)?.classList.add('sdf-polished'));
            return true;
        },

        pulseSanctuary() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            ['hs-hud', 'corr-hud'].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                el.classList.remove('sdf-pulse');
                void el.offsetWidth;
                el.classList.add('sdf-pulse');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                document.getElementById('hs-hud')?.classList.remove('sdf-pulse');
                document.getElementById('corr-hud')?.classList.remove('sdf-pulse');
            }, 380);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.show === 'function') {
                const orig = G.show.bind(G);
                G.show = function (...args) {
                    const res = orig(...args);
                    try { SanctuaryDepthFx.apply(); } catch (_) {}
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

    window.SanctuaryDepthFx = SanctuaryDepthFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => SanctuaryDepthFx.boot(), { once: true });
    } else {
        SanctuaryDepthFx.boot();
    }
})();
