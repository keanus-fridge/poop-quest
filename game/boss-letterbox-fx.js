/* Wave CCLXXI — Adaptive Arena Gilded Stage Trim on Bosses & Phase II */
(() => {
    'use strict';

    const BossLetterboxFx = {
        _enabled: true,
        _hookedStart: false,
        _hookedTrigger: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            mode: 'standard',
            previews: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const el = document.getElementById('blf-stage-trim');
            if (el) el.classList.toggle('is-off', !this._enabled);
            if (this._enabled) this.sync();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _ensure() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let trim = document.getElementById('blf-stage-trim');
            if (!trim) {
                trim = document.createElement('div');
                trim.id = 'blf-stage-trim';
                trim.className = 'blf-stage-trim';
                trim.setAttribute('aria-hidden', 'true');
                trim.innerHTML = '<div class="blf-bar blf-top"></div><div class="blf-bar blf-bot"></div>';
                arena.appendChild(trim);
            }
            trim.classList.toggle('is-off', !this._enabled);
            return trim;
        },

        clear() {
            clearTimeout(this._previewTimer);
            const trim = document.getElementById('blf-stage-trim');
            if (trim) trim.dataset.blfMode = 'standard';
            this.stats.mode = 'standard';
        },

        sync() {
            this.stats.syncs++;
            const trim = this._ensure();
            const isBoss = (typeof S !== 'undefined' && !!(S.enemy?.isBoss || S.enemy?.boss))
                || (typeof BossPhases !== 'undefined' && !!BossPhases._activeProfile);
            const mode = isBoss ? 'boss' : 'standard';
            this.stats.mode = mode;
            if (trim) trim.dataset.blfMode = mode;
            return mode;
        },

        previewBoss() {
            this.stats.previews++;
            const trim = this._ensure();
            this.stats.mode = 'boss';
            if (trim) trim.dataset.blfMode = 'boss';
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.sync(), 1100);
            return 'boss';
        },

        installHooks() {
            if (!this._hookedStart && typeof G !== 'undefined' && typeof G.startFight === 'function') {
                const origStart = G.startFight.bind(G);
                G.startFight = function (...args) {
                    const res = origStart(...args);
                    try { BossLetterboxFx.sync(); } catch (_) {}
                    return res;
                };
                this._hookedStart = true;
            }
            if (!this._hookedTrigger && typeof BossPhases !== 'undefined' && typeof BossPhases.trigger === 'function') {
                const origTrig = BossPhases.trigger.bind(BossPhases);
                BossPhases.trigger = function (...args) {
                    const res = origTrig(...args);
                    try { BossLetterboxFx.sync(); } catch (_) {}
                    return res;
                };
                this._hookedTrigger = true;
            }
            return this._hookedStart && this._hookedTrigger;
        },

        boot() {
            this.sync();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHooks() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.BossLetterboxFx = BossLetterboxFx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BossLetterboxFx.boot(), { once: true });
    } else {
        BossLetterboxFx.boot();
    }
})();
