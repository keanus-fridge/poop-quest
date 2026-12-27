/* Wave CXCVII — Cohesive Combat Entrances, Phase-II Porcelain Shatter & Enemy Defeat Dissolve */
(() => {
    'use strict';

    const DEFAULT_ENABLED = true;

    const CombatEntrances = {
        _enabled: DEFAULT_ENABLED,
        _hookedStart: false,
        _hookedTrigger: false,
        _hookedVitals: false,
        _timers: [],
        _lastDissolvedEnemy: null,
        stats: {
            entrances: 0,
            shatters: 0,
            dissolves: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clearFx();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _trackTimer(id) {
            this._timers.push(id);
            return id;
        },

        clearFx() {
            while (this._timers.length) {
                clearTimeout(this._timers.pop());
            }
            document.getElementById('cne-slam-ring')?.remove();
            document.getElementById('cne-shatter-fx')?.remove();
            document.getElementById('cne-dissolve-fx')?.remove();
            document.getElementById('hero-box')?.classList.remove('cne-hero-enter');
            const enemy = document.getElementById('enemy-box');
            if (enemy) enemy.classList.remove('cne-foe-enter', 'cne-boss-enter');
        },

        _fightRoot() {
            return document.getElementById('s-fight');
        },

        _retrigger(el, cls) {
            if (!el) return;
            el.classList.remove(cls);
            void el.offsetWidth;
            el.classList.add(cls);
        },

        playEntrance(isBoss = false) {
            this.stats.entrances++;
            if (!this._enabled || this.reducedMotion()) return true;

            const fight = this._fightRoot();
            const hero = document.getElementById('hero-box');
            const foe = document.getElementById('enemy-box');
            if (!fight) return false;

            if (hero) this._retrigger(hero, 'cne-hero-enter');
            if (foe) {
                foe.classList.remove('cne-foe-enter', 'cne-boss-enter');
                void foe.offsetWidth;
                foe.classList.add(isBoss ? 'cne-boss-enter' : 'cne-foe-enter');
            }

            document.getElementById('cne-slam-ring')?.remove();
            if (foe) {
                const ring = document.createElement('div');
                ring.id = 'cne-slam-ring';
                ring.className = isBoss ? 'cne-slam-ring is-boss' : 'cne-slam-ring';
                ring.setAttribute('aria-hidden', 'true');
                ring.innerHTML = '<span class="cne-ring-core"></span><span class="cne-ring-dust"></span>';
                foe.appendChild(ring);
                this._trackTimer(setTimeout(() => ring.remove(), isBoss ? 860 : 620));
            }

            this._trackTimer(setTimeout(() => {
                hero?.classList.remove('cne-hero-enter');
                foe?.classList.remove('cne-foe-enter', 'cne-boss-enter');
            }, isBoss ? 760 : 560));

            return true;
        },

        playPhaseShatter(title = 'BOSS AWAKENING') {
            this.stats.shatters++;
            if (!this._enabled || this.reducedMotion()) return true;

            const fight = this._fightRoot();
            if (!fight) return false;

            document.getElementById('cne-shatter-fx')?.remove();
            const fx = document.createElement('div');
            fx.id = 'cne-shatter-fx';
            fx.className = 'cne-shatter-fx';
            fx.setAttribute('aria-hidden', 'true');
            const safeTitle = String(title || 'PHASE II SHATTER')
                .replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

            fx.innerHTML =
                '<div class="cne-letterbox cne-lb-top"></div>' +
                '<div class="cne-letterbox cne-lb-bot"></div>' +
                '<svg class="cne-crack-svg" viewBox="0 0 1200 700" preserveAspectRatio="none">' +
                '  <defs>' +
                '    <radialGradient id="cneFlashGrad" cx="58%" cy="46%" r="55%">' +
                '      <stop offset="0%" stop-color="#fff4c4" stop-opacity="0.72"/>' +
                '      <stop offset="32%" stop-color="#ff6b4a" stop-opacity="0.34"/>' +
                '      <stop offset="100%" stop-color="#140c1f" stop-opacity="0"/>' +
                '    </radialGradient>' +
                '  </defs>' +
                '  <rect width="1200" height="700" fill="url(#cneFlashGrad)"/>' +
                '  <g class="cne-crack-lines" stroke="#ffe49e" stroke-linecap="round" fill="none">' +
                '    <path d="M690 320 L585 250 L455 210 L290 120 L130 60" stroke-width="3.2"/>' +
                '    <path d="M690 320 L785 220 L935 160 L1110 70" stroke-width="2.8"/>' +
                '    <path d="M690 320 L840 365 L1015 410 L1180 515" stroke-width="2.6"/>' +
                '    <path d="M690 320 L620 430 L510 535 L360 660" stroke-width="2.6"/>' +
                '    <path d="M690 320 L545 340 L375 395 L180 430" stroke-width="2.2"/>' +
                '    <path d="M690 320 L710 185 L750 40" stroke-width="2.1"/>' +
                '    <path d="M585 250 L545 140" stroke-width="1.5" opacity="0.8"/>' +
                '    <path d="M785 220 L845 110" stroke-width="1.5" opacity="0.8"/>' +
                '    <path d="M840 365 L930 295" stroke-width="1.4" opacity="0.75"/>' +
                '    <path d="M620 430 L745 485 L845 615" stroke-width="1.6" opacity="0.8"/>' +
                '  </g>' +
                '</svg>' +
                `<div class="cne-shatter-stamp">${safeTitle}</div>`;

            fight.appendChild(fx);
            this._trackTimer(setTimeout(() => fx.remove(), 740));
            return true;
        },

        playDefeatDissolve(label = '') {
            this.stats.dissolves++;
            if (!this._enabled || this.reducedMotion()) return true;

            const fight = this._fightRoot();
            const foe = document.getElementById('enemy-box');
            const host = foe || fight;
            if (!host) return false;

            document.getElementById('cne-dissolve-fx')?.remove();
            const fx = document.createElement('div');
            fx.id = 'cne-dissolve-fx';
            fx.className = 'cne-dissolve-fx';
            fx.setAttribute('aria-hidden', 'true');

            let sparks = '';
            for (let i = 0; i < 14; i++) {
                const left = 16 + ((i * 5.2) % 68);
                const delay = (i % 7) * 0.045;
                const drift = (i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 9);
                const size = 5 + (i % 4) * 2;
                sparks += `<span class="cne-ash-spark" style="left:${left.toFixed(1)}%;width:${size}px;height:${size}px;animation-delay:${delay.toFixed(3)}s;--cne-drift:${drift}px;"></span>`;
            }

            const tag = label ? `<span class="cne-dissolve-tag">${String(label).replace(/[<>&"]/g, '')}</span>` : '';
            fx.innerHTML =
                '<div class="cne-soul-ring"></div>' +
                '<div class="cne-soul-pillar"></div>' +
                sparks +
                tag;

            host.appendChild(fx);
            this._trackTimer(setTimeout(() => fx.remove(), 880));
            return true;
        },

        previewAll() {
            this.playEntrance(true);
            this._trackTimer(setTimeout(() => this.playPhaseShatter('PHASE II PORCELAIN SHATTER'), 220));
            this._trackTimer(setTimeout(() => this.playDefeatDissolve('ASH DISSOLVE'), 560));
            return { ...this.stats };
        },

        installHooks() {
            if (!this._hookedStart && typeof G !== 'undefined' && typeof G.startFight === 'function') {
                const origStart = G.startFight.bind(G);
                G.startFight = function (isBoss, zoneId) {
                    const res = origStart(isBoss, zoneId);
                    try {
                        CombatEntrances._lastDissolvedEnemy = null;
                        if (typeof S !== 'undefined') S._cneDissolvedForEnemy = null;
                        CombatEntrances.playEntrance(!!isBoss);
                    } catch (_) {}
                    return res;
                };
                this._hookedStart = true;
            }

            if (!this._hookedTrigger && typeof BossPhases !== 'undefined' && typeof BossPhases.trigger === 'function') {
                const origTrigger = BossPhases.trigger.bind(BossPhases);
                BossPhases.trigger = function (foe) {
                    const res = origTrigger(foe);
                    try {
                        const target = foe || (typeof S !== 'undefined' ? S.enemy : null);
                        CombatEntrances.playPhaseShatter(target?.name ? `${target.name} · PHASE II` : 'PHASE II AWAKENING');
                    } catch (_) {}
                    return res;
                };
                this._hookedTrigger = true;
            }

            if (!this._hookedVitals && typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const origVitals = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = origVitals();
                    try {
                        if (typeof S !== 'undefined' && S.enemy && S.enemy.hp <= 0 && !S._spin) {
                            const key = S.enemy.name + ':' + (S.enemy.maxHp || 0) + ':' + (S._fightZoneId || '');
                            if (S._cneDissolvedForEnemy !== key) {
                                S._cneDissolvedForEnemy = key;
                                CombatEntrances.playDefeatDissolve('VANQUISHED');
                            }
                        }
                    } catch (_) {}
                    return res;
                };
                this._hookedVitals = true;
            }

            return this._hookedStart && this._hookedTrigger && this._hookedVitals;
        },

        boot() {
            let tries = 0;
            const attempt = () => {
                tries++;
                if (!this.installHooks() && tries < 18) {
                    this._trackTimer(setTimeout(attempt, 200));
                }
            };
            attempt();
        }
    };

    window.CombatEntrances = CombatEntrances;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatEntrances.boot(), { once: true });
    } else {
        CombatEntrances.boot();
    }
})();
