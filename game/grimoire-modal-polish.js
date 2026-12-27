/* Wave CCXI — Unified Ornate Grimoire Popover Framing & Smooth Entry Polish */
(() => {
    'use strict';

    const GrimoireModalPolish = {
        _enabled: true,
        _hooked: false,
        stats: {
            opens: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            document.documentElement.classList.toggle('gmp-enabled', this._enabled);
            return this._enabled;
        },

        apply() {
            document.documentElement.classList.toggle('gmp-enabled', this._enabled);
            return this._enabled;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.popShow === 'function') {
                const orig = G.popShow.bind(G);
                G.popShow = function (title, body, cb, btnText, cbOnDismiss) {
                    const res = orig(title, body, cb, btnText, cbOnDismiss);
                    try {
                        GrimoireModalPolish.stats.opens++;
                        if (GrimoireModalPolish._enabled) {
                            const pop = document.getElementById('game-popover');
                            if (pop) {
                                pop.classList.remove('gmp-pop-in');
                                void pop.offsetWidth;
                                pop.classList.add('gmp-pop-in');
                            }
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
            this.apply();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.GrimoireModalPolish = GrimoireModalPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => GrimoireModalPolish.boot(), { once: true });
    } else {
        GrimoireModalPolish.boot();
    }
})();
