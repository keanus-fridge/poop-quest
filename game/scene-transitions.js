/* Wave CCV — Cohesive Dark-Fantasy Porcelain Curtain & Screen Transition Engine */
(() => {
    'use strict';

    const SCREEN_LABELS = {
        title: 'SACRED FLUSH',
        house: 'THE COTTAGE',
        breach: 'THE PORCELAIN BREACH',
        map: 'THE GUT DUNGEON',
        corridor: 'THE GUT PASSAGE',
        fight: 'COMBAT ARENA'
    };

    const SceneTransitions = {
        _enabled: true,
        _hooked: false,
        _prevScreen: null,
        _timer: 0,
        stats: {
            transitions: 0,
            lastScreen: null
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
            document.getElementById('st-curtain-fx')?.remove();
        },

        play(name) {
            const key = String(name || '').toLowerCase();
            const label = SCREEN_LABELS[key] || (key ? key.toUpperCase() : 'SACRED FLUSH');
            this.stats.transitions++;
            this.stats.lastScreen = key || 'title';

            if (!this._enabled || this.reducedMotion()) return true;

            this.clear();
            const fx = document.createElement('div');
            fx.id = 'st-curtain-fx';
            fx.className = 'st-curtain-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.innerHTML =
                '<div class="st-curtain-band st-band-top"></div>' +
                '<div class="st-curtain-band st-band-bot"></div>' +
                `<div class="st-curtain-emblem"><span>${label}</span></div>`;

            document.body.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 400);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.show === 'function') {
                const origShow = G.show.bind(G);
                G.show = function (name) {
                    const prev = (typeof S !== 'undefined' ? S.screen : SceneTransitions._prevScreen);
                    const res = origShow(name);
                    try {
                        if (name && name !== prev) {
                            SceneTransitions._prevScreen = name;
                            SceneTransitions.play(name);
                        }
                    } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this._prevScreen = typeof S !== 'undefined' ? S.screen : null;
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.SceneTransitions = SceneTransitions;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => SceneTransitions.boot(), { once: true });
    } else {
        SceneTransitions.boot();
    }
})();
