/* Wave CCCXV (315!) — Multi-Hit Enemy Intent Badge Telemetry (zero layout edits!) */
(() => {
    'use strict';

    const CLASSES = ['eib-multi', 'eib-heavy', 'eib-guard', 'eib-atk'];

    const EnemyIntentBadgeFx = {
        _enabled: true,
        _hooked: false,
        _previewing: false,
        _timer: 0,
        stats: {
            syncs: 0,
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

        _classify(text) {
            const t = String(text || '');
            if (/[×✕]|\b\d+\s*x\s*\d+\b|\bx\s*\d+\b/i.test(t)) return 'eib-multi';
            if (/block|shield|guard|buff|charge|fortify|ward/i.test(t)) return 'eib-guard';
            const dmg = t.match(/(\d+)\s*(?:dmg|damage)?/i);
            if (dmg && Number(dmg[1]) >= 12) return 'eib-heavy';
            return 'eib-atk';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('en-intent')?.classList.remove(...CLASSES, 'eib-preview');
        },

        sync() {
            this.stats.syncs++;
            const badge = document.getElementById('en-intent');
            if (!badge) return false;
            badge.classList.remove(...CLASSES, 'eib-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'eib-multi' : this._classify(badge.textContent);
            badge.classList.add(cls);
            if (this._previewing) badge.classList.add('eib-preview');
            return cls;
        },

        previewMulti() {
            this.stats.previews++;
            if (!this._enabled) return false;
            this._previewing = true;
            this.sync();
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                this._previewing = false;
                this.sync();
            }, 1100);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { EnemyIntentBadgeFx.sync(); } catch (_) {}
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

    window.EnemyIntentBadgeFx = EnemyIntentBadgeFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => EnemyIntentBadgeFx.boot(), { once: true });
    } else {
        EnemyIntentBadgeFx.boot();
    }
})();
