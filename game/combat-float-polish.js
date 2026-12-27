/* Wave CCLXX (270!!) — High-Contrast Outlined Combat Floating Numbers */
(() => {
    'use strict';

    const CombatFloatPolish = {
        _enabled: true,
        stats: {
            syncs: 0,
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            document.getElementById('s-fight')?.classList.remove('cfp-enhanced');
        },

        apply() {
            this.stats.syncs++;
            if (!this._enabled) return false;
            document.getElementById('s-fight')?.classList.add('cfp-enhanced');
            return true;
        },

        pulsePreview() {
            this.stats.previews++;
            this.apply();
            try {
                if (this._enabled && typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                    G.spawnFloatingText('enemy-box', '✦ 270!', 'ft-buff');
                }
            } catch (_) {}
            return true;
        },

        boot() {
            this.apply();
        }
    };

    window.CombatFloatPolish = CombatFloatPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatFloatPolish.boot(), { once: true });
    } else {
        CombatFloatPolish.boot();
    }
})();
