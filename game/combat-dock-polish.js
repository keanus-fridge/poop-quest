/* Wave CCLV — Battle Log & Companion Dock Editorial Polish */
(() => {
    'use strict';

    const CombatDockPolish = {
        _enabled: true,
        _obs: null,
        _lastAt: 0,
        _timer: 0,
        stats: {
            flashes: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            else this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        clear() {
            clearTimeout(this._timer);
            ['party-ultimate-dock', 'open-battle-log', 'btn-end-turn'].forEach(id => {
                document.getElementById(id)?.classList.remove('cdp-polished', 'cdp-log-flash');
            });
            document.getElementById('log-entries')?.classList.remove('cdp-log-flash');
        },

        apply() {
            if (!this._enabled) return false;
            ['party-ultimate-dock', 'open-battle-log', 'btn-end-turn'].forEach(id => {
                document.getElementById(id)?.classList.add('cdp-polished');
            });
            return true;
        },

        flashLog() {
            const now = Date.now();
            if (now - this._lastAt < 240) return false;
            this._lastAt = now;
            this.stats.flashes++;

            if (!this._enabled || this.reducedMotion()) return true;
            ['open-battle-log', 'log-entries'].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                el.classList.remove('cdp-log-flash');
                void el.offsetWidth;
                el.classList.add('cdp-log-flash');
            });
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                document.getElementById('open-battle-log')?.classList.remove('cdp-log-flash');
                document.getElementById('log-entries')?.classList.remove('cdp-log-flash');
            }, 300);
            return true;
        },

        boot() {
            this.apply();
            const log = document.getElementById('log-entries');
            if (log && !this._obs) {
                this._obs = new MutationObserver(() => this.flashLog());
                this._obs.observe(log, { childList: true });
            }
        }
    };

    window.CombatDockPolish = CombatDockPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatDockPolish.boot(), { once: true });
    } else {
        CombatDockPolish.boot();
    }
})();
