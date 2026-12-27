/* Wave CCXLVII — Hero & Enemy Block Shield Shimmer & Armor Pulse (Exact S.block!) */
(() => {
    'use strict';

    const BlockShieldCinema = {
        _enabled: true,
        _hooked: false,
        _lastHeroBlk: null,
        _lastEnemyBlk: null,
        _timer: 0,
        stats: {
            syncs: 0,
            flares: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                this.clear();
                document.getElementById('hero-box')?.classList.remove('bsc-armored');
                document.getElementById('enemy-box')?.classList.remove('bsc-armored');
            } else {
                this.sync();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('bsc-flare-fx')?.remove();
        },

        pulseShield(targetId = 'hero-box') {
            this.stats.flares++;
            if (!this._enabled || this.reducedMotion()) return true;
            const host = document.getElementById(targetId) || document.getElementById('hero-box');
            if (!host) return false;

            this.clear();
            const isHero = targetId !== 'enemy-box';
            const primary = isHero ? '#5ee8ff' : '#f6c862';
            const core = isHero ? '#e6fcff' : '#fff6d4';

            const fx = document.createElement('div');
            fx.id = 'bsc-flare-fx';
            fx.className = isHero ? 'bsc-flare-fx is-hero' : 'bsc-flare-fx is-enemy';
            fx.setAttribute('aria-hidden', 'true');
            fx.innerHTML =
                `<svg viewBox="0 0 140 140" width="140" height="140">` +
                `<polygon class="bsc-hex" points="70,12 120,41 120,99 70,128 20,99 20,41" fill="none" stroke="${primary}" stroke-width="5" />` +
                `<polygon class="bsc-hex-in" points="70,26 108,48 108,92 70,114 32,92 32,48" fill="${core}" fill-opacity="0.16" stroke="${core}" stroke-width="2" />` +
                `</svg>`;
            host.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 360);
            return true;
        },

        sync() {
            this.stats.syncs++;
            const heroBlk = (typeof S !== 'undefined') ? Number(S.block ?? S.hero?.block ?? 0) : 0;
            const enemyBlk = (typeof S !== 'undefined' && S.enemy) ? Number(S.enemy.block || 0) : 0;

            const heroBox = document.getElementById('hero-box');
            const enemyBox = document.getElementById('enemy-box');
            if (heroBox) heroBox.classList.toggle('bsc-armored', this._enabled && heroBlk > 0);
            if (enemyBox) enemyBox.classList.toggle('bsc-armored', this._enabled && enemyBlk > 0);

            if (this._lastHeroBlk !== null && heroBlk > this._lastHeroBlk) {
                this.pulseShield('hero-box');
            } else if (this._lastEnemyBlk !== null && enemyBlk > this._lastEnemyBlk) {
                this.pulseShield('enemy-box');
            }
            this._lastHeroBlk = heroBlk;
            this._lastEnemyBlk = enemyBlk;
            return { heroBlk, enemyBlk };
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { BlockShieldCinema.sync(); } catch (_) {}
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

    window.BlockShieldCinema = BlockShieldCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BlockShieldCinema.boot(), { once: true });
    } else {
        BlockShieldCinema.boot();
    }
})();
