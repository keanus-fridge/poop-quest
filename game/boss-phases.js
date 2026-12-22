// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT
// AAA FINAL FANTASY IX TWO-PHASE BOSS AWAKENINGS:
// BESPOKE PHASE II PROFILES, ARENA AURAS, 2.2s JRPG CUT-IN SPECTACLE &
// PERSISTENT ENRAGED BADGE
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PROFILES = Object.freeze({
        crowned_leviathan: Object.freeze({
            id: 'crowned_leviathan',
            ink: '#ffd058',
            ink2: '#38e8ff',
            banner: 'PHASE II · CROWNED LEVIATHAN',
            quote: 'You cracked my golden scales—now drown in the IMPERIAL TIDE!',
            arenaClass: 'bp-p2-goldie',
            moves: Object.freeze([
                'Imperial Hard Knocks',
                'Imperial Great Flush',
                'Golden Plunger Tax'
            ])
        }),
        abyssal_curtain: Object.freeze({
            id: 'abyssal_curtain',
            ink: '#c884ff',
            ink2: '#ff5890',
            banner: 'PHASE II · ABYSSAL CURTAIN',
            quote: 'The Ninth Stall seals shut. Not even a whisper escapes!',
            arenaClass: 'bp-p2-hush'
        }),
        overboiled_rival: Object.freeze({
            id: 'overboiled_rival',
            ink: '#ff8c42',
            ink2: '#6ef0ff',
            banner: 'PHASE II · OVERBOILED RIVAL',
            quote: 'Valves blown! Welcome to maximum steam pressure!',
            arenaClass: 'bp-p2-steam'
        }),
        guardian_overdrive: Object.freeze({
            id: 'guardian_overdrive',
            ink: '#ff5258',
            ink2: '#ffd468',
            banner: 'PHASE II · GUARDIAN OVERDRIVE',
            quote: 'Enough warm-ups—time to flush your whole squad!',
            arenaClass: 'bp-p2-elite'
        }),
        feline_fury: Object.freeze({
            id: 'feline_fury',
            ink: '#ff4252',
            ink2: '#ffe066',
            banner: 'PHASE II · FELINE FURY',
            quote: 'BRING ME THE DOWNSTAIRS THRONE!!',
            arenaClass: 'bp-p2-mega'
        })
    });

    const ARENA_CLASSES = Object.freeze(
        Object.values(PROFILES).map(p => p.arenaClass)
    );

    const GOLDIE_BASE_VALS = Object.freeze([3, 14, 7]);

    function esc(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function isReducedMotion() {
        try {
            if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) {
                return true;
            }
        } catch (_) {}
        return !!document.documentElement?.classList?.contains('user-reduced-motion');
    }

    function getState() {
        return typeof S !== 'undefined' ? S : (typeof window !== 'undefined' ? window.S : null);
    }

    function getArena() {
        return document.querySelector('#s-fight .f-arena');
    }

    const BossPhases = {
        PROFILES,
        ARENA_CLASSES,
        _awTimer: 0,
        _activeProfile: null,

        // Resolve the bespoke Phase II profile for any two-phase boss/elite/rival
        profileFor(foe) {
            if (typeof foe === 'string' && PROFILES[foe]) return PROFILES[foe];
            if (!foe || typeof foe !== 'object') return PROFILES.guardian_overdrive;

            const name = String(foe.name || '');

            // 1. Final Boss — The Mega Cat
            if (foe.isBoss || /mega\s*cat/i.test(name)) {
                return PROFILES.feline_fury;
            }

            // 2. Koi Palace Optional Boss — Goldie the Unflushable
            if (
                (typeof Palace !== 'undefined' && typeof Palace.inside === 'function' && Palace.inside(foe)) ||
                /goldie/i.test(name)
            ) {
                return PROFILES.crowned_leviathan;
            }

            // 3. Ninth Stall Guardian — The Hush
            if (
                (typeof Duel !== 'undefined' && Duel.guardian && name === Duel.guardian.name) ||
                /the\s+hush/i.test(name)
            ) {
                return PROFILES.abyssal_curtain;
            }

            // 4. Steam Court Rivals (Admiral Quack, Madame Mousse, Count Lintula)
            if (
                foe.steam ||
                foe.rival ||
                (typeof Baths !== 'undefined' && Array.isArray(Baths.rivals) && Baths.rivals.some(r => r && r.name === name)) ||
                /admiral\s+quack|madame\s+mousse|count\s+lintula/i.test(name)
            ) {
                return PROFILES.overboiled_rival;
            }

            // 5. Floor 3 Elites, Midnight Line Bosses, and any other two-phase guardian
            return PROFILES.guardian_overdrive;
        },

        // Idempotently empower Goldie's bespoke Phase II move titles (without double-buffing val)
        empowerMoves(foe, profile) {
            if (!foe || !profile || profile.id !== 'crowned_leviathan' || !Array.isArray(foe.phases)) {
                return false;
            }
            const bespoke = profile.moves;
            const alreadyRenamed = !!foe._bpEmpowered;

            foe.phases = foe.phases.map((p, i) => {
                if (!p || typeof p !== 'object') return p;
                const rawLbl = String(p.lbl || '');
                let nextLbl = rawLbl;

                if (/hard\s*knocks/i.test(rawLbl) || i === 0) {
                    nextLbl = bespoke[0];
                } else if (/great\s*flush/i.test(rawLbl) || i === 1) {
                    nextLbl = bespoke[1];
                } else if (/plunger\s*tax/i.test(rawLbl) || i === 2) {
                    nextLbl = bespoke[2];
                }

                // Only add +2 val if neither BossPhases nor PartySurvival already bumped it
                let nextVal = p.val;
                if (!alreadyRenamed && typeof nextVal === 'number') {
                    const baseVal = (typeof Palace !== 'undefined' && Palace.lord?.phases?.[i]?.val) ?? GOLDIE_BASE_VALS[i];
                    if (typeof baseVal === 'number' && nextVal === baseVal && !rawLbl.startsWith('Imperial ')) {
                        nextVal = baseVal + 2;
                    }
                }

                return { ...p, val: nextVal, lbl: nextLbl };
            });

            foe._bpEmpowered = true;
            if (typeof G !== 'undefined' && typeof G.syncEnemyIntent === 'function') {
                G.syncEnemyIntent();
            }
            return true;
        },

        // Apply bespoke arena class + CSS color tokens onto #s-fight .f-arena
        applyArenaAura(profile) {
            const arena = getArena();
            if (!arena || !profile) return;
            for (const cls of ARENA_CLASSES) {
                if (cls !== profile.arenaClass) arena.classList.remove(cls);
            }
            arena.classList.add(profile.arenaClass);
            arena.style.setProperty('--bp-ink', profile.ink);
            arena.style.setProperty('--bp-ink2', profile.ink2);
            document.getElementById('s-fight')?.classList.add('boss-enraged');
        },

        // Mount or update persistent glowing "⚡ PHASE II" badge right next to #en-name
        mountBadge(profile) {
            const enName = document.getElementById('en-name');
            if (!enName || !enName.parentElement || !profile) return null;

            let badge = enName.parentElement.querySelector('.bp-enraged-badge');
            if (!badge) {
                // Remove any stray badges elsewhere just in case
                document.querySelectorAll('.bp-enraged-badge').forEach(n => n.remove());
                badge = document.createElement('span');
                badge.className = 'bp-enraged-badge';
                badge.textContent = '⚡ PHASE II';
                enName.insertAdjacentElement('afterend', badge);
            }

            badge.dataset.profile = profile.id;
            badge.style.setProperty('--bp-ink', profile.ink);
            badge.style.setProperty('--bp-ink2', profile.ink2);
            badge.title = `${profile.banner} — ${profile.quote}`;
            badge.setAttribute('aria-label', profile.banner);
            return badge;
        },

        clearAwakening() {
            if (this._awTimer) {
                clearTimeout(this._awTimer);
                this._awTimer = 0;
            }
            document.querySelectorAll('.bp-awakening').forEach(n => n.remove());
        },

        // Mount the 2.2-second full-arena JRPG Phase II Awakening cut-in overlay
        playAwakening(foe, profile) {
            this.clearAwakening();
            if (isReducedMotion()) return false;

            const state = getState();
            if (state && (state.screen !== 'fight' || state._spin || state._finished)) return false;

            const arena = getArena();
            if (!arena || !profile) return false;

            const bossName = String(foe?.name || document.getElementById('en-name')?.textContent || 'Boss').trim();
            const overlay = document.createElement('div');
            overlay.className = 'bp-awakening';
            overlay.dataset.profile = profile.id;
            overlay.setAttribute('aria-hidden', 'true');
            overlay.style.setProperty('--bp-ink', profile.ink);
            overlay.style.setProperty('--bp-ink2', profile.ink2);

            // Build crisp glowing speed-line streaks
            const streakRows = [10, 19, 28, 37, 46, 56, 65, 74, 83, 91];
            const streaksHtml = streakRows.map((top, idx) => {
                const width = 26 + ((idx * 17) % 34);
                const delay = (idx * 65) % 420;
                const h = idx % 3 === 0 ? 3 : 2;
                return `<i style="top:${top}%;width:${width}%;height:${h}px;--bp-d:${delay}ms"></i>`;
            }).join('');

            overlay.innerHTML =
                `<div class="bp-aw-veil"></div>` +
                `<div class="bp-aw-flash"></div>` +
                `<div class="bp-aw-speed">${streaksHtml}</div>` +
                `<div class="bp-aw-crest"></div>` +
                `<div class="bp-aw-ribbon">` +
                    `<div class="bp-aw-boss">✦ ${esc(bossName)} ✦</div>` +
                    `<div class="bp-aw-title">${esc(profile.banner)}</div>` +
                    `<q class="bp-aw-quote">“${esc(profile.quote)}”</q>` +
                `</div>`;

            arena.appendChild(overlay);

            this._awTimer = setTimeout(() => {
                this._awTimer = 0;
                overlay.remove();
            }, 2220);

            return true;
        },

        // Trigger full Phase II Awakening spectacle for any two-phase boss
        trigger(foe) {
            const state = getState();
            const target = foe || state?.enemy;
            if (!target || state?._spin) return null;

            const profile = this.profileFor(target);
            this._activeProfile = profile;
            target._bpProfile = profile.id;

            // Empower Goldie's Phase II moves cleanly
            if (profile.id === 'crowned_leviathan') {
                this.empowerMoves(target, profile);
            }

            // Apply bespoke arena aura + persistent badge
            this.applyArenaAura(profile);
            this.mountBadge(profile);

            // Dramatic Phase II awakening SFX (with safe bossRoar fallback)
            try {
                if (typeof SFX !== 'undefined') {
                    if (typeof SFX.setIntensity === 'function') SFX.setIntensity(1);
                    if (typeof SFX.bossPhase2Awaken === 'function') {
                        SFX.bossPhase2Awaken(profile.id);
                    } else if (typeof SFX.play === 'function') {
                        SFX.play('bossRoar', 0.75);
                    }
                }
            } catch (_) {}

            // Mount 2.2s full-arena JRPG cut-in overlay (gracefully skipped under reduced-motion)
            this.playAwakening(target, profile);

            return profile;
        },

        // Cleanly remove all Phase II classes, overlays, timers, and badges
        clear() {
            this.clearAwakening();
            const arena = getArena();
            if (arena) {
                for (const cls of ARENA_CLASSES) {
                    arena.classList.remove(cls);
                }
                arena.style.removeProperty('--bp-ink');
                arena.style.removeProperty('--bp-ink2');
            }
            document.querySelectorAll('.bp-enraged-badge').forEach(n => n.remove());
            this._activeProfile = null;
        },

        // Keep badge & arena aura strictly synchronized with S.enemy.phaseTwo on UI refreshes
        sync() {
            const state = getState();
            const foe = state?.enemy;
            const active = !!(
                state &&
                state.screen === 'fight' &&
                !state._spin &&
                !state._finished &&
                foe &&
                foe.hp > 0 &&
                foe.phaseTwo
            );

            if (!active) {
                this.clear();
                return false;
            }

            const profile = this.profileFor(foe);
            this._activeProfile = profile;
            foe._bpProfile = profile.id;

            if (profile.id === 'crowned_leviathan' && !foe._bpEmpowered) {
                this.empowerMoves(foe, profile);
            }

            this.applyArenaAura(profile);
            this.mountBadge(profile);
            return true;
        }
    };

    window.BossPhases = BossPhases;
})();
