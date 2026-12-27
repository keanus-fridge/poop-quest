/* Wave CCCXXXIX (339!) — Unit Ground Aura & Shadow Cinema (zero layout edits!) */
(() => {
    'use strict';

    const UnitAuraCinema = {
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
            document.getElementById('hero-sprite-wrap')?.classList.remove('uac-guarded', 'uac-preview');
            document.getElementById('enemy-sprite-wrap')?.classList.remove('uac-boss-foe', 'uac-preview');
        },

        sync() {
            this.stats.syncs++;
            const heroWrap = document.getElementById('hero-sprite-wrap');
            const enemyWrap = document.getElementById('enemy-sprite-wrap');
            if (!heroWrap && !enemyWrap) return false;

            heroWrap?.classList.remove('uac-guarded', 'uac-preview');
            enemyWrap?.classList.remove('uac-boss-foe', 'uac-preview');
            if (!this._enabled) return false;

            const guarded = this._previewing || (typeof S !== 'undefined' && S && Number(S.block || 0) > 0);
            const bossFoe = this._previewing || (typeof S !== 'undefined' && S?.enemy && (S.enemy.isBoss || Number(S.enemy.maxHp || 0) >= 100));

            if (heroWrap && guarded) {
                heroWrap.classList.add('uac-guarded');
                if (this._previewing) heroWrap.classList.add('uac-preview');
            }
            if (enemyWrap && bossFoe) {
                enemyWrap.classList.add('uac-boss-foe');
                if (this._previewing) enemyWrap.classList.add('uac-preview');
            }
            return { guarded: !!guarded, bossFoe: !!bossFoe };
        },

        previewAuras() {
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
                    try { UnitAuraCinema.sync(); } catch (_) {}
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

    window.UnitAuraCinema = UnitAuraCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => UnitAuraCinema.boot(), { once: true });
    } else {
        UnitAuraCinema.boot();
    }
})();
