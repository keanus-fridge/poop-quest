/* Wave CCCXXII (322!) — HP Bar Leading Spark & Hit Flash (zero layout shifts!) */
(() => {
    'use strict';

    const HpBarSparkCinema = {
        _enabled: true,
        _hooked: false,
        _lastHeroHp: null,
        _lastEnemyHp: null,
        _heroTimer: 0,
        _enemyTimer: 0,
        stats: {
            syncs: 0,
            hits: 0,
            pulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            document.documentElement.classList.toggle('hbs-enhanced', !!this._enabled);
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._heroTimer);
            clearTimeout(this._enemyTimer);
            document.getElementById('hero-hp-bar')?.classList.remove('hbs-hit');
            document.getElementById('hp-bar')?.classList.remove('hbs-hit');
        },

        _flash(id, isHero) {
            const bar = document.getElementById(id);
            if (!bar || !this._enabled || this.reducedMotion()) return false;
            bar.classList.remove('hbs-hit');
            void bar.offsetWidth;
            bar.classList.add('hbs-hit');
            if (isHero) {
                clearTimeout(this._heroTimer);
                this._heroTimer = setTimeout(() => bar.classList.remove('hbs-hit'), 380);
            } else {
                clearTimeout(this._enemyTimer);
                this._enemyTimer = setTimeout(() => bar.classList.remove('hbs-hit'), 380);
            }
            return true;
        },

        pulseHit() {
            this.stats.pulses++;
            document.documentElement.classList.toggle('hbs-enhanced', !!this._enabled);
            this._flash('hero-hp-bar', true);
            this._flash('hp-bar', false);
            return true;
        },

        sync() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('hbs-enhanced', !!this._enabled);
            if (!this._enabled || typeof S === 'undefined') return false;
            const hHp = typeof S.hp === 'number' ? Number(S.hp) : null;
            const eHp = (S.enemy && typeof S.enemy.hp === 'number') ? Number(S.enemy.hp) : null;
            if (hHp !== null && this._lastHeroHp !== null && hHp < this._lastHeroHp) {
                this.stats.hits++;
                this._flash('hero-hp-bar', true);
            }
            if (eHp !== null && this._lastEnemyHp !== null && eHp < this._lastEnemyHp) {
                this.stats.hits++;
                this._flash('hp-bar', false);
            }
            if (hHp !== null) this._lastHeroHp = hHp;
            if (eHp !== null) this._lastEnemyHp = eHp;
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { HpBarSparkCinema.sync(); } catch (_) {}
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

    window.HpBarSparkCinema = HpBarSparkCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HpBarSparkCinema.boot(), { once: true });
    } else {
        HpBarSparkCinema.boot();
    }
})();
