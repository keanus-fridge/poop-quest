/* Final Fantasy × Bathroom Attack Choreography — Dark-Anime Hero Dash Afterimages,
 * Floating Skill Callout Banners, Heavy-Attack Arena Micro-Shake & Enemy Danger Reticle! */
(() => {
    'use strict';

    const CALLOUT_QUIPS = {
        'Plunger Comet':       '“Suction of a Thousand Suns!”',
        'Porcelain Bastion':   '“Two-Ply Fortress Protocol!”',
        'Venom Rupture':       '“Toxic Plumbing Detonation!”',
        'Throne Breaker':      '“Crack the Ceramic Crown!”',
        'Colonic Slam':        '“Tectonic Flush Impact!”',
        'Double Flush':        '“Twice the Vortex. Zero Mercy.”',
        'Toxic Miasma':        '“Open the Drain. Clear the Room.”',
        'Stance Waltz':        '“Zen Flow of the Sacred Porcelain.”',
        'Zero-Cost Spark':     '“Static from the Bidet Coil!”',
        'Tag-Team Barrage':    '“Synchronized Bathroom Assault!”',
        'Basic Punch':         '“Raw Veteran Plunger Jab!”',
        'Hot Sauce':           '“Scoville Overdrive Engaged!”',
        'Guard Up':            '“Three-Ply Quilted Bastion Engaged!”',
        'Cold Cut':            '“Sub-Zero Deli Cleaver Slash!”',
        'Overclock':           '“Pocket Watch Overdrive! +2 Energy!”',
        'Precision Cut':       '“Feathered Bolt Locked on Target!”',
        'Grease Bomb':         '“Deep-Fry Fuse Lit — Take Cover!”',
        'Cheese Spread':       '“Molten Cheddar Impact Wave!”',
        'Noodle Whip':         '“Golden Ramen Lash — Snap!”',
        'Pocket Toot':         '“Tactical Cushion Detonation!”',
        'Quackslide':          '“Surfing Duck Steals the Shield!”',
        'Ultimate Centennial Flush': '“Card #100! Full Sewer Convergence!”',
        'Mind Drain Control':        '“Your Minion Works for Me Now!”',
        'Pot of Two-Ply':            '“Draw Two! Never Run Out of Ply!”',
        'Polymerization Flush':      '“Swirl Together! Fusion Summon!”',
        'Sewer Reborn':              '“Rise From the Cistern, Partner!”',
        'Mirror Flush Force':        '“Face-Down Set! Try Swinging Now.”',
        'Bottomless Drain Hole':     '“One Step Closer to the Vortex!”',
        'Solemn Flush Judgment':     '“Counter-Trap Armed! Overruled!”',
        'Millennium Plunger Search': '“Heart of the Porcelain Cards!”',
        'Golden Plunger of Legend':  '“Gilded Suction! Bow to the Crown!”',
        'Metal Claws':               '“Chrome-Plated Ally Fangs Online!”',
        'Porcelain Plate Mail':      '“Glazed Ceramic Vanguard Armor!”',
        'Royal Steam Bathhouse':     '“Field Spell! Steam Sanctuary Active!”',
        'Shadow Drain Realm':        '“Welcome to the Shadow Drain!”',
        'Crown of Thronexis':        '“Seal Awakened! Feel the Flush!”',
        'Left Plunger of Thronexis': '“Left Seal Broken! Suction of Antiquity!”',
        'Right Brush of Thronexis':  '“Right Seal Broken! Bristles of Judgment!”',
        'Left Bidet of Thronexis':   '“Bidet Seal Broken! Sacred Jet Rising!”',
        'Right Pipe of Thronexis':   '“Pipe Seal Broken! The Cistern Trembles!”',
        'Iron Jaw Clamp':            '“Tank locks the brass pipe — crunch!”',
        'Bleach Veil Strike':        '“Nyx slips through bleached shadow!”',
        'Porcelain Ram':             '“Grit charges full ceramic speed!”',
        'Plague Vial Toss':          '“Vex brewed extra-spicy sewer runoff!”',
        'Static Plunge':             '“Volt supercharges the bidet coil!”',
        'Moonblade Crescent':        '“Stray Cat carves the porcelain moon!”',
        'Astral Starfall':           '“Solara calls down the astral bidet comet!”',
        'Three-Ply Rootwall':        '“Bramble raises the three-ply tower shield!”',
        'Bidet Arc Cannon':          '“Volt fires five thousand volts of bidet lightning!”',
        'Sanctified Spin Cycle':     '“Pip scrubs every curse down the drain!”',
        'Gutter Knuckle':            '“Grit swings spiked brass straight from the gutter!”',
        'Plague Flask':              '“Vex uncorks vintage toxic cistern runoff!”'
    };

    const FFAttackChoreo = {
        _hooked: false,
        _hoverBound: false,
        _enabled: true,
        _calloutTimer: 0,
        _allyTimer: 0,
        _stampTimer: 0,
        _chainTimer: 0,
        _turnChain: 0,
        stats: { attacks: 0, guards: 0, callouts: 0, afterimages: 0, slashes: 0, wards: 0, sparks: 0, heavyFlashes: 0, speedlines: 0, assists: 0, enemySlashes: 0, parryBursts: 0, hoverPreviews: 0, finishers: 0, maxChain: 0, heroLunges: 0, heavySlashes: 0 },

        isEnabled() { return !!this._enabled; },
        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        summary() {
            return {
                enabled: this._enabled,
                calloutLive: !!document.querySelector('#s-fight .ffac-callout'),
                slashLive: !!document.querySelector('#enemy-sprite-wrap .ffac-slash-beam'),
                allyFlashLive: !!document.querySelector('#s-fight .ffac-ally-flash'),
                enemySlashLive: !!document.querySelector('#hero-sprite-wrap .ffac-enemy-slash'),
                parryBurstLive: !!document.querySelector('#hero-sprite-wrap .ffac-parry-burst'),
                finisherLive: !!document.querySelector('#s-fight .ffac-finisher-stamp'),
                chainLive: !!document.querySelector('#s-fight .ffac-chain-meter'),
                turnChain: this._turnChain,
                afterimageCount: document.querySelectorAll('#s-fight .ffac-afterimage').length,
                stats: { ...this.stats }
            };
        },

        clear() {
            clearTimeout(this._calloutTimer);
            clearTimeout(this._allyTimer);
            clearTimeout(this._stampTimer);
            clearTimeout(this._chainTimer);
            this.setHoverPreview(null);
            document.querySelectorAll('#s-fight .ffac-callout, #s-fight .ffac-afterimage, #s-fight .ffac-slash-beam, #s-fight .ffac-ward-ring, #s-fight .ffac-spark, #s-fight .ffac-impact-flash, #s-fight .ffac-speedlines, #s-fight .ffac-ally-flash, #s-fight .ffac-enemy-slash, #s-fight .ffac-parry-burst, #s-fight .ffac-finisher-stamp, #s-fight .ffac-chain-meter').forEach(n => n.remove());
        },

        spawnSpeedlines(color = '#ffd874') {
            if (!this._enabled || this.reducedMotion()) return false;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            const sl = document.createElement('span');
            sl.className = 'ffac-speedlines';
            sl.setAttribute('aria-hidden', 'true');
            sl.style.setProperty('--ffac-ink', color);
            arena.appendChild(sl);
            this.stats.speedlines++;
            setTimeout(() => sl.remove(), 230);
            return true;
        },

        spawnHeavyFlash(color = '#ffd874') {
            if (!this._enabled || this.reducedMotion()) return false;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            const fl = document.createElement('span');
            fl.className = 'ffac-impact-flash';
            fl.setAttribute('aria-hidden', 'true');
            fl.style.setProperty('--ffac-ink', color);
            arena.appendChild(fl);
            this.stats.heavyFlashes++;
            setTimeout(() => fl.remove(), 180);
            return true;
        },

        spawnImpactSparks(wrap, color = '#ffd874', count = 6) {
            if (!wrap || this.reducedMotion()) return 0;
            for (let i = 0; i < count; i++) {
                const ang = (Math.PI * 2 * i) / count + 0.25;
                const dist = 48 + (i % 2) * 20;
                const sp = document.createElement('i');
                sp.className = 'ffac-spark';
                sp.setAttribute('aria-hidden', 'true');
                sp.style.setProperty('--ffac-ink', color);
                sp.style.setProperty('--sx', `${Math.round(Math.cos(ang) * dist)}px`);
                sp.style.setProperty('--sy', `${Math.round(Math.sin(ang) * dist)}px`);
                wrap.appendChild(sp);
                this.stats.sparks++;
                setTimeout(() => sp.remove(), 440);
            }
            return count;
        },

        bumpChain() {
            this._turnChain++;
            if (this._turnChain > this.stats.maxChain) this.stats.maxChain = this._turnChain;
            if (this._turnChain < 2) return this._turnChain;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return this._turnChain;
            let el = arena.querySelector('.ffac-chain-meter');
            if (!el) {
                el = document.createElement('div');
                el.className = 'ffac-chain-meter';
                el.setAttribute('aria-live', 'polite');
                arena.appendChild(el);
            }
            const n = this._turnChain;
            this.stats.maxChain = Math.max(this.stats.maxChain || 0, n);
            const rank = n >= 8 ? '👑 GOLDEN JUBILEE CATACLYSM!!' : n >= 7 ? '♾️ INFINITE FLUSH NOVA!!' : n >= 6 ? '👑 SACRED APOCALYPSE!!' : n >= 5 ? 'DIVINE FLUSH OVERDRIVE!!' : n >= 4 ? 'SACRED BARRAGE!' : n === 3 ? 'PLUNGER OVERDRIVE!' : 'WARMING UP';
            el.classList.toggle('is-overdrive', n >= 3);
            el.innerHTML = `<strong>${n} HIT${n >= 4 ? '!!!' : n === 3 ? '!!' : '!'}</strong><small>${rank}</small>`;
            if (n >= 4) {
                this.spawnHeavyFlash('#ffd874');
                this.spawnSpeedlines('#ffd874');
            }
            if (n >= 5) {
                this.spawnImpactSparks(document.getElementById('enemy-sprite-wrap'), '#7cf8ff', 8);
            }
            if (n >= 6) {
                this.spawnImpactSparks(document.getElementById('enemy-sprite-wrap'), '#ffe46b', 10);
            }
            if (n >= 7) {
                this.spawnSpeedlines('#7cf8ff');
                this.spawnImpactSparks(document.getElementById('enemy-sprite-wrap'), '#ffe46b', 12);
            }
            if (n >= 8) {
                this.spawnHeavyFlash('#ffe46b');
                this.spawnSpeedlines('#ff7cf0');
                this.spawnImpactSparks(document.getElementById('enemy-sprite-wrap'), '#ffe46b', 14);
            }
            if (!this.reducedMotion()) {
                el.classList.remove('ffac-chain-pop');
                void el.offsetWidth;
                el.classList.add('ffac-chain-pop');
            }
            clearTimeout(this._chainTimer);
            this._chainTimer = setTimeout(() => el.remove(), 2200);
            return n;
        },

        elementColorFor(card) {
            const nm = String(card?.name || '').toLowerCase();
            if (/venom|poison|toxic|miasma|plague/.test(nm)) return '#78ff92';
            if (/hot|sauce|pyro|ember|chili|flame|inferno/.test(nm)) return '#ff6e3a';
            if (/spark|volt|thunder|static|zap|storm/.test(nm)) return '#7cf0ff';
            if (/seal|thronexis|centennial|golden plunger|solemn/.test(nm)) return '#ffe46b';
            if (/mirror|drain hole|mind drain|shadow|polymerization/.test(nm)) return '#d48eff';
            if (/bathhouse|reborn|pot of two-ply/.test(nm)) return '#7cf8ff';
            if (card?.type === 'block' || /porcelain|bastion|guard|aegis|shield/.test(nm)) return '#9fffe9';
            if (card?.type === 'skill' || card?.type === 'power') return '#c6a2ff';
            return '#ffd874';
        },

        triggerFinisherStamp(label = 'FINISH!!', sub = 'THRONE CLAIMED!', color = '#ffd874') {
            if (!this._enabled) return false;
            const fight = document.getElementById('s-fight');
            if (!fight) return false;
            fight.querySelectorAll('.ffac-finisher-stamp').forEach(n => n.remove());
            const el = document.createElement('div');
            el.className = 'ffac-finisher-stamp';
            el.setAttribute('aria-hidden', 'true');
            el.style.setProperty('--ffac-ink', color);
            el.innerHTML = `<strong>${label}</strong><small>${sub}</small>`;
            fight.appendChild(el);
            this.stats.finishers++;
            clearTimeout(this._stampTimer);
            this._stampTimer = setTimeout(() => el.remove(), 1050);
            return true;
        },

        setHoverPreview(type) {
            const ew = document.getElementById('enemy-sprite-wrap');
            const hw = document.getElementById('hero-sprite-wrap');
            if (ew) ew.classList.toggle('ffac-targeted', type === 'attack');
            if (hw) hw.classList.toggle('ffac-guard-preview', type === 'block' || type === 'skill' || type === 'power');
            if (type) this.stats.hoverPreviews++;
            return true;
        },

        bindCardHover() {
            if (this._hoverBound) return;
            this._hoverBound = true;
            document.addEventListener('pointerover', (e) => {
                const card = e.target?.closest?.('#s-fight #hand-area .card');
                if (!card) return;
                if (card.classList.contains('card-attack')) this.setHoverPreview('attack');
                else if (card.classList.contains('card-block')) this.setHoverPreview('block');
                else if (card.classList.contains('card-skill')) this.setHoverPreview('skill');
                else if (card.classList.contains('card-power')) this.setHoverPreview('power');
            }, { passive: true });
            document.addEventListener('pointerout', (e) => {
                const card = e.target?.closest?.('#s-fight #hand-area .card');
                if (!card) return;
                if (!card.contains(e.relatedTarget)) this.setHoverPreview(null);
            }, { passive: true });
        },

        triggerEnemyStrikeFx(blocked = false) {
            if (!this._enabled) return false;
            const wrap = document.getElementById('hero-sprite-wrap');
            if (!wrap) return false;
            if (!blocked) {
                const ew = document.getElementById('enemy-sprite-wrap');
                const hw = document.getElementById('hero-sprite-wrap');
                if (ew && !this.reducedMotion()) {
                    ew.classList.remove('ffac-enemy-lunge');
                    void ew.offsetWidth;
                    ew.classList.add('ffac-enemy-lunge');
                    setTimeout(() => ew.classList.remove('ffac-enemy-lunge'), 230);
                }
                if (hw && !this.reducedMotion()) {
                    hw.classList.remove('ffac-hero-hit');
                    void hw.offsetWidth;
                    hw.classList.add('ffac-hero-hit');
                    setTimeout(() => hw.classList.remove('ffac-hero-hit'), 190);
                }
                const slash = document.createElement('span');
                slash.className = 'ffac-enemy-slash';
                slash.setAttribute('aria-hidden', 'true');
                wrap.appendChild(slash);
                this.stats.enemySlashes++;
                setTimeout(() => slash.remove(), 420);
            } else {
                const burst = document.createElement('span');
                burst.className = 'ffac-parry-burst';
                burst.setAttribute('aria-hidden', 'true');
                wrap.appendChild(burst);
                this.spawnImpactSparks(wrap, '#9fffe9', 6);
                this.stats.parryBursts++;
                setTimeout(() => burst.remove(), 420);
            }
            return true;
        },

        spawnImpactFx(kind, color = '#ffd874', isHeavy = false) {
            if (kind === 'attack') {
                const wrap = document.getElementById('enemy-sprite-wrap');
                if (wrap && !this.reducedMotion()) {
                    wrap.classList.remove('ffac-enemy-hit');
                    void wrap.offsetWidth;
                    wrap.classList.add('ffac-enemy-hit');
                    setTimeout(() => wrap.classList.remove('ffac-enemy-hit'), 210);
                }
                if (!wrap) return false;
                const beam = document.createElement('span');
                beam.className = 'ffac-slash-beam' + (isHeavy ? ' is-heavy' : '');
                beam.setAttribute('aria-hidden', 'true');
                beam.style.setProperty('--ffac-ink', color);
                wrap.appendChild(beam);
                this.spawnImpactSparks(wrap, color, isHeavy ? 8 : 6);
                this.stats.slashes++;
                if (isHeavy) this.stats.heavySlashes++;
                setTimeout(() => beam.remove(), 420);
                return true;
            }
            if (kind === 'block') {
                const wrap = document.getElementById('hero-sprite-wrap');
                if (!wrap) return false;
                const ring = document.createElement('span');
                ring.className = 'ffac-ward-ring';
                ring.setAttribute('aria-hidden', 'true');
                wrap.appendChild(ring);
                this.spawnImpactSparks(wrap, '#9fffe9', 6);
                this.stats.wards++;
                setTimeout(() => ring.remove(), 420);
                return true;
            }
            return false;
        },

        triggerAllyAssist(ally, shout) {
            if (!this._enabled) return false;
            const resolved = ally || (window.S?.companions || [])[0];
            const arena = document.querySelector('#s-fight .f-arena');
            if (!resolved || !arena) return false;
            arena.querySelectorAll('.ffac-ally-flash').forEach(n => n.remove());
            const box = document.createElement('div');
            box.className = 'ffac-ally-flash';
            box.setAttribute('role', 'status');
            box.innerHTML =
                `<span class="ffac-ally-portrait"><span class="ffac-ally-spr companion-frame-layer companion-frame-${resolved.id || 'cat_basic'}"></span></span>` +
                `<span class="ffac-ally-copy"><strong>${String(resolved.name || 'ALLY').toUpperCase()} · ASSIST</strong><small>${shout || '“SYNCHRONIZED BATHROOM BACKUP!”'}</small></span>`;
            arena.appendChild(box);
            this.stats.assists++;
            clearTimeout(this._allyTimer);
            this._allyTimer = setTimeout(() => box.remove(), 1100);
            return true;
        },

        captionFor(card) {
            if (!card) return '“Sacred Flush Technique!”';
            if (CALLOUT_QUIPS[card.name]) return CALLOUT_QUIPS[card.name];
            if (card.type === 'block') return '“Reinforced Porcelain Guard!”';
            if (card.type === 'skill') return '“Arcane Bathroom Discipline!”';
            if (card.type === 'power') return '“Limit Valve Unlocked!”';
            return '“Strike with Ridiculous Dignity!”';
        },

        spawnAfterimages(color = '#ffd874') {
            if (this.reducedMotion()) return;
            const arena = document.querySelector('#s-fight .f-arena');
            const hs = document.getElementById('hero-fight-sprite');
            if (!arena || !hs) return;
            const ar = arena.getBoundingClientRect();
            const hr = hs.getBoundingClientRect();
            if (hr.width < 10) return;
            const cs = getComputedStyle(hs);
            for (let i = 0; i < 3; i++) {
                const g = document.createElement('i');
                g.className = 'ffac-afterimage';
                g.setAttribute('aria-hidden', 'true');
                g.style.left = `${(hr.left - ar.left) + (i + 1) * 42}px`;
                g.style.top = `${hr.top - ar.top}px`;
                g.style.width = `${hr.width}px`;
                g.style.height = `${hr.height}px`;
                g.style.backgroundImage = cs.backgroundImage;
                g.style.backgroundSize = cs.backgroundSize;
                g.style.backgroundPosition = cs.backgroundPosition;
                g.style.setProperty('--ffac-ink', color);
                g.style.animationDelay = `${i * 45}ms`;
                arena.appendChild(g);
                this.stats.afterimages++;
                setTimeout(() => g.remove(), 460 + i * 50);
            }
        },

        triggerCardFx(card) {
            if (!this._enabled || !card) return false;
            const fight = document.getElementById('s-fight');
            const arena = document.querySelector('#s-fight .f-arena');
            if (!fight || !arena) return false;

            const isAtk = card.type === 'attack';
            const color = this.elementColorFor(card);
            if (isAtk) {
                this.stats.attacks++;
                const isHeavy = (card.val || 0) >= 12 || this._turnChain >= 3;
                const hw = document.getElementById('hero-sprite-wrap');
                if (hw && !this.reducedMotion()) {
                    hw.classList.remove('ffac-hero-lunge');
                    void hw.offsetWidth;
                    hw.classList.add('ffac-hero-lunge');
                    this.stats.heroLunges++;
                    setTimeout(() => hw.classList.remove('ffac-hero-lunge'), 250);
                }
                this.spawnAfterimages(color);
                this.spawnImpactFx('attack', color, isHeavy);
                if ((card.val || 0) >= 8 && !this.reducedMotion()) {
                    arena.classList.remove('ffac-shake');
                    void arena.offsetWidth;
                    arena.classList.add('ffac-shake');
                    setTimeout(() => arena.classList.remove('ffac-shake'), 220);
                }
                if ((card.val || 0) >= 12) {
                    this.spawnHeavyFlash(color);
                    this.spawnSpeedlines(color);
                }
            } else {
                this.stats.guards++;
                if (card.type === 'block') this.spawnImpactFx('block', color);
            }
            this.bumpChain();

            // Floating FF × Bathroom Skill Callout Banner
            arena.querySelectorAll('.ffac-callout').forEach(n => n.remove());
            const call = document.createElement('div');
            call.className = 'ffac-callout';
            call.style.setProperty('--ffac-ink', color);
            call.innerHTML = `<strong>${String(card.name || 'BATTLE ART').toUpperCase()}</strong><small>${this.captionFor(card)}</small>`;
            arena.appendChild(call);
            this.stats.callouts++;
            clearTimeout(this._calloutTimer);
            this._calloutTimer = setTimeout(() => call.remove(), 1150);
            return true;
        },

        syncDangerReticle() {
            const ew = document.getElementById('enemy-sprite-wrap');
            if (!ew) return;
            const txt = document.getElementById('en-intent')?.textContent || '';
            const heavy = /1[2-9]|[2-9]\d|×\s*[234]|FURY|THRONEFALL|BURST/i.test(txt);
            ew.classList.toggle('ffac-danger', heavy);
        },

        installHooks() {
            if (this._hooked || typeof window.G !== 'object' || !window.G) return;
            this._hooked = true;
            this.bindCardHover();
            const origPlay = window.G.playCard;
            if (typeof origPlay === 'function') {
                window.G.playCard = function (instId) {
                    const inst = (window.S?.hand || []).find(c => c.id === instId);
                    const card = inst && typeof cardDataForInstance === 'function' ? cardDataForInstance(inst) : null;
                    const res = origPlay.apply(this, arguments);
                    try {
                        if (card) {
                            FFAttackChoreo.triggerCardFx(card);
                            const comps = Array.isArray(window.S?.companions) ? window.S.companions : [];
                            const sigMatch = comps.find(c => c && (c.sig === card.id || card.companion === c.id))
                                || (/^(cat|croc|moth|fox|owl|frog|rabbit)_/.test(card.id || '') ? comps[0] : null);
                            if (sigMatch) FFAttackChoreo.triggerAllyAssist(sigMatch, `“${card.name || 'ASSIST'}!”`);
                        }
                        if (window.S?.enemy && window.S.enemy.hp <= 0) {
                            if (window.S.enemy.threePhase) {
                                FFAttackChoreo.triggerFinisherStamp('DUEL VICTORY!!', 'SACRED SEWER CONQUERED!', '#ffe46b');
                            } else {
                                FFAttackChoreo.triggerFinisherStamp('FINISH!!', 'PORCELAIN JUSTICE SERVED!', '#ffd874');
                            }
                        } else if (window.S?.enemy?._staggered && !window.S.enemy._ffacBreakStamped) {
                            window.S.enemy._ffacBreakStamped = true;
                            FFAttackChoreo.triggerFinisherStamp('BREAK!!', 'DEFENSES SHATTERED!', '#80f7ff');
                        }
                        FFAttackChoreo.syncDangerReticle();
                    } catch (_) {}
                    return res;
                };
            }
            ['startFight', 'startPlayerTurn'].forEach(fn => {
                const orig = window.G[fn];
                if (typeof orig !== 'function') return;
                window.G[fn] = function (...args) {
                    const res = orig.apply(this, args);
                    try {
                        FFAttackChoreo._turnChain = 0;
                        document.querySelectorAll('#s-fight .ffac-chain-meter').forEach(n => n.remove());
                        FFAttackChoreo.syncDangerReticle();
                    } catch (_) {}
                    return res;
                };
            });
            const origTag = window.G.tagInCompanion;
            if (typeof origTag === 'function') {
                window.G.tagInCompanion = function (...args) {
                    const res = origTag.apply(this, args);
                    try {
                        const active = (window.S?.companions || []).find(c => c && c.id === args[0]) || (window.S?.companions || [])[0];
                        if (active) FFAttackChoreo.triggerAllyAssist(active, '“TAG-IN! MY TURN WITH THE PLUNGER!”');
                    } catch (_) {}
                    return res;
                };
            }
            const origFloat = window.G.spawnFloatingText;
            if (typeof origFloat === 'function') {
                window.G.spawnFloatingText = function (boxId, text, cls, ...rest) {
                    const res = origFloat.call(this, boxId, text, cls, ...rest);
                    try {
                        if (boxId === 'hero-box') {
                            const sTxt = String(text || '');
                            if (cls === 'ft-damage' && sTxt.startsWith('-')) {
                                FFAttackChoreo.triggerEnemyStrikeFx(false);
                            } else if (cls === 'ft-block' && /BLOCKED|ANCHOR/i.test(sTxt)) {
                                FFAttackChoreo.triggerEnemyStrikeFx(true);
                            }
                        }
                    } catch (_) {}
                    return res;
                };
            }
        },

        openOverview() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();
            G.popShow(
                '💥 FF × Bathroom Attack Choreography',
                `<div style="color:#f5f0e6;line-height:1.45;font-size:13px">` +
                `<p><strong>Dark-Anime Afterimage Trails:</strong> Attacks spawn glowing translucent hero dash silhouettes rushing toward the enemy!</p>` +
                `<p><strong>Skill Callout Banners &amp; Quips:</strong> Every card triggers an epic FF skill banner with a silly bathroom caption.</p>` +
                `<p><strong>Heavy Micro-Shake &amp; Danger Reticle:</strong> Big strikes shake the arena briefly, while lethal enemy intents glow crimson.</p>` +
                `<p style="opacity:.8">Attacks: ${s.stats.attacks} · Guards: ${s.stats.guards} · Callouts: ${s.stats.callouts} · Afterimages: ${s.stats.afterimages} · Parries: ${s.stats.parryBursts} · Assists: ${s.stats.assists} · Finishers: ${s.stats.finishers} · Max Chain: ${s.stats.maxChain} · Lunges: ${s.stats.heroLunges}</p>` +
                `</div>`,
                null,
                'Sweet'
            );
            return true;
        },

        boot() {
            const tryHook = () => {
                if (window.G && typeof G.playCard === 'function') {
                    this.installHooks();
                } else {
                    setTimeout(tryHook, 120);
                }
            };
            tryHook();
        }
    };

    window.FFAttackChoreo = FFAttackChoreo;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FFAttackChoreo.boot(), { once: true });
    } else {
        FFAttackChoreo.boot();
    }
})();
