/* Wave CCIX (180th Giga-Wave!) — Live Elemental Status Auras on Hero & Enemy Sprites */
(() => {
    'use strict';

    const StatusAuraVfx = {
        _enabled: true,
        _hooked: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            document.querySelectorAll('.sav-aura-ring').forEach(el => {
                el.classList.toggle('is-off', !this._enabled);
            });
            if (this._enabled) this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _ensureRing(wrapId, ringId) {
            const wrap = document.getElementById(wrapId);
            if (!wrap) return null;
            let ring = document.getElementById(ringId);
            if (!ring) {
                ring = document.createElement('div');
                ring.id = ringId;
                ring.className = 'sav-aura-ring';
                ring.setAttribute('aria-hidden', 'true');
                wrap.prepend(ring);
            }
            ring.classList.toggle('is-off', !this._enabled);
            return ring;
        },

        _syncUnit(ring, unit, isHero = false) {
            if (!ring) return 0;
            const b = unit?.buffs || {};
            const blk = isHero
                ? (typeof S !== 'undefined' ? (Number(S.block ?? unit?.block) || 0) : (unit?.block || 0))
                : (unit?.block || 0);
            const flags = {
                'sav-poison': (b.poison || 0) > 0,
                'sav-burn': (b.burn || 0) > 0,
                'sav-strength': (b.strength || 0) > 0,
                'sav-block': blk > 0,
                'sav-vuln': (b.vuln || 0) > 0
            };
            let active = 0;
            Object.entries(flags).forEach(([cls, on]) => {
                ring.classList.toggle(cls, !!on);
                if (on) active++;
            });
            return active;
        },

        apply() {
            this.stats.syncs++;
            const hRing = this._ensureRing('hero-sprite-wrap', 'sav-hero-ring');
            const eRing = this._ensureRing('enemy-sprite-wrap', 'sav-enemy-ring');
            const heroUnit = typeof S !== 'undefined' ? S.hero : null;
            const foeUnit = typeof S !== 'undefined' ? S.enemy : null;
            return this._syncUnit(hRing, heroUnit, true) + this._syncUnit(eRing, foeUnit, false);
        },

        previewAuras() {
            this.stats.previews++;
            const hRing = this._ensureRing('hero-sprite-wrap', 'sav-hero-ring');
            const eRing = this._ensureRing('enemy-sprite-wrap', 'sav-enemy-ring');
            if (hRing) {
                hRing.classList.add('sav-strength', 'sav-block');
            }
            if (eRing) {
                eRing.classList.add('sav-poison', 'sav-vuln');
            }
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.apply(), 1400);
            return document.querySelectorAll('.sav-aura-ring').length;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = orig();
                    try {
                        StatusAuraVfx.apply();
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

    window.StatusAuraVfx = StatusAuraVfx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => StatusAuraVfx.boot(), { once: true });
    } else {
        StatusAuraVfx.boot();
    }
})();
