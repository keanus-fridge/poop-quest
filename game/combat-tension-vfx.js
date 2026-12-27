/* Wave CCXIII — Dynamic Low-HP Peril Heartbeat, Boss Phase-II Climax & Execution-Range Tension Framing */
(() => {
    'use strict';

    const CombatTensionVfx = {
        _enabled: true,
        _hooked: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const fight = document.getElementById('s-fight');
            const layer = document.getElementById('ctv-tension-layer');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (!this._enabled) {
                fight?.classList.remove('ctv-hero-peril', 'ctv-boss-climax');
                document.getElementById('hp-bar')?.classList.remove('ctv-execute-ready');
            } else {
                this.apply();
            }
            return this._enabled;
        },

        _ensureLayer() {
            const fight = document.getElementById('s-fight');
            if (!fight) return null;
            let layer = document.getElementById('ctv-tension-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'ctv-tension-layer';
                layer.className = 'ctv-tension-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="ctv-peril-edge"></div>' +
                    '<div class="ctv-climax-edge"></div>';
                fight.prepend(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            return layer;
        },

        apply() {
            this.stats.syncs++;
            const fight = document.getElementById('s-fight');
            const hpBar = document.getElementById('hp-bar');
            this._ensureLayer();
            if (!this._enabled || !fight) {
                return { peril: false, climax: false, execute: false };
            }

            const heroHp = typeof S !== 'undefined' ? (S.hero?.hp ?? 100) : 100;
            const heroMax = typeof S !== 'undefined' ? Math.max(1, S.hero?.maxHp || 100) : 100;
            const foeHp = typeof S !== 'undefined' ? (S.enemy?.hp ?? 100) : 100;
            const foeMax = typeof S !== 'undefined' ? Math.max(1, S.enemy?.maxHp || 100) : 100;
            const isBoss = typeof S !== 'undefined' && !!(S.enemy?.isBoss || S.enemy?.boss);
            const phase2 = typeof BossPhases !== 'undefined' && !!BossPhases._activeProfile;

            const peril = heroHp > 0 && (heroHp / heroMax) <= 0.35;
            const climax = phase2 || (isBoss && foeHp > 0 && (foeHp / foeMax) <= 0.50);
            const execute = foeHp > 0 && (foeHp / foeMax) <= 0.20;

            fight.classList.toggle('ctv-hero-peril', peril);
            fight.classList.toggle('ctv-boss-climax', climax);
            hpBar?.classList.toggle('ctv-execute-ready', execute);
            return { peril, climax, execute };
        },

        previewTension(mode = 'climax') {
            this.stats.previews++;
            const fight = document.getElementById('s-fight');
            const hpBar = document.getElementById('hp-bar');
            this._ensureLayer();
            if (!fight) return false;

            fight.classList.remove('ctv-hero-peril', 'ctv-boss-climax');
            hpBar?.classList.remove('ctv-execute-ready');

            if (mode === 'peril') fight.classList.add('ctv-hero-peril');
            else if (mode === 'execute') hpBar?.classList.add('ctv-execute-ready');
            else fight.classList.add('ctv-boss-climax');

            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.apply(), 1200);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = orig();
                    try {
                        CombatTensionVfx.apply();
                    } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.apply();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.CombatTensionVfx = CombatTensionVfx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatTensionVfx.boot(), { once: true });
    } else {
        CombatTensionVfx.boot();
    }
})();
