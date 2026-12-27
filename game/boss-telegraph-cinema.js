/* Wave CCXXII — Live Enemy Intent Threat Trajectory Arcs & Net-Damage Parry Telemetry */
(() => {
    'use strict';

    const BossTelegraphCinema = {
        _enabled: true,
        _hooked: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            parries: 0,
            dangers: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('btc-beam-layer');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (this._enabled) this.sync();
            return this._enabled;
        },

        _ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let layer = document.getElementById('btc-beam-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'btc-beam-layer';
                layer.className = 'btc-beam-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<svg class="btc-svg" viewBox="0 0 1000 280" preserveAspectRatio="none">' +
                    '  <path class="btc-arc-glow" d="M 700 132 Q 500 54 300 138" />' +
                    '  <path class="btc-arc-dash" d="M 700 132 Q 500 54 300 138" />' +
                    '</svg>' +
                    '<div class="btc-badge" id="btc-badge"></div>';
                arena.appendChild(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            return layer;
        },

        _parseIncomingDamage() {
            const intentTxt = String(document.getElementById('en-intent')?.textContent || '');
            const multi = intentTxt.match(/(\d+)\s*[x×]\s*(\d+)/i);
            if (multi) return Number(multi[1]) * Number(multi[2]);
            const single = intentTxt.match(/(\d+)\s*(?:dmg|damage)/i);
            if (single) return Number(single[1]);
            if (/attack|slash|slam|strike|bite|crush|charge/i.test(intentTxt)) {
                const any = intentTxt.match(/(\d+)/);
                if (any) return Number(any[1]);
            }
            return 0;
        },

        _applyState(level, label) {
            const layer = this._ensureLayer();
            if (!layer) return false;
            const badge = document.getElementById('btc-badge');
            layer.classList.remove('is-parry', 'is-partial', 'is-danger', 'is-idle');
            layer.classList.add(`is-${level}`);
            if (badge) badge.textContent = label;
            return true;
        },

        sync() {
            this.stats.syncs++;
            const layer = this._ensureLayer();
            if (!layer || !this._enabled) return { level: 'idle', incoming: 0, net: 0 };

            const fightActive = !!document.getElementById('s-fight')?.classList.contains('active');
            const foeAlive = typeof S === 'undefined' || !S.enemy || S.enemy.hp > 0;
            const incoming = this._parseIncomingDamage();

            if (!fightActive || !foeAlive || incoming <= 0) {
                this._applyState('idle', '');
                return { level: 'idle', incoming: 0, net: 0 };
            }

            const heroBlock = typeof S !== 'undefined' ? (Number(S.block ?? S.hero?.block) || 0) : 0;
            const heroHp = typeof S !== 'undefined' ? (Number(S.hero?.hp) || 20) : 20;
            const net = Math.max(0, incoming - heroBlock);

            if (net === 0) {
                this.stats.parries++;
                this._applyState('parry', `🛡 FULL PARRY (${incoming} BLOCKED)`);
                return { level: 'parry', incoming, net: 0 };
            }
            if (net >= heroHp || net >= 12) {
                this.stats.dangers++;
                const tag = net >= heroHp ? `☠ LETHAL −${net} HP` : `⚠ HEAVY −${net} NET`;
                this._applyState('danger', tag);
                return { level: 'danger', incoming, net };
            }
            this._applyState('partial', `⚔ −${net} NET (${incoming} IN · ${heroBlock} BLK)`);
            return { level: 'partial', incoming, net };
        },

        previewThreat(level = 'danger') {
            this._ensureLayer();
            clearTimeout(this._previewTimer);
            if (level === 'parry') {
                this.stats.parries++;
                this._applyState('parry', '🛡 FULL PARRY (18 BLOCKED)');
            } else if (level === 'partial') {
                this._applyState('partial', '⚔ −6 NET (14 IN · 8 BLK)');
            } else {
                this.stats.dangers++;
                this._applyState('danger', '☠ LETHAL THREAT −18 HP!');
            }
            this._previewTimer = setTimeout(() => this.sync(), 1500);
            return level;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = orig();
                    try {
                        BossTelegraphCinema.sync();
                    } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            this.sync();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.BossTelegraphCinema = BossTelegraphCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BossTelegraphCinema.boot(), { once: true });
    } else {
        BossTelegraphCinema.boot();
    }
})();
