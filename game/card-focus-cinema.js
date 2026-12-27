/* Wave CCLVII — Card Hover Magnetic Depth & Sibling Dimming */
(() => {
    'use strict';

    const CardFocusCinema = {
        _enabled: true,
        _bound: false,
        _timer: 0,
        stats: {
            focuses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                this.clear();
                document.getElementById('hand-area')?.classList.remove('cfc-enhanced');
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
            document.querySelectorAll('#hand-area .cfc-spotlight').forEach(el => el.classList.remove('cfc-spotlight'));
        },

        apply() {
            if (!this._enabled) return false;
            document.getElementById('hand-area')?.classList.add('cfc-enhanced');
            return true;
        },

        previewFocus() {
            this.stats.focuses++;
            this.apply();
            if (!this._enabled) return true;
            const first = document.querySelector('#hand-area .card');
            if (first) {
                this.clear();
                first.classList.add('cfc-spotlight');
                this._timer = setTimeout(() => first.classList.remove('cfc-spotlight'), 1000);
            }
            return true;
        },

        boot() {
            this.apply();
            if (!this._bound) {
                this._bound = true;
                document.addEventListener('pointerenter', (e) => {
                    if (!this._enabled) return;
                    const card = e.target?.closest?.('#hand-area .card');
                    if (card) this.stats.focuses++;
                }, true);
            }
        }
    };

    window.CardFocusCinema = CardFocusCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CardFocusCinema.boot(), { once: true });
    } else {
        CardFocusCinema.boot();
    }
})();
