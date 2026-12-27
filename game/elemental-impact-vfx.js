/* Wave CCXXXVII — 6-Elemental Card Impact Bursts & Rune Shockwaves */
(() => {
    'use strict';

    const ELEMENTS = {
        ember:  { label: 'Ember',  icon: '🔥', primary: '#ff6f28', core: '#fff1b8', glow: 'rgba(255, 111, 40, 0.52)' },
        venom:  { label: 'Venom',  icon: '☠️', primary: '#56e06a', core: '#e9ffbe', glow: 'rgba(86, 224, 106, 0.48)' },
        aegis:  { label: 'Aegis',  icon: '🛡️', primary: '#55d8ff', core: '#e8fbff', glow: 'rgba(85, 216, 255, 0.48)' },
        surge:  { label: 'Surge',  icon: '⚡', primary: '#d28eff', core: '#f9e8ff', glow: 'rgba(210, 142, 255, 0.5)' },
        pierce: { label: 'Pierce', icon: '⚔️', primary: '#ff526c', core: '#ffe6c9', glow: 'rgba(255, 82, 108, 0.5)' },
        siphon: { label: 'Siphon', icon: '✦',  primary: '#f6cb5b', core: '#fffbe2', glow: 'rgba(246, 203, 91, 0.5)' }
    };

    const ElementalImpactVfx = {
        ELEMENTS,
        _enabled: true,
        _hooked: false,
        _lastAt: 0,
        _timer: 0,
        stats: {
            bursts: 0,
            lastElement: null
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) document.getElementById('eiv-burst-fx')?.remove();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        detectElement(card) {
            if (!card) return 'ember';
            const text = `${card.rune || ''} ${card.name || ''} ${card.desc || ''} ${card.type || ''}`.toLowerCase();
            if (/\b(burn|pyro|fire|chili|scoville|scorch|flame|blaze|ember)\b/.test(text)) return 'ember';
            if (/\b(poison|toxic|venom|acid|bile|sludge|rot|plague)\b/.test(text)) return 'venom';
            if (/\b(heal|drain|siphon|regen|revive|triage|lifesteal|restore)\b/.test(text)) return 'siphon';
            if (/\b(block|shield|bastion|guard|armor|porcelain wall|parry|fortify)\b/.test(text)) return 'aegis';
            if (/\b(poise|vuln|vulnerable|cleave|crit|break|execute|shatter|pierce)\b/.test(text)) return 'pierce';
            if (/\b(lightning|chain|overdrive|volt|combo|draw|surge|momentum)\b/.test(text) || card.cost === 0) return 'surge';
            const type = String(card.type || '').toLowerCase();
            return (type === 'skill' || type === 'defense' || type === 'guard') ? 'aegis' : 'ember';
        },

        burst(element = 'ember', targetId) {
            const key = ELEMENTS[element] ? element : 'ember';
            const el = ELEMENTS[key];
            this.stats.bursts++;
            this.stats.lastElement = key;

            if (!this._enabled || this.reducedMotion()) return key;

            const hostId = targetId || (key === 'aegis' || key === 'siphon' ? 'hero-box' : 'enemy-box');
            const host = document.getElementById(hostId) || document.getElementById('enemy-box') || document.getElementById('s-fight');
            if (!host) return key;

            document.getElementById('eiv-burst-fx')?.remove();
            clearTimeout(this._timer);

            const fx = document.createElement('div');
            fx.id = 'eiv-burst-fx';
            fx.className = `eiv-burst-fx is-${key}`;
            fx.setAttribute('aria-hidden', 'true');
            fx.style.setProperty('--eiv-glow', el.glow);

            let shards = '';
            for (let i = 0; i < 8; i++) {
                const ang = i * 45;
                shards += `<path class="eiv-shard" d="M84 84 L84 18 L92 34 Z" fill="${i % 2 === 0 ? el.primary : el.core}" transform="rotate(${ang} 84 84)" />`;
            }

            fx.innerHTML =
                `<svg viewBox="0 0 168 168" width="168" height="168">` +
                `<circle class="eiv-ring" cx="84" cy="84" r="34" fill="none" stroke="${el.primary}" stroke-width="6" />` +
                `<circle class="eiv-ring-inner" cx="84" cy="84" r="18" fill="none" stroke="${el.core}" stroke-width="3" />` +
                `<g class="eiv-shards">${shards}</g>` +
                `<circle class="eiv-core" cx="84" cy="84" r="16" fill="${el.core}" />` +
                `</svg>`;

            host.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 380);
            return key;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.playCard === 'function') {
                const orig = G.playCard.bind(G);
                G.playCard = function (...args) {
                    let elem = null;
                    try {
                        const first = args[0];
                        const card = (first && typeof first === 'object')
                            ? first
                            : (typeof S !== 'undefined' && Array.isArray(S.hand) ? S.hand[first] : null);
                        elem = ElementalImpactVfx.detectElement(card);
                    } catch (_) {}
                    const res = orig(...args);
                    try {
                        const now = Date.now();
                        if (elem && now - ElementalImpactVfx._lastAt > 140) {
                            ElementalImpactVfx._lastAt = now;
                            ElementalImpactVfx.burst(elem);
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

    window.ElementalImpactVfx = ElementalImpactVfx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ElementalImpactVfx.boot(), { once: true });
    } else {
        ElementalImpactVfx.boot();
    }
})();
