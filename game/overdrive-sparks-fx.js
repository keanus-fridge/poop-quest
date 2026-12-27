/* Wave CCLXXVII — 3+ Chain Overdrive Golden Spark Shower */
(() => {
    'use strict';

    const SPARK_COUNT = 12;

    const OverdriveSparksFx = {
        _enabled: true,
        _hooked: false,
        _lastChain: 0,
        _lastAt: 0,
        _timer: 0,
        stats: {
            bursts: 0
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
            document.getElementById('osf-spark-burst')?.remove();
        },

        burst() {
            this.stats.bursts++;
            if (!this._enabled || this.reducedMotion()) return true;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;

            this.clear();
            const wrap = document.createElement('div');
            wrap.id = 'osf-spark-burst';
            wrap.className = 'osf-spark-burst';
            wrap.setAttribute('aria-hidden', 'true');

            let html = '';
            for (let i = 0; i < SPARK_COUNT; i++) {
                const left = 10 + ((i * 7.2) % 80);
                const delay = (i % 6) * 0.05;
                const drift = (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10);
                const size = 6 + (i % 3) * 3;
                html += `<span class="osf-spark" style="left:${left.toFixed(1)}%;width:${size}px;height:${size}px;animation-delay:${delay.toFixed(2)}s;--osf-drift:${drift}px;"></span>`;
            }
            wrap.innerHTML = html;
            arena.appendChild(wrap);
            this._timer = setTimeout(() => wrap.remove(), 680);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try {
                        const chain = typeof S !== 'undefined' ? (Number(S.cardsPlayedThisTurn) || 0) : 0;
                        const now = Date.now();
                        if (chain >= 3 && chain > OverdriveSparksFx._lastChain && now - OverdriveSparksFx._lastAt > 500) {
                            OverdriveSparksFx._lastAt = now;
                            OverdriveSparksFx.burst();
                        }
                        OverdriveSparksFx._lastChain = chain;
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

    window.OverdriveSparksFx = OverdriveSparksFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => OverdriveSparksFx.boot(), { once: true });
    } else {
        OverdriveSparksFx.boot();
    }
})();
