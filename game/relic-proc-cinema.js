/* Wave CCXLIII — Floating Relic & Buff Activation Crest Popups */
(() => {
    'use strict';

    const TONES = ['gold', 'crimson', 'emerald', 'violet'];

    const RelicProcCinema = {
        _enabled: true,
        _hooked: false,
        _lastAt: 0,
        _timer: 0,
        stats: {
            procs: 0,
            lastTitle: null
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
            document.getElementById('rpc-proc-strip')?.remove();
        },

        proc(title = 'SACRED RELIC PROC', icon = '✦', tone = 'gold') {
            const safeTone = TONES.includes(tone) ? tone : 'gold';
            this.stats.procs++;
            this.stats.lastTitle = String(title || 'RELIC PROC');

            if (!this._enabled) return true;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;

            this.clear();

            const el = document.createElement('div');
            el.id = 'rpc-proc-strip';
            el.className = `rpc-proc-strip is-${safeTone}`;
            el.setAttribute('aria-hidden', 'true');
            el.innerHTML = `<span class="rpc-ico">${icon}</span><span class="rpc-lbl">${this.stats.lastTitle}</span>`;
            arena.appendChild(el);

            this._timer = setTimeout(() => el.remove(), 1100);
            return true;
        },

        previewSuite() {
            this.proc('PORCELAIN BASTION · +6 BLK', '🛡️', 'gold');
            return this.stats.procs;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                const orig = G.spawnFloatingText.bind(G);
                G.spawnFloatingText = function (targetId, text, cls) {
                    const res = orig(targetId, text, cls);
                    try {
                        const raw = String(text || '').trim();
                        const isMatch = cls === 'ft-buff' || cls === 'ft-relic' || /relic|synergy|zen form|overdrive|charm/i.test(raw);
                        const now = Date.now();
                        if (isMatch && raw && now - RelicProcCinema._lastAt > 320) {
                            RelicProcCinema._lastAt = now;
                            const tone = /overdrive|fury|crimson/i.test(raw) ? 'crimson' : /poison|venom|heal/i.test(raw) ? 'emerald' : /zen|astral|void/i.test(raw) ? 'violet' : 'gold';
                            RelicProcCinema.proc(raw.slice(0, 34).toUpperCase(), '✦', tone);
                        }
                    } catch (_) {}
                    return res;
                };
                this._hooked = true;
                return true;
            }
            return false;
        },

        boot() {
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHook() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.RelicProcCinema = RelicProcCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => RelicProcCinema.boot(), { once: true });
    } else {
        RelicProcCinema.boot();
    }
})();
