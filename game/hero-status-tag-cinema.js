/* Wave CCCXVII (317!) — Hero Status Tag Telemetry Cinema (zero layout edits!) */
(() => {
    'use strict';

    const CLASSES = ['hst-danger', 'hst-incoming', 'hst-guard', 'hst-ready'];

    const HeroStatusTagCinema = {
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
            if (/lethal|danger|fatal|doom/i.test(t)) return 'hst-danger';
            const dmg = t.match(/(\d+)\s*dmg/i);
            if (dmg && Number(dmg[1]) >= 15) return 'hst-danger';
            if (/dmg|incoming/i.test(t)) return 'hst-incoming';
            if (/block|parry|guard|ward|safe/i.test(t)) return 'hst-guard';
            return 'hst-ready';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('hero-status-tag')?.classList.remove(...CLASSES, 'hst-preview');
        },

        sync() {
            this.stats.syncs++;
            const tag = document.getElementById('hero-status-tag');
            if (!tag) return false;
            tag.classList.remove(...CLASSES, 'hst-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'hst-danger' : this._classify(tag.textContent);
            tag.classList.add(cls);
            if (this._previewing) tag.classList.add('hst-preview');
            return cls;
        },

        previewDanger() {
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
                    try { HeroStatusTagCinema.sync(); } catch (_) {}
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

    window.HeroStatusTagCinema = HeroStatusTagCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HeroStatusTagCinema.boot(), { once: true });
    } else {
        HeroStatusTagCinema.boot();
    }
})();
