/* Wave CCLXIX — Title Screen Emblem Shimmer & Royal Start CTA Halo */
(() => {
    'use strict';

    const TitleEmblemCinema = {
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
            document.getElementById('s-title')?.classList.remove('tec-enhanced');
            document.querySelectorAll('#btn-start, #s-title .btn-gold').forEach(el => {
                el.classList.remove('tec-cta', 'tec-pulse');
            });
        },

        apply() {
            this.stats.syncs++;
            if (!this._enabled) return false;
            document.getElementById('s-title')?.classList.add('tec-enhanced');
            document.querySelectorAll('#btn-start, #s-title .btn-gold').forEach(el => el.classList.add('tec-cta'));
            return true;
        },

        pulseTitle() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const btn = document.getElementById('btn-start');
            if (!btn) return false;
            btn.classList.remove('tec-pulse');
            void btn.offsetWidth;
            btn.classList.add('tec-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => btn.classList.remove('tec-pulse'), 400);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.show === 'function') {
                const orig = G.show.bind(G);
                G.show = function (...args) {
                    const res = orig(...args);
                    try { TitleEmblemCinema.apply(); } catch (_) {}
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

    window.TitleEmblemCinema = TitleEmblemCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleEmblemCinema.boot(), { once: true });
    } else {
        TitleEmblemCinema.boot();
    }
})();
