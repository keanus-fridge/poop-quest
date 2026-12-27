/* Wave CCXXVII — Full-Arena Environmental Metamorphosis on Boss Phase II & Phase III */
(() => {
    'use strict';

    const BossPhaseArenaMorph = {
        _enabled: true,
        _hookedStart: false,
        _hookedTrigger: false,
        _previewTimer: 0,
        stats: {
            morphs: 0,
            activePhase: 1
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        _ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let layer = document.getElementById('bpam-morph-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'bpam-morph-layer';
                layer.className = 'bpam-morph-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="bpam-wash"></div>' +
                    '<svg id="bpam-fissures-svg" class="bpam-fissures-svg" viewBox="0 0 1200 320" preserveAspectRatio="none">' +
                    '  <path d="M 120 318 L 260 278 L 410 294 L 540 264 L 680 288 L 830 258 L 990 292 L 1110 318" fill="none" stroke-width="2.6"/>' +
                    '  <path d="M 260 278 L 320 246 M 540 264 L 590 232 M 830 258 L 785 224 M 680 288 L 718 242" fill="none" stroke-width="1.8" opacity="0.8"/>' +
                    '</svg>';
                arena.appendChild(layer);
            }
            return layer;
        },

        applyPhase(phaseNum = 2) {
            const p = phaseNum >= 3 ? 3 : 2;
            this.stats.morphs++;
            this.stats.activePhase = p;
            if (!this._enabled) return true;

            const layer = this._ensureLayer();
            if (!layer) return false;
            layer.classList.remove('is-phase2', 'is-phase3');
            layer.classList.add(p === 3 ? 'is-phase3' : 'is-phase2');
            return true;
        },

        clear() {
            clearTimeout(this._previewTimer);
            this.stats.activePhase = 1;
            const layer = document.getElementById('bpam-morph-layer');
            if (layer) layer.classList.remove('is-phase2', 'is-phase3');
        },

        previewMorph(phaseNum = 2) {
            this.applyPhase(phaseNum);
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.clear(), 1500);
            return this.stats.morphs;
        },

        installHooks() {
            if (!this._hookedStart && typeof G !== 'undefined' && typeof G.startFight === 'function') {
                const origStart = G.startFight.bind(G);
                G.startFight = function (isBoss, zoneId) {
                    BossPhaseArenaMorph.clear();
                    return origStart(isBoss, zoneId);
                };
                this._hookedStart = true;
            }
            if (!this._hookedTrigger && typeof BossPhases !== 'undefined' && typeof BossPhases.trigger === 'function') {
                const origTrigger = BossPhases.trigger.bind(BossPhases);
                BossPhases.trigger = function (foe) {
                    const res = origTrigger(foe);
                    try {
                        const target = foe || (typeof S !== 'undefined' ? S.enemy : null);
                        const ratio = target && target.maxHp ? (target.hp / target.maxHp) : 0.45;
                        BossPhaseArenaMorph.applyPhase(ratio <= 0.34 ? 3 : 2);
                    } catch (_) {}
                    return res;
                };
                this._hookedTrigger = true;
            }
            return this._hookedStart && this._hookedTrigger;
        },

        boot() {
            this._ensureLayer();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHooks() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.BossPhaseArenaMorph = BossPhaseArenaMorph;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BossPhaseArenaMorph.boot(), { once: true });
    } else {
        BossPhaseArenaMorph.boot();
    }
})();
