/* Wave CCLXVII — Unified Gilded Crown Shimmer on All 220 Modals */
(() => {
    'use strict';

    const ModalAmbianceFx = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            opens: 0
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
            document.getElementById('game-popover')?.classList.remove('maf-gilded', 'maf-glint');
        },

        apply() {
            if (!this._enabled) return false;
            document.getElementById('game-popover')?.classList.add('maf-gilded');
            return true;
        },

        pulseModal() {
            this.stats.opens++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const pop = document.getElementById('game-popover');
            if (!pop) return false;
            pop.classList.remove('maf-glint');
            void pop.offsetWidth;
            pop.classList.add('maf-glint');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => pop.classList.remove('maf-glint'), 360);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.popShow === 'function') {
                const orig = G.popShow.bind(G);
                G.popShow = function (...args) {
                    const res = orig(...args);
                    try { ModalAmbianceFx.pulseModal(); } catch (_) {}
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

    window.ModalAmbianceFx = ModalAmbianceFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ModalAmbianceFx.boot(), { once: true });
    } else {
        ModalAmbianceFx.boot();
    }
})();
