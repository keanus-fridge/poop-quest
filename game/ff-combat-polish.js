/* Final Fantasy × Bathroom Dark-Anime Combat Visuals, Cathedral Arena Backdrop Canvas,
 * Porcelain Aegis Shield Dome, Enemy Threat Auras & Epic Diagonal Ultimate Cut-In Banners! */
(() => {
    'use strict';

    const BIOME_THEMES = {
        default:        { top: '#131d2c', bot: '#090d14', ray: 'rgba(255, 216, 128, 0.08)', orb: 'rgba(130, 224, 255, 0.36)', style: 'gears' },
        smallIntestine: { top: '#241828', bot: '#0d0910', ray: 'rgba(255, 168, 128, 0.09)', orb: 'rgba(255, 146, 108, 0.38)', style: 'pipes' },
        largeIntestine: { top: '#10242c', bot: '#071116', ray: 'rgba(104, 232, 218, 0.09)', orb: 'rgba(148, 244, 255, 0.4)',  style: 'bubbles' },
        gurgleworks:    { top: '#261f12', bot: '#0f0c07', ray: 'rgba(255, 206, 98, 0.1)',   orb: 'rgba(255, 198, 92, 0.42)',  style: 'gears' },
        boss:           { top: '#2c0e22', bot: '#0d040c', ray: 'rgba(255, 92, 124, 0.1)',   orb: 'rgba(255, 206, 92, 0.46)',  style: 'vortex' },
        bathhouse:      { top: '#0c2c38', bot: '#06141b', ray: 'rgba(116, 248, 255, 0.13)', orb: 'rgba(148, 252, 255, 0.48)', style: 'bubbles' },
        shadow:         { top: '#1d0b30', bot: '#090312', ray: 'rgba(186, 110, 255, 0.13)', orb: 'rgba(206, 134, 255, 0.48)', style: 'vortex' },
        duelBoss:       { top: '#25102c', bot: '#0b0512', ray: 'rgba(255, 204, 96, 0.12)',  orb: 'rgba(255, 118, 168, 0.46)', style: 'vortex' },
        catacombs:      { top: '#24081e', bot: '#09030d', ray: 'rgba(208, 102, 255, 0.13)', orb: 'rgba(255, 72, 104, 0.48)', style: 'vortex' }
    };

    const EPITHETS = {
        'Cat Ninja':             'Shadow of the Litterbox',
        'Cistern Warden':        'Ancient Turtle of the Brass Tank',
        'The Mega Cat':          'Sovereign Tyrant of the Downstairs Throne',
        'Gut Goblin':            'Scavenger of Spicy Regrets',
        'Tummy Troll':           'Pipe-Swinging Colic Colossus',
        'Cramp Demon':           'Oni of the Midnight Rumblings',
        'Bloat Spirit':          'Phantom of the Gas Main',
        'Pip the Piper':         'Rival Bard of the Spin Cycle',
        'Mireglass Oracle':      'Seer of the Sunken Drain',
        'Sump Leviathan':        'Tidal Beast of the Deep Cistern',
        'Goldie the Unflushable':'Immortal Monarch of the Bowl',
        'Emperor Clog':          'Eternal Sovereign of the Abyss',
        'Cryptic Pipe Lich':     'Necromancer of the Shattered Cistern',
        'Dread Sump Sovereign':  'Three-Headed Warden of the Sump Gate',
        'Hydradrain, Triple-Headed Sewer Dragon': 'Three-Headed Sovereign of the Abyssal Pipe',
        'Arch-Plumber Morvex, Dark Cistern Sorcerer': 'Grand Warlock of the Forbidden Drain',
        'Obelusk, Iron Porcelain Titan': 'Tormentor of the Cast-Iron Main'
    };

    const FFCombatPolish = {
        _hooked: false,
        _enabled: true,
        _canvas: null,
        _ctx: null,
        _cw: 0,
        _ch: 0,
        _cdpr: 1,
        _raf: 0,
        _lastDraw: 0,
        _resizeBound: false,
        _cutinTimer: 0,
        _threatTimer: 0,
        _turnTimer: 0,
        _lastThreatKey: '',
        _orbs: Array.from({ length: 22 }, (_, i) => ({
            x: ((i * 37) % 100) / 100,
            y: ((i * 53) % 100) / 100,
            r: 1.5 + (i % 4) * 1.1,
            s: 0.015 + (i % 5) * 0.008,
            p: i * 1.17
        })),
        stats: { bgFrames: 0, cutins: 0, threats: 0, turnBanners: 0, shieldSyncs: 0, biome: 'default' },

        isEnabled() { return !!this._enabled; },
        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) {
                cancelAnimationFrame(this._raf);
                this._raf = 0;
                this._canvas?.remove();
                this._canvas = null;
                this.clearCutIn();
            } else {
                this.ensureBackdrop();
            }
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        summary() {
            return {
                enabled: this._enabled,
                backdropLive: !!(this._canvas && this._canvas.isConnected),
                shieldActive: !!document.querySelector('#s-fight .ffp-shield-dome.is-on'),
                limitReady: !!document.querySelector('#s-fight .ffp-limit-ready'),
                lowHp: !!document.getElementById('s-fight')?.classList.contains('ffp-low-hp'),
                duoBond: !!document.getElementById('s-fight')?.classList.contains('ffp-duo-bond'),
                epithet: document.getElementById('ffp-foe-epithet')?.textContent || '',
                cutinActive: !!document.querySelector('#s-fight .ffp-cutin'),
                threatLive: !!document.querySelector('#s-fight .ffp-threat-strip'),
                turnRibbonLive: !!document.querySelector('#s-fight .ffp-turn-ribbon'),
                stats: { ...this.stats }
            };
        },

        resolveBiome() {
            const s = window.S || {};
            if (s._activeField === 'bathhouse') return 'bathhouse';
            if (s._activeField === 'shadow') return 'shadow';
            if (s.enemy?.threePhase) return 'duelBoss';
            if (s.enemy?._catacombBoss || document.getElementById('s-fight')?.classList.contains('catacomb-fight')) return 'catacombs';
            if (s.enemy?.isBoss || s._corridorIsBoss) return 'boss';
            const r = s._corridorRegion;
            if (r && BIOME_THEMES[r]) return r;
            return 'default';
        },

        ensureBackdrop() {
            if (!this._enabled) return null;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let cv = document.getElementById('ff-arena-bg-canvas');
            if (!cv) {
                cv = document.createElement('canvas');
                cv.id = 'ff-arena-bg-canvas';
                cv.className = 'ffp-bg-canvas';
                cv.setAttribute('aria-hidden', 'true');
                arena.prepend(cv);
            }
            this._canvas = cv;
            this._sizeCanvas();
            if (!this._resizeBound) {
                this._resizeBound = true;
                window.addEventListener('resize', () => this._sizeCanvas(), { passive: true });
            }
            this.stats.biome = this.resolveBiome();
            this._drawFrame(performance.now());
            if (!this._raf && !this.reducedMotion()) {
                const loop = (now) => {
                    if (!this._enabled || !document.getElementById('s-fight')?.classList.contains('active')) {
                        this._raf = 0;
                        return;
                    }
                    if (now - this._lastDraw >= 33) {
                        this._lastDraw = now;
                        this._drawFrame(now);
                    }
                    this._raf = requestAnimationFrame(loop);
                };
                this._raf = requestAnimationFrame(loop);
            }
            return cv;
        },

        _sizeCanvas() {
            const cv = this._canvas;
            if (!cv || !cv.parentElement) return;
            const arena = cv.parentElement;
            const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            const w = Math.max(320, Math.round((arena.clientWidth || 1200) * dpr));
            const h = Math.max(180, Math.round((arena.clientHeight || 360) * dpr));
            if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
            this._cw = w;
            this._ch = h;
            this._cdpr = dpr;
            this._ctx = cv.getContext('2d');
        },

        _drawFrame(now) {
            const cv = this._canvas;
            if (!cv || !cv.parentElement) return;
            if (!this._ctx || !this._cw || !this._ch) this._sizeCanvas();
            const ctx = this._ctx;
            const w = this._cw, h = this._ch, dpr = this._cdpr;
            if (!ctx) return;

            this.stats.bgFrames++;
            const t = now * 0.001;
            const theme = BIOME_THEMES[this.resolveBiome()] || BIOME_THEMES.default;

            // 1. Cathedral Gradient Depth
            const g = ctx.createLinearGradient(0, 0, 0, h);
            g.addColorStop(0, theme.top);
            g.addColorStop(1, theme.bot);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);

            // 2. Volumetric God-Rays through Sewer Grate Arches
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 4; i++) {
                const rx = w * (0.14 + i * 0.24) + Math.sin(t * 0.35 + i) * 14 * dpr;
                const rg = ctx.createLinearGradient(rx, 0, rx + 50 * dpr, h);
                rg.addColorStop(0, theme.ray);
                rg.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = rg;
                ctx.beginPath();
                ctx.moveTo(rx - 28 * dpr, 0);
                ctx.lineTo(rx + 42 * dpr, 0);
                ctx.lineTo(rx + 125 * dpr, h);
                ctx.lineTo(rx - 6 * dpr, h);
                ctx.closePath();
                ctx.fill();
            }

            // 3. Biome-Tailored Final Fantasy × Bathroom Architecture
            ctx.strokeStyle = theme.orb;
            if (theme.style === 'gears') {
                [[0.16, 0.34, 58, 0.16], [0.84, 0.3, 68, -0.14]].forEach(([px, py, rad, spd]) => {
                    const cx = w * px, cy = h * py, r = rad * dpr;
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.rotate(t * spd);
                    ctx.globalAlpha = 0.24;
                    ctx.lineWidth = 3 * dpr;
                    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
                    ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.stroke();
                    for (let k = 0; k < 10; k++) {
                        const a = (k / 10) * Math.PI * 2;
                        ctx.beginPath();
                        ctx.moveTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
                        ctx.lineTo(Math.cos(a) * r * 1.18, Math.sin(a) * r * 1.18);
                        ctx.stroke();
                    }
                    ctx.restore();
                });
            } else if (theme.style === 'vortex') {
                const cx = w * 0.5, cy = h * 0.42;
                for (let k = 0; k < 3; k++) {
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.rotate(t * (k % 2 ? -0.35 : 0.28) + k);
                    ctx.globalAlpha = 0.22;
                    ctx.lineWidth = 2.4 * dpr;
                    ctx.setLineDash([22 * dpr, 14 * dpr]);
                    ctx.beginPath(); ctx.arc(0, 0, (70 + k * 42) * dpr, 0, Math.PI * 2); ctx.stroke();
                    ctx.restore();
                }
            } else if (theme.style === 'bubbles') {
                ctx.globalAlpha = 0.24;
                for (let k = 0; k < 8; k++) {
                    const bx = w * ((k * 0.13 + 0.08 + Math.sin(t * 0.4 + k) * 0.02));
                    const by = h * (1 - ((t * 0.06 + k * 0.17) % 1));
                    ctx.lineWidth = 1.6 * dpr;
                    ctx.beginPath(); ctx.arc(bx, by, (8 + (k % 3) * 6) * dpr, 0, Math.PI * 2); ctx.stroke();
                }
            }

            // 4. Rising Ambient Embers / Water Motes
            ctx.fillStyle = theme.orb;
            this._orbs.forEach(o => {
                const ox = (o.x + Math.sin(t * 0.5 + o.p) * 0.015) * w;
                const oy = (1 - ((o.y + t * o.s) % 1)) * h;
                ctx.globalAlpha = 0.26 + 0.18 * Math.sin(t * 2 + o.p);
                ctx.beginPath();
                ctx.arc(ox, oy, o.r * dpr, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.restore();

            // 5. Reflective Wet-Tile Floor Horizon Shimmer
            const fg = ctx.createLinearGradient(0, h * 0.78, 0, h);
            fg.addColorStop(0, 'rgba(255, 224, 150, 0)');
            fg.addColorStop(1, 'rgba(255, 224, 150, 0.08)');
            ctx.fillStyle = fg;
            ctx.fillRect(0, h * 0.78, w, h * 0.22);
        },

        syncShieldAndAuras() {
            this.stats.shieldSyncs++;
            const hs = document.getElementById('hero-fight-sprite') || document.getElementById('hero-sprite-wrap');
            if (hs) {
                document.querySelectorAll('#s-fight .ffp-shield-dome').forEach(n => {
                    if (n.parentElement !== hs) n.remove();
                });
                let dome = hs.querySelector('.ffp-shield-dome');
                if (!dome) {
                    dome = document.createElement('i');
                    dome.className = 'ffp-shield-dome';
                    dome.setAttribute('aria-hidden', 'true');
                    hs.appendChild(dome);
                }
                const blk = Number(window.S?.block || window.S?.hero?.block || 0);
                dome.classList.toggle('is-on', blk > 0);
                dome.style.opacity = blk > 0 ? String(Math.min(0.92, 0.34 + blk * 0.04)) : '0';

                let aura = hs.querySelector('.ffp-limit-aura');
                if (!aura) {
                    aura = document.createElement('i');
                    aura.className = 'ffp-limit-aura';
                    aura.setAttribute('aria-hidden', 'true');
                    hs.appendChild(aura);
                }
                const limBtn = document.getElementById('btn-limit');
                const limReady = (Number(window.S?.limit || 0) >= Number(window.S?.limitMax || 3)) || !!(limBtn && !limBtn.disabled && limBtn.offsetParent !== null);
                aura.classList.toggle('is-on', limReady);
                hs.classList.remove('ffp-limit-ready');
            }
            const hWrap = document.getElementById('hero-sprite-wrap');
            if (hWrap) {
                const limBtn2 = document.getElementById('btn-limit');
                const limReady2 = (Number(window.S?.limit || 0) >= Number(window.S?.limitMax || 3)) || !!(limBtn2 && !limBtn2.disabled && limBtn2.offsetParent !== null);
                hWrap.classList.toggle('ffp-limit-ready', limReady2);
                const bristol = Number(window.S?.bristol || 0);
                hWrap.classList.toggle('ffp-stance-zen', bristol >= 3 && bristol <= 4.5);
                hWrap.classList.toggle('ffp-stance-fury', bristol > 5.5);
                hWrap.classList.toggle('ffp-stance-iron', bristol > 0 && bristol < 2.5);
            }
            const ew = document.getElementById('enemy-sprite-wrap');
            if (ew) {
                const en = window.S?.enemy;
                ew.classList.toggle('ffp-enemy-poison', !!(en?.buffs?.poison > 0));
                ew.classList.toggle('ffp-enemy-enraged', !!(en?.phaseTwo || en?.berserked));
                ew.classList.toggle('ffp-enemy-vuln', !!(en?.buffs?.vuln > 0));
                ew.classList.toggle('ffp-enemy-staggered', !!en?._staggered);
                ew.classList.toggle('ffp-enemy-execute', !!(en && en.hp > 0 && en.maxHp > 0 && (en.hp / en.maxHp) <= 0.25));
                if (en?.isBoss && en?.phaseTwo && !en._ffpPhase2Announced) {
                    en._ffpPhase2Announced = true;
                    this.announceEnemyIntent('PHASE II · ' + (en.name || 'BOSS'), 'THE PIPES ARE SCREAMING!');
                }
                this.syncEnemyEpithet(ew, en);
            }
            const fightEl = document.getElementById('s-fight');
            if (fightEl) {
                fightEl.classList.toggle('ffp-boss-stage', !!(window.S?.enemy?.isBoss || window.S?._corridorIsBoss));
                const hp = Number(window.S?.hero?.hp ?? 15);
                const mhp = Math.max(1, Number(window.S?.hero?.maxHp ?? 15));
                fightEl.classList.toggle('ffp-low-hp', hp > 0 && (hp / mhp) <= 0.35);
                fightEl.classList.toggle('ffp-energy-full', Number(window.S?.energy ?? 0) >= 3);
                fightEl.classList.toggle('ffp-duo-bond', (window.S?.companions || []).length >= 2);
            }
            const intentTxt = (document.getElementById('en-intent')?.textContent || '').trim();
            if (intentTxt && /1[4-9]|[2-9]\d|×\s*[234]|FURY|THRONEFALL|BURST|FAULTLINE/i.test(intentTxt)) {
                const key = `${window.S?.turn || 0}:${intentTxt}`;
                if (this._lastThreatKey !== key) {
                    this._lastThreatKey = key;
                    this.announceEnemyIntent(intentTxt, 'BRACE YOUR TWO-PLY!');
                }
            }
        },

        announceEnemyIntent(label, quip = 'BRACE YOUR TWO-PLY!') {
            if (!this._enabled) return false;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            const effQuip = (!quip || quip === 'BRACE YOUR TWO-PLY!') && window.S?.enemy?.threePhase
                ? 'SET A TRAP OR GUARD YOUR ALLIES!'
                : quip;
            this.clearThreat();
            this.stats.threats++;
            const el = document.createElement('div');
            el.className = 'ffp-threat-strip';
            el.setAttribute('role', 'status');
            el.innerHTML = `<span class="ffp-threat-ico" aria-hidden="true">⚠</span><span class="ffp-threat-copy"><strong>${String(label || 'HEAVY ATTACK').slice(0, 34).toUpperCase()}</strong><small>${effQuip}</small></span>`;
            arena.appendChild(el);
            clearTimeout(this._threatTimer);
            this._threatTimer = setTimeout(() => this.clearThreat(), 1650);
            return true;
        },

        clearThreat() {
            clearTimeout(this._threatTimer);
            document.querySelectorAll('#s-fight .ffp-threat-strip').forEach(n => n.remove());
        },

        announceTurnStart(turnNum) {
            if (!this._enabled || !(Number(turnNum) >= 1)) return false;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            this.clearTurnBanner();
            this.stats.turnBanners++;
            const el = document.createElement('div');
            el.className = 'ffp-turn-ribbon';
            el.setAttribute('aria-hidden', 'true');
            const s = window.S || {};
            const phaseLbl = s._duelGauntlet?.active
                ? (s._duelApexMode
                    ? `🔥 APEX GAUNTLET BOUT ${s._duelGauntlet.bout}/${s._duelGauntlet.total}`
                    : `🏆 DUEL GAUNTLET BOUT ${s._duelGauntlet.bout}/${s._duelGauntlet.total}`)
                : s.enemy?.threePhase
                    ? '👑 DUEL DRAW PHASE'
                    : s.enemy?._catacombBoss
                        ? `👑 EMPEROR CLOG · PHASE ${s.enemy._catacombPhase || 1}/3`
                        : document.getElementById('s-fight')?.classList.contains('catacomb-fight')
                            ? `☠️ CATACOMBS STAGE ${s._catacombStage || 1}/3`
                            : 'HERO PHASE';
            const fieldTag = s._activeField === 'bathhouse' ? ' · ♨️ BATHHOUSE'
                : s._activeField === 'shadow' ? ' · 🌑 SHADOW DRAIN' : '';
            const sealTag = (s._duelSeals?.length || 0) >= 3 ? ` · 👑 ${s._duelSeals.length}/5 SEALS` : '';
            const execTag = (s.enemy && s.enemy.hp > 0 && s.enemy.maxHp > 0 && (s.enemy.hp / s.enemy.maxHp) <= 0.25) ? ' · ☠️ EXECUTE WINDOW!' : '';
            el.textContent = `✦ TURN ${turnNum} · ${phaseLbl}${fieldTag}${sealTag}${execTag} ✦`;
            arena.appendChild(el);
            this._turnTimer = setTimeout(() => this.clearTurnBanner(), 950);
            return true;
        },

        clearTurnBanner() {
            clearTimeout(this._turnTimer);
            document.querySelectorAll('#s-fight .ffp-turn-ribbon').forEach(n => n.remove());
        },

        syncEnemyEpithet(ew, en) {
            if (!ew || !en) return '';
            const name = en.name || '';
            const txt = EPITHETS[name] || 'Champion of the Sacred Plumbing';
            let el = document.getElementById('ffp-foe-epithet');
            if (!el) {
                el = document.createElement('span');
                el.id = 'ffp-foe-epithet';
                el.className = 'ffp-foe-epithet';
                ew.appendChild(el);
            }
            if (el.textContent !== txt) el.textContent = txt;
            return txt;
        },

        playCutIn({ title = 'PAW-SLAM OVERDRIVE', sub = 'THE ROYAL PLUNGER DECREES YOUR END!', color = '#ffd874', portrait = null, relic = '🪠' } = {}) {
            if (!this._enabled) return false;
            const fight = document.getElementById('s-fight');
            if (!fight) return false;
            this.clearCutIn();
            this.stats.cutins++;

            const tLow = String(title || '').toLowerCase();
            let art = portrait || 'assets/fight_portrait_hero_fight.png';
            let badge = relic;
            if (!portrait) {
                if (tLow.includes('starfall') || tLow.includes('solara')) { badge = '🌟'; }
                else if (tLow.includes('genesis') || tLow.includes('bramble')) { badge = '🛡️'; }
                else if (tLow.includes('thunder') || tLow.includes('volt')) { badge = '⚡'; }
                else if (tLow.includes('spin') || tLow.includes('pip')) { badge = '🧼'; }
                else if (tLow.includes('demolition') || tLow.includes('tank')) { badge = '🔧'; }
                else if (tLow.includes('shadow') || tLow.includes('nyx')) { badge = '🗡️'; }
                else if (tLow.includes('miasma') || tLow.includes('vex')) { badge = '☣️'; }
                else if (tLow.includes('wrecking') || tLow.includes('grit')) { badge = '🥊'; }
                else if (tLow.includes('thronexis') || tLow.includes('obliterat')) { badge = '👑'; }
                else if (tLow.includes('polymeriz') || tLow.includes('chimera') || tLow.includes('seraph')) { badge = '🌀'; }
                else if (tLow.includes('centennial')) { badge = '💯'; }
            }

            const el = document.createElement('div');
            el.className = 'ffp-cutin';
            el.style.setProperty('--ffp-ink', color);
            el.innerHTML =
                `<div class="ffp-cutin-bg"></div>` +
                `<span class="ffp-cutin-crest" aria-hidden="true">${badge}</span>` +
                `<span class="ffp-cutin-flash" aria-hidden="true"></span>` +
                `<div class="ffp-cutin-portrait" style="background-image:url('${art}')"></div>` +
                `<div class="ffp-cutin-copy"><small>✦ SACRED OVERDRIVE · ${badge} RELIC ✦</small><strong>${title}</strong><em>${sub}</em></div>`;
            fight.appendChild(el);
            clearTimeout(this._cutinTimer);
            this._cutinTimer = setTimeout(() => this.clearCutIn(), 1650);
            return true;
        },

        clearCutIn() {
            clearTimeout(this._cutinTimer);
            document.querySelectorAll('#s-fight .ffp-cutin').forEach(n => n.remove());
        },

        installHooks() {
            if (this._hooked) return;
            this._hooked = true;

            if (typeof window.G === 'object' && window.G) {
                ['startFight', 'startPlayerTurn', 'renderFight', 'updateHP'].forEach(fn => {
                    const orig = window.G[fn];
                    if (typeof orig !== 'function') return;
                    window.G[fn] = function (...args) {
                        const res = orig.apply(this, args);
                        try {
                            FFCombatPolish.ensureBackdrop();
                            FFCombatPolish.syncShieldAndAuras();
                            if (fn === 'startPlayerTurn' && window.S?.screen === 'fight') {
                                FFCombatPolish.announceTurnStart(window.S?.turn || 1);
                            }
                        } catch (_) {}
                        return res;
                    };
                });
            }

            if (typeof window.OverdriveCinema === 'object' && window.OverdriveCinema) {
                const origMount = window.OverdriveCinema.mount;
                if (typeof origMount === 'function') {
                    window.OverdriveCinema.mount = function (container, opts = {}) {
                        const res = origMount.call(this, container, opts);
                        try {
                            FFCombatPolish.playCutIn({
                                title: opts.label || 'LIMIT BREAK',
                                sub: opts.sub || 'PORCELAIN THUNDER DECREES VICTORY!',
                                color: opts.color || '#ffd874'
                            });
                        } catch (_) {}
                        return res;
                    };
                }
                const origClear = window.OverdriveCinema.clear;
                if (typeof origClear === 'function') {
                    window.OverdriveCinema.clear = function (...args) {
                        FFCombatPolish.clearCutIn();
                        return origClear.apply(this, args);
                    };
                }
            }
        },

        openOverview() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const sum = this.summary();
            G.popShow(
                '⚔️ FF × Bathroom Cinema Combat Polish',
                `<div style="color:#f5f0e6;line-height:1.45;font-size:13px">` +
                `<p><strong>Layered Cathedral Arena Canvas:</strong> Volumetric god-rays, biome-reactive brass gears / soap bubbles / boss vortex, rising motes &amp; wet-tile shimmer.</p>` +
                `<p><strong>Character Auras &amp; Shield Dome:</strong> Dynamic Porcelain Aegis hex-barrier scales with your Block; poisoned/enraged enemies glow with toxic &amp; crimson rims.</p>` +
                `<p><strong>Dark-Anime Diagonal Limit Cut-Ins:</strong> Every Limit Break, Companion Ultimate &amp; Summon slashes a gilded portrait banner across the screen.</p>` +
                `<p style="opacity:.8">Biome: <b>${sum.stats.biome}</b> · Frames: ${sum.stats.bgFrames} · Cut-Ins: ${sum.stats.cutins} · Threats: ${sum.stats.threats} · Turn Ribbons: ${sum.stats.turnBanners} · Shield Syncs: ${sum.stats.shieldSyncs}</p>` +
                `</div>`,
                null,
                'Awesome'
            );
            return true;
        },

        boot() {
            const tryHook = () => {
                if (window.G && typeof G.startFight === 'function') {
                    this.installHooks();
                    if (document.getElementById('s-fight')?.classList.contains('active')) {
                        this.ensureBackdrop();
                        this.syncShieldAndAuras();
                    }
                } else {
                    setTimeout(tryHook, 120);
                }
            };
            tryHook();
        }
    };

    window.FFCombatPolish = FFCombatPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FFCombatPolish.boot(), { once: true });
    } else {
        FFCombatPolish.boot();
    }
})();
