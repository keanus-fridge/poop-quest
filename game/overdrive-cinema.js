// Full-Screen Widescreen Overdrive Cinema v2 for Limit Breaks, Summons & Crown Fusions!
// Renders 2.35:1 golden/elemental letterbox bars, 6 distinct custom sacred mandalas,
// anime radial speed-lines, converging energy streams, live hit counter HUD, and
// dramatic full-screen white-gold impact bursts without altering combat rules.
const OverdriveCinema = {
    active: new Map(),
    stats: { mounted: 0, bursts: 0 },

    mount(container, { label = 'LIMIT BREAK', sub = 'OVERDRIVE', color = '#ffd874', color2 = null, kind = 'limit' } = {}) {
        if (!container || (typeof Director !== 'undefined' && Director.reduced())) return null;
        this.clear(container);

        const layer = document.createElement('div');
        layer.className = 'oc-layer';
        layer.dataset.kind = kind;
        layer.setAttribute('aria-hidden', 'true');
        layer.style.setProperty('--oc-ink', color);
        layer.innerHTML = `<canvas class="oc-canvas"></canvas>` +
            `<div class="oc-bar oc-bar-top"><i></i><span>${label}</span><i></i></div>` +
            `<div class="oc-bar oc-bar-bot"><i></i><span>${sub}</span><i></i></div>` +
            `<div class="oc-counter"><b>1 HIT!</b><small>OVERDRIVE</small></div>`;
        container.append(layer);

        // Smooth widescreen bar sweep-in
        layer.querySelector('.oc-bar-top').animate([
            { transform: 'translateY(-100%)' }, { transform: 'translateY(0)' }
        ], { duration: 420, easing: 'cubic-bezier(.16,.88,.24,1)', fill: 'forwards' });
        layer.querySelector('.oc-bar-bot').animate([
            { transform: 'translateY(100%)' }, { transform: 'translateY(0)' }
        ], { duration: 420, easing: 'cubic-bezier(.16,.88,.24,1)', fill: 'forwards' });

        const canvas = layer.querySelector('.oc-canvas');
        const counter = layer.querySelector('.oc-counter');
        const state = {
            layer, canvas, counter, raf: 0, start: performance.now(),
            color, color2: color2 || color, kind, bursts: [], hitCount: 0, flashUntil: 0
        };
        const seeds = Array.from({ length: 64 }, (_, i) => ({
            a: (i / 64) * Math.PI * 2 + (i % 7) * 0.17,
            r: 0.15 + ((i * 37) % 100) / 100,
            s: 0.4 + ((i * 53) % 100) / 100,
            d: ((i * 23) % 100) / 100
        }));

        const drawMandala = (ctx, cx, cy, mr, t, sc, ramp) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.46 * ramp;
            ctx.lineWidth = 3 * sc;

            // Outer celestial rings
            ctx.save();
            ctx.rotate(t * 0.42);
            ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([18 * sc, 10 * sc]);
            ctx.beginPath(); ctx.arc(0, 0, mr * 1.26, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            // Counter-rotating inner archetype geometry
            ctx.save();
            ctx.rotate(-t * 0.62);
            ctx.strokeStyle = state.color2;
            ctx.lineWidth = 2.4 * sc;
            if (kind === 'dragon') {
                // Porcelain Tide Crest: concentric wave-arcs & water spirals
                for (let k = 0; k < 6; k++) {
                    const a = (k / 6) * Math.PI * 2;
                    ctx.beginPath();
                    ctx.arc(Math.cos(a) * mr * 0.44, Math.sin(a) * mr * 0.44, mr * 0.48, a - 0.9, a + 1.1);
                    ctx.stroke();
                }
            } else if (kind === 'phoenix') {
                // Solar Cinderwing Flare: 12-ray blazing sunburst
                ctx.beginPath();
                for (let k = 0; k < 24; k++) {
                    const a = (k / 24) * Math.PI * 2;
                    const rad = k % 2 === 0 ? mr * 1.14 : mr * 0.62;
                    if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
                    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
                }
                ctx.closePath(); ctx.stroke();
            } else if (kind === 'crown') {
                // Sovereign Crown Constellation: interlocking octagram + 12 star nodes
                for (let sq = 0; sq < 2; sq++) {
                    ctx.save(); ctx.rotate(sq * Math.PI / 4);
                    const s = mr * 0.72;
                    ctx.strokeRect(-s, -s, s * 2, s * 2);
                    ctx.restore();
                }
                for (let k = 0; k < 12; k++) {
                    const a = (k / 12) * Math.PI * 2;
                    ctx.fillStyle = k % 2 ? color : state.color2;
                    ctx.beginPath(); ctx.arc(Math.cos(a) * mr * 1.12, Math.sin(a) * mr * 1.12, 4.2 * sc, 0, Math.PI * 2); ctx.fill();
                }
            } else if (kind === 'hex') {
                // Imperial Seal Hexagon
                ctx.beginPath();
                for (let k = 0; k <= 6; k++) {
                    const a = (k / 6) * Math.PI * 2;
                    if (k === 0) ctx.moveTo(Math.cos(a) * mr, Math.sin(a) * mr);
                    else ctx.lineTo(Math.cos(a) * mr, Math.sin(a) * mr);
                }
                ctx.stroke();
                ctx.beginPath();
                for (let k = 0; k <= 6; k++) {
                    const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
                    if (k === 0) ctx.moveTo(Math.cos(a) * mr * 0.72, Math.sin(a) * mr * 0.72);
                    else ctx.lineTo(Math.cos(a) * mr * 0.72, Math.sin(a) * mr * 0.72);
                }
                ctx.stroke();
            } else {
                // Limit / Duo / Revive: Sacred 8-Point Astrolabe & Hexagram Star
                for (let tri = 0; tri < 2; tri++) {
                    ctx.beginPath();
                    for (let v = 0; v < 4; v++) {
                        const a = (v * Math.PI * 2) / 3 + (tri ? Math.PI / 3 : 0);
                        const px = Math.cos(a) * mr * 0.98, py = Math.sin(a) * mr * 0.98;
                        if (v === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                    }
                    ctx.stroke();
                }
                ctx.beginPath(); ctx.arc(0, 0, mr * 0.52, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.restore();
            ctx.restore();
        };

        const draw = (now) => {
            if (!layer.isConnected || this.active.get(container) !== state) return;
            state.raf = requestAnimationFrame(draw);
            const t = Math.max(0, (now - state.start) / 1000);
            const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
            const w = Math.max(1, Math.round(container.clientWidth * dpr));
            const h = Math.max(1, Math.round(container.clientHeight * dpr));
            if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            ctx.clearRect(0, 0, w, h);

            const cx = w * 0.5, cy = h * 0.5, sc = Math.min(w / 1440, h / 810);
            const ramp = Math.min(1, t / 0.6);

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';

            // 1. Anime Radial Speed-Lines framing the perimeter (pulsing smoothly!)
            ctx.save();
            const diag = Math.hypot(w, h) * 0.56;
            for (let i = 0; i < 32; i++) {
                const ang = (i / 32) * Math.PI * 2 + Math.sin(t * 1.4 + i) * 0.025;
                const inner = diag * (0.64 + ((i * 29 + Math.floor(t * 24)) % 100) / 520);
                ctx.strokeStyle = i % 3 === 0 ? state.color2 : color;
                ctx.globalAlpha = (0.09 + 0.07 * Math.sin(t * 8 + i)) * ramp;
                ctx.lineWidth = (1.6 + (i % 3) * 1.1) * sc;
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
                ctx.lineTo(cx + Math.cos(ang) * diag * 1.05, cy + Math.sin(ang) * diag * 1.05);
                ctx.stroke();
            }
            ctx.restore();

            // 2. Tailored Rotating Sacred Mandala
            const mr = (190 + Math.sin(t * 2.4) * 15) * sc * ramp;
            drawMandala(ctx, cx, cy, mr, t, sc, ramp);

            // 3. Converging energy ribbons & luminous orbs
            for (const s of seeds) {
                const u = (t * (0.48 + s.s * 0.48) + s.d) % 1;
                const dist = (1 - u) * Math.max(w, h) * 0.56;
                const px = cx + Math.cos(s.a + t * 0.22) * dist;
                const py = cy + Math.sin(s.a + t * 0.22) * dist * 0.72;
                ctx.globalAlpha = Math.sin(u * Math.PI) * 0.72 * ramp;
                ctx.fillStyle = s.s > 0.52 ? color : state.color2;
                ctx.beginPath();
                ctx.arc(px, py, (2.4 + s.r * 5.6) * sc, 0, Math.PI * 2);
                ctx.fill();
            }

            // 4. Dramatic full-screen impact bursts triggered on each Limit/Summon/Crown strike!
            state.bursts = state.bursts.filter(b => (now - b.t0) < b.dur);
            for (const b of state.bursts) {
                const bp = Math.max(0, Math.min(1, (now - b.t0) / b.dur));
                const bx = w * b.rx, by = h * b.ry;
                const br = (65 + bp * (b.big ? 580 : 350)) * sc;
                const bg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
                bg.addColorStop(0, `rgba(255,255,255,${(1 - bp) * (b.big ? 0.94 : 0.72)})`);
                bg.addColorStop(0.42, b.color);
                bg.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.globalAlpha = (1 - bp) * 0.86;
                ctx.fillStyle = bg;
                ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();

                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = (b.big ? 9 : 5.5) * (1 - bp) * sc;
                ctx.beginPath(); ctx.arc(bx, by, br * 0.86, 0, Math.PI * 2); ctx.stroke();

                // Secondary crisp shock ring + star flare rays on big finishers
                if (b.big) {
                    ctx.strokeStyle = b.color;
                    ctx.lineWidth = 4 * (1 - bp) * sc;
                    ctx.beginPath(); ctx.arc(bx, by, br * 1.08, 0, Math.PI * 2); ctx.stroke();
                    for (let ray = 0; ray < 8; ray++) {
                        const ra = (ray / 8) * Math.PI * 2 + bp * 0.35;
                        ctx.beginPath();
                        ctx.moveTo(bx + Math.cos(ra) * br * 0.2, by + Math.sin(ra) * br * 0.2);
                        ctx.lineTo(bx + Math.cos(ra) * br * 1.15, by + Math.sin(ra) * br * 1.15);
                        ctx.stroke();
                    }
                }
            }

            // 5. Crisp 130ms white-gold impact bloom on finishers
            if (now < state.flashUntil) {
                const fp = (state.flashUntil - now) / 130;
                ctx.globalAlpha = fp * 0.36;
                ctx.fillStyle = '#fff9e6';
                ctx.fillRect(0, 0, w, h);
            }

            ctx.restore();
        };

        this.active.set(container, state);
        this.stats.mounted++;
        state.raf = requestAnimationFrame(draw);
        SFX.overdriveSwell?.(kind);
        return state;
    },

    burst(container, color = '#ffe284', big = false, rx = 0.7, ry = 0.5) {
        const state = this.active.get(container);
        if (!state) return;
        this.stats.bursts++;
        state.hitCount++;
        const now = performance.now();
        state.bursts.push({ t0: now, dur: big ? 880 : 500, color, big, rx, ry });
        if (big) state.flashUntil = now + 130;
        if (state.counter) {
            state.counter.classList.add('show');
            state.counter.querySelector('b').textContent = state.hitCount === 1 ? '1 HIT!' : `${state.hitCount} HITS!`;
            state.counter.querySelector('small').textContent = big ? 'FINISHER OVERDRIVE' : 'CHAIN SURGE';
            state.counter.animate([
                { transform: 'skewX(-6deg) scale(1.32)', offset: 0 },
                { transform: 'skewX(-6deg) scale(0.96)', offset: 0.45 },
                { transform: 'skewX(-6deg) scale(1)', offset: 1 }
            ], { duration: 320, easing: 'cubic-bezier(.16,.88,.26,1)' });
        }
    },

    clear(container) {
        if (!container) return;
        const state = this.active.get(container);
        if (state) {
            cancelAnimationFrame(state.raf);
            state.layer?.remove();
            this.active.delete(container);
        }
        container.querySelectorAll('.oc-layer').forEach(n => n.remove());
    }
};
window.OverdriveCinema = OverdriveCinema;
