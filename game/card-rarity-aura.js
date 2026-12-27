/* Wave CCXXVI — Holographic Foil Shimmer, Rarity Corner Glints & Tactile Card-Role Borders */
(() => {
    'use strict';

    const CardRarityAura = {
        _enabled: true,
        _observer: null,
        stats: {
            decorated: 0,
            rareCount: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const area = document.getElementById('hand-area');
            if (area) area.classList.toggle('cra-disabled', !this._enabled);
            if (this._enabled) this.decorateHand();
            return this._enabled;
        },

        decorateHand() {
            const area = document.getElementById('hand-area');
            if (!area) return 0;
            area.classList.toggle('cra-disabled', !this._enabled);

            const cards = Array.from(area.children).filter(el =>
                el.classList.contains('card') || el.classList.contains('hand-card')
            );
            let rare = 0;

            cards.forEach(card => {
                const cls = String(card.className || '').toLowerCase();
                const txt = String(card.textContent || '');
                const lower = txt.toLowerCase();

                const isEtched = cls.includes('etched') || cls.includes('upgraded') || cls.includes('foil') || /\+\s*($|\n)/.test(txt) || /[a-z]\+/.test(lower);
                const isRare = cls.includes('rare') || cls.includes('mythic') || cls.includes('legend') || cls.includes('signature') || /(ultimate|mythic|sovereign|sacred|limit)/i.test(lower);
                const costEl = card.querySelector('.c-cost, .card-cost, .cost');
                const isFree = (costEl && costEl.textContent.trim() === '0') || cls.includes('zero-cost');
                const isGuard = !isRare && (cls.includes('skill') || cls.includes('block') || cls.includes('defend') || /\bblock\b/i.test(lower) && !/\bdmg|damage|deal\b/i.test(lower));
                const isStrike = !isRare && !isGuard && (cls.includes('atk') || cls.includes('attack') || /\bdmg|damage|deal\b/i.test(lower));

                card.classList.toggle('cra-etched', isEtched);
                card.classList.toggle('cra-rare', isRare);
                card.classList.toggle('cra-free', isFree);
                card.classList.toggle('cra-guard', isGuard);
                card.classList.toggle('cra-strike', isStrike);

                if (isRare || isEtched) rare++;
            });

            this.stats.decorated = cards.length;
            this.stats.rareCount = rare;
            return cards.length;
        },

        boot() {
            this.decorateHand();
            const area = document.getElementById('hand-area');
            if (area && !this._observer) {
                this._observer = new MutationObserver(() => this.decorateHand());
                this._observer.observe(area, { childList: true });
            }
        }
    };

    window.CardRarityAura = CardRarityAura;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CardRarityAura.boot(), { once: true });
    } else {
        CardRarityAura.boot();
    }
})();
