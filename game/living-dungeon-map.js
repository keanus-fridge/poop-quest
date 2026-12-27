/* Wave CXCIX — Living Gut Dungeon Map Atmosphere, Mist Motes & Boss Crown Elevation */
(() => {
    'use strict';

    const MOTE_COUNT = 28;
    const BOSS_IDS = new Set(['mnode-n6', 'mnode-n9', 'mnode-n10', 'mnode-n14']);
    const BOSS_REGEX = /(boss|emperor|lord|queen|king|clog|sovereign|leviathan|hydra|baron)/i;

    const LivingDungeonMap = {
        _enabled: true,
        _raf: 0,
        _screenObs: null,
        _nodesObs: null,
        _motes: [],
        _canvas: null,
        _ctx: null,
        _w: 0,
        _h: 0,
        stats: {
            decorated: 0,
            pulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const layer = document.getElementById('ldm-atmosphere');
            if (layer) layer.classList.toggle('is-off', !this._enabled);
            if (!this._enabled) this._stopLoop();
            else this._syncLoop();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _isMapVisible() {
            const screen = document.getElementById('s-map');
            return !!(screen && screen.classList.contains('active'));
        },

        _seedMotes() {
            this._motes = [];
            for (let i = 0; i < MOTE_COUNT; i++) {
                const isMist = i % 3 === 0;
                this._motes.push({
                    x: Math.random(),
                    y: Math.random(),
                    r: isMist ? (2.2 + Math.random() * 2.4) : (1.1 + Math.random() * 1.9),
                    vx: (Math.random() - 0.5) * 0.008,
                    vy: isMist ? (0.012 + Math.random() * 0.016) : (-0.004 - Math.random() * 0.009),
                    alpha: 0.22 + Math.random() * 0.55,
                    phase: Math.random() * Math.PI * 2,
                    mist: isMist
                });
            }
        },

        _resizeCanvas() {
            const cv = this._canvas;
            const body = document.querySelector('#s-map .map-body');
            if (!cv || !body) return;
            const rect = body.getBoundingClientRect();
            const w = Math.max(320, Math.round(rect.width || 960));
            const h = Math.max(240, Math.round(rect.height || 460));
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
            const body = document.querySelector('#s-map .map-body');
            if (!body) return null;

            let layer = document.getElementById('ldm-atmosphere');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'ldm-atmosphere';
                layer.className = 'ldm-atmosphere';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="ldm-vignette"></div>' +
                    '<div class="ldm-mist-band"></div>' +
                    '<canvas id="ldm-canvas" class="ldm-canvas"></canvas>';
                body.prepend(layer);
            }

            layer.classList.toggle('is-off', !this._enabled);
            this._canvas = document.getElementById('ldm-canvas');
            if (!this._motes.length) this._seedMotes();
            this._resizeCanvas();
            this._drawFrame(900);
            this._syncLoop();
            return layer;
        },

        decorateNodes() {
            const wrap = document.getElementById('map-nodes');
            if (!wrap) return 0;
            const nodes = wrap.querySelectorAll('.map-node');
            let count = 0;

            nodes.forEach(node => {
                const label = `${node.id || ''} ${node.className || ''} ${node.title || ''} ${node.textContent || ''}`;
                const isBoss = BOSS_IDS.has(node.id) || node.classList.contains('boss') || BOSS_REGEX.test(label);
                const isAvail = node.classList.contains('available');

                node.classList.toggle('ldm-boss-crown', isBoss);
                node.classList.toggle('ldm-avail-beacon', isAvail);
                if (isBoss || isAvail) count++;
            });

            this.stats.decorated = count;
            return count;
        },

        _drawFrame(t) {
            const ctx = this._ctx;
            if (!ctx || !this._w || !this._h) return;
            ctx.clearRect(0, 0, this._w, this._h);
            for (const m of this._motes) {
                const px = m.x * this._w;
                const py = m.y * this._h;
                const pulse = 0.6 + 0.4 * Math.sin(t * 0.0017 + m.phase);
                const a = m.alpha * pulse;
                ctx.beginPath();
                ctx.arc(px, py, m.r, 0, Math.PI * 2);
                ctx.fillStyle = m.mist
                    ? `rgba(128, 224, 255, ${(a * 0.55).toFixed(3)})`
                    : `rgba(255, 218, 134, ${(a * 0.85).toFixed(3)})`;
                ctx.fill();
            }
        },

        _tick(ts) {
            this._raf = 0;
            if (!this._enabled || this.reducedMotion() || !this._isMapVisible()) return;
            this._resizeCanvas();
            for (const m of this._motes) {
                m.x += m.vx * 0.16;
                m.y += m.vy * 0.16;
                if (m.y > 1.05) { m.y = -0.04; m.x = Math.random(); }
                if (m.y < -0.05) { m.y = 1.04; m.x = Math.random(); }
                if (m.x < -0.04) m.x = 1.04;
                if (m.x > 1.04) m.x = -0.04;
            }
            this._drawFrame(ts || 0);
            this._raf = requestAnimationFrame((next) => this._tick(next));
        },

        _syncLoop() {
            if (this._enabled && !this.reducedMotion() && this._isMapVisible()) {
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

        pulseMap() {
            this.stats.pulses++;
            this.ensureLayer();
            this.decorateNodes();
            const band = document.querySelector('#ldm-atmosphere .ldm-mist-band');
            if (band) {
                band.classList.remove('is-pulsing');
                void band.offsetWidth;
                band.classList.add('is-pulsing');
                setTimeout(() => band.classList.remove('is-pulsing'), 780);
            }
            return true;
        },

        boot() {
            this.ensureLayer();
            this.decorateNodes();

            const screen = document.getElementById('s-map');
            if (screen && !this._screenObs) {
                this._screenObs = new MutationObserver(() => {
                    this.ensureLayer();
                    this.decorateNodes();
                });
                this._screenObs.observe(screen, { attributes: true, attributeFilter: ['class'] });
            }

            const nodes = document.getElementById('map-nodes');
            if (nodes && !this._nodesObs) {
                this._nodesObs = new MutationObserver(() => this.decorateNodes());
                this._nodesObs.observe(nodes, { childList: true, subtree: false });
            }

            window.addEventListener('resize', () => {
                if (this._isMapVisible()) this._resizeCanvas();
            }, { passive: true });
        }
    };

    window.LivingDungeonMap = LivingDungeonMap;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => LivingDungeonMap.boot(), { once: true });
    } else {
        LivingDungeonMap.boot();
    }
})();
