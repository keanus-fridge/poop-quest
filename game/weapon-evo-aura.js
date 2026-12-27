/* Wave CCLXXXIII — Hero Weapon Evolution Tier Aura */
(() => {
    'use strict';

    const CLASSES = ['wea-mk1', 'wea-mk2', 'wea-ascended'];

    const WeaponEvoAura = {
        _enabled: true,
        _hooked: false,
        _previewing: false,
        _timer: 0,
        _lastTier: 1,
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

        _currentTier() {
            try {
                if (typeof WeaponEvolution !== 'undefined' && typeof WeaponEvolution.ensure === 'function') {
                    const ev = WeaponEvolution.ensure(typeof S !== 'undefined' ? S : undefined);
                    return Math.max(1, Math.min(3, Number(ev?.tier) || 1));
                }
                if (typeof S !== 'undefined' && S.weaponEvo && typeof S.weaponEvo.tier === 'number') {
                    return Math.max(1, Math.min(3, Number(S.weaponEvo.tier) || 1));
                }
            } catch (_) {}
            return 1;
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            const lbl = document.getElementById('hero-weapon-label');
            if (lbl) lbl.classList.remove(...CLASSES, 'wea-preview');
        },

        sync() {
            this.stats.syncs++;
            const lbl = document.getElementById('hero-weapon-label');
            if (!lbl) return false;
            lbl.classList.remove(...CLASSES, 'wea-preview');
            if (!this._enabled) return false;
            const tier = this._previewing ? 3 : this._currentTier();
            this._lastTier = tier;
            const cls = tier >= 3 ? 'wea-ascended' : (tier === 2 ? 'wea-mk2' : 'wea-mk1');
            lbl.classList.add(cls);
            if (this._previewing) lbl.classList.add('wea-preview');
            return cls;
        },

        previewAscended() {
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
                    try { WeaponEvoAura.sync(); } catch (_) {}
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

    window.WeaponEvoAura = WeaponEvoAura;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => WeaponEvoAura.boot(), { once: true });
    } else {
        WeaponEvoAura.boot();
    }
})();
