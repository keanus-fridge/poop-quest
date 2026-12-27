/* Wave CCLXXIX (250th GIGA-WAVE!!) — Collector's Edition Arena Corner Filigree Brackets */
(() => {
    'use strict';

    const QuarterMillenniumAura = {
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
            const el = document.getElementById('qma-corner-crests');
            if (el) el.classList.toggle('is-off', !this._enabled);
            if (this._enabled) this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            document.getElementById('qma-corner-crests')?.classList.remove('qma-shine');
        },

        apply() {
            this.stats.syncs++;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            let el = document.getElementById('qma-corner-crests');
            if (!el) {
                el = document.createElement('div');
                el.id = 'qma-corner-crests';
                el.className = 'qma-corner-crests';
                el.setAttribute('aria-hidden', 'true');
                el.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i>';
                arena.appendChild(el);
            }
            el.classList.toggle('is-off', !this._enabled);
            return true;
        },

        pulseCorners() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const el = document.getElementById('qma-corner-crests');
            if (!el) return false;
            el.classList.remove('qma-shine');
            void el.offsetWidth;
            el.classList.add('qma-shine');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => el.classList.remove('qma-shine'), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.QuarterMillenniumAura = QuarterMillenniumAura;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => QuarterMillenniumAura.boot(), { once: true });
    } else {
        QuarterMillenniumAura.boot();
    }
})();
