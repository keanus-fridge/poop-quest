/* Wave CCXIV — 7-Weapon Bespoke Dark-Fantasy SVG Slash & Impact Arcs */
(() => {
    'use strict';

    const PROFILES = {
        plunger: {
            label: 'Plunger Shock',
            primary: '#ff8a5b',
            core: '#fff1ba',
            paths: ['M26 112 Q84 22 162 56', 'M68 38 A42 42 0 1 1 67.9 38']
        },
        halberd: {
            label: 'Halberd Cleave',
            primary: '#f6bd54',
            core: '#fff8d4',
            paths: ['M14 148 Q98 54 176 22', 'M22 36 Q102 88 164 152']
        },
        staff: {
            label: 'Arcane Spiral',
            primary: '#b47cff',
            core: '#f4e6ff',
            paths: ['M30 96 C62 18, 134 18, 158 84 C174 128, 92 158, 60 112']
        },
        shield: {
            label: 'Bastion Bash',
            primary: '#5ef2d6',
            core: '#e8fffb',
            paths: ['M94 26 A64 64 0 1 1 93.9 26', 'M48 90 L140 90']
        },
        bidet: {
            label: 'Bidet Torrent',
            primary: '#4fc3ff',
            core: '#e6f8ff',
            paths: ['M16 112 Q92 84 172 34', 'M24 128 Q104 96 176 58']
        },
        cleaver: {
            label: 'Poise Cleaver',
            primary: '#ff5d6c',
            core: '#ffe0a8',
            paths: ['M24 28 L164 148', 'M162 32 L28 144']
        },
        pyro: {
            label: 'Pyro Catalyst',
            primary: '#ff6f28',
            core: '#fff29c',
            paths: ['M26 140 Q74 16 168 42', 'M44 150 Q94 58 176 82']
        }
    };

    const WeaponSlashVfx = {
        PROFILES,
        _enabled: true,
        _hooked: false,
        _lastAt: 0,
        _timer: 0,
        stats: {
            slashes: 0,
            lastStyle: null
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) document.getElementById('wsv-slash-fx')?.remove();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        weaponKey(explicitKey) {
            if (explicitKey && PROFILES[explicitKey]) return explicitKey;
            const raw = `${(typeof S !== 'undefined' ? (S.weapon || '') : '')} ${document.getElementById('hero-weapon-label')?.textContent || ''}`.toLowerCase();
            if (raw.includes('halberd')) return 'halberd';
            if (raw.includes('staff') || raw.includes('roll') || raw.includes('tp')) return 'staff';
            if (raw.includes('shield') || raw.includes('seat') || raw.includes('bastion')) return 'shield';
            if (raw.includes('bidet')) return 'bidet';
            if (raw.includes('cleaver') || raw.includes('poise')) return 'cleaver';
            if (raw.includes('pyro') || raw.includes('chili') || raw.includes('scoville')) return 'pyro';
            return 'plunger';
        },

        playSlash(weaponKey) {
            const key = this.weaponKey(weaponKey);
            const prof = PROFILES[key] || PROFILES.plunger;
            this.stats.slashes++;
            this.stats.lastStyle = key;

            if (!this._enabled || this.reducedMotion()) return key;

            const host = document.getElementById('enemy-box') || document.getElementById('s-fight');
            if (!host) return key;

            document.getElementById('wsv-slash-fx')?.remove();
            clearTimeout(this._timer);

            const fx = document.createElement('div');
            fx.id = 'wsv-slash-fx';
            fx.className = 'wsv-slash-fx';
            fx.setAttribute('aria-hidden', 'true');

            const pathHtml = prof.paths.map(d =>
                `<path class="wsv-arc-glow" d="${d}" stroke="${prof.primary}"/>` +
                `<path class="wsv-arc-core" d="${d}" stroke="${prof.core}"/>`
            ).join('');

            fx.innerHTML =
                `<svg viewBox="0 0 190 176" width="190" height="176">${pathHtml}` +
                `<circle class="wsv-glint" cx="95" cy="88" r="10" fill="${prof.core}" stroke="${prof.primary}" stroke-width="3"/></svg>`;

            host.appendChild(fx);
            this._timer = setTimeout(() => fx.remove(), 400);
            return key;
        },

        installHook() {
            if (this._hooked) return true;
            if (typeof G !== 'undefined' && typeof G.spawnFloatingText === 'function') {
                const orig = G.spawnFloatingText.bind(G);
                G.spawnFloatingText = function (targetId, text, cls) {
                    const res = orig(targetId, text, cls);
                    try {
                        if (targetId === 'enemy-box' && cls === 'ft-damage') {
                            const now = Date.now();
                            if (now - WeaponSlashVfx._lastAt > 160) {
                                WeaponSlashVfx._lastAt = now;
                                WeaponSlashVfx.playSlash();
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

    window.WeaponSlashVfx = WeaponSlashVfx;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => WeaponSlashVfx.boot(), { once: true });
    } else {
        WeaponSlashVfx.boot();
    }
})();
