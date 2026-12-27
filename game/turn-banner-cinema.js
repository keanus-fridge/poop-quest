/* Wave CCXXX (230!!) — FF9 / Dark-Fantasy Turn-Start Phase Ribbon */
(() => {
    'use strict';

    const TurnBannerCinema = {
        _enabled: true,
        _observer: null,
        _lastText: '',
        _timer: 0,
        stats: {
            banners: 0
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
            clearTimeout(this._timer);
            document.getElementById('tbc-banner-fx')?.remove();
        },

        playBanner(side = 'player', turnLabel = 'TURN 1') {
            this.stats.banners++;
            if (!this._enabled || this.reducedMotion()) return true;

            const fight = document.getElementById('s-fight');
            if (!fight) return false;

            this.clear();
            const isEnemy = side === 'enemy';
            const label = isEnemy
                ? `⚔ ENEMY PHASE · ${String(turnLabel || '').toUpperCase()}`
                : `✦ PLAYER PHASE · ${String(turnLabel || 'TURN 1').toUpperCase()} ✦`;

            const fx = document.createElement('div');
            fx.id = 'tbc-banner-fx';
            fx.className = isEnemy ? 'tbc-banner-fx is-enemy' : 'tbc-banner-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.innerHTML = `<div class="tbc-ribbon">${label}</div>`;
            fight.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 590);
            return true;
        },

        boot() {
            const hud = document.getElementById('hud-turn');
            if (!hud || this._observer) return;
            this._lastText = String(hud.textContent || '').trim();
            this._observer = new MutationObserver(() => {
                const fightActive = !!document.getElementById('s-fight')?.classList.contains('active');
                const txt = String(hud.textContent || '').trim();
                if (fightActive && txt && txt !== this._lastText) {
                    this._lastText = txt;
                    this.playBanner('player', txt);
                }
            });
            this._observer.observe(hud, { characterData: true, childList: true, subtree: true });
        }
    };

    window.TurnBannerCinema = TurnBannerCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TurnBannerCinema.boot(), { once: true });
    } else {
        TurnBannerCinema.boot();
    }
})();
