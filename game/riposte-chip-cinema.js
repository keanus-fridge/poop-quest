/* Wave CCCV (305!) — Riposte Counter Stance Cinema */
(() => {
    'use strict';

    const RiposteChipCinema = {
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

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('riposte-chip')?.classList.remove('rcc-armed');
            document.getElementById('hero-box')?.classList.remove('rcc-stance');
        },

        sync() {
            this.stats.syncs++;
            const chip = document.getElementById('riposte-chip');
            const hero = document.getElementById('hero-box');
            if (chip) chip.classList.remove('rcc-armed');
            if (hero) hero.classList.remove('rcc-stance');
            if (!this._enabled) return false;
            const active = this._previewing || (chip && !chip.hidden);
            if (active) {
                if (chip) chip.classList.add('rcc-armed');
                if (hero) hero.classList.add('rcc-stance');
            }
            return !!active;
        },

        previewRiposte() {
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
                    try { RiposteChipCinema.sync(); } catch (_) {}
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

    window.RiposteChipCinema = RiposteChipCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => RiposteChipCinema.boot(), { once: true });
    } else {
        RiposteChipCinema.boot();
    }
})();
