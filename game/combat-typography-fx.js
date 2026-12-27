/* Wave CCVII — Dynamic JRPG Floating Combat Typography & Crit Starbursts */
(() => {
    'use strict';

    const MEGA_RE = /\b(crit|stagger|overkill|break|vanquish|fang|finisher|ultimate|limit)\b/i;

    const CombatTypographyFx = {
        _enabled: true,
        _hooked: false,
        stats: {
            pops: 0,
            megas: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _spawnBurst(targetEl) {
            if (!targetEl || this.reducedMotion()) return;
            targetEl.querySelector('#ctf-burst-fx')?.remove();
            const burst = document.createElement('div');
            burst.id = 'ctf-burst-fx';
            burst.className = 'ctf-burst-fx';
            burst.setAttribute('aria-hidden', 'true');
            burst.innerHTML =
                '<svg viewBox="0 0 120 120" width="120" height="120">' +
                '  <polygon points="60,4 73,42 114,34 84,60 112,90 72,78 60,116 48,78 8,90 36,60 6,34 47,42" fill="#ffdf7a" fill-opacity="0.88" stroke="#ff6c42" stroke-width="4" />' +
                '</svg>';
            targetEl.appendChild(burst);
            setTimeout(() => burst.remove(), 380);
        },

        enhanceLast(targetId, text, cls) {
            this.stats.pops++;
            const raw = String(text || '');
            const numMatch = raw.match(/(\d+)/);
            const numVal = numMatch ? Number(numMatch[1]) : 0;
            const isMega = MEGA_RE.test(raw) || (cls === 'ft-damage' && numVal >= 12) || numVal >= 20;
            const isShield = cls === 'ft-block' || /\bblock\b/i.test(raw);
            const isRadiant = cls === 'ft-heal' || /\b(heal|energy|revive)\b/i.test(raw);

            if (isMega) this.stats.megas++;
            if (!this._enabled) return true;

            const host = document.getElementById(targetId);
            if (!host) return false;

            const nodes = host.querySelectorAll('.floating-text, .ft-damage, .ft-block, .ft-heal');
            const latest = nodes.length ? nodes[nodes.length - 1] : null;
            if (latest) {
                if (isMega) latest.classList.add('ctf-mega-hit');
                else if (isShield) latest.classList.add('ctf-shield-pop');
                else if (isRadiant) latest.classList.add('ctf-radiant-pop');
            }
            if (isMega) this._spawnBurst(host);
            return true;
        },

        previewTypography() {
            if (typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                G.spawnFloatingText('enemy-box', '24 CRIT!', 'ft-damage');
                G.spawnFloatingText('hero-box', '+10 BLOCK', 'ft-block');
                G.spawnFloatingText('hero-box', '+1 ENERGY', 'ft-heal');
                return { ...this.stats };
            }
            this.enhanceLast('enemy-box', '24 CRIT!', 'ft-damage');
            this.enhanceLast('hero-box', '+10 BLOCK', 'ft-block');
            this.enhanceLast('hero-box', '+1 ENERGY', 'ft-heal');
            return { ...this.stats };
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                const orig = G.spawnFloatingText.bind(G);
                G.spawnFloatingText = function (targetId, text, cls) {
                    const res = orig(targetId, text, cls);
                    try {
                        CombatTypographyFx.enhanceLast(targetId, text, cls);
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

    window.CombatTypographyFx = CombatTypographyFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatTypographyFx.boot(), { once: true });
    } else {
        CombatTypographyFx.boot();
    }
})();
