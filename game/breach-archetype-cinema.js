/* Wave CDXXXVIII (438!) — Breach Archetype Sheen & Ritual Grid Cinema (zero layout shifts!) */
(() => {
    'use strict';

    const BreachArchetypeCinema = {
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
            document.documentElement.classList.remove('barc-pulse');
        },

        apply() {
            this.stats.syncs++;
            document.documentElement.classList.toggle('barc-enhanced', !!this._enabled);
            return this._enabled;
        },

        pulseBreachArchetype() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const root = document.documentElement;
            root.classList.remove('barc-pulse');
            void root.offsetWidth;
            root.classList.add('barc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.clear(), 460);
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.BreachArchetypeCinema = BreachArchetypeCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachArchetypeCinema.boot(), { once: true });
    } else {
        BreachArchetypeCinema.boot();
    }
})();
