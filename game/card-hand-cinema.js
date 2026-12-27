/* Wave CCI — Tactile Card Hand Fan, Magnetic Hover Sheen & Play-Arc Launch Trails */
(() => {
    'use strict';

    const CardHandCinema = {
        _enabled: true,
        _observer: null,
        _clickBound: false,
        _seenCards: new WeakSet(),
        _timers: [],
        stats: {
            syncs: 0,
            trails: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const area = document.getElementById('hand-area');
            if (area) area.classList.toggle('chc-disabled', !this._enabled);
            if (!this._enabled) this.clearTrails();
            else this.syncHand();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clearTrails() {
            while (this._timers.length) clearTimeout(this._timers.pop());
            document.querySelectorAll('.chc-trail-fx').forEach(el => el.remove());
        },

        syncHand() {
            const area = document.getElementById('hand-area');
            if (!area) return 0;
            area.classList.toggle('chc-disabled', !this._enabled);

            const cards = Array.from(area.children).filter(el =>
                el.classList.contains('card') || el.classList.contains('hand-card')
            );
            const n = cards.length;
            if (!n) return 0;

            const maxRot = Math.min(4.5, Math.max(0, (n - 1) * 1.15));
            cards.forEach((card, i) => {
                const t = n === 1 ? 0 : (i / (n - 1)) * 2 - 1; // -1 .. +1
                const rot = +(t * maxRot).toFixed(2);
                const lift = +((t * t) * Math.min(8, n * 1.3)).toFixed(1);
                card.style.setProperty('--chc-rot', `${rot}deg`);
                card.style.setProperty('--chc-lift', `${lift}px`);
                card.classList.add('chc-card');

                if (this._enabled && !this.reducedMotion() && !this._seenCards.has(card)) {
                    this._seenCards.add(card);
                    card.style.setProperty('--chc-delay', `${Math.min(i * 42, 220)}ms`);
                    card.classList.add('chc-deal-in');
                    const tid = setTimeout(() => card.classList.remove('chc-deal-in'), 520 + i * 42);
                    this._timers.push(tid);
                }
            });

            this.stats.syncs++;
            return n;
        },

        launchTrail(cardEl = null, isAttack = true) {
            this.stats.trails++;
            if (!this._enabled || this.reducedMotion()) return true;

            const targetId = isAttack ? 'enemy-box' : 'hero-box';
            const targetEl = document.getElementById(targetId) || document.getElementById('s-fight');
            const sourceEl = cardEl || document.getElementById('hand-area');

            let sx = window.innerWidth * 0.48;
            let sy = window.innerHeight * 0.86;
            let ex = window.innerWidth * (isAttack ? 0.68 : 0.30);
            let ey = window.innerHeight * 0.36;

            if (sourceEl) {
                const sr = sourceEl.getBoundingClientRect();
                if (sr.width > 0 && sr.height > 0) {
                    sx = sr.left + sr.width * 0.5;
                    sy = sr.top + Math.min(sr.height * 0.35, 36);
                }
            }
            if (targetEl) {
                const tr = targetEl.getBoundingClientRect();
                if (tr.width > 0 && tr.height > 0) {
                    ex = tr.left + tr.width * 0.5;
                    ey = tr.top + tr.height * 0.52;
                }
            }

            const cx = (sx + ex) * 0.5 + (isAttack ? -36 : 36);
            const cy = Math.min(sy, ey) - 88;
            const pathD = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
            const stroke = isAttack ? '#ff8b4a' : '#6ef2d6';
            const core = isAttack ? '#fff2bd' : '#e6fff9';
            const uid = 'chc-' + Date.now() + '-' + Math.floor(Math.random() * 9999);

            const fx = document.createElement('div');
            fx.className = 'chc-trail-fx';
            fx.id = 'chc-trail-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.innerHTML =
                `<svg viewBox="0 0 ${window.innerWidth} ${window.innerHeight}" width="${window.innerWidth}" height="${window.innerHeight}">` +
                `  <path class="chc-arc-glow" d="${pathD}" stroke="${stroke}" />` +
                `  <path class="chc-arc-core" d="${pathD}" stroke="${core}" />` +
                `  <circle class="chc-arc-spark" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="10" fill="${core}" stroke="${stroke}" stroke-width="3" />` +
                `  <defs><path id="${uid}" d="${pathD}" /></defs>` +
                `</svg>`;

            document.body.appendChild(fx);
            const tid = setTimeout(() => fx.remove(), 480);
            this._timers.push(tid);
            return true;
        },

        _detectIsAttack(cardEl) {
            if (!cardEl) return true;
            const cls = String(cardEl.className || '').toLowerCase();
            const txt = String(cardEl.textContent || '').toLowerCase();
            if (cls.includes('skill') || cls.includes('block') || cls.includes('defend') || cls.includes('heal')) return false;
            if (cls.includes('atk') || cls.includes('attack')) return true;
            if (/(block|shield|guard|heal|cleanse|draw|brace)/.test(txt) && !/(dmg|damage|deal|strike|slam)/.test(txt)) return false;
            return true;
        },

        boot() {
            const area = document.getElementById('hand-area');
            if (!area) return;

            this.syncHand();

            if (!this._observer) {
                this._observer = new MutationObserver(() => this.syncHand());
                this._observer.observe(area, { childList: true });
            }

            if (!this._clickBound) {
                this._clickBound = true;
                area.addEventListener('click', (e) => {
                    if (!this._enabled) return;
                    const card = e.target?.closest?.('.card, .hand-card');
                    if (!card) return;
                    if (card.disabled || card.classList.contains('disabled') || card.classList.contains('unplayable')) return;
                    this.launchTrail(card, this._detectIsAttack(card));
                }, true);
            }
        }
    };

    window.CardHandCinema = CardHandCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CardHandCinema.boot(), { once: true });
    } else {
        CardHandCinema.boot();
    }
})();
