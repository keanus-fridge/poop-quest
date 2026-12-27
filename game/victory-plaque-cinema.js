/* Wave CCXXXVIII — Gilded Victory Plaque & Silk Confetti Ribbons */
(() => {
    'use strict';

    const RIBBON_COUNT = 14;
    const STANDARD_COLORS = ['#f6cb64', '#ffe7a6', '#d8a647', '#fff4d4'];
    const BOSS_COLORS = ['#ffbf52', '#ff6454', '#ffe7a2', '#c882ff'];

    const VictoryPlaqueCinema = {
        _enabled: true,
        _observer: null,
        _wasActive: false,
        stats: {
            plaques: 0,
            lastBoss: false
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
            document.getElementById('vpc-ribbon-layer')?.remove();
            document.querySelectorAll('#victory-overlay .vpc-filigree').forEach(el => el.remove());
            document.getElementById('victory-overlay')?.classList.remove('vpc-gilded', 'vpc-boss');
        },

        decorate(isBoss = false) {
            this.stats.plaques++;
            this.stats.lastBoss = !!isBoss;
            if (!this._enabled) return true;

            const overlay = document.getElementById('victory-overlay');
            if (!overlay) return false;

            document.getElementById('vpc-ribbon-layer')?.remove();
            const palette = isBoss ? BOSS_COLORS : STANDARD_COLORS;

            const layer = document.createElement('div');
            layer.id = 'vpc-ribbon-layer';
            layer.className = isBoss ? 'vpc-ribbon-layer is-boss' : 'vpc-ribbon-layer';
            layer.setAttribute('aria-hidden', 'true');

            let html = '';
            for (let i = 0; i < RIBBON_COUNT; i++) {
                const left = 5 + ((i * 6.9) % 90);
                const delay = (i % 7) * 0.24;
                const dur = 3.2 + (i % 4) * 0.55;
                const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 14);
                const col = palette[i % palette.length];
                const rot = (i % 2 === 0 ? 22 : -22) + (i * 9);
                html += `<span class="vpc-ribbon" style="left:${left.toFixed(1)}%;background:${col};animation-delay:${delay.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s;--vpc-drift:${drift}px;--vpc-rot:${rot}deg;"></span>`;
            }
            layer.innerHTML = html;
            overlay.appendChild(layer);

            const scroll = overlay.querySelector('.victory-scroll');
            if (scroll && !scroll.querySelector('.vpc-filigree')) {
                const fil = document.createElement('div');
                fil.className = 'vpc-filigree';
                fil.setAttribute('aria-hidden', 'true');
                fil.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span class="vpc-sheen"></span>';
                scroll.prepend(fil);
            }

            overlay.classList.add('vpc-gilded');
            overlay.classList.toggle('vpc-boss', !!isBoss);
            return true;
        },

        boot() {
            const overlay = document.getElementById('victory-overlay');
            if (!overlay || this._observer) return;

            this._wasActive = overlay.classList.contains('active');
            this._observer = new MutationObserver(() => {
                const active = overlay.classList.contains('active');
                if (active && !this._wasActive) {
                    this.decorate(overlay.classList.contains('boss-victory'));
                } else if (!active && this._wasActive) {
                    this.clear();
                }
                this._wasActive = active;
            });
            this._observer.observe(overlay, { attributes: true, attributeFilter: ['class'] });
        }
    };

    window.VictoryPlaqueCinema = VictoryPlaqueCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => VictoryPlaqueCinema.boot(), { once: true });
    } else {
        VictoryPlaqueCinema.boot();
    }
})();
