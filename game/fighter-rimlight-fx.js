/* Wave CCLIII — Fighter Rim-Light & Active Attacker Spotlight Pulse */
(() => {
    'use strict';

    const FighterRimlightFx = {
        _enabled: true,
        _hooked: false,
        _lastAt: 0,
        _timer: 0,
        stats: {
            pulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                this.clear();
                document.getElementById('hero-sprite-wrap')?.classList.remove('frf-enhanced');
                document.getElementById('enemy-sprite-wrap')?.classList.remove('frf-enhanced');
            } else {
                this.apply();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            ['hero-sprite-wrap', 'enemy-sprite-wrap'].forEach(id => {
                document.getElementById(id)?.classList.remove('frf-strike', 'frf-hit');
            });
        },

        apply() {
            if (!this._enabled) return false;
            document.getElementById('hero-sprite-wrap')?.classList.add('frf-enhanced');
            document.getElementById('enemy-sprite-wrap')?.classList.add('frf-enhanced');
            return true;
        },

        pulseImpact(attacker = 'hero') {
            this.stats.pulses++;
            if (!this._enabled || this.reducedMotion()) return true;
            this.apply();
            const atkId = attacker === 'enemy' ? 'enemy-sprite-wrap' : 'hero-sprite-wrap';
            const defId = attacker === 'enemy' ? 'hero-sprite-wrap' : 'enemy-sprite-wrap';
            const atk = document.getElementById(atkId);
            const def = document.getElementById(defId);
            if (!atk && !def) return false;

            this.clear();
            if (atk) {
                void atk.offsetWidth;
                atk.classList.add('frf-strike');
            }
            if (def) {
                void def.offsetWidth;
                def.classList.add('frf-hit');
            }
            this._timer = setTimeout(() => this.clear(), 260);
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
                        if (cls === 'ft-damage' && now - FighterRimlightFx._lastAt > 160) {
                            if (targetId === 'enemy-box') {
                                FighterRimlightFx._lastAt = now;
                                FighterRimlightFx.pulseImpact('hero');
                            } else if (targetId === 'hero-box') {
                                FighterRimlightFx._lastAt = now;
                                FighterRimlightFx.pulseImpact('enemy');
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

    window.FighterRimlightFx = FighterRimlightFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FighterRimlightFx.boot(), { once: true });
    } else {
        FighterRimlightFx.boot();
    }
})();
