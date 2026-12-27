/* Wave CCCL (350!!) — Battle Party Lineup Rose-Gold Rimlight (zero layout edits!) */
(() => {
    'use strict';

    const BattlePartyCinema = {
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
            document.documentElement.classList.remove('bpc2-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('bpc2-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseParty() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('bpc2-pulse');
            void root.offsetWidth;
            root.classList.add('bpc2-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BattlePartyCinema = BattlePartyCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BattlePartyCinema.boot(), { once: true });
    } else {
        BattlePartyCinema.boot();
    }
})();
