/* Wave CCLIX — Top Tactical Header Bar Cohesion & Turn-Advance Pulse */
(() => {
    'use strict';

    const IDS = ['hud-turn', 'hero-level-tag', 'hero-weapon-label', 'plan-turn', 'limit-table'];

    const HeaderBarCinema = {
        _enabled: true,
        _obs: null,
        _lastAt: 0,
        _timer: 0,
        stats: {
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
            IDS.forEach(id => {
                document.getElementById(id)?.classList.remove('hbc-polished', 'hbc-turn-pop');
            });
        },

        apply() {
            if (!this._enabled) return false;
            IDS.forEach(id => document.getElementById(id)?.classList.add('hbc-polished'));
            return true;
        },

        pulseTurn() {
            const now = Date.now();
            if (now - this._lastAt < 220) return false;
            this._lastAt = now;
            this.stats.pulses++;

            if (!this._enabled || this.reducedMotion()) return true;
            const el = document.getElementById('hud-turn');
            if (!el) return false;
            el.classList.add('hbc-polished');
            el.classList.remove('hbc-turn-pop');
            void el.offsetWidth;
            el.classList.add('hbc-turn-pop');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => el.classList.remove('hbc-turn-pop'), 320);
            return true;
        },

        boot() {
            this.apply();
            const turn = document.getElementById('hud-turn');
            if (turn && !this._obs) {
                this._obs = new MutationObserver(() => this.pulseTurn());
                this._obs.observe(turn, { childList: true, characterData: true, subtree: true });
            }
        }
    };

    window.HeaderBarCinema = HeaderBarCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HeaderBarCinema.boot(), { once: true });
    } else {
        HeaderBarCinema.boot();
    }
})();
