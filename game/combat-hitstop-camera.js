/* Wave CCXXXIII — Directional Micro Camera Recoil, Hit-Stop Gleam & Parry Thud */
(() => {
    'use strict';

    const CombatHitstopCamera = {
        _enabled: true,
        _hooked: false,
        _lastAt: 0,
        _timer: 0,
        stats: {
            punches: 0,
            parries: 0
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
            const arena = document.querySelector('#s-fight .f-arena');
            arena?.classList.remove('chsc-right', 'chsc-left', 'chsc-parry');
        },

        punch(dir = 'right', power = 1) {
            if (dir === 'parry') this.stats.parries++;
            else this.stats.punches++;

            if (!this._enabled || this.reducedMotion()) return true;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;

            const cls = dir === 'left' ? 'chsc-left' : dir === 'parry' ? 'chsc-parry' : 'chsc-right';
            arena.style.setProperty('--chsc-pow', String(Math.max(0.6, Math.min(1.5, power || 1))));
            arena.classList.remove('chsc-right', 'chsc-left', 'chsc-parry');
            void arena.offsetWidth;
            arena.classList.add(cls);
            clearTimeout(this._timer);
            this._timer = setTimeout(() => arena.classList.remove('chsc-right', 'chsc-left', 'chsc-parry'), 180);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                const orig = G.spawnFloatingText.bind(G);
                G.spawnFloatingText = function (targetId, text, cls) {
                    const res = orig(targetId, text, cls);
                    try {
                        const now = Date.now();
                        if (now - CombatHitstopCamera._lastAt > 180) {
                            if (targetId === 'enemy-box' && cls === 'ft-damage') {
                                CombatHitstopCamera._lastAt = now;
                                CombatHitstopCamera.punch('right', 1);
                            } else if (targetId === 'hero-box' && cls === 'ft-damage') {
                                CombatHitstopCamera._lastAt = now;
                                CombatHitstopCamera.punch('left', 1);
                            } else if (targetId === 'hero-box' && cls === 'ft-block') {
                                CombatHitstopCamera._lastAt = now;
                                CombatHitstopCamera.punch('parry', 0.8);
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
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.CombatHitstopCamera = CombatHitstopCamera;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatHitstopCamera.boot(), { once: true });
    } else {
        CombatHitstopCamera.boot();
    }
})();
