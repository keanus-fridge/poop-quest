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

    // Bespoke Phase II Movesets for all transformed bosses & elites (applied once on Phase II entry)
    const PHASE2_MOVESETS = Object.freeze({
        'Cat Ninja': Object.freeze([
            { type: 'multi', val: 5, hits: 3, lbl: 'Crimson Moonfall — 5 × 3', cls: 'int-atk' },
            { type: 'weakHit', val: 12, weak: 1, lbl: 'Shadow Plunger Ambush — 12 + Weak', cls: 'int-atk' }
        ]),
        'Porcelain Paladin': Object.freeze([
            { type: 'atk', val: 14, lbl: 'Kintsugi Radiant Smite — 14 damage', cls: 'int-atk' },
            { type: 'def', val: 14, lbl: 'Holy Seat Bulwark · +14 Block', cls: 'int-def' },
            { type: 'multi', val: 6, hits: 2, lbl: 'Angelic Plunger Bash — 6 × 2', cls: 'int-atk' }
        ]),
        'Suds Colossus': Object.freeze([
            { type: 'undertowHit', val: 12, strip: 5, lbl: 'Molten Boiler Slam — Strip 5 Block + 12 dmg', cls: 'int-atk' },
            { type: 'multi', val: 5, hits: 3, lbl: 'Scalding Suds Barrage — 5 × 3', cls: 'int-atk' }
        ]),
        'Cistern Warden': Object.freeze([
            { type: 'atk', val: 15, lbl: 'Juggernaut Wrench Smash — 15 damage', cls: 'int-atk' },
            { type: 'def', val: 16, lbl: 'Overpressure Boiler Shell · +16 Block', cls: 'int-def' },
            { type: 'multi', val: 6, hits: 2, lbl: 'Scalding Valve Rupture — 6 × 2', cls: 'int-atk' }
        ]),
        'Mireglass Oracle': Object.freeze([
            { type: 'weakHit', val: 11, weak: 2, lbl: 'Astral Mirror Hex — 11 + 2 Weak', cls: 'int-atk' },
            { type: 'multi', val: 4, hits: 4, lbl: 'Shattered Prism Volley — 4 × 4', cls: 'int-atk' }
        ]),
        'Sump Leviathan': Object.freeze([
            { type: 'undertowHit', val: 13, strip: 6, lbl: 'Abyssal Drain Maelstrom — Strip 6 Block + 13 dmg', cls: 'int-atk' },
            { type: 'poison', val: 4, weak: 1, lbl: 'Hydra Venom Surge — +4 Poison · Weak', cls: 'int-deb' }
        ]),
        'Three-Ply Trickster': Object.freeze([
            { type: 'multi', val: 4, hits: 4, lbl: 'Phantom Ribbon Flurry — 4 × 4', cls: 'int-atk' },
            { type: 'atk', val: 13, dizzy: 1, lbl: 'Cursed Roll Jackpot — 13 + Dizzy', cls: 'int-atk' }
        ]),
        'Admiral Quack': Object.freeze([
            { type: 'multi', val: 4, hits: 3, lbl: 'Plunger Broadside Salvo', cls: 'int-atk' },
            { type: 'undertowHit', val: 11, strip: 4, lbl: 'Superheated Boiler Ram', cls: 'int-atk' }
        ]),
        'Madame Mousse': Object.freeze([
            { type: 'atk', val: 12, dizzy: 1, lbl: 'Scalding Plasma Trident', cls: 'int-atk' },
            { type: 'multi', val: 5, hits: 2, weak: 1, lbl: 'Boil-Over Maelstrom', cls: 'int-atk' }
        ]),
        'Count Lintula': Object.freeze([
            { type: 'atk', val: 14, lbl: 'Static Lint Scythe', cls: 'int-atk' },
            { type: 'multi', val: 4, hits: 3, weak: 1, lbl: 'Blood-Static Storm', cls: 'int-atk' }
        ]),
        'Inspector Rinse': Object.freeze([
            { type: 'multi', val: 4, hits: 4, lbl: 'TP-Gatling Barrage — 4 × 4', cls: 'int-atk' },
            { type: 'tnt', val: 0, lbl: 'Fare Lockdown · Cards cost +1', cls: 'int-tnt' },
            { type: 'atk', val: 13, lbl: 'Full-Throttle Slam — 13 damage', cls: 'int-atk' },
            { type: 'weakHit', val: 9, weak: 1, lbl: 'Iron Seat Check — 9 + Weak', cls: 'int-atk' }
        ]),
        'Duchess Downpour': Object.freeze([
            { type: 'undertowHit', val: 11, strip: 6, lbl: 'Quad Monsoon Torrent — Strip 6 Block then hit for 11', cls: 'int-atk' },
            { type: 'weakHit', val: 10, weak: 1, lbl: 'Abyssal Squall — 10 + Weak', cls: 'int-atk' },
            { type: 'multi', val: 4, hits: 4, lbl: 'Four Hydro-Cannons — 4 × 4', cls: 'int-atk' },
            { type: 'def', val: 14, lbl: 'Storm Porcelain Bulwark · 14 Block', cls: 'int-def' }
        ])
    });

    // Bespoke Phase II Transformed Boss Sprite Sheets & Awakened Form Titles
    const FORMS = Object.freeze({
        'Cat Ninja': Object.freeze({
            sheet: 'assets/sprites/cat-ninja-phase2.webp',
            frames: 6,
            title: 'Cat Ninja · Crimson Shogun',
            scale: 1.05
        }),
        'Porcelain Paladin': Object.freeze({
            sheet: 'assets/sprites/paladin-phase2.webp',
            frames: 6,
            title: 'Paladin · Radiant Crusader',
            scale: 1.05
        }),
        'Suds Colossus': Object.freeze({
            sheet: 'assets/sprites/suds-phase2.webp',
            frames: 6,
            title: 'Suds · Molten Titan',
            scale: 1.05
        }),
        'Cistern Warden': Object.freeze({
            sheet: 'assets/sprites/warden-phase2.webp',
            frames: 6,
            title: 'Warden · Iron Juggernaut',
            scale: 1.06
        }),
        'Mireglass Oracle': Object.freeze({
            sheet: 'assets/sprites/oracle-phase2.webp',
            frames: 6,
            title: 'Oracle · Astral Weaver',
            scale: 1.06
        }),
        'Sump Leviathan': Object.freeze({
            sheet: 'assets/sprites/sump-phase2.webp',
            frames: 6,
            title: 'Sump · Abyssal Hydra',
            scale: 1.06
        }),
        'Three-Ply Trickster': Object.freeze({
            sheet: 'assets/sprites/trickster-phase2.webp',
            frames: 4,
            title: 'Trickster · Phantom Jester',
            scale: 1.06
        }),
        'Goldie the Unflushable': Object.freeze({
            sheet: 'assets/sprites/goldie-phase2.webp',
            frames: 6,
            title: 'Goldie · Leviathan',
            scale: 1.04
        }),
        'The Hush': Object.freeze({
            sheet: 'assets/sprites/hush-phase2.webp',
            frames: 4,
            title: 'Hush · Abyssal Eclipse',
            scale: 1.05
        }),
        'Admiral Quack': Object.freeze({
            sheet: 'assets/sprites/bath-admiral-phase2.webp',
            frames: 4,
            title: 'Quack · Ironclad Mk II',
            scale: 1.06
        }),
        'Madame Mousse': Object.freeze({
            sheet: 'assets/sprites/bath-mousse-phase2.webp',
            frames: 4,
            title: 'Mousse · War Empress',
            scale: 1.05
        }),
        'Count Lintula': Object.freeze({
            sheet: 'assets/sprites/bath-lint-phase2.webp',
            frames: 4,
            title: 'Lintula · Nosferatu',
            scale: 1.06
        }),
        'Inspector Rinse': Object.freeze({
            sheet: 'assets/sprites/inspector-phase2.webp',
            frames: 6,
            title: 'Rinse · Overclocked',
            scale: 1.05
        }),
        'Duchess Downpour': Object.freeze({
            sheet: 'assets/sprites/duchess-phase2.webp',
            frames: 6,
            title: 'Duchess · Storm Kraken',
            scale: 1.05
        }),
        'The Mega Cat': Object.freeze({
            sheet: 'assets/sprites/regent.webp',
            frames: 4,
            title: 'Mega Cat · Mk II',
            scale: 1.0
        })
    });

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
        FORMS,
        PHASE2_MOVESETS,
        ARENA_CLASSES,
        _awTimer: 0,
        _morphTimer: 0,
        _activeProfile: null,
        _preloaded: {},

        // Resolve the bespoke Phase II transformed sprite sheet for a boss (or null for generic Elites)
        formFor(foe) {
            if (!foe) return null;
            const name = typeof foe === 'string' ? foe : String(foe.name || '');
            if (FORMS[name]) return FORMS[name];
            if (foe.isBoss || /mega\s*cat/i.test(name)) return FORMS['The Mega Cat'];
            if (/cat\s+ninja/i.test(name)) return FORMS['Cat Ninja'];
            if (/porcelain\s+paladin/i.test(name)) return FORMS['Porcelain Paladin'];
            if (/suds\s+colossus/i.test(name)) return FORMS['Suds Colossus'];
            if (/cistern\s+warden/i.test(name)) return FORMS['Cistern Warden'];
            if (/mireglass\s+oracle/i.test(name)) return FORMS['Mireglass Oracle'];
            if (/sump\s+leviathan/i.test(name)) return FORMS['Sump Leviathan'];
            if (/three-ply\s+trickster/i.test(name)) return FORMS['Three-Ply Trickster'];
            if (/goldie/i.test(name)) return FORMS['Goldie the Unflushable'];
            if (/the\s+hush/i.test(name)) return FORMS['The Hush'];
            if (/admiral\s+quack/i.test(name)) return FORMS['Admiral Quack'];
            if (/madame\s+mousse/i.test(name)) return FORMS['Madame Mousse'];
            if (/count\s+lintula|lintula/i.test(name)) return FORMS['Count Lintula'];
            if (/inspector\s+rinse/i.test(name)) return FORMS['Inspector Rinse'];
            if (/duchess\s+downpour/i.test(name)) return FORMS['Duchess Downpour'];
            return null;
        },

        // Preload Phase II transformed sprite sheet at fight start so metamorphosis is instant with zero flicker
        preload(foe) {
            const form = this.formFor(foe);
            if (!form || !form.sheet || this._preloaded[form.sheet]) return false;
            try {
                const img = new Image();
                img.src = new URL(form.sheet, document.baseURI).href;
                this._preloaded[form.sheet] = img;
                return true;
            } catch (_) {
                return false;
            }
        },

        // Swap #enemy-fight-sprite into its Phase II transformed boss form + optional metamorphosis shockwave
        transformSprite(foe, profile, animate) {
            const sprite = document.getElementById('enemy-fight-sprite');
            const wrap = document.getElementById('enemy-sprite-wrap');
            if (!sprite || !foe) return false;

            const form = this.formFor(foe);
            sprite.classList.add('bp-transformed');
            if (profile) {
                sprite.style.setProperty('--bp-ink', profile.ink);
                sprite.style.setProperty('--bp-ink2', profile.ink2);
            }

            if (form && !foe.isBoss) {
                if (form.sheet) {
                    const href = new URL(form.sheet, document.baseURI).href;
                    sprite.style.setProperty('--enemy-sheet-image', `url('${href}')`);
                    sprite.classList.add('enemy-action-sheet', 'enemy-sheet-painted');
                    sprite.classList.remove('enemy-sheet-pixel');
                    sprite.classList.toggle('enemy-sheet-four', form.frames === 4);
                    sprite.dataset.bpForm = form.sheet;
                    foe._transformedSheet = form.sheet;
                } else if (form.overdriveClass) {
                    sprite.classList.add(form.overdriveClass);
                    sprite.dataset.bpForm = form.overdriveClass;
                }
                if (wrap && form.scale && form.scale !== 1) {
                    wrap.style.setProperty('--bp-scale', String(form.scale));
                    wrap.classList.add('bp-wrap-transformed');
                }
                const enName = document.getElementById('en-name');
                if (enName && form.title) {
                    enName.textContent = form.title;
                }
                foe._transformedTitle = form.title;
            } else if (foe.isBoss) {
                sprite.dataset.bpForm = 'assets/sprites/regent.webp';
                foe._transformedSheet = 'assets/sprites/regent.webp';
                foe._transformedTitle = 'Mega Cat · Mk II';
            }

            if (animate && !isReducedMotion()) {
                if (this._morphTimer) {
                    clearTimeout(this._morphTimer);
                    this._morphTimer = 0;
                }
                sprite.classList.remove('bp-morphing');
                void sprite.offsetWidth;
                sprite.classList.add('bp-morphing');
                if (wrap) {
                    wrap.querySelectorAll('.bp-morph-burst').forEach(n => n.remove());
                    const burst = document.createElement('div');
                    burst.className = 'bp-morph-burst';
                    burst.setAttribute('aria-hidden', 'true');
                    if (profile) {
                        burst.style.setProperty('--bp-ink', profile.ink);
                        burst.style.setProperty('--bp-ink2', profile.ink2);
                    }
                    wrap.appendChild(burst);
                    // Radiating metamorphosis spark burst (14 sparks, auto-cleaned with burst)
                    for (let i = 0; i < 14; i++) {
                        const sp = document.createElement('i');
                        sp.className = 'bp-morph-spark';
                        const ang = (Math.PI * 2 * i) / 14 + (i % 2 ? 0.14 : -0.14);
                        const dist = 78 + (i % 4) * 26;
                        sp.style.setProperty('--bp-dx', `${Math.round(Math.cos(ang) * dist)}px`);
                        sp.style.setProperty('--bp-dy', `${Math.round(Math.sin(ang) * dist)}px`);
                        sp.style.setProperty('--bp-rot', `${Math.round((ang * 180) / Math.PI)}deg`);
                        sp.style.setProperty('--bp-sd', `${(i % 5) * 35}ms`);
                        burst.appendChild(sp);
                    }
                    this._morphTimer = setTimeout(() => {
                        this._morphTimer = 0;
                        sprite.classList.remove('bp-morphing');
                        burst.remove();
                    }, 960);
                }
            }
            return true;
        },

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

        // Idempotently empower bespoke Phase II movesets for Goldie, Steam Rivals & Midnight Line bosses
        empowerMoves(foe, profile) {
            if (!foe || !profile || foe._bpEmpowered) return false;
            const name = String(foe.name || '');

            if (PHASE2_MOVESETS[name]) {
                foe.phases = PHASE2_MOVESETS[name].map(m => ({ ...m }));
                foe._bpEmpowered = true;
                if (typeof G !== 'undefined' && typeof G.syncEnemyIntent === 'function') {
                    G.syncEnemyIntent();
                }
                return true;
            }

            if (profile.id !== 'crowned_leviathan' || !Array.isArray(foe.phases)) {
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

            // Empower bespoke Phase II movesets cleanly (Goldie, Steam Rivals & Midnight Line bosses)
            this.empowerMoves(target, profile);

            // Apply bespoke arena aura + live Phase II sprite transformation + persistent badge
            this.applyArenaAura(profile);
            this.transformSprite(target, profile, true);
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

            // Leviathan Fang Run Charm: Breaking a Boss into Phase II deals 10 bonus true dmg & grants +1 Energy!
            if (state && Array.isArray(state.charms) && state.charms.includes('phase_breaker') && !target._phaseBreakerFired) {
                target._phaseBreakerFired = true;
                target.hp = Math.max(1, target.hp - 10);
                state.energy = (state.energy || 0) + 1;
                if (typeof G !== 'undefined') {
                    G.pulseRunCharm?.('phase_breaker');
                    G.addLog('🦷 Leviathan Fang: Phase II break deals 10 bonus damage & +1 Energy!', 'dmg');
                    G.spawnFloatingText?.('enemy-box', '🦷 −10 FANG BREAK', 'ft-damage');
                    G.spawnFloatingText?.('hero-box', '🦷 +1 ENERGY', 'ft-heal');
                    G.refreshVitals?.();
                    G.updateFightUI?.();
                }
            }

            // Loop III+ Cursed Porcelain modifier: Boss Phase II gains +1 extra STR!
            const lp = typeof TacticsHUD !== 'undefined' ? TacticsHUD.loopProfile?.(state?.endlessLoop) : null;
            if (lp && lp.bossP2Str && target?.buffs) {
                target.buffs.str = (target.buffs.str || 0) + lp.bossP2Str;
                if (typeof G !== 'undefined') G.addLog(`${lp.icon} ${lp.name}: Phase II Boss gained +${lp.bossP2Str} extra STR!`, 'dmg');
            }

            // Living squad companion reacts to the Boss Phase II awakening right after cut-in!
            if (state && Array.isArray(state.companions) && typeof TacticsHUD !== 'undefined' && !isReducedMotion()) {
                const living = state.companions.filter(c => !(typeof PartySurvival !== 'undefined' && PartySurvival.isKo?.(c.id)));
                if (living.length) {
                    const speaker = living[Math.floor(Math.random() * living.length)];
                    setTimeout(() => {
                        if (state.screen === 'fight' && !state._finished && state.enemy?.hp > 0) {
                            TacticsHUD.allyBanter?.(speaker, 'phase2');
                        }
                    }, 2250);
                }
            }

            return profile;
        },

        // Cleanly remove all Phase II classes, overlays, timers, and badges
        clear() {
            this.clearAwakening();
            if (this._morphTimer) {
                clearTimeout(this._morphTimer);
                this._morphTimer = 0;
            }
            const arena = getArena();
            if (arena) {
                for (const cls of ARENA_CLASSES) {
                    arena.classList.remove(cls);
                }
                arena.style.removeProperty('--bp-ink');
                arena.style.removeProperty('--bp-ink2');
            }
            const sprite = document.getElementById('enemy-fight-sprite');
            if (sprite) {
                sprite.classList.remove('bp-transformed', 'bp-morphing', 'bp-od-forge', 'bp-od-astral', 'bp-od-venom', 'bp-od-jester');
                sprite.style.removeProperty('--bp-ink');
                sprite.style.removeProperty('--bp-ink2');
                delete sprite.dataset.bpForm;
            }
            const wrap = document.getElementById('enemy-sprite-wrap');
            if (wrap) {
                wrap.classList.remove('bp-wrap-transformed');
                wrap.style.removeProperty('--bp-scale');
                wrap.querySelectorAll('.bp-morph-burst').forEach(n => n.remove());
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

            if (!foe._bpEmpowered) {
                this.empowerMoves(foe, profile);
            }

            this.applyArenaAura(profile);
            this.transformSprite(foe, profile, false);
            this.mountBadge(profile);
            return true;
        }
    };

    window.BossPhases = BossPhases;
})();
