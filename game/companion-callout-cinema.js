/* Wave CCXXXV — Persona / JRPG Ally Assist & Tag-In Battle Callout Strips */
(() => {
    'use strict';

    const BARKS = {
        grit: { line: 'Hold the porcelain line!', accent: '#f6a45c' },
        vex: { line: 'Taste the drain venom!', accent: '#7ce89e' },
        tank: { line: 'Brace behind the seat shield!', accent: '#6ec8ff' },
        nyx: { line: 'Shadows answer the flush.', accent: '#c48eff' },
        barnaby: { line: 'By the royal roll, forward!', accent: '#ffd46a' },
        pip: { line: 'Time for a pipe solo!', accent: '#82f0e4' },
        mochi: { line: 'Soft fur, heavy plunger!', accent: '#ff9ec8' },
        bramble: { line: 'Roots in the sewer stone!', accent: '#a4e878' },
        cinder: { line: 'Light the bidet forge!', accent: '#ff7a52' }
    };

    const CompanionCalloutCinema = {
        BARKS,
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            callouts: 0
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
            document.getElementById('ccc-callout-fx')?.remove();
        },

        playCallout(name, line, accent = '#f6c86a') {
            this.stats.callouts++;
            if (!this._enabled || this.reducedMotion()) return true;

            const fight = document.getElementById('s-fight');
            if (!fight) return false;

            this.clear();
            const safeName = String(name || 'ALLY').replace(/[<>&"]/g, '').toUpperCase();
            const safeLine = String(line || 'Tagging in!').replace(/[<>&"]/g, '');

            const fx = document.createElement('div');
            fx.id = 'ccc-callout-fx';
            fx.className = 'ccc-callout-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.style.setProperty('--ccc-accent', accent);
            fx.innerHTML =
                `<span class="ccc-name">${safeName}</span>` +
                `<span class="ccc-line">“${safeLine}”</span>`;

            fight.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 980);
            return true;
        },

        previewSquad() {
            return this.playCallout('GRIT', 'HOLD THE PORCELAIN LINE!', '#f6a45c');
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.tagIn === 'function') {
                const orig = G.tagIn.bind(G);
                G.tagIn = function (slot) {
                    const res = orig(slot);
                    try {
                        if (res !== false && typeof S !== 'undefined' && Array.isArray(S.companions)) {
                            const ally = S.companions[slot];
                            if (ally) {
                                const key = String(ally.id || ally.name || '').toLowerCase();
                                const bark = BARKS[key] || { line: 'Entering the fray!', accent: ally.accent || '#f6c86a' };
                                CompanionCalloutCinema.playCallout(ally.name || key, bark.line, ally.accent || bark.accent);
                            }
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

    window.CompanionCalloutCinema = CompanionCalloutCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CompanionCalloutCinema.boot(), { once: true });
    } else {
        CompanionCalloutCinema.boot();
    }
})();
