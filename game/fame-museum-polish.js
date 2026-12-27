/* Wave CCLXXXVII — Hall of Fame, Museum & Sanctuary Brass Polish */
(() => {
    'use strict';

    const SELECTORS = '#s-fame .fame-book, #s-fame .fame-plate, #museum-grid > *, #s-house .sb-card, #s-breach .breach-ledger > *';

    const FameMuseumPolish = {
        _enabled: true,
        _timer: 0,
        stats: {
            syncs: 0,
            pulses: 0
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
            document.documentElement.classList.remove('fmp-pulse');
            document.querySelectorAll('.fmp-pulsed').forEach(el => el.classList.remove('fmp-pulsed'));
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('fmp-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseArchive() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('fmp-pulse');
            void root.offsetWidth;
            root.classList.add('fmp-pulse');
            document.querySelectorAll(SELECTORS).forEach(el => {
                el.classList.remove('fmp-pulsed');
                void el.offsetWidth;
                el.classList.add('fmp-pulsed');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 480);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.FameMuseumPolish = FameMuseumPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FameMuseumPolish.boot(), { once: true });
    } else {
        FameMuseumPolish.boot();
    }
})();
