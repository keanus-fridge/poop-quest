/* Wave CCXLVI — Gilded Dark-Fantasy Banter Frame & Quote Polish */
(() => {
    'use strict';

    const BanterFrameCinema = {
        _enabled: true,
        _obs: null,
        _timer: 0,
        stats: {
            styled: 0,
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                document.querySelectorAll('#s-fight .th-banter.bfc-gilded').forEach(el => el.classList.remove('bfc-gilded'));
                this.clear();
            } else {
                this.apply();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('bfc-preview-banter')?.remove();
        },

        apply() {
            if (!this._enabled) return 0;
            let count = 0;
            document.querySelectorAll('#s-fight .th-banter').forEach(el => {
                if (!el.classList.contains('bfc-gilded')) {
                    el.classList.add('bfc-gilded');
                    this.stats.styled++;
                }
                count++;
            });
            return count;
        },

        previewBanter() {
            this.stats.previews++;
            if (!this._enabled) return true;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            const existing = arena.querySelector('.th-banter');
            if (existing) {
                existing.classList.add('bfc-gilded');
                this.stats.styled++;
                return true;
            }
            this.clear();
            const el = document.createElement('aside');
            el.id = 'bfc-preview-banter';
            el.className = 'th-banter bfc-gilded';
            el.setAttribute('aria-hidden', 'true');
            el.style.setProperty('--th-ink', '#f6c862');
            el.innerHTML = '<small>★ VETERAN CROWN</small><q>“200 systems armed—try breaking this guard.”</q>';
            arena.appendChild(el);
            this._timer = setTimeout(() => el.remove(), 1200);
            return true;
        },

        boot() {
            this.apply();
            const arena = document.querySelector('#s-fight .f-arena');
            if (arena && !this._obs) {
                this._obs = new MutationObserver(() => this.apply());
                this._obs.observe(arena, { childList: true });
            }
        }
    };

    window.BanterFrameCinema = BanterFrameCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BanterFrameCinema.boot(), { once: true });
    } else {
        BanterFrameCinema.boot();
    }
})();
