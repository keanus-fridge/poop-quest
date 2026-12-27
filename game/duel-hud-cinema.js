/* Wave CCCXLI (341!) — Duel Turn HUD & Climax Counter Cinema (zero layout edits!) */
(() => {
    'use strict';

    const TURN_CLASSES = ['dhc-turn-open', 'dhc-turn-mid', 'dhc-turn-climax'];

    const DuelHudCinema = {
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

        _classifyTurn() {
            const t = (typeof S !== 'undefined' && S) ? Number(S.turn || 1) : 1;
            if (t >= 5) return 'dhc-turn-climax';
            if (t >= 2) return 'dhc-turn-mid';
            return 'dhc-turn-open';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.documentElement.classList.remove('dhc-enhanced');
            document.getElementById('hud-turn')?.classList.remove(...TURN_CLASSES, 'dhc-preview');
        },

        sync() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('dhc-enhanced', !!this._enabled);
            const turnEl = document.getElementById('hud-turn');
            if (!turnEl) return false;
            turnEl.classList.remove(...TURN_CLASSES, 'dhc-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'dhc-turn-climax' : this._classifyTurn();
            turnEl.classList.add(cls);
            if (this._previewing) turnEl.classList.add('dhc-preview');
            return cls;
        },

        previewClimax() {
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
                    try { DuelHudCinema.sync(); } catch (_) {}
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

    window.DuelHudCinema = DuelHudCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DuelHudCinema.boot(), { once: true });
    } else {
        DuelHudCinema.boot();
    }
})();
