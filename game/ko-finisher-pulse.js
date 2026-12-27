/* Wave CCLXXIV — Defeated Enemy KO Shockwave Ring */
(() => {
    'use strict';

    const KoFinisherPulse = {
        _enabled: true,
        _hooked: false,
        _lastHp: null,
        _timer: 0,
        stats: {
            kos: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('kfp-ko-ring')?.remove();
        },

        trigger(targetId = 'enemy-box') {
            this.stats.kos++;
            if (!this._enabled || this.reducedMotion()) return true;
            const host = document.getElementById(targetId) || document.getElementById('enemy-box') || document.querySelector('#s-fight .f-arena');
            if (!host) return false;

            this.clear();
            const fx = document.createElement('div');
            fx.id = 'kfp-ko-ring';
            fx.className = 'kfp-ko-ring';
            fx.setAttribute('aria-hidden', 'true');
            fx.innerHTML =
                '<svg viewBox="0 0 220 220" width="220" height="220">' +
                '<circle class="kfp-ring-outer" cx="110" cy="110" r="32" fill="none" stroke="#ff5e54" stroke-width="6" />' +
                '<circle class="kfp-ring-inner" cx="110" cy="110" r="20" fill="none" stroke="#ffe28c" stroke-width="4" />' +
                '<circle class="kfp-core" cx="110" cy="110" r="14" fill="#fff4cf" />' +
                '</svg>';
            host.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 420);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try {
                        const hp = (typeof S !== 'undefined' && S.enemy && typeof S.enemy.hp === 'number') ? S.enemy.hp : null;
                        if (hp !== null && KoFinisherPulse._lastHp !== null && KoFinisherPulse._lastHp > 0 && hp <= 0) {
                            KoFinisherPulse.trigger('enemy-box');
                        }
                        KoFinisherPulse._lastHp = hp;
                    } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.KoFinisherPulse = KoFinisherPulse;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => KoFinisherPulse.boot(), { once: true });
    } else {
        KoFinisherPulse.boot();
    }
})();
