/* Wave CCII — Living Title Poster Atmosphere & Living Gut Passage Corridor */
(() => {
    'use strict';

    const TITLE_MOTES = 26;
    const CORR_MOTES = 24;

    function makeMotes(count, coolRatio) {
        const list = [];
        for (let i = 0; i < count; i++) {
            const cool = (i % coolRatio) === 0;
            list.push({
                x: Math.random(),
                y: Math.random(),
                r: 1.1 + Math.random() * 2.1,
                vx: (Math.random() - 0.5) * 0.008,
                vy: cool ? (0.006 + Math.random() * 0.01) : (-0.006 - Math.random() * 0.012),
                alpha: 0.24 + Math.random() * 0.55,
                phase: Math.random() * Math.PI * 2,
                cool
            });
        }
        return list;
    }

    const TitleCorridorCinema = {
        _enabled: true,
        _raf: 0,
        _lastDraw: 0,
        _cache: {},
        _titleObs: null,
        _corrObs: null,
        _titleMotes: makeMotes(TITLE_MOTES, 5),
        _corrMotes: makeMotes(CORR_MOTES, 3),
        stats: {
            titlePulses: 0,
            corrPulses: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            ['tcc-title-atmo', 'tcc-corr-atmo'].forEach(id => {
                document.getElementById(id)?.classList.toggle('is-off', !this._enabled);
            });
            if (!this._enabled) this._stopLoop();
            else this._syncLoop();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _isActive(id) {
            const el = document.getElementById(id);
            return !!(el && el.classList.contains('active'));
        },

        _sizeCanvas(cv, host) {
            if (!cv || !host) return null;
            const rect = host.getBoundingClientRect();
            const w = Math.max(320, Math.round(rect.width || 1280));
            const h = Math.max(200, Math.round(rect.height || 720));
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            const tw = Math.round(w * dpr);
            const th = Math.round(h * dpr);
            if (cv.width !== tw || cv.height !== th) {
                cv.width = tw;
                cv.height = th;
                cv.style.width = w + 'px';
                cv.style.height = h + 'px';
            }
            const ctx = cv.getContext('2d');
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!ctx) return null;
            const pack = { ctx, w, h, cv };
            this._cache[cv.id] = pack;
            return pack;
        },

        _draw(cv, host, motes, ts, palette, forceSize = false) {
            const pack = (!forceSize && cv && this._cache[cv.id]?.cv === cv)
                ? this._cache[cv.id]
                : this._sizeCanvas(cv, host);
            if (!pack) return;
            const { ctx, w, h } = pack;
            ctx.clearRect(0, 0, w, h);
            for (const m of motes) {
                const px = m.x * w;
                const py = m.y * h;
                const pulse = 0.62 + 0.38 * Math.sin(ts * 0.0018 + m.phase);
                const a = m.alpha * pulse;
                ctx.beginPath();
                ctx.arc(px, py, m.r, 0, Math.PI * 2);
                ctx.fillStyle = m.cool
                    ? `rgba(${palette.cool}, ${(a * 0.72).toFixed(3)})`
                    : `rgba(${palette.warm}, ${(a * 0.88).toFixed(3)})`;
                ctx.fill();
            }
        },

        ensureTitleLayer() {
            const title = document.getElementById('s-title');
            if (!title) return null;
            let layer = document.getElementById('tcc-title-atmo');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'tcc-title-atmo';
                layer.className = 'tcc-title-atmo';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="tcc-title-halo-left"></div>' +
                    '<div class="tcc-title-halo-right"></div>' +
                    '<div class="tcc-title-vignette"></div>' +
                    '<canvas id="tcc-title-canvas" class="tcc-canvas"></canvas>';
                title.prepend(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            this._draw(
                document.getElementById('tcc-title-canvas'),
                title,
                this._titleMotes,
                1000,
                { warm: '255, 214, 128', cool: '132, 224, 255' },
                true
            );
            this._syncLoop();
            return layer;
        },

        ensureCorridorLayer() {
            const vp = document.getElementById('corr-viewport');
            if (!vp) return null;
            let layer = document.getElementById('tcc-corr-atmo');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'tcc-corr-atmo';
                layer.className = 'tcc-corr-atmo';
                layer.setAttribute('aria-hidden', 'true');
                layer.innerHTML =
                    '<div class="tcc-corr-mist"></div>' +
                    '<div class="tcc-corr-vignette"></div>' +
                    '<canvas id="tcc-corr-canvas" class="tcc-canvas"></canvas>';
                vp.appendChild(layer);
            }
            layer.classList.toggle('is-off', !this._enabled);
            this._draw(
                document.getElementById('tcc-corr-canvas'),
                vp,
                this._corrMotes,
                1000,
                { warm: '248, 208, 126', cool: '98, 238, 208' },
                true
            );
            this._syncLoop();
            return layer;
        },

        pulseTitle() {
            this.stats.titlePulses++;
            const layer = this.ensureTitleLayer();
            const halo = layer?.querySelector('.tcc-title-halo-left');
            if (!halo) return false;
            halo.classList.remove('is-pulsing');
            void halo.offsetWidth;
            halo.classList.add('is-pulsing');
            setTimeout(() => halo.classList.remove('is-pulsing'), 760);
            return true;
        },

        pulseCorridor() {
            this.stats.corrPulses++;
            const layer = this.ensureCorridorLayer();
            const mist = layer?.querySelector('.tcc-corr-mist');
            if (!mist) return false;
            mist.classList.remove('is-pulsing');
            void mist.offsetWidth;
            mist.classList.add('is-pulsing');
            setTimeout(() => mist.classList.remove('is-pulsing'), 760);
            return true;
        },

        _step(motes, step = 1) {
            for (const m of motes) {
                m.x += m.vx * 0.16 * step;
                m.y += m.vy * 0.16 * step;
                if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
                if (m.y > 1.04) { m.y = -0.04; m.x = Math.random(); }
                if (m.x < -0.04) m.x = 1.04;
                if (m.x > 1.04) m.x = -0.04;
            }
        },

        _tick(ts) {
            this._raf = 0;
            if (!this._enabled || this.reducedMotion()) return;
            const onTitle = this._isActive('s-title');
            const onCorr = this._isActive('s-corridor') && !window.PerfTurbo?.isTurboActive?.();
            if (!onTitle && !onCorr) return;
            const now = ts || performance.now();
            if (now - this._lastDraw >= 33) {
                const dt = Math.min(0.06, this._lastDraw ? (now - this._lastDraw) / 1000 : 0.033);
                const step = dt * 60;
                this._lastDraw = now;
                if (onTitle) {
                    this._step(this._titleMotes, step);
                    this._draw(
                        document.getElementById('tcc-title-canvas'),
                        document.getElementById('s-title'),
                        this._titleMotes,
                        now,
                        { warm: '255, 214, 128', cool: '132, 224, 255' }
                    );
                }
                if (onCorr) {
                    this._step(this._corrMotes, step);
                    this._draw(
                        document.getElementById('tcc-corr-canvas'),
                        document.getElementById('corr-viewport'),
                        this._corrMotes,
                        now,
                        { warm: '248, 208, 126', cool: '98, 238, 208' }
                    );
                }
            }
            this._raf = requestAnimationFrame((next) => this._tick(next));
        },

        _syncLoop() {
            const active = this._isActive('s-title') || this._isActive('s-corridor');
            if (this._enabled && !this.reducedMotion() && active) {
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
            this.ensureTitleLayer();
            this.ensureCorridorLayer();

            const title = document.getElementById('s-title');
            if (title && !this._titleObs) {
                this._titleObs = new MutationObserver(() => this.ensureTitleLayer());
                this._titleObs.observe(title, { attributes: true, attributeFilter: ['class'] });
            }
            const corr = document.getElementById('s-corridor');
            if (corr && !this._corrObs) {
                this._corrObs = new MutationObserver(() => this.ensureCorridorLayer());
                this._corrObs.observe(corr, { attributes: true, attributeFilter: ['class'] });
            }
            window.addEventListener('resize', () => {
                if (this._isActive('s-title')) this.ensureTitleLayer();
                if (this._isActive('s-corridor')) this.ensureCorridorLayer();
            }, { passive: true });
        }
    };

    window.TitleCorridorCinema = TitleCorridorCinema;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => TitleCorridorCinema.boot(), { once: true });
    } else {
        TitleCorridorCinema.boot();
    }
})();
