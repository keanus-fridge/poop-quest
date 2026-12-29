/* Wave CCXXIII — Multi-Plane Parallax 3D Atmospheric Weather, Lightning & Volumetric Fog Engine */
(() => {
    'use strict';

    const PRESETS = {
        sakura_storm: { label: 'Sakura Storm', colorA: '255, 174, 210', colorB: '255, 224, 152', vx: -0.9, vy: 0.55, streak: false },
        cathedral_ash: { label: 'Cathedral Ash', colorA: '246, 212, 134', colorB: '176, 194, 232', vx: 0.25, vy: -0.35, streak: false },
        sewer_squall: { label: 'Sewer Squall', colorA: '112, 218, 246', colorB: '148, 244, 206', vx: -0.45, vy: 2.3, streak: true },
        abyssal_embers: { label: 'Abyssal Embers', colorA: '255, 118, 64', colorB: '255, 214, 112', vx: 0.35, vy: -1.15, streak: false },
        astral_snow: { label: 'Astral Snow', colorA: '188, 232, 255', colorB: '216, 182, 255', vx: 0.15, vy: 0.42, streak: false }
    };

    const PARTICLE_COUNT = 36;

    const BattlefieldWeather3D = {
        PRESETS,
        _enabled: true,
        _preset: 'sakura_storm',
        _raf: 0,
        _lastDraw: 0,
        _observer: null,
        _canvas: null,
        _ctx: null,
        _w: 0,
        _h: 0,
        _mx: 0,
        _particles: [],
        stats: {
            switches: 0,
            flashes: 0,
            preset: 'sakura_storm'
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('bw3-weather-layer');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (!this._enabled) this._stopLoop();
            else this._syncLoop();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _isFightVisible() {
            const el = document.getElementById('s-fight');
            return !!(el && el.classList.contains('active'));
        },

        _seedParticles() {
            this._particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const plane = i % 3;
                const depth = plane === 0 ? 0.45 : plane === 1 ? 0.9 : 1.55;
                this._particles.push({
                    x: Math.random(),
                    y: Math.random(),
                    plane,
                    depth,
                    r: plane === 0 ? (1.0 + Math.random() * 1.0) : plane === 1 ? (1.8 + Math.random() * 1.4) : (3.2 + Math.random() * 2.2),
                    alpha: plane === 0 ? 0.25 : plane === 1 ? 0.48 : 0.34,
                    phase: Math.random() * Math.PI * 2,
                    alt: i % 2 === 0
                });
            }
        },

        detectBiome() {
            const txt = String(document.getElementById('battle-biome')?.textContent || '').toLowerCase();
            if (txt.includes('koi') || txt.includes('garden') || txt.includes('moon') || txt.includes('sakura')) return 'sakura_storm';
            if (txt.includes('catacomb') || txt.includes('abyss') || txt.includes('clog')) return 'abyssal_embers';
            if (txt.includes('sewer') || txt.includes('drain') || txt.includes('sump') || txt.includes('belfry')) return 'sewer_squall';
            if (txt.includes('astral') || txt.includes('rift') || txt.includes('void')) return 'astral_snow';
            return 'cathedral_ash';
        },

        setPreset(key) {
            if (!PRESETS[key]) return this._preset;
            this._preset = key;
            this.stats.preset = key;
            this.stats.switches++;
            this.ensureLayer();
            this._drawFrame(1200);
            return this._preset;
        },

        triggerLightning() {
            this.stats.flashes++;
            const layer = this.ensureLayer();
            const flash = layer?.querySelector('.bw3-lightning');
            if (!flash || this.reducedMotion()) return true;
            flash.classList.remove('is-flash');
            void flash.offsetWidth;
            flash.classList.add('is-flash');
            setTimeout(() => flash.classList.remove('is-flash'), 420);
            return true;
        },

        _resize() {
            const cv = this._canvas;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!cv || !arena) return;
            const rect = arena.getBoundingClientRect();
            const w = Math.max(320, Math.round(rect.width || 1200));
            const h = Math.max(180, Math.round(rect.height || 300));
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            if (this._w !== w || this._h !== h || cv.width !== Math.round(w * dpr)) {
                this._w = w;
                this._h = h;
                cv.width = Math.round(w * dpr);
                cv.height = Math.round(h * dpr);
                cv.style.width = w + 'px';
                cv.style.height = h + 'px';
                const ctx = cv.getContext('2d');
                if (ctx) {
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    this._ctx = ctx;
                }
            }
        },

        ensureLayer() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            let layer = document.getElementById('bw3-weather-layer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'bw3-weather-layer';
                layer.className = 'bw3-weather-layer';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="bw3-lightning"></div>' +
                    '<canvas id="bw3-canvas" class="bw3-canvas"></canvas>';
                arena.appendChild(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            this._canvas = document.getElementById('bw3-canvas');
            if (!this._particles.length) this._seedParticles();
            this._resize();
            this._drawFrame(1200);
            this._syncLoop();
            return layer;
        },

        _drawFrame(ts) {
            const ctx = this._ctx;
            if (!ctx || !this._w || !this._h) return;
            const cfg = PRESETS[this._preset] || PRESETS.sakura_storm;
            ctx.clearRect(0, 0, this._w, this._h);

            for (const p of this._particles) {
                const px = ((p.x + this._mx * 0.015 * p.depth) % 1 + 1) % 1 * this._w;
                const py = p.y * this._h;
                const pulse = 0.72 + 0.28 * Math.sin(ts * 0.002 + p.phase);
                const col = p.alt ? cfg.colorA : cfg.colorB;
                const a = (p.alpha * pulse).toFixed(3);

                if (cfg.streak) {
                    ctx.strokeStyle = `rgba(${col}, ${a})`;
                    ctx.lineWidth = Math.max(1, p.r * 0.5);
                    ctx.beginPath();
                    ctx.moveTo(px, py);
                    ctx.lineTo(px + cfg.vx * 6 * p.depth, py + cfg.vy * 6 * p.depth);
                    ctx.stroke();
                } else {
                    ctx.fillStyle = `rgba(${col}, ${a})`;
                    ctx.beginPath();
                    ctx.arc(px, py, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        },

        _tick(ts) {
            this._raf = 0;
            if (!this._enabled || this.reducedMotion() || !this._isFightVisible()) return;
            if (window.PerfTurbo?.isTurboActive?.()) return;
            const now = ts || performance.now();
            if (now - this._lastDraw >= 33) {
                const dt = Math.min(0.06, this._lastDraw ? (now - this._lastDraw) / 1000 : 0.033);
                const step = dt * 60;
                this._lastDraw = now;
                const cfg = PRESETS[this._preset] || PRESETS.sakura_storm;
                for (const p of this._particles) {
                    p.x += (cfg.vx * 0.0018) * p.depth * step;
                    p.y += (cfg.vy * 0.0032) * p.depth * step;
                    if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
                    if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
                    if (p.x > 1.05) { p.x = -0.05; p.y = Math.random(); }
                    if (p.x < -0.05) { p.x = 1.05; p.y = Math.random(); }
                }
                this._drawFrame(now);
            }
            this._raf = requestAnimationFrame((next) => this._tick(next));
        },

        _syncLoop() {
            if (this._enabled && !this.reducedMotion() && this._isFightVisible() && !window.PerfTurbo?.isTurboActive?.()) {
                if (!this._raf) this._raf = requestAnimationFrame((ts) => this._tick(ts));
            } else {
                this._stopLoop();
            }
        },

        _stopLoop() {
            if (this._raf) {
                cancelAnimationFrame(this._raf);
                this._raf = 0;
            }
        },

        boot() {
            this._preset = this.detectBiome();
            this.stats.preset = this._preset;
            this.ensureLayer();

            const fight = document.getElementById('s-fight');
            if (fight && !this._observer) {
                this._observer = new MutationObserver(() => {
                    this._preset = this.detectBiome();
                    this.stats.preset = this._preset;
                    this.ensureLayer();
                });
                this._observer.observe(fight, { attributes: true, attributeFilter: ['class'] });
            }
            window.addEventListener('mousemove', (e) => {
                this._mx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
            }, { passive: true });
            window.addEventListener('resize', () => {
                if (this._isFightVisible()) this._resize();
            }, { passive: true });
        }
    };

    window.BattlefieldWeather3D = BattlefieldWeather3D;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BattlefieldWeather3D.boot(), { once: true });
    } else {
        BattlefieldWeather3D.boot();
    }
})();
