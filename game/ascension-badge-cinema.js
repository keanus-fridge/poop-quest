/* Wave CCXCIII — Ascension Tier Badge Cinema */
(() => {
    'use strict';

    const CLASSES = ['abc-tier0', 'abc-tier1', 'abc-tier2', 'abc-tier3', 'abc-apex'];

    const AscensionBadgeCinema = {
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

        _detectLevel(badge) {
            if (typeof S !== 'undefined' && typeof S.ascension === 'number') {
                return Math.max(0, Number(S.ascension) || 0);
            }
            const txt = badge ? String(badge.textContent || '') : '';
            const m = txt.match(/ASC\s*(\d+)/i);
            return m ? (Number(m[1]) || 0) : 0;
        },

        _tierClass(lv) {
            if (lv >= 10) return 'abc-apex';
            if (lv >= 7) return 'abc-tier3';
            if (lv >= 4) return 'abc-tier2';
            if (lv >= 1) return 'abc-tier1';
            return 'abc-tier0';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            const badge = document.getElementById('ascension-fight-badge');
            if (badge) badge.classList.remove(...CLASSES, 'abc-preview');
        },

        sync() {
            this.stats.syncs++;
            const badge = document.getElementById('ascension-fight-badge');
            if (!badge) return false;
            badge.classList.remove(...CLASSES, 'abc-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'abc-apex' : this._tierClass(this._detectLevel(badge));
            badge.classList.add(cls);
            if (this._previewing) badge.classList.add('abc-preview');
            return cls;
        },

        previewApex() {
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
                    try { AscensionBadgeCinema.sync(); } catch (_) {}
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

    window.AscensionBadgeCinema = AscensionBadgeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AscensionBadgeCinema.boot(), { once: true });
    } else {
        AscensionBadgeCinema.boot();
    }
})();
