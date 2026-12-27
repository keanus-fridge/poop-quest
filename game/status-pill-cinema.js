/* Wave CCLXV — Semantic Status Pill & Buff Chip Glow Polish */
(() => {
    'use strict';

    const SELECTOR = '#s-fight .status-pill, #s-fight .stat-badge, #s-fight .buff-pill, #s-fight .debuff-pill, #hero-status-tag span, #hero-stats span';
    const TONES = ['spc-venom', 'spc-burn', 'spc-might', 'spc-ward', 'spc-hex'];

    const StatusPillCinema = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            syncs: 0,
            styled: 0,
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
            document.getElementById('s-fight')?.classList.remove('spc-pulse');
            document.querySelectorAll(SELECTOR).forEach(el => el.classList.remove(...TONES));
            this.stats.styled = 0;
        },

        _toneFor(text) {
            const t = String(text || '').toLowerCase();
            if (/poison|toxic|venom|bleed/.test(t)) return 'spc-venom';
            if (/burn|pyro|scorch|fire/.test(t)) return 'spc-burn';
            if (/strength|\bstr\b|fury|combo|overdrive|pierce/.test(t)) return 'spc-might';
            if (/block|armor|shield|ward|zen|regen/.test(t)) return 'spc-ward';
            if (/vuln|weak|curse|lock|stun|stagger/.test(t)) return 'spc-hex';
            return null;
        },

        sync() {
            this.stats.syncs++;
            if (!this._enabled) {
                this.clear();
                return 0;
            }
            let count = 0;
            document.querySelectorAll(SELECTOR).forEach(el => {
                el.classList.remove(...TONES);
                const tone = this._toneFor(el.textContent);
                if (tone) {
                    el.classList.add(tone);
                    count++;
                }
            });
            this.stats.styled = count;
            return count;
        },

        previewGlow() {
            this.stats.previews++;
            this.sync();
            if (!this._enabled || this.reducedMotion()) return true;
            const fight = document.getElementById('s-fight');
            if (!fight) return false;
            fight.classList.remove('spc-pulse');
            void fight.offsetWidth;
            fight.classList.add('spc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => fight.classList.remove('spc-pulse'), 650);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function (...args) {
                    const res = orig(...args);
                    try { StatusPillCinema.sync(); } catch (_) {}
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

    window.StatusPillCinema = StatusPillCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => StatusPillCinema.boot(), { once: true });
    } else {
        StatusPillCinema.boot();
    }
})();
