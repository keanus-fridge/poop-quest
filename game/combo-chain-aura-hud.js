/* Wave CCXXIX (200th GIGA-WAVE!!) — Live Dynamic Combo-Counter Crest & Momentum Heat Rim */
(() => {
    'use strict';

    const ComboChainAuraHud = {
        _enabled: true,
        _hookedVitals: false,
        _hookedStart: false,
        _previewTimer: 0,
        stats: {
            syncs: 0,
            maxChain: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.sync();
            return this._enabled;
        },

        _ensureCrest() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let crest = document.getElementById('ccah-crest');
            if (!crest) {
                crest = document.createElement('div');
                crest.id = 'ccah-crest';
                crest.className = 'ccah-crest';
                crest.setAttribute('aria-hidden', 'true');
                arena.appendChild(crest);
            }
            return crest;
        },

        _renderChain(chain) {
            const crest = this._ensureCrest();
            const pounce = document.getElementById('btn-pounce');
            if (!crest) return;

            if (!this._enabled || chain < 2) {
                crest.className = 'ccah-crest';
                crest.textContent = '';
                pounce?.classList.remove('ccah-overdrive-rim');
                return;
            }

            if (chain > this.stats.maxChain) this.stats.maxChain = chain;

            let tier = 'tier2';
            let text = `⚡ ${chain} CHAIN`;
            if (chain >= 4) {
                tier = 'tier4';
                text = `💎 ${chain} CHAIN · MAX 1.5×`;
            } else if (chain === 3) {
                tier = 'tier3';
                text = '🔥 3 CHAIN · OVERDRIVE';
            }

            crest.className = `ccah-crest is-visible ${tier}`;
            crest.textContent = text;
            pounce?.classList.toggle('ccah-overdrive-rim', chain >= 3);
        },

        sync() {
            this.stats.syncs++;
            const chain = typeof S !== 'undefined' ? (Number(S.cardsPlayedThisTurn) || 0) : 0;
            this._renderChain(chain);
            return chain;
        },

        previewChain(n = 4) {
            const chain = Math.max(2, Number(n) || 4);
            this._renderChain(chain);
            clearTimeout(this._previewTimer);
            this._previewTimer = setTimeout(() => this.sync(), 1400);
            return chain;
        },

        clear() {
            clearTimeout(this._previewTimer);
            this._renderChain(0);
        },

        installHooks() {
            if (!this._hookedVitals && typeof G !== 'undefined' && typeof G.refreshVitals === 'function') {
                const orig = G.refreshVitals.bind(G);
                G.refreshVitals = function () {
                    const res = orig();
                    try { ComboChainAuraHud.sync(); } catch (_) {}
                    return res;
                };
                this._hookedVitals = true;
            }
            if (!this._hookedStart && typeof G !== 'undefined' && typeof G.startFight === 'function') {
                const origStart = G.startFight.bind(G);
                G.startFight = function (isBoss, zoneId) {
                    ComboChainAuraHud.clear();
                    return origStart(isBoss, zoneId);
                };
                this._hookedStart = true;
            }
            return this._hookedVitals && this._hookedStart;
        },

        boot() {
            this._ensureCrest();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHooks() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.ComboChainAuraHud = ComboChainAuraHud;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ComboChainAuraHud.boot(), { once: true });
    } else {
        ComboChainAuraHud.boot();
    }
})();
