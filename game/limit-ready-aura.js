/* Wave CCXLV — Limit Break, Duo & Flush Ready Charge Auras */
(() => {
    'use strict';

    const TARGETS = '#btn-pounce, #btn-flush, #b-companions button, #hero-companions .tag-button';

    const LimitReadyAura = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            syncs: 0,
            readyCount: 0,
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
            document.querySelectorAll('.lra-ready, .lra-duo-ready').forEach(el => {
                el.classList.remove('lra-ready', 'lra-duo-ready');
            });
            this.stats.readyCount = 0;
        },

        sync() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return 0;
            }
            let ready = 0;
            document.querySelectorAll(TARGETS).forEach(el => {
                const isDisabled = !!el.disabled || el.classList.contains('disabled') || el.classList.contains('is-cooldown');
                const visible = el.offsetParent !== null;
                const isReady = visible && !isDisabled;
                el.classList.toggle('lra-ready', isReady);
                el.classList.toggle('lra-duo-ready', isReady && (el.id === 'btn-flush' || !!el.closest('#b-companions, #hero-companions')));
                if (isReady) ready++;
            });
            this.stats.readyCount = ready;
            return ready;
        },

        previewReady() {
            this.stats.previews++;
            if (!this._enabled) return true;
            ['btn-pounce', 'btn-flush'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('lra-ready');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.sync(), 1000);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { LimitReadyAura.sync(); } catch (_) {}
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

    window.LimitReadyAura = LimitReadyAura;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => LimitReadyAura.boot(), { once: true });
    } else {
        LimitReadyAura.boot();
    }
})();
