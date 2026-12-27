/* Wave CCXV — Tactile Button Ripples, Draw/Discard Pile Pulse & Organic Squad Breathing Offsets */
(() => {
    'use strict';

    const BTN_SELECTOR = '.btn-gold, .btn-end, #duel-btn, #plan-turn, #limit-table, #btn-start';
    const ALLY_DELAYS = ['0s', '-0.9s', '-1.7s', '-0.45s'];

    const MicroJuicePolish = {
        _enabled: true,
        _bound: false,
        _pileObs: null,
        stats: {
            ripples: 0,
            pilePulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                document.querySelectorAll('.mjp-ripple').forEach(el => el.remove());
            } else {
                this.staggerAllies();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        spawnRipple(x, y) {
            this.stats.ripples++;
            if (!this._enabled || this.reducedMotion()) return true;
            const r = document.createElement('span');
            r.className = 'mjp-ripple';
            r.setAttribute('aria-hidden', 'true');
            r.style.left = `${Math.round(x)}px`;
            r.style.top = `${Math.round(y)}px`;
            document.body.appendChild(r);
            setTimeout(() => r.remove(), 360);
            return true;
        },

        pulsePiles() {
            this.stats.pilePulses++;
            if (!this._enabled || this.reducedMotion()) return true;
            ['pile-draw', 'pile-disc'].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                el.classList.remove('mjp-pile-pop');
                void el.offsetWidth;
                el.classList.add('mjp-pile-pop');
                setTimeout(() => el.classList.remove('mjp-pile-pop'), 280);
            });
            return true;
        },

        staggerAllies() {
            const allies = document.querySelectorAll('#battle-party .battle-ally');
            allies.forEach((el, i) => {
                el.style.animationDelay = ALLY_DELAYS[i % ALLY_DELAYS.length];
            });
            return allies.length;
        },

        apply() {
            return this.staggerAllies();
        },

        boot() {
            this.staggerAllies();

            if (!this._bound) {
                this._bound = true;
                document.addEventListener('click', (e) => {
                    if (!this._enabled) return;
                    const btn = e.target?.closest?.(BTN_SELECTOR);
                    if (!btn || btn.disabled) return;
                    this.spawnRipple(e.clientX || (window.innerWidth * 0.5), e.clientY || (window.innerHeight * 0.5));
                }, true);
            }

            if (!this._pileObs) {
                this._pileObs = new MutationObserver(() => this.pulsePiles());
                ['pile-draw', 'pile-disc'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) {
                        this._pileObs.observe(el, { characterData: true, childList: true, subtree: true });
                    }
                });
            }
        }
    };

    window.MicroJuicePolish = MicroJuicePolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MicroJuicePolish.boot(), { once: true });
    } else {
        MicroJuicePolish.boot();
    }
})();
