/* Wave CCIII — Delayed HP Damage-Drain Trails, Zero-Energy Turn Beacon & HUD Harmony */
(() => {
    'use strict';

    const CombatHudHarmony = {
        _enabled: true,
        _hooked: false,
        _lastPct: { hero: 100, enemy: 100 },
        _demoTimer: 0,
        stats: {
            drains: 0,
            refreshes: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const fight = document.getElementById('s-fight');
            if (fight) fight.classList.toggle('chh-disabled', !this._enabled);
            if (!this._enabled) {
                document.getElementById('btn-end-turn')?.classList.remove('chh-turn-ready');
            } else {
                this.apply();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _ensureSingleDrain(barId, drainId, cls) {
            const bar = document.getElementById(barId);
            if (!bar || !bar.parentElement) return null;
            const wrap = bar.parentElement;
            wrap.classList.add('chh-hp-wrap');
            let drain = document.getElementById(drainId);
            if (!drain) {
                drain = document.createElement('div');
                drain.id = drainId;
                drain.className = `chh-hp-drain ${cls}`;
                drain.setAttribute('aria-hidden', 'true');
                drain.style.width = bar.style.width || '100%';
                wrap.insertBefore(drain, bar);
            }
            return drain;
        },

        ensureDrainBars() {
            const h = this._ensureSingleDrain('hero-hp-bar', 'chh-hero-drain', 'is-hero');
            const e = this._ensureSingleDrain('hp-bar', 'chh-enemy-drain', 'is-enemy');
            return [h, e].filter(Boolean).length;
        },

        _parsePct(bar) {
            if (!bar) return 100;
            const raw = parseFloat(bar.style.width);
            return Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 100;
        },

        _syncDrain(key, barId, drainId) {
            const bar = document.getElementById(barId);
            const drain = document.getElementById(drainId);
            if (!bar || !drain) return;
            const pct = this._parsePct(bar);
            const prev = this._lastPct[key];
            if (pct < prev - 0.1) {
                this.stats.drains++;
                // Ensure drain holds old value briefly, then eases to new width
                drain.style.width = `${prev}%`;
                void drain.offsetWidth;
                drain.style.width = `${pct}%`;
            } else {
                drain.style.width = `${pct}%`;
            }
            this._lastPct[key] = pct;
        },

        syncEndTurnBeacon() {
            const btn = document.getElementById('btn-end-turn');
            if (!btn) return;
            let energy = null;
            if (typeof S !== 'undefined' && typeof S.energy === 'number') {
                energy = S.energy;
            } else {
                const chip = document.getElementById('chip-nrg')?.textContent || '';
                const m = chip.match(/(\d+)\s*\//);
                if (m) energy = Number(m[1]);
            }
            const fightActive = !!document.getElementById('s-fight')?.classList.contains('active');
            btn.classList.toggle('chh-turn-ready', this._enabled && fightActive && energy === 0);
        },

        apply() {
            const fight = document.getElementById('s-fight');
            if (fight) fight.classList.toggle('chh-disabled', !this._enabled);
            const count = this.ensureDrainBars();
            this._syncDrain('hero', 'hero-hp-bar', 'chh-hero-drain');
            this._syncDrain('enemy', 'hp-bar', 'chh-enemy-drain');
            this.syncEndTurnBeacon();
            this.stats.refreshes++;
            return count;
        },

        triggerDrainDemo() {
            this.ensureDrainBars();
            const drain = document.getElementById('chh-enemy-drain');
            const bar = document.getElementById('hp-bar');
            this.stats.drains++;
            if (!drain || !bar || !this._enabled || this.reducedMotion()) return true;

            const current = this._parsePct(bar);
            const spike = Math.min(100, current + 28);
            clearTimeout(this._demoTimer);
            drain.style.transition = 'none';
            drain.style.width = `${spike}%`;
            void drain.offsetWidth;
            drain.style.transition = '';
            this._demoTimer = setTimeout(() => {
                drain.style.width = `${current}%`;
            }, 90);
            return true;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = orig();
                    try {
                        CombatHudHarmony.apply();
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

    window.CombatHudHarmony = CombatHudHarmony;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatHudHarmony.boot(), { once: true });
    } else {
        CombatHudHarmony.boot();
    }
})();
