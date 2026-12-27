/* Wave CCLXXXII — Vulnerable & Staggered Enemy Target Reticle FX */
(() => {
    'use strict';

    const VulnerableReticleFx = {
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

        _isTargetExposed() {
            if (typeof S === 'undefined' || !S.enemy) return false;
            const en = S.enemy;
            if ((Number(en.hp) || 0) <= 0) return false;
            return (
                Number(en.vuln) > 0 ||
                Number(en.vulnerable) > 0 ||
                Number(en.vibeScan) > 0 ||
                en.staggered === true ||
                (typeof en.poise === 'number' && en.poise === 0)
            );
        },

        _ensureNode() {
            const box = document.getElementById('enemy-box');
            if (!box) return null;
            let el = document.getElementById('vrf-reticle-fx');
            if (!el) {
                el = document.createElement('div');
                el.id = 'vrf-reticle-fx';
                el.className = 'vrf-reticle-fx';
                el.setAttribute('aria-hidden', 'true');
                el.innerHTML =
                    `<svg viewBox="0 0 180 180" width="164" height="164" fill="none">` +
                    `<circle class="vrf-ring-outer" cx="90" cy="90" r="68" stroke="url(#vrfGrad)" stroke-width="2.2" stroke-dasharray="18 10 4 10" />` +
                    `<circle class="vrf-ring-inner" cx="90" cy="90" r="46" stroke="#ff6c5e" stroke-width="1.4" stroke-dasharray="10 8" opacity="0.82" />` +
                    `<path d="M90 8v22M90 150v22M8 90h22M150 90h22" stroke="#ffd580" stroke-width="2.6" stroke-linecap="round" />` +
                    `<path d="M40 40l14 14M140 40l-14 14M40 140l14-14M140 140l-14-14" stroke="#ff7a5c" stroke-width="1.8" stroke-linecap="round" />` +
                    `<defs><linearGradient id="vrfGrad" x1="0" y1="0" x2="180" y2="180">` +
                    `<stop offset="0%" stop-color="#ff6a56" />` +
                    `<stop offset="50%" stop-color="#ffdc88" />` +
                    `<stop offset="100%" stop-color="#d87a42" />` +
                    `</linearGradient></defs></svg>` +
                    `<span class="vrf-tag">EXPOSED</span>`;
                box.appendChild(el);
            }
            return el;
        },

        clear() {
            clearTimeout(this._timer);
            this._previewing = false;
            const el = document.getElementById('vrf-reticle-fx');
            if (el) el.classList.remove('is-active', 'is-preview');
        },

        sync() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return false;
            }
            const active = this._previewing || this._isTargetExposed();
            const el = this._ensureNode();
            if (!el) return false;
            el.classList.toggle('is-active', active);
            el.classList.toggle('is-preview', this._previewing);
            return active;
        },

        previewReticle() {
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
                    try { VulnerableReticleFx.sync(); } catch (_) {}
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

    window.VulnerableReticleFx = VulnerableReticleFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => VulnerableReticleFx.boot(), { once: true });
    } else {
        VulnerableReticleFx.boot();
    }
})();
