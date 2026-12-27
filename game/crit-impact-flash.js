/* Wave CCLXII — Critical-Hit & Overkill Peripheral Rim Flash */
(() => {
    'use strict';

    const TONES = ['gold', 'crimson', 'violet'];

    const CritImpactFlash = {
        TONES,
        _enabled: true,
        _hooked: false,
        _lastAt: 0,
        _timer: 0,
        stats: {
            flashes: 0,
            lastTone: null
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
            document.getElementById('cif-flash-layer')?.remove();
        },

        flash(tone = 'gold') {
            const safe = TONES.includes(tone) ? tone : 'gold';
            this.stats.flashes++;
            this.stats.lastTone = safe;
            if (!this._enabled || this.reducedMotion()) return true;

            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            this.clear();

            const fx = document.createElement('div');
            fx.id = 'cif-flash-layer';
            fx.className = `cif-flash-layer is-${safe}`;
            fx.setAttribute('aria-hidden', 'true');
            arena.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 240);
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
                        if (targetId === 'enemy-box' && cls === 'ft-damage' && now - CritImpactFlash._lastAt > 260) {
                            const raw = String(text || '');
                            const m = raw.match(/(\d+)/);
                            const dmg = m ? Number(m[1]) : 0;
                            if (dmg >= 12 || /crit|overkill|break|!/i.test(raw)) {
                                CritImpactFlash._lastAt = now;
                                CritImpactFlash.flash(dmg >= 20 ? 'crimson' : 'gold');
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

    window.CritImpactFlash = CritImpactFlash;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CritImpactFlash.boot(), { once: true });
    } else {
        CritImpactFlash.boot();
    }
})();
