/* Wave CCXCIV — Combo Callout Kinetic Pop FX */
(() => {
    'use strict';

    const ComboBannerCinema = {
        _enabled: true,
        _observed: false,
        _observer: null,
        _timer: 0,
        stats: {
            syncs: 0,
            pops: 0,
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            const el = document.getElementById('combo-text');
            if (el) el.classList.remove('cbc-pop', 'cbc-preview');
        },

        _triggerPop(isPreview = false) {
            if (!this._enabled || this.reducedMotion()) return false;
            const el = document.getElementById('combo-text');
            if (!el) return false;
            el.classList.remove('cbc-pop', 'cbc-preview');
            void el.offsetWidth;
            el.classList.add('cbc-pop');
            if (isPreview) el.classList.add('cbc-preview');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                el.classList.remove('cbc-pop', 'cbc-preview');
            }, isPreview ? 480 : 460);
            return true;
        },

        _attachObserver() {
            if (this._observed) return true;
            const el = document.getElementById('combo-text');
            if (!el || typeof MutationObserver === 'undefined') return false;
            this._observer = new MutationObserver(() => {
                if (!this._enabled) return;
                if (String(el.textContent || '').trim().length > 0) {
                    this.stats.pops++;
                    this._triggerPop(false);
                }
            });
            this._observer.observe(el, { childList: true, characterData: true, subtree: true });
            this._observed = true;
            return true;
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('cbc-enhanced', !!this._enabled);
            if (this._enabled) this._attachObserver();
            return this._enabled;
        },

        previewCombo() {
            this.stats.previews++;
            this.apply();
            return this._triggerPop(true);
        },

        boot() {
            this.apply();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this._attachObserver() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.ComboBannerCinema = ComboBannerCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ComboBannerCinema.boot(), { once: true });
    } else {
        ComboBannerCinema.boot();
    }
})();
