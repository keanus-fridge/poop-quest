/* Wave CCLXXXIX (260th GIGA-WAVE!) — Combat Chronicle Log Cinema */
(() => {
    'use strict';

    const TAG_CLASSES = ['clc-dmg', 'clc-blk', 'clc-heal', 'clc-status'];

    const CombatLogCinema = {
        _enabled: true,
        _observed: false,
        _observer: null,
        _timer: 0,
        stats: {
            syncs: 0,
            styledEntries: 0,
            pulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            this.apply();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _classify(text) {
            const t = String(text || '').toLowerCase();
            if (/heal|restor|cleanse|\+\d+\s*hp|reviv/.test(t)) return 'clc-heal';
            if (/block|parry|shield|guard|ward|riposte/.test(t)) return 'clc-blk';
            if (/poison|burn|weak|vuln|stress|pressure|poise|stagger|bleed/.test(t)) return 'clc-status';
            if (/dmg|damage|hit|slash|strike|crit|slam|blast|overkill/.test(t)) return 'clc-dmg';
            return '';
        },

        clear() {
            clearTimeout(this._timer);
            document.querySelector('.combat-log')?.classList.remove('clc-pulse');
            document.querySelectorAll('#log-entries > *').forEach(el => el.classList.remove(...TAG_CLASSES));
        },

        syncEntries() {
            this.stats.syncs++;
            const host = document.getElementById('log-entries');
            if (!host || !this._enabled) return 0;
            let count = 0;
            Array.from(host.children).forEach(el => {
                el.classList.remove(...TAG_CLASSES);
                const cls = this._classify(el.textContent);
                if (cls) {
                    el.classList.add(cls);
                    count++;
                }
            });
            this.stats.styledEntries += count;
            return count;
        },

        _attachObserver() {
            if (this._observed) return true;
            const host = document.getElementById('log-entries');
            if (!host || typeof MutationObserver === 'undefined') return false;
            this._observer = new MutationObserver(() => {
                if (this._enabled) this.syncEntries();
            });
            this._observer.observe(host, { childList: true });
            this._observed = true;
            return true;
        },

        apply() {
            document.documentElement.classList.toggle('clc-enhanced', !!this._enabled);
            if (this._enabled) {
                this._attachObserver();
                this.syncEntries();
            }
            return this._enabled;
        },

        pulseLog() {
            this.stats.pulses++;
            this.apply();
            if (!this._enabled || this.reducedMotion()) return true;
            const box = document.querySelector('.combat-log');
            if (!box) return false;
            box.classList.remove('clc-pulse');
            void box.offsetWidth;
            box.classList.add('clc-pulse');
            clearTimeout(this._timer);
            this._timer = setTimeout(() => box.classList.remove('clc-pulse'), 460);
            return true;
        },

        boot() {
            this.apply();
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this._attachObserver() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.CombatLogCinema = CombatLogCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatLogCinema.boot(), { once: true });
    } else {
        CombatLogCinema.boot();
    }
})();
