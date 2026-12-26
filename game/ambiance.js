// Living Biome Atmosphere & Turn-Start Presentation Engine.
// Purely cosmetic: renders biome-native ambient particles behind fighters/walkers,
// crisp non-blocking turn ribbons, and staggered card-deal motion without altering rules.
const Ambiance = {
    canvas: null,
    raf: 0,
    lastPaint: 0,
    biome: 'intestine',
    target: null,
    particles: [],
    timers: [],
    stats: { frames: 0, turnsShown: 0, dealsAnimated: 0 },

    clear() {
        cancelAnimationFrame(this.raf);
        this.raf = 0;
        this.timers.forEach(clearTimeout);
        this.timers = [];
        this.canvas?.remove();
        this.canvas = null;
        this.target = null;
        document.querySelectorAll('#s-fight .amb-turn, .amb-canvas').forEach(n => n.remove());
    },

    detectBiome(screen) {
        try {
            const fight = document.getElementById('s-fight');
            const corr = document.getElementById('s-corridor');
            const node = screen === 'fight' ? fight : corr;
            const id = S.mapCurrent;
            if ((S._catacombStage || 0) > 0 || id === 'n15') return 'catacombs';
            if (id === 'n14') return 'palace';
            if (id === 'n11') return 'baths';
            if (id === 'n10') return 'hush';
            if (id === 'n9') return 'throne';
            if (id === 'n12' || id === 'n13') return 'train';
            if (screen === 'fight' && id === 'n0') return 'garden';
            if (node?.classList.contains('koi-palace') || S.enemy?.name?.includes('Goldie')) return 'palace';
            if (S.enemy?.rival) return 'baths';
            if (node?.classList.contains('ninth-stall') || S.enemy?.name === 'The Hush') return 'hush';
            if (node?.classList.contains('boss-fight') || S.enemy?.isBoss) return 'throne';
            if (node?.classList.contains('night-line')) return 'train';
            if (screen === 'fight' && S.enemy?.name === 'Cat Ninja') return 'garden';
            if (node?.classList.contains('biome-gurgleworks') || S._corridorRegion === 'gurgleworks') return 'gurgleworks';
            if (node?.classList.contains('biome-large-intestine') || S._corridorRegion === 'largeIntestine') return 'aqueduct';
            return 'intestine';
        } catch {
            return 'intestine';
        }
    },

    biomeColor(biome) {
        return ({
            catacombs: '#ff4868',
            palace: '#ffcf74',
            throne: '#ffb258',
            garden: '#ff9cc6',
            baths: '#7ceeff',
            gurgleworks: '#ff9652',
            hush: '#c29eff',
            aqueduct: '#7ce8ff',
            train: '#98c4ff',
            intestine: '#ffd784'
        })[biome] || '#ffe29a';
    },

    seedParticles(biome) {
        const count = biome === 'train' ? 42 : biome === 'palace' || biome === 'garden' ? 38 : 32;
        const list = [];
        for (let i = 0; i < count; i++) {
            list.push({
                x: Math.random(),
                y: Math.random(),
                size: 0.45 + Math.random() * 0.95,
                speed: 0.45 + Math.random() * 0.9,
                phase: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 3.2,
                kind: i % 3
            });
        }
        return list;
    },

    mount(screen) {
        this.clear();
        if (screen !== 'fight' && screen !== 'corridor') return;
        if (typeof Director !== 'undefined' && Director.reduced()) return;

        const host = screen === 'fight'
            ? document.querySelector('#s-fight .f-arena')
            : document.getElementById('corr-viewport');
        if (!host) return;

        const biome = this.detectBiome(screen);
        this.biome = biome;
        this.target = host;
        this.particles = this.seedParticles(biome);

        const canvas = document.createElement('canvas');
        canvas.className = 'amb-canvas';
        canvas.dataset.biome = biome;
        canvas.setAttribute('aria-hidden', 'true');
        host.prepend(canvas);
        this.canvas = canvas;
        this.lastPaint = 0;

        const draw = (now) => {
            if (!canvas.isConnected || this.canvas !== canvas) return;
            this.raf = requestAnimationFrame(draw);
            if (document.hidden || (typeof Director !== 'undefined' && Director.reduced())) return;
            if (now - this.lastPaint < 32) return; // smooth ~30fps cap, ultra-light CPU
            const dt = Math.min(0.08, this.lastPaint ? (now - this.lastPaint) / 1000 : 0.033);
            this.lastPaint = now;

            const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            const w = Math.max(1, Math.round(host.clientWidth * dpr));
            const h = Math.max(1, Math.round(host.clientHeight * dpr));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            this.render(ctx, w, h, now * 0.001, dt);
            this.stats.frames++;
        };
        this.raf = requestAnimationFrame(draw);
    },

    render(ctx, w, h, t, dt) {
        const biome = this.biome;
        const enraged = biome === 'throne' && document.getElementById('s-fight')?.classList.contains('boss-enraged');
        const eclipse = biome === 'hush' && document.getElementById('s-fight')?.classList.contains('dc-dark');
        ctx.clearRect(0, 0, w, h);

        // Optional subtle drifting volumetric light rays for Throne / Palace / Baths
        if (biome === 'throne' || biome === 'palace') {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let r = 0; r < 3; r++) {
                const rx = w * (0.24 + r * 0.27) + Math.sin(t * 0.35 + r * 2.1) * w * 0.03;
                const grad = ctx.createLinearGradient(rx, 0, rx + w * 0.08, h * 0.85);
                const col = enraged ? 'rgba(255,95,48,' : biome === 'palace' ? 'rgba(255,214,126,' : 'rgba(255,226,148,';
                grad.addColorStop(0, col + (0.045 + 0.02 * Math.sin(t + r)).toFixed(3) + ')');
                grad.addColorStop(1, col + '0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(rx - w * 0.035, 0);
                ctx.lineTo(rx + w * 0.035, 0);
                ctx.lineTo(rx + w * 0.14, h * 0.88);
                ctx.lineTo(rx - w * 0.02, h * 0.88);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }

        // Shimmering water reflection glints along the wet lower floor of Koi Palace
        if (biome === 'palace') {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 24; i++) {
                const gx = ((i * 0.137 + Math.sin(t * 0.4 + i) * 0.02) % 1) * w;
                const gy = h * (0.76 + (i % 7) * 0.028);
                const gw = (12 + (i % 5) * 9) * (w / 1280);
                const alpha = 0.08 + 0.12 * (0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.9));
                ctx.fillStyle = i % 3 === 0 ? `rgba(255,218,128,${alpha.toFixed(3)})` : `rgba(116,245,255,${alpha.toFixed(3)})`;
                ctx.fillRect(gx, gy, gw, Math.max(1.5, h * 0.004));
            }
            ctx.restore();
        }

        // Biome-native living particles
        ctx.save();
        for (const p of this.particles) {
            if (biome === 'garden' || (biome === 'palace' && p.kind === 0)) {
                // Drifting sakura blossom petals
                p.x -= dt * (0.045 + p.speed * 0.035);
                p.y += dt * (0.055 + p.speed * 0.04);
                if (p.x < -0.04) p.x = 1.04;
                if (p.y > 1.05) { p.y = -0.04; p.x = Math.random(); }
                const x = p.x * w, y = p.y * h;
                const rx = (3.4 + p.size * 3.6) * (w / 1280);
                const ry = rx * 0.52;
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(t * p.spin + p.phase);
                ctx.fillStyle = p.kind === 2 ? 'rgba(255,244,248,0.68)' : 'rgba(255,168,206,0.72)';
                ctx.beginPath();
                ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            } else if (biome === 'baths') {
                // Rising warm bath steam wisps & iridescent soap bubbles
                p.y -= dt * (0.04 + p.speed * 0.045);
                p.x += Math.sin(t * 1.1 + p.phase) * dt * 0.018;
                if (p.y < -0.06) { p.y = 1.06; p.x = Math.random(); }
                const x = p.x * w, y = p.y * h;
                if (p.kind === 0) {
                    const rad = (14 + p.size * 20) * (w / 1280);
                    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
                    g.addColorStop(0, 'rgba(218,248,255,0.12)');
                    g.addColorStop(1, 'rgba(218,248,255,0)');
                    ctx.fillStyle = g;
                    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
                } else {
                    const rad = (3 + p.size * 5) * (w / 1280);
                    ctx.strokeStyle = p.kind === 1 ? 'rgba(155,245,255,0.52)' : 'rgba(255,198,246,0.45)';
                    ctx.lineWidth = 1.1;
                    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.stroke();
                    ctx.fillStyle = 'rgba(255,255,255,0.62)';
                    ctx.beginPath(); ctx.arc(x - rad * 0.3, y - rad * 0.3, rad * 0.24, 0, Math.PI * 2); ctx.fill();
                }
            } else if (biome === 'train') {
                // High-speed moonlit rain streaks rushing past the carriage
                p.x -= dt * (0.85 + p.speed * 0.65);
                p.y += dt * (0.28 + p.speed * 0.16);
                if (p.x < -0.1) { p.x = 1.08; p.y = Math.random() * 0.9; }
                if (p.y > 1.05) { p.y = -0.05; p.x = 0.2 + Math.random() * 0.9; }
                const x = p.x * w, y = p.y * h;
                const len = (24 + p.size * 26) * (w / 1280);
                ctx.strokeStyle = p.kind === 0 ? 'rgba(255,232,168,0.28)' : 'rgba(176,220,255,0.34)';
                ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y - len * 0.26); ctx.stroke();
            } else if (biome === 'gurgleworks') {
                // Pressurized steam puffs + rising copper furnace sparks
                p.y -= dt * (0.07 + p.speed * 0.08);
                p.x += Math.sin(t * 2.2 + p.phase) * dt * 0.028;
                if (p.y < -0.06) { p.y = 1.05; p.x = Math.random(); }
                const x = p.x * w, y = p.y * h;
                if (p.kind === 0) {
                    const rad = (12 + p.size * 18) * (w / 1280);
                    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
                    g.addColorStop(0, 'rgba(232,216,196,0.13)');
                    g.addColorStop(1, 'rgba(232,216,196,0)');
                    ctx.fillStyle = g;
                    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
                } else {
                    const rad = (1.6 + p.size * 2.4) * (w / 1280);
                    ctx.fillStyle = p.kind === 1 ? 'rgba(255,168,72,0.78)' : 'rgba(255,230,138,0.68)';
                    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
                }
            } else if (biome === 'hush') {
                // Eerie rising violet eclipse ash & spectral motes
                p.y -= dt * (0.03 + p.speed * (eclipse ? 0.09 : 0.035));
                p.x += Math.sin(t * 1.4 + p.phase) * dt * 0.02;
                if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
                const x = p.x * w, y = p.y * h;
                const rad = (2 + p.size * 3.4) * (w / 1280);
                const alpha = (eclipse ? 0.65 : 0.4) * (0.55 + 0.45 * Math.sin(t * 2.5 + p.phase));
                ctx.fillStyle = p.kind === 0 ? `rgba(198,154,255,${alpha.toFixed(3)})` : `rgba(128,238,255,${alpha.toFixed(3)})`;
                ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
            } else if (biome === 'aqueduct') {
                // Falling cool mist droplets + luminous aqua motes
                p.y += dt * (0.06 + p.speed * 0.07);
                p.x += Math.sin(t + p.phase) * dt * 0.012;
                if (p.y > 1.05) { p.y = -0.04; p.x = Math.random(); }
                const x = p.x * w, y = p.y * h;
                const rad = (1.8 + p.size * 2.2) * (w / 1280);
                ctx.fillStyle = p.kind === 0 ? 'rgba(138,244,255,0.5)' : 'rgba(220,255,252,0.42)';
                ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
            } else {
                // Throne (royal gold dust / enraged crimson embers), Palace lantern sparks, or Small Intestine warm motes
                const rise = biome === 'throne' ? (enraged ? 0.14 : 0.038) : 0.035;
                p.y -= dt * (rise + p.speed * (enraged ? 0.11 : 0.032));
                p.x += Math.sin(t * (enraged ? 2.8 : 1.1) + p.phase) * dt * (enraged ? 0.03 : 0.014);
                if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
                const x = p.x * w, y = p.y * h;
                const pulse = 0.45 + 0.55 * Math.sin(t * 2.6 + p.phase);
                const rad = (1.8 + p.size * (enraged ? 3.2 : 2.6)) * (w / 1280);
                ctx.globalCompositeOperation = 'lighter';
                ctx.fillStyle = enraged
                    ? (p.kind === 0 ? `rgba(255,92,48,${(0.78 * pulse).toFixed(3)})` : `rgba(255,214,102,${(0.72 * pulse).toFixed(3)})`)
                    : `rgba(255,222,126,${(0.58 * pulse).toFixed(3)})`;
                ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
            }
        }
        // Subtle golden rising beacon shimmer on interactive Corridor POIs (Chests, Margot, Exit)
        if (this.screen === 'corridor' && this.canvas) {
            const hostRect = this.canvas.getBoundingClientRect();
            const sx = hostRect.width > 0 ? w / hostRect.width : 1;
            const sy = hostRect.height > 0 ? h / hostRect.height : 1;
            const pois = document.querySelectorAll('#s-corridor.active .corr-entity-treasure:not(.collected), #s-corridor.active .corr-entity-door');
            ctx.globalCompositeOperation = 'lighter';
            pois.forEach((node, idx) => {
                const r = node.getBoundingClientRect();
                if (!r.width || r.right < hostRect.left || r.left > hostRect.right) return;
                const cx = (r.left + r.width * 0.5 - hostRect.left) * sx;
                const cy = (r.top + r.height * 0.45 - hostRect.top) * sy;
                for (let k = 0; k < 4; k++) {
                    const u = (t * 0.65 + k * 0.25 + idx * 0.37) % 1;
                    const px = cx + Math.sin(t * 2.2 + k * 1.8) * 14 * sx;
                    const py = cy - u * 48 * sy;
                    ctx.fillStyle = `rgba(255,228,128,${(Math.sin(u * Math.PI) * 0.68).toFixed(3)})`;
                    ctx.beginPath(); ctx.arc(px, py, (2.2 + (1 - u) * 2.2) * sx, 0, Math.PI * 2); ctx.fill();
                }
            });
        }
        ctx.restore();
    },

    // Crisp turn-start ribbon + silky staggered card-deal fan-in
    onTurnStart(turn) {
        const cards = [...document.querySelectorAll('#hand-area [data-card-id]')];
        if (cards.length) SFX.cardDeal?.(cards.length);
        if (typeof Director !== 'undefined' && Director.reduced()) return;

        // 1. Staggered upward glide on freshly dealt hand (strictly visual, zero click lock)
        if (cards.length) {
            this.stats.dealsAnimated++;
            cards.forEach((card, i) => {
                try {
                    card.animate([
                        { opacity: 0.25, translate: '0 22px', scale: '0.94' },
                        { opacity: 1, translate: '0 0', scale: '1' }
                    ], {
                        duration: 210,
                        delay: Math.min(180, i * 26),
                        easing: 'cubic-bezier(.18,.86,.28,1)',
                        fill: 'backwards'
                    });
                } catch {}
            });
        }

        // 2. Crisp non-blocking JRPG Turn Ribbon inside .f-arena (skip if #fight-intro owns Turn 1)
        const arena = document.querySelector('#s-fight .f-arena');
        if (!arena) return;
        if (turn === 1 && document.getElementById('fight-intro')?.classList.contains('active')) return;
        arena.querySelectorAll('.amb-turn').forEach(n => n.remove());
        const ink = this.biomeColor(this.biome);
        const sub = S.enemy?.isBoss ? (S.enemy.phaseTwo ? 'FELINE FURY' : 'ROYAL THRONE')
            : S.mapCurrent === 'n14' ? (turn === 2 ? 'GREAT FLUSH AHEAD' : 'KOI PALACE')
            : S.enemy?.rival ? 'STEAM COURT'
            : 'YOUR MOVE';
        const el = document.createElement('div');
        el.className = 'amb-turn';
        el.setAttribute('aria-hidden', 'true');
        el.style.setProperty('--amb-ink', ink);
        el.innerHTML = `<b>TURN ${turn}</b><small>${sub}</small>`;
        arena.append(el);
        this.stats.turnsShown++;
        try {
            el.animate([
                { opacity: 0, translate: '-50% -14px', scale: '.88', easing: 'cubic-bezier(.2,.84,.28,1)' },
                { offset: .18, opacity: 1, translate: '-50% 0', scale: '1.03', easing: 'ease-out' },
                { offset: .8, opacity: 1, translate: '-50% 0', scale: '1', easing: 'ease-in' },
                { opacity: 0, translate: '-50% -8px', scale: '.96' }
            ], { duration: 760, easing: 'linear', fill: 'forwards' });
        } catch {}
        const timer = setTimeout(() => el.remove(), 800);
        this.timers.push(timer);
    }
};
window.Ambiance = Ambiance;
