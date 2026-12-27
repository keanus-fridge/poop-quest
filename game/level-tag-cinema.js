/* Wave CCXCVII — Hero Level Crest Cinema */
(() => {
    'use strict';

    const CLASSES = ['ltc-lv1', 'ltc-lv2', 'ltc-lv3', 'ltc-apex'];

    const LevelTagCinema = {
        _enabled: true,
        _hooked: false,
        _previewing: false,
        _lastLv: 1,
        _timer: 0,
        _lvlTimer: 0,
        stats: {
            syncs: 0,
            levelUps: 0,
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

        _detectLevel(tag) {
            if (typeof S !== 'undefined' && typeof S.level === 'number') {
                return Math.max(1, Number(S.level) || 1);
            }
            const txt = tag ? String(tag.textContent || '') : '';
            const m = txt.match(/LV\s*(\d+)/i);
            return m ? Math.max(1, Number(m[1]) || 1) : 1;
        },

        _tierClass(lv) {
            if (lv >= 10) return 'ltc-apex';
            if (lv >= 6) return 'ltc-lv3';
            if (lv >= 3) return 'ltc-lv2';
            return 'ltc-lv1';
        },

        clear() {
            clearTimeout(this._timer);
            clearTimeout(this._lvlTimer);
            this._previewing = false;
            const tag = document.getElementById('hero-level-tag');
            if (tag) tag.classList.remove(...CLASSES, 'ltc-levelup', 'ltc-preview');
        },

        sync() {
            this.stats.syncs++;
            const tag = document.getElementById('hero-level-tag');
            if (!tag) return false;
            tag.classList.remove(...CLASSES, 'ltc-preview');
            if (!this._enabled) return false;
            const lv = this._detectLevel(tag);
            if (!this._previewing && lv > this._lastLv) {
                this.stats.levelUps++;
                if (!this.reducedMotion()) {
                    tag.classList.remove('ltc-levelup');
                    void tag.offsetWidth;
                    tag.classList.add('ltc-levelup');
                    clearTimeout(this._lvlTimer);
                    this._lvlTimer = setTimeout(() => tag.classList.remove('ltc-levelup'), 480);
                }
            }
            this._lastLv = Math.max(this._lastLv, lv);
            const cls = this._previewing ? 'ltc-apex' : this._tierClass(lv);
            tag.classList.add(cls);
            if (this._previewing) tag.classList.add('ltc-preview');
            return cls;
        },

        previewLevelUp() {
            this.stats.previews++;
            if (!this._enabled) return false;
            this._previewing = true;
            this.sync();
            const tag = document.getElementById('hero-level-tag');
            if (tag && !this.reducedMotion()) {
                tag.classList.remove('ltc-levelup');
                void tag.offsetWidth;
                tag.classList.add('ltc-levelup');
            }
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                this._previewing = false;
                document.getElementById('hero-level-tag')?.classList.remove('ltc-levelup');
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
                    try { LevelTagCinema.sync(); } catch (_) {}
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

    window.LevelTagCinema = LevelTagCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => LevelTagCinema.boot(), { once: true });
    } else {
        LevelTagCinema.boot();
    }
})();
