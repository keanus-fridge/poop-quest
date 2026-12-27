/* Wave CCXVIII — Cinematic Dark-Fantasy Encounter & Boss Title Plates */
(() => {
    'use strict';

    const LORE_TITLES = [
        [/emperor clog/i, 'Sovereign of the Deep'],
        [/cat ninja/i, 'Blade of the Cistern'],
        [/goldie/i, 'Gilded Koi Tyrant'],
        [/fishbowl/i, 'Abyssal Keeper'],
        [/dread sump/i, 'Lord of the Overflow'],
        [/pipe lich/i, 'Keeper of the Rust'],
        [/tummy troll/i, 'Pipe-Brawler Brute'],
        [/cramp demon/i, 'Oni of the Knot'],
        [/gut goblin/i, 'Sewer Scrapper'],
        [/pip/i, 'Piper of the Drain'],
        [/bloat spirit/i, 'Wraith of the Valve']
    ];

    const BossIntroPlates = {
        _enabled: true,
        _hooked: false,
        _timer: 0,
        stats: {
            plates: 0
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
            document.getElementById('bip-plate-fx')?.remove();
        },

        subtitleFor(name, isBoss) {
            const raw = String(name || '');
            for (const [re, sub] of LORE_TITLES) {
                if (re.test(raw)) return sub;
            }
            return isBoss ? 'Two-Phase Sovereign Boss' : 'Veteran Encounter';
        },

        playPlate(name, subtitle, isBoss = false) {
            this.stats.plates++;
            if (!this._enabled || this.reducedMotion()) return true;

            const fight = document.getElementById('s-fight');
            if (!fight) return false;

            this.clear();
            const safeName = String(name || 'FOE').replace(/[<>&"]/g, '');
            const safeSub = String(subtitle || this.subtitleFor(name, isBoss)).replace(/[<>&"]/g, '');

            const fx = document.createElement('div');
            fx.id = 'bip-plate-fx';
            fx.className = isBoss ? 'bip-plate-fx is-boss' : 'bip-plate-fx';
            fx.setAttribute('aria-hidden', 'true');
            fx.innerHTML =
                '<div class="bip-rule"></div>' +
                `<div class="bip-sub">${safeSub}</div>` +
                `<div class="bip-name">${safeName}</div>` +
                '<div class="bip-rule"></div>';

            fight.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 1700);
            return true;
        },

        previewBoss() {
            return this.playPlate('Emperor Clog', 'Sovereign of the Deep', true);
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.startFight === 'function') {
                const orig = G.startFight.bind(G);
                G.startFight = function (isBoss, zoneId) {
                    const res = orig(isBoss, zoneId);
                    try {
                        const foe = typeof S !== 'undefined' ? S.enemy : null;
                        if (foe?.name) {
                            const boss = !!(isBoss || foe.isBoss || foe.boss);
                            BossIntroPlates.playPlate(foe.name, BossIntroPlates.subtitleFor(foe.name, boss), boss);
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

    window.BossIntroPlates = BossIntroPlates;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BossIntroPlates.boot(), { once: true });
    } else {
        BossIntroPlates.boot();
    }
})();
