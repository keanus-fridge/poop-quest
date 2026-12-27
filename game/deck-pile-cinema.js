/* Wave CCLI — Draw/Discard Arcane Deck Swirl & Hand-Deal Shimmer */
(() => {
    'use strict';

    const DeckPileCinema = {
        _enabled: true,
        _obs: null,
        _lastAt: 0,
        _timer: 0,
        stats: {
            deals: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('pile-draw')?.classList.remove('dpc-draw-aura', 'dpc-deal-flash');
            document.getElementById('pile-disc')?.classList.remove('dpc-disc-aura');
            document.getElementById('hand-area')?.classList.remove('dpc-deal-flash');
        },

        apply() {
            if (!this._enabled) return false;
            document.getElementById('pile-draw')?.classList.add('dpc-draw-aura');
            document.getElementById('pile-disc')?.classList.add('dpc-disc-aura');
            return true;
        },

        pulseDeal() {
            const now = Date.now();
            if (now - this._lastAt < 260) return false;
            this._lastAt = now;
            this.stats.deals++;

            if (!this._enabled || this.reducedMotion()) return true;
            const draw = document.getElementById('pile-draw');
            const hand = document.getElementById('hand-area');
            [draw, hand].forEach(el => {
                if (!el) return;
                el.classList.remove('dpc-deal-flash');
                void el.offsetWidth;
                el.classList.add('dpc-deal-flash');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                draw?.classList.remove('dpc-deal-flash');
                hand?.classList.remove('dpc-deal-flash');
            }, 320);
            return true;
        },

        boot() {
            this.apply();
            const hand = document.getElementById('hand-area');
            if (hand && !this._obs) {
                this._obs = new MutationObserver(() => this.pulseDeal());
                this._obs.observe(hand, { childList: true });
            }
        }
    };

    window.DeckPileCinema = DeckPileCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => DeckPileCinema.boot(), { once: true });
    } else {
        DeckPileCinema.boot();
    }
})();
