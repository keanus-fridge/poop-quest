/* Wave CCCXXXIV (334!) — Hero Weapon Nameplate Cinema (zero layout edits!) */
(() => {
    'use strict';

    const CLASSES = ['hwc-ascended', 'hwc-forged', 'hwc-armed'];

    const HeroWeaponCinema = {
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

        _classify(el) {
            const txt = String(el?.textContent || '').toUpperCase();
            const tier = typeof S !== 'undefined' && S ? Number(S.weaponTier || 0) : 0;
            const lv = typeof S !== 'undefined' && S ? Number(S.lv || 1) : 1;
            if (txt.includes('ASCENDED') || txt.includes('MK III') || tier >= 3 || lv >= 6) {
                return 'hwc-ascended';
            }
            if (txt.includes('MK II') || tier >= 2 || lv >= 3) {
                return 'hwc-forged';
            }
            return 'hwc-armed';
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            document.getElementById('hero-weapon-label')?.classList.remove(...CLASSES, 'hwc-preview');
            document.documentElement.classList.remove('hwc-enhanced');
        },

        sync() {
            this.stats.syncs++;
            const el = document.getElementById('hero-weapon-label');
            document.documentElement.classList.toggle('hwc-enhanced', !!this._enabled);
            if (!el) return false;
            el.classList.remove(...CLASSES, 'hwc-preview');
            if (!this._enabled) return false;
            const cls = this._previewing ? 'hwc-ascended' : this._classify(el);
            el.classList.add(cls);
            if (this._previewing) el.classList.add('hwc-preview');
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
                    try { HeroWeaponCinema.sync(); } catch (_) {}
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

    window.HeroWeaponCinema = HeroWeaponCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HeroWeaponCinema.boot(), { once: true });
    } else {
        HeroWeaponCinema.boot();
    }
})();
