// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXCV)
// ✨ LIVE BIOME AMBIENT PARTICLES, GOD-RAYS & ATMOSPHERIC DEPTH LAYER
// Sub-2ms DPR-capped atmospheric motes auto-matched to every arena biome!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PALETTES = Object.freeze({
        cathedral: { ray: 'rgba(255, 224, 148, .55)', dots: ['#ffe69a', '#ffd278', '#fff8de'] },
        koi:       { ray: 'rgba(130, 232, 255, .48)', dots: ['#ffb6d8', '#ffd8ea', '#8ef0ff'] },
        catacombs: { ray: 'rgba(255, 98, 128, .45)',  dots: ['#ff7894', '#c87eff', '#ffb86e'] },
        sewer:     { ray: 'rgba(116, 240, 158, .42)', dots: ['#7effa8', '#ffe478', '#68d8ff'] },
        astral:    { ray: 'rgba(168, 186, 255, .52)', dots: ['#d8e4ff', '#a8c2ff', '#ffe8a8'] }
    });

    const ArenaAtmosphere = {
        PALETTES,
        enabled: true,
        palette: 'cathedral',
        canvas: null,
        ctx: null,
        rays: null,
        raf: 0,
        _lastDraw: 0,
        _observer: null,
        _resizeBound: false,
        particles: [],
        stats: { frames: 0, activeParticles: 0 },

        _reduced() {
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        detectBiome() {
            const enemyName = (document.getElementById('enemy-name')?.textContent || '').toLowerCase();
            if (/goldie|koi|ninja|lantern/.test(enemyName)) return 'koi';
            if (/emperor clog|lich|catacomb|sump sovereign/.test(enemyName)) return 'catacombs';
            if (/sludge|goblin|troll|sewer|toad/.test(enemyName)) return 'sewer';
            if (/seraph|astral|oracle|star/.test(enemyName)) return 'astral';
            return 'cathedral';
        },

        setPalette(name) {
            if (!PALETTES[name]) return false;
            this.palette = name;
            if (this.rays) this.rays.style.setProperty('--aa-ray', PALETTES[name].ray);
            this._seedParticles();
            return true;
        },

        setEnabled(on) {
            this.enabled = !!on;
            document.documentElement?.classList?.toggle('aa-atmo-off', !this.enabled);
            if (!this.enabled) {
                cancelAnimationFrame(this.raf);
                this.raf = 0;
            } else {
                this.ensureLayer();
            }
            return this.enabled;
        },

        _seedParticles(count = 28) {
            const pal = PALETTES[this.palette] || PALETTES.cathedral;
            this.particles = Array.from({ length: count }, () => ({
                x: Math.random(),
                y: Math.random(),
                r: 1.4 + Math.random() * 2.6,
                vx: (Math.random() - 0.5) * 0.012,
                vy: -0.008 - Math.random() * 0.018,
                alpha: 0.25 + Math.random() * 0.55,
                color: pal.dots[Math.floor(Math.random() * pal.dots.length)]
            }));
            this.stats.activeParticles = this.particles.length;
        },

        _resize() {
            if (!this.canvas) return;
            const rect = this.canvas.parentElement?.getBoundingClientRect();
            if (!rect || rect.width < 10 || rect.height < 10) return;
            const dpr = Math.min(1.5, window.devicePixelRatio || 1);
            const w = Math.round(rect.width * dpr);
            const h = Math.round(rect.height * dpr);
            if (this.canvas.width !== w || this.canvas.height !== h) {
                this.canvas.width = w;
                this.canvas.height = h;
            }
        },

        ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return false;
            this.palette = this.detectBiome();
            const pal = PALETTES[this.palette] || PALETTES.cathedral;

            if (!this.rays || !this.rays.isConnected || this.rays.parentElement !== arena) {
                this.rays?.remove();
                const rays = document.createElement('div');
                rays.className = 'aa-godrays';
                rays.setAttribute('aria-hidden', 'true');
                rays.style.setProperty('--aa-ray', pal.ray);
                arena.insertBefore(rays, arena.firstChild);
                this.rays = rays;
            }

            if (!this.canvas || !this.canvas.isConnected || this.canvas.parentElement !== arena) {
                this.canvas?.remove();
                const c = document.createElement('canvas');
                c.id = 'aa-canvas';
                c.setAttribute('aria-hidden', 'true');
                arena.appendChild(c);
                this.canvas = c;
                this.ctx = c.getContext('2d');
                this._seedParticles(28);
            }

            this._resize();
            this._syncLoop();
            return true;
        },

        _syncLoop() {
            const active = !!document.getElementById('s-fight')?.classList?.contains('active');
            const turbo = !!window.PerfTurbo?.isTurboActive?.();
            if (this.enabled && !this._reduced() && active && !turbo) {
                if (!this.raf) this.raf = requestAnimationFrame((ts) => this._loop(ts));
            } else if (this.raf) {
                cancelAnimationFrame(this.raf);
                this.raf = 0;
            }
        },

        pulseBurst() {
            this.ensureLayer();
            const pal = PALETTES[this.palette] || PALETTES.cathedral;
            for (let i = 0; i < 12; i++) {
                this.particles.push({
                    x: 0.25 + Math.random() * 0.5,
                    y: 0.65 + Math.random() * 0.25,
                    r: 2.2 + Math.random() * 3,
                    vx: (Math.random() - 0.5) * 0.06,
                    vy: -0.04 - Math.random() * 0.06,
                    alpha: 0.9,
                    color: pal.dots[i % pal.dots.length]
                });
            }
            if (this.particles.length > 48) this.particles.splice(0, this.particles.length - 48);
            this.stats.activeParticles = this.particles.length;
            return true;
        },

        _loop(ts) {
            this.raf = 0;
            if (!this.enabled || this._reduced() || !this.canvas || !this.ctx) return;
            if (!document.getElementById('s-fight')?.classList?.contains('active')) return;
            if (window.PerfTurbo?.isTurboActive?.()) return;
            const now = ts || performance.now();
            if (now - this._lastDraw >= 33) {
                const dt = Math.min(0.06, this._lastDraw ? (now - this._lastDraw) / 1000 : 0.033);
                const step = dt * 60;
                this._lastDraw = now;
                const w = this.canvas.width;
                const h = this.canvas.height;
                const ctx = this.ctx;
                ctx.clearRect(0, 0, w, h);
                for (let i = 0; i < this.particles.length; i++) {
                    const p = this.particles[i];
                    p.x += p.vx * step;
                    p.y += p.vy * step;
                    if (p.y < -0.05) { p.y = 1.04; p.x = Math.random(); }
                    if (p.x < -0.05) p.x = 1.04;
                    if (p.x > 1.05) p.x = -0.04;
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
                this.stats.frames++;
            }
            this.raf = requestAnimationFrame((next) => this._loop(next));
        },

        boot() {
            this.ensureLayer();
            const fight = document.getElementById('s-fight');
            if (fight && !this._observer) {
                this._observer = new MutationObserver(() => this.ensureLayer());
                this._observer.observe(fight, { attributes: true, attributeFilter: ['class'] });
            }
            if (!this._resizeBound) {
                this._resizeBound = true;
                window.addEventListener('resize', () => {
                    if (document.getElementById('s-fight')?.classList?.contains('active')) this._resize();
                }, { passive: true });
            }
        }
    };

    window.ArenaAtmosphere = ArenaAtmosphere;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ArenaAtmosphere.boot(), { once: true });
    } else {
        setTimeout(() => ArenaAtmosphere.boot(), 60);
    }
})();
