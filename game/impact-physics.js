// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXIX)
// LIVE 60FPS CANVAS HIT-BOX & PARTICLE PHYSICS ENGINE + COMBO MOMENTUM
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TIERS = [
        { min: 0, mult: 1.00, label: '',            ink: '#ffe066' },
        { min: 1, mult: 1.00, label: '1× WARM-UP',  ink: '#ffd27a' },
        { min: 2, mult: 1.15, label: '1.15× HEATED', ink: '#ff9642' },
        { min: 3, mult: 1.30, label: '1.30× UNSTOPPABLE', ink: '#ff5278' },
        { min: 4, mult: 1.50, label: '1.50× OVERDRIVE!!', ink: '#ffe866' }
    ];

    const ImpactPhysics = {
        canvas: null,
        ctx: null,
        raf: 0,
        lastTs: 0,
        particles: [],
        arcs: [],
        rings: [],
        comboCount: 0,
        stats: { hitsRendered: 0, combosRendered: 0, parriesRendered: 0, maxTierMult: 1.0, peakParticles: 0 },

        _reduced() {
            try {
                if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) return true;
            } catch (_) {}
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        tier(count = this.comboCount) {
            let best = TIERS[0];
            for (const t of TIERS) {
                if (count >= t.min) best = t;
            }
            return best;
        },

        comboMultiplier() {
            return this.tier(this.comboCount).mult;
        },

        addMomentum(n = 1) {
            this.comboCount = Math.max(0, this.comboCount + n);
            const t = this.tier(this.comboCount);
            if (t.mult > this.stats.maxTierMult) this.stats.maxTierMult = t.mult;
            this.syncMomentumHUD();
            return this.comboCount;
        },

        resetFight() {
            this.comboCount = 0;
            this.clear();
            this.syncMomentumHUD();
        },

        clear() {
            cancelAnimationFrame(this.raf);
            this.raf = 0;
            this.particles = [];
            this.arcs = [];
            this.rings = [];
            if (this.canvas) {
                this.canvas.remove();
                this.canvas = null;
                this.ctx = null;
            }
            document.querySelectorAll('#s-fight .ip-pop').forEach(n => n.remove());
            document.getElementById('ip-momentum-hud')?.remove();
        },

        ensureCanvas() {
            if (this._reduced()) return null;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            if (this.canvas && this.canvas.isConnected && this.canvas.parentElement === arena) {
                this._resize();
                return this.canvas;
            }
            this.canvas?.remove();
            const c = document.createElement('canvas');
            c.id = 'ip-canvas';
            c.className = 'ip-canvas';
            c.setAttribute('aria-hidden', 'true');
            arena.append(c);
            this.canvas = c;
            this.ctx = c.getContext('2d');
            this._resize();
            return c;
        },

        _resize() {
            if (!this.canvas || !this.canvas.parentElement) return;
            const arena = this.canvas.parentElement;
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            const w = Math.max(1, Math.round(arena.clientWidth * dpr));
            const h = Math.max(1, Math.round(arena.clientHeight * dpr));
            if (this.canvas.width !== w || this.canvas.height !== h) {
                this.canvas.width = w;
                this.canvas.height = h;
            }
            this._dpr = dpr;
            this._w = w;
            this._h = h;
        },

        _targetCenter(side = 'enemy') {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;
            const ar = arena.getBoundingClientRect();
            const el = document.getElementById(side === 'hero' ? 'hero-fight-sprite' : 'enemy-fight-sprite')
                || document.getElementById(side === 'hero' ? 'hero-box' : 'enemy-box');
            if (!el || ar.width < 10 || ar.height < 10) {
                return { x: ar.width * (side === 'hero' ? 0.28 : 0.72), y: ar.height * 0.52, floor: ar.height * 0.88, radius: 52 };
            }
            const r = el.getBoundingClientRect();
            return {
                x: Math.max(24, Math.min(ar.width - 24, (r.left - ar.left) + r.width * 0.5)),
                y: Math.max(24, Math.min(ar.height - 24, (r.top - ar.top) + r.height * 0.46)),
                floor: Math.min(ar.height - 8, (r.bottom - ar.top) + 4),
                radius: Math.max(36, Math.min(96, Math.max(r.width, r.height) * 0.42))
            };
        },

        _kickLoop() {
            if (this.raf || this._reduced()) return;
            this.lastTs = performance.now();
            const step = (now) => {
                if (!this.canvas || !this.canvas.isConnected) {
                    this.raf = 0;
                    return;
                }
                const dt = Math.min(0.05, Math.max(0.004, (now - this.lastTs) / 1000));
                this.lastTs = now;
                this._render(dt);
                if (this.particles.length || this.arcs.length || this.rings.length) {
                    this.raf = requestAnimationFrame(step);
                } else {
                    if (this.ctx) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                    this.raf = 0;
                }
            };
            this.raf = requestAnimationFrame(step);
        },

        spawnBurst(side, ink = '#ffe066', count = 18, opts = {}) {
            if (!this.ensureCanvas()) return;
            const pt = this._targetCenter(side);
            if (!pt) return;
            const dpr = this._dpr || 1;
            const cx = pt.x * dpr, cy = pt.y * dpr, floorY = pt.floor * dpr;
            const power = opts.power || 1;

            // 1. Directional sparks & porcelain shards with real gravity + floor bounce
            for (let i = 0; i < count; i++) {
                const ang = (opts.dir !== undefined ? opts.dir : (side === 'enemy' ? -0.3 : Math.PI + 0.3))
                    + (Math.random() - 0.5) * (opts.spread || Math.PI * 1.65);
                const spd = (140 + Math.random() * 340) * power * dpr;
                const life = 0.38 + Math.random() * 0.44;
                this.particles.push({
                    x: cx + (Math.random() - 0.5) * 26 * dpr,
                    y: cy + (Math.random() - 0.5) * 26 * dpr,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - (90 + Math.random() * 140) * dpr,
                    gravity: (860 + Math.random() * 380) * dpr,
                    floorY,
                    size: (2.6 + Math.random() * 4.2) * dpr * (opts.heavy ? 1.2 : 1),
                    shape: i % 3 === 0 ? 'shard' : 'spark',
                    rot: Math.random() * Math.PI * 2,
                    vrot: (Math.random() - 0.5) * 14,
                    ink: i % 4 === 0 ? '#fffdf2' : ink,
                    age: 0,
                    life
                });
            }

            // 2. Shockwave ring(s)
            this.rings.push({
                x: cx, y: cy,
                r0: pt.radius * 0.25 * dpr,
                r1: pt.radius * (opts.heavy ? 1.85 : 1.32) * dpr,
                ink,
                width: (opts.heavy ? 5.5 : 3.2) * dpr,
                age: 0,
                life: opts.heavy ? 0.44 : 0.32,
                hex: !!opts.hex
            });

            // 3. Curved weapon-arc slash geometry
            if (opts.slash) {
                const arcsN = opts.dualSlash ? 2 : 1;
                for (let k = 0; k < arcsN; k++) {
                    this.arcs.push({
                        x: cx, y: cy,
                        rad: pt.radius * (1.05 + k * 0.24) * dpr,
                        angle: (k === 0 ? -0.52 : 0.48) + (Math.random() - 0.5) * 0.24,
                        sweep: Math.PI * (opts.heavy ? 0.92 : 0.72),
                        dir: k % 2 === 0 ? 1 : -1,
                        ink,
                        width: (opts.heavy ? 11 : 7) * dpr,
                        age: 0,
                        life: opts.heavy ? 0.34 : 0.25
                    });
                }
            }

            if (this.particles.length > this.stats.peakParticles) {
                this.stats.peakParticles = this.particles.length;
            }
            if (this.particles.length > 260) {
                this.particles.splice(0, this.particles.length - 260);
            }
            this._kickLoop();
        },

        popNumber(side, text, tone = 'hit', ink = '#ffe066') {
            if (this._reduced()) return;
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return;
            const pt = this._targetCenter(side);
            if (!pt) return;
            const el = document.createElement('div');
            el.className = `ip-pop ip-pop-${tone}`;
            el.setAttribute('aria-hidden', 'true');
            el.style.left = `${pt.x + (Math.random() - 0.5) * 34}px`;
            el.style.top = `${Math.max(28, pt.y - 24)}px`;
            el.style.setProperty('--ip-ink', ink);
            el.textContent = text;
            arena.append(el);
            setTimeout(() => el.remove(), 860);
        },

        onHit(hpDamage, blocked = 0, card = null) {
            if (typeof S === 'undefined' || !S || S.screen !== 'fight') return;
            if (hpDamage <= 0 && blocked <= 0) return;
            this.stats.hitsRendered++;
            const heavy = hpDamage >= 12;
            const ink = card?.sp && /poison|plague|toxic/i.test(card.sp) ? '#7dff66'
                : card?.sp && /hot|spicy|capsaicin/i.test(card.sp) ? '#ff6e38'
                : hpDamage <= 0 ? '#74d8ff'
                : heavy ? '#ff9d3b' : '#ffe066';
            this.spawnBurst('enemy', ink, heavy ? 28 : 14, {
                power: heavy ? 1.25 : 0.92,
                heavy,
                slash: hpDamage > 0,
                dualSlash: heavy
            });
            if (heavy) {
                this.popNumber('enemy', `💥 ${hpDamage}!`, 'crit', ink);
            }
        },

        // Called by ComboEngine whenever a Setup → Finisher combo triggers!
        onComboFinisher(setup, dealtBonus = 0) {
            this.comboCount++;
            this.stats.combosRendered++;
            const t = this.tier(this.comboCount);
            if (t.mult > this.stats.maxTierMult) this.stats.maxTierMult = t.mult;
            this.syncMomentumHUD(true);
            const ink = setup?.ink || t.ink;
            const side = (setup?.id === 'overdrive' || setup?.id === 'stance') ? 'hero' : 'enemy';
            this.spawnBurst(side, ink, this.comboCount >= 4 ? 38 : 26, {
                power: 1.2 + Math.min(0.45, this.comboCount * 0.1),
                heavy: true,
                slash: side === 'enemy',
                dualSlash: true
            });
            if (dealtBonus > 0) {
                const tag = t.mult > 1 ? `+${dealtBonus} (${t.mult.toFixed(2)}×)` : `+${dealtBonus} COMBO`;
                this.popNumber('enemy', tag, 'combo', ink);
            }
            return t;
        },

        onParry() {
            this.stats.parriesRendered++;
            this.spawnBurst('hero', '#6ce8ff', 24, {
                power: 1.15,
                heavy: true,
                hex: true,
                slash: false
            });
            this.popNumber('hero', '🛡 PERFECT PARRY!', 'parry', '#6ce8ff');
        },

        syncMomentumHUD(pulse = false) {
            const arena = document.querySelector('#s-fight .f-arena');
            let hud = document.getElementById('ip-momentum-hud');
            const inFight = typeof S !== 'undefined' && S?.screen === 'fight' && !S._spin && !S._finished && S.enemy?.hp > 0;
            if (!inFight || !arena || this.comboCount < 1) {
                hud?.remove();
                return;
            }
            const t = this.tier(this.comboCount);
            if (!hud) {
                hud = document.createElement('button');
                hud.type = 'button';
                hud.id = 'ip-momentum-hud';
                hud.title = 'Battle Combo Momentum: chain Setup → Finisher combos to boost combo finisher damage up to 1.50× OVERDRIVE! Click for Combo Codex.';
                hud.onclick = () => typeof ComboEngine !== 'undefined' && ComboEngine.openCodex();
                arena.append(hud);
            }
            hud.dataset.tier = String(Math.min(4, this.comboCount));
            hud.style.setProperty('--ip-ink', t.ink);
            hud.innerHTML = `<span class="ip-mom-count">${this.comboCount} COMBO${this.comboCount === 1 ? '' : 'S'}</span><strong class="ip-mom-mult">${t.label}</strong>`;
            if (pulse && !this._reduced()) {
                hud.classList.remove('is-pop');
                void hud.offsetWidth;
                hud.classList.add('is-pop');
            }
        },

        _render(dt) {
            const ctx = this.ctx;
            if (!ctx || !this.canvas) return;
            const w = this.canvas.width, h = this.canvas.height;
            ctx.clearRect(0, 0, w, h);

            // 1. Shockwave rings
            for (let i = this.rings.length - 1; i >= 0; i--) {
                const rg = this.rings[i];
                rg.age += dt;
                if (rg.age >= rg.life) { this.rings.splice(i, 1); continue; }
                const t = rg.age / rg.life;
                const ease = 1 - Math.pow(1 - t, 3);
                const r = rg.r0 + (rg.r1 - rg.r0) * ease;
                ctx.save();
                ctx.globalAlpha = Math.max(0, 1 - t);
                ctx.strokeStyle = rg.ink;
                ctx.lineWidth = Math.max(1, rg.width * (1 - t * 0.7));
                ctx.shadowColor = rg.ink;
                ctx.shadowBlur = 14;
                ctx.beginPath();
                if (rg.hex) {
                    for (let s = 0; s < 6; s++) {
                        const a = (Math.PI / 3) * s - Math.PI / 6;
                        const px = rg.x + Math.cos(a) * r;
                        const py = rg.y + Math.sin(a) * r;
                        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                    }
                    ctx.closePath();
                } else {
                    ctx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
                }
                ctx.stroke();
                ctx.restore();
            }

            // 2. Curved weapon-arc slashes
            for (let i = this.arcs.length - 1; i >= 0; i--) {
                const ac = this.arcs[i];
                ac.age += dt;
                if (ac.age >= ac.life) { this.arcs.splice(i, 1); continue; }
                const t = ac.age / ac.life;
                const ease = 1 - Math.pow(1 - t, 2.5);
                const head = ac.angle + ac.dir * ac.sweep * ease;
                const tail = ac.angle + ac.dir * ac.sweep * Math.max(0, ease - 0.55);
                ctx.save();
                ctx.globalAlpha = Math.max(0, (1 - t) * 0.95);
                ctx.lineCap = 'round';
                ctx.strokeStyle = ac.ink;
                ctx.lineWidth = Math.max(1.5, ac.width * (1 - t * 0.65));
                ctx.shadowColor = ac.ink;
                ctx.shadowBlur = 18;
                ctx.beginPath();
                ctx.arc(ac.x, ac.y, ac.rad, Math.min(head, tail), Math.max(head, tail));
                ctx.stroke();
                // White-hot inner core
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = Math.max(1, ac.width * 0.34 * (1 - t * 0.6));
                ctx.stroke();
                ctx.restore();
            }

            // 3. Gravity + floor-bounce physics sparks & shards
            for (let i = this.particles.length - 1; i >= 0; i--) {
                const p = this.particles[i];
                p.age += dt;
                if (p.age >= p.life) { this.particles.splice(i, 1); continue; }
                p.vy += p.gravity * dt;
                p.vx *= (1 - 1.2 * dt);
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.rot += p.vrot * dt;
                if (p.y > p.floorY) {
                    p.y = p.floorY;
                    p.vy = -Math.abs(p.vy) * 0.44;
                    p.vx *= 0.74;
                }
                const alpha = Math.max(0, 1 - (p.age / p.life));
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.ink;
                ctx.shadowColor = p.ink;
                ctx.shadowBlur = 8;
                if (p.shape === 'shard') {
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size);
                    ctx.lineTo(p.size * 0.72, 0);
                    ctx.lineTo(0, p.size * 0.9);
                    ctx.lineTo(-p.size * 0.65, 0);
                    ctx.closePath();
                    ctx.fill();
                } else {
                    ctx.fillRect(-p.size * 0.85, -p.size * 0.28, p.size * 1.7, p.size * 0.56);
                }
                ctx.restore();
            }
        }
    };

    window.ImpactPhysics = ImpactPhysics;
})();
