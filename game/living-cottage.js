/* Wave CXCVIII — Living Starting Cottage Ambient Hearth, Portal Aura & Dust Motes */
(() => {
    'use strict';

    const MOTE_COUNT = 24;

    const LivingCottage = {
        _enabled: true,
        _raf: 0,
        _lastDraw: 0,
        _observer: null,
        _motes: [],
        _canvas: null,
        _ctx: null,
        _w: 0,
        _h: 0,
        stats: {
            pulses: 0,
            motes: MOTE_COUNT
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('lc-atmosphere');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (!this._enabled) this._stopLoop();
            else this._syncLoop();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _isHouseVisible() {
            const screen = document.getElementById('s-house');
            return !!(screen && screen.classList.contains('active'));
        },

        _seedMotes() {
            this._motes = [];
            for (let i = 0; i < MOTE_COUNT; i++) {
                const isPortal = i % 4 === 0;
                this._motes.push({
                    x: Math.random(),
                    y: Math.random(),
                    r: 1.2 + Math.random() * 2.2,
                    vx: (Math.random() - 0.5) * 0.008,
                    vy: -0.006 - Math.random() * 0.014,
                    alpha: 0.25 + Math.random() * 0.55,
                    phase: Math.random() * Math.PI * 2,
                    portal: isPortal
                });
            }
        },

        _resizeCanvas() {
            const cv = this._canvas;
            const host = document.getElementById('house-scene');
            if (!cv || !host) return;
            const rect = host.getBoundingClientRect();
            const w = Math.max(320, Math.round(rect.width || 800));
            const h = Math.max(240, Math.round(rect.height || 520));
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
            const scene = document.getElementById('house-scene');
            if (!scene) return null;

            let layer = document.getElementById('lc-atmosphere');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'lc-atmosphere';
                layer.className = 'lc-atmosphere';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="lc-hearth-glow"></div>' +
                    '<div class="lc-portal-aura"></div>' +
                    '<div class="lc-study-lamp"></div>' +
                    '<div class="lc-vignette"></div>' +
                    '<canvas id="lc-canvas" class="lc-canvas"></canvas>';
                // Insert right behind player/hud layers so zero UI overlap
                const player = document.getElementById('hs-player-shadow') || scene.firstChild;
                if (player) scene.insertBefore(layer, player);
                else scene.appendChild(layer);
            }

            layer.classList.toggle('is-off', !this._enabled);
            this._canvas = document.getElementById('lc-canvas');
            if (!this._motes.length) this._seedMotes();
            this._resizeCanvas();
            this._drawStaticFrame();
            this._syncLoop();
            return layer;
        },

        _drawFrame(t) {
            const ctx = this._ctx;
            if (!ctx || !this._w || !this._h) return;
            ctx.clearRect(0, 0, this._w, this._h);
            for (const m of this._motes) {
                const px = m.x * this._w;
                const py = m.y * this._h;
                const pulse = 0.65 + 0.35 * Math.sin(t * 0.0018 + m.phase);
                const a = m.alpha * pulse;
                ctx.beginPath();
                ctx.arc(px, py, m.r, 0, Math.PI * 2);
                ctx.fillStyle = m.portal
                    ? `rgba(116, 236, 255, ${(a * 0.9).toFixed(3)})`
                    : `rgba(255, 224, 152, ${(a * 0.85).toFixed(3)})`;
                ctx.fill();
            }
        },

        _drawStaticFrame() {
            this._drawFrame(1200);
        },

        _tick(ts) {
            this._raf = 0;
            if (!this._enabled || this.reducedMotion() || !this._isHouseVisible()) return;
            const now = ts || performance.now();
            if (now - this._lastDraw >= 33) {
                const dt = Math.min(0.06, this._lastDraw ? (now - this._lastDraw) / 1000 : 0.033);
                const step = dt * 60;
                this._lastDraw = now;
                for (const m of this._motes) {
                    m.x += m.vx * 0.16 * step;
                    m.y += m.vy * 0.16 * step;
                    if (m.y < -0.04) {
                        m.y = 1.04;
                        m.x = Math.random();
                    }
                    if (m.x < -0.04) m.x = 1.04;
                    if (m.x > 1.04) m.x = -0.04;
                }
                this._drawFrame(now);
            }
            this._raf = requestAnimationFrame((next) => this._tick(next));
        },

        _syncLoop() {
            if (this._enabled && !this.reducedMotion() && this._isHouseVisible()) {
                if (!this._raf) {
                    this._raf = requestAnimationFrame((ts) => this._tick(ts));
                }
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

        pulsePortal() {
            this.stats.pulses++;
            const layer = this.ensureLayer();
            const aura = layer?.querySelector('.lc-portal-aura');
            if (!aura) return false;
            aura.classList.remove('is-pulsing');
            void aura.offsetWidth;
            aura.classList.add('is-pulsing');
            setTimeout(() => aura.classList.remove('is-pulsing'), 780);
            return true;
        },

        apply() {
            return this.ensureLayer();
        },

        boot() {
            this.ensureLayer();
            const screen = document.getElementById('s-house');
            if (screen && !this._observer) {
                this._observer = new MutationObserver(() => {
                    this.ensureLayer();
                });
                this._observer.observe(screen, { attributes: true, attributeFilter: ['class'] });
            }
            window.addEventListener('resize', () => {
                if (this._isHouseVisible()) this._resizeCanvas();
            }, { passive: true });
        }
    };

    window.LivingCottage = LivingCottage;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => LivingCottage.boot(), { once: true });
    } else {
        LivingCottage.boot();
    }
})();
