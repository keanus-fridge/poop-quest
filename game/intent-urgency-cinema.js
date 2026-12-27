/* Wave CCLIV — Enemy Intent Urgency Pulse & Threat Tier Frame */
(() => {
    'use strict';

    const TIERS = ['calm', 'buff', 'heavy', 'lethal'];

    const IntentUrgencyCinema = {
        TIERS,
        _enabled: true,
        _hooked: false,
        _obs: null,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            tier: 'heavy'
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
            clearTimeout(this._previewTimer);
            const el = document.getElementById('en-intent');
            if (el) {
                el.classList.remove('iuc-enhanced');
                el.removeAttribute('data-iuc-tier');
            }
        },

        _detectTier(rawText) {
            const text = String(rawText || '').trim();
            if (!text) return 'calm';
            let total = 0;
            const mult = text.match(/(\d+)\s*[×x]\s*(\d+)/i);
            if (mult) {
                total = Number(mult[1]) * Number(mult[2]);
            } else {
                const single = text.match(/(\d+)/);
                if (single) total = Number(single[1]);
            }
            const heroHp = (typeof S !== 'undefined' && S.hero && typeof S.hero.hp === 'number') ? S.hero.hp : 30;
            if (total >= 18 || (total > 0 && total >= heroHp) || /lethal|exec|obliterat/i.test(text)) return 'lethal';
            if (total >= 10) return 'heavy';
            if (total === 0 && /shield|block|buff|summon|stance|charge|heal|poison|curse/i.test(text)) return 'buff';
            return 'calm';
        },

        _apply(tier) {
            const safe = TIERS.includes(tier) ? tier : 'calm';
            this.stats.tier = safe;
            const el = document.getElementById('en-intent');
            if (el && this._enabled) {
                el.classList.add('iuc-enhanced');
                el.dataset.iucTier = safe;
            }
            return safe;
        },

        sync() {
            this.stats.syncs++;
            const el = document.getElementById('en-intent');
            return this._apply(this._detectTier(el?.textContent || ''));
        },

        previewTier(tier = 'lethal') {
            const chosen = this._apply(tier);
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.sync(), 1200);
            return chosen;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { IntentUrgencyCinema.sync(); } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.sync();
            const el = document.getElementById('en-intent');
            if (el && !this._obs) {
                this._obs = new MutationObserver(() => this.sync());
                this._obs.observe(el, { childList: true, characterData: true, subtree: true });
            }
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.IntentUrgencyCinema = IntentUrgencyCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => IntentUrgencyCinema.boot(), { once: true });
    } else {
        IntentUrgencyCinema.boot();
    }
})();
