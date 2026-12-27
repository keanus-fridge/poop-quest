/* Wave CCVI — Victory & Loot Celebration Cinema Engine */
(() => {
    'use strict';

    const SPARK_COUNT = 22;

    const VictoryFanfareCinema = {
        _enabled: true,
        _observer: null,
        _wasActive: false,
        stats: {
            fanfares: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            document.getElementById('vfc-fanfare-fx')?.remove();
            document.getElementById('victory-overlay')?.classList.remove('vfc-active', 'vfc-boss');
        },

        playFanfare(isBoss = false) {
            this.stats.fanfares++;
            if (!this._enabled) return true;

            const overlay = document.getElementById('victory-overlay');
            if (!overlay) return false;

            document.getElementById('vfc-fanfare-fx')?.remove();
            const fx = document.createElement('div');
            fx.id = 'vfc-fanfare-fx';
            fx.className = isBoss ? 'vfc-fanfare-fx is-boss' : 'vfc-fanfare-fx';
            fx.setAttribute('aria-hidden', 'true');

            let sparks = '';
            for (let i = 0; i < SPARK_COUNT; i++) {
                const left = 6 + ((i * 4.35) % 88);
                const delay = (i % 9) * 0.14;
                const dur = 2.2 + (i % 5) * 0.35;
                const size = 4 + (i % 4) * 2;
                const drift = (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 10);
                sparks += `<span class="vfc-spark" style="left:${left.toFixed(1)}%;width:${size}px;height:${size}px;animation-delay:${delay.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s;--vfc-drift:${drift}px;"></span>`;
            }

            fx.innerHTML =
                '<div class="vfc-sunburst"></div>' +
                '<div class="vfc-halo"></div>' +
                `<div class="vfc-sparks">${sparks}</div>`;

            overlay.prepend(fx);
            overlay.classList.add('vfc-active');
            overlay.classList.toggle('vfc-boss', !!isBoss);
            return true;
        },

        boot() {
            const overlay = document.getElementById('victory-overlay');
            if (!overlay || this._observer) return;

            this._wasActive = overlay.classList.contains('active');
            this._observer = new MutationObserver(() => {
                const active = overlay.classList.contains('active');
                if (active && !this._wasActive) {
                    const isBoss = overlay.classList.contains('boss-victory');
                    this.playFanfare(isBoss);
                } else if (!active && this._wasActive) {
                    this.clear();
                }
                this._wasActive = active;
            });
            this._observer.observe(overlay, { attributes: true, attributeFilter: ['class'] });
        }
    };

    window.VictoryFanfareCinema = VictoryFanfareCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => VictoryFanfareCinema.boot(), { once: true });
    } else {
        VictoryFanfareCinema.boot();
    }
})();
