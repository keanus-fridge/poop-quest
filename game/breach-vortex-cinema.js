/* Wave CCX (210!!) — Living Porcelain Breach Vortex & Descent Atmosphere */
(() => {
    'use strict';

    const MOTE_COUNT = 28;

    const BreachVortexCinema = {
        _enabled: true,
        _raf: 0,
        _observer: null,
        _motes: [],
        _canvas: null,
        _ctx: null,
        _w: 0,
        _h: 0,
        stats: {
            pulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('bvc-vortex-atmo');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (!this._enabled) this._stopLoop();
            else this._syncLoop();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _isVisible() {
            const el = document.getElementById('s-breach');
            return !!(el && el.classList.contains('active'));
        },

        _seedMotes() {
            this._motes = [];
            for (let i = 0; i < MOTE_COUNT; i++) {
                this._motes.push({
                    angle: (Math.PI * 2 * i) / MOTE_COUNT + Math.random() * 0.4,
                    radius: 0.16 + Math.random() * 0.34,
                    speed: 0.002 + Math.random() * 0.004,
                    r: 1.2 + Math.random() * 2.1,
                    alpha: 0.25 + Math.random() * 0.55,
                    cyan: i % 2 === 0
                });
            }
        },

        _resize() {
            const cv = this._canvas;
            const host = document.getElementById('s-breach');
            if (!cv || !host) return;
            const rect = host.getBoundingClientRect();
            const w = Math.max(320, Math.round(rect.width || 1280));
            const h = Math.max(240, Math.round(rect.height || 720));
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
            const host = document.getElementById('s-breach');
            if (!host) return null;

            let layer = document.getElementById('bvc-vortex-atmo');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'bvc-vortex-atmo';
                layer.className = 'bvc-vortex-atmo';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="bvc-vortex-ring"></div>' +
                    '<div class="bvc-vortex-ring-b"></div>' +
                    '<div class="bvc-vignette"></div>' +
                    '<canvas id="bvc-canvas" class="bvc-canvas"></canvas>';
                host.prepend(layer);
            }

            layer.classList.toggle('is-off', !this._enabled);
            this._canvas = document.getElementById('bvc-canvas');
            if (!this._motes.length) this._seedMotes();
            this._resize();
            this._draw(1000);
            this._syncLoop();
            return layer;
        },

        _draw(ts) {
            const ctx = this._ctx;
            if (!ctx || !this._w || !this._h) return;
            ctx.clearRect(0, 0, this._w, this._h);
            const cx = this._w * 0.5;
            const cy = this._h * 0.42;
            const minDim = Math.min(this._w, this._h);

            for (const m of this._motes) {
                const px = cx + Math.cos(m.angle) * m.radius * minDim * 1.15;
                const py = cy + Math.sin(m.angle) * m.radius * minDim * 0.72;
                const pulse = 0.62 + 0.38 * Math.sin(ts * 0.002 + m.angle * 3);
                const a = m.alpha * pulse;
                ctx.beginPath();
                ctx.arc(px, py, m.r, 0, Math.PI * 2);
                ctx.fillStyle = m.cyan
                    ? `rgba(116, 224, 255, ${(a * 0.78).toFixed(3)})`
                    : `rgba(255, 214, 124, ${(a * 0.85).toFixed(3)})`;
                ctx.fill();
            }
        },

        _tick(ts) {
            this._raf = 0;
            if (!this._enabled || this.reducedMotion() || !this._isVisible()) return;
            this._resize();
            for (const m of this._motes) {
                m.angle += m.speed;
            }
            this._draw(ts || 0);
            this._raf = requestAnimationFrame((next) => this._tick(next));
        },

        _syncLoop() {
            if (this._enabled && !this.reducedMotion() && this._isVisible()) {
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

        pulseVortex() {
            this.stats.pulses++;
            const layer = this.ensureLayer();
            const ring = layer?.querySelector('.bvc-vortex-ring');
            if (!ring) return false;
            ring.classList.remove('is-pulsing');
            void ring.offsetWidth;
            ring.classList.add('is-pulsing');
            setTimeout(() => ring.classList.remove('is-pulsing'), 780);
            return true;
        },

        boot() {
            this.ensureLayer();
            const host = document.getElementById('s-breach');
            if (host && !this._observer) {
                this._observer = new MutationObserver(() => this.ensureLayer());
                this._observer.observe(host, { attributes: true, attributeFilter: ['class'] });
            }
            window.addEventListener('resize', () => {
                if (this._isVisible()) this._resize();
            }, { passive: true });
        }
    };

    window.BreachVortexCinema = BreachVortexCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => BreachVortexCinema.boot(), { once: true });
    } else {
        BreachVortexCinema.boot();
    }
})();
