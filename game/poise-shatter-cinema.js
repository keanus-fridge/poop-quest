/* Wave CCXLII — Poise-Break Porcelain Shatter & Stagger Shockwave */
(() => {
    'use strict';

    const PoiseShatterCinema = {
        _enabled: true,
        _hookedText: false,
        _hookedVitals: false,
        _lastAt: 0,
        _lastPoise: null,
        _timer: 0,
        stats: {
            shatters: 0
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
            document.getElementById('psc-shatter-fx')?.remove();
        },

        shatter(targetId = 'enemy-box') {
            this.stats.shatters++;
            if (!this._enabled || this.reducedMotion()) return true;

            const host = document.getElementById(targetId) || document.getElementById('enemy-box') || document.querySelector('#s-fight .f-arena');
            if (!host) return false;

            this.clear();

            const fx = document.createElement('div');
            fx.id = 'psc-shatter-fx';
            fx.className = 'psc-shatter-fx';
            fx.setAttribute('aria-hidden', 'true');

            let shards = '';
            for (let i = 0; i < 12; i++) {
                const ang = i * 30;
                const len = i % 2 === 0 ? 74 : 56;
                const fill = i % 3 === 0 ? '#ffe59c' : (i % 2 === 0 ? '#f0f5ff' : '#9ad0ff');
                shards += `<polygon class="psc-shard" points="110,110 ${104 + (i % 2) * 2},${110 - len} 118,${110 - len + 18}" fill="${fill}" stroke="rgba(255,215,120,0.65)" stroke-width="1" transform="rotate(${ang} 110 110)" />`;
            }

            fx.innerHTML =
                `<svg viewBox="0 0 220 220" width="220" height="220">` +
                `<circle class="psc-ring" cx="110" cy="110" r="36" fill="none" stroke="#ffe18c" stroke-width="4" stroke-dasharray="14 8" />` +
                `<circle class="psc-ring-outer" cx="110" cy="110" r="56" fill="none" stroke="#a6dbff" stroke-width="2.5" stroke-dasharray="10 10" />` +
                `<g class="psc-shards">${shards}</g>` +
                `</svg>` +
                `<div class="psc-ribbon">✦ POISE BROKEN ✦</div>`;

            host.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 540);
            return true;
        },

        installHook() {
            if (!this._hookedText && typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                const origText = G.spawnFloatingText.bind(G);
                G.spawnFloatingText = function (targetId, text, cls) {
                    const res = origText(targetId, text, cls);
                    try {
                        const now = Date.now();
                        if (now - PoiseShatterCinema._lastAt > 260 && /stagger|poise|shatter|break/i.test(String(text || ''))) {
                            PoiseShatterCinema._lastAt = now;
                            PoiseShatterCinema.shatter(targetId || 'enemy-box');
                        }
                    } catch (_) {}
                    return res;
                };
                this._hookedText = true;
            }
            if (!this._hookedVitals && typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const origVitals = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = origVitals(...args);
                    try {
                        const poise = (typeof S !== 'undefined' && S.enemy && typeof S.enemy.poise === 'number') ? S.enemy.poise : null;
                        if (poise !== null && PoiseShatterCinema._lastPoise !== null && PoiseShatterCinema._lastPoise > 0 && poise === 0) {
                            const now = Date.now();
                            if (now - PoiseShatterCinema._lastAt > 260) {
                                PoiseShatterCinema._lastAt = now;
                                PoiseShatterCinema.shatter('enemy-box');
                            }
                        }
                        PoiseShatterCinema._lastPoise = poise;
                    } catch (_) {}
                    return res;
                };
                this._hookedVitals = true;
            }
            return this._hookedText && this._hookedVitals;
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

    window.PoiseShatterCinema = PoiseShatterCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PoiseShatterCinema.boot(), { once: true });
    } else {
        PoiseShatterCinema.boot();
    }
})();
