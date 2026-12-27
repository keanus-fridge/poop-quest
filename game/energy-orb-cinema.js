/* Wave CCXLI — Energy Orb Charge Halo & Spend Pulse */
(() => {
    'use strict';

    const EnergyOrbCinema = {
        _enabled: true,
        _hooked: false,
        _lastEnergy: null,
        _timer: 0,
        stats: {
            syncs: 0,
            pulses: 0,
            tier: 'full'
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const orb = document.getElementById('chip-nrg');
            if (orb && !this._enabled) {
                orb.classList.remove('eoc-enhanced', 'eoc-full', 'eoc-mid', 'eoc-empty', 'eoc-spend');
            } else if (this._enabled) {
                this.sync();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _readEnergy() {
            if (typeof S !== 'undefined' && typeof S.energy === 'number') {
                const cur = Math.max(0, Number(S.energy) || 0);
                const max = Math.max(1, Number(S.maxEnergy) || 3);
                return { cur, max };
            }
            const txt = document.getElementById('chip-nrg')?.textContent || '';
            const m = txt.match(/(\d+)\s*\/\s*(\d+)/);
            if (m) return { cur: Number(m[1]), max: Math.max(1, Number(m[2])) };
            return { cur: 3, max: 3 };
        },

        pulseSpend() {
            this.stats.pulses++;
            if (!this._enabled || this.reducedMotion()) return true;
            const orb = document.getElementById('chip-nrg');
            if (!orb) return false;
            orb.classList.add('eoc-enhanced');
            orb.classList.remove('eoc-spend');
            void orb.offsetWidth;
            orb.classList.add('eoc-spend');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => orb.classList.remove('eoc-spend'), 300);
            return true;
        },

        sync() {
            this.stats.syncs++;
            const orb = document.getElementById('chip-nrg');
            const { cur, max } = this._readEnergy();
            const tier = cur <= 0 ? 'empty' : (cur >= max ? 'full' : 'mid');
            this.stats.tier = tier;

            if (orb && this._enabled) {
                orb.classList.add('eoc-enhanced');
                orb.classList.toggle('eoc-full', tier === 'full');
                orb.classList.toggle('eoc-mid', tier === 'mid');
                orb.classList.toggle('eoc-empty', tier === 'empty');
            }

            if (this._lastEnergy !== null && cur < this._lastEnergy) {
                this.pulseSpend();
            }
            this._lastEnergy = cur;
            return tier;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { EnergyOrbCinema.sync(); } catch (_) {}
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

    window.EnergyOrbCinema = EnergyOrbCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => EnergyOrbCinema.boot(), { once: true });
    } else {
        EnergyOrbCinema.boot();
    }
})();
