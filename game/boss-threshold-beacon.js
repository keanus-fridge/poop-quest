/* Wave CCLXVI — Boss 50% Phase-Threshold Beacon & Stained-Glass HP Glint */
(() => {
    'use strict';

    const BossThresholdBeacon = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            syncs: 0,
            state: 'calm',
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
            ['hp-bar', 'hero-hp-bar'].forEach(id => {
                document.getElementById(id)?.classList.remove('btb-glass', 'btb-approaching', 'btb-enraged');
            });
            this.stats.state = 'calm';
        },

        sync() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return 'calm';
            }
            const foeBar = document.getElementById('hp-bar');
            const heroBar = document.getElementById('hero-hp-bar');
            if (foeBar) foeBar.classList.add('btb-glass');
            if (heroBar) heroBar.classList.add('btb-glass');

            let state = 'calm';
            const enemy = (typeof S !== 'undefined') ? S.enemy : null;
            if (enemy && enemy.maxHp >= 60 && enemy.hp > 0) {
                const ratio = enemy.hp / enemy.maxHp;
                if (ratio <= 0.50) state = 'enraged';
                else if (ratio <= 0.64) state = 'approaching';
            }
            this.stats.state = state;
            if (foeBar) {
                foeBar.classList.toggle('btb-approaching', state === 'approaching');
                foeBar.classList.toggle('btb-enraged', state === 'enraged');
            }
            return state;
        },

        previewThreshold() {
            this.stats.previews++;
            if (!this._enabled) return true;
            const foeBar = document.getElementById('hp-bar');
            if (foeBar) {
                foeBar.classList.add('btb-glass', 'btb-approaching');
                clearTimeout(this._timer);
                this._timer = setTimeout(() => this.sync(), 1000);
            }
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { BossThresholdBeacon.sync(); } catch (_) {}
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

    window.BossThresholdBeacon = BossThresholdBeacon;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BossThresholdBeacon.boot(), { once: true });
    } else {
        BossThresholdBeacon.boot();
    }
})();
