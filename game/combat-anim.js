// Per-card JRPG combat choreography. Strictly visual: reads resolved combat
// state and hooks into Director.windup / Impact.contact without mutating rules.
const CombatAnim = {
    nodes: [],
    anims: [],
    timers: [],
    arenaAnim: null,
    _gid: 0,
    clear() {
        this.timers.forEach(clearTimeout);
        this.timers = [];
        this.anims.forEach(a => { try { a.cancel(); } catch {} });
        this.anims = [];
        this.nodes.forEach(n => n.remove());
        this.nodes = [];
        if (this.arenaAnim) { try { this.arenaAnim.cancel(); } catch {} this.arenaAnim = null; }
        if (this.enemyAnim) { try { this.enemyAnim.cancel(); } catch {} this.enemyAnim = null; }
        if (typeof CardCinema !== 'undefined') CardCinema.clear();
        if (typeof TacticsHUD !== 'undefined') TacticsHUD.clearBanter();
        document.querySelectorAll('#s-fight .cb-fx, #s-fight .amb-turn').forEach(n => n.remove());
    },
    trackNode(el, cls, ms) {
        el.className = 'cb-fx ' + cls;
        el.setAttribute('aria-hidden', 'true');
        this.nodes.push(el);
        if (ms) {
            const t = setTimeout(() => {
                el.remove();
                const i = this.nodes.indexOf(el);
                if (i >= 0) this.nodes.splice(i, 1);
            }, ms);
            this.timers.push(t);
        }
        return el;
    },
    later(ms, fn) {
        const t = setTimeout(fn, ms);
        this.timers.push(t);
        return t;
    },
    palette(inst, card, plan) {
        const c = Impact.colors[plan.spell] || (card.type === 'attack' ? '#ff9d5c' : card.type === 'block' ? '#7ce4ff' : '#96ffd8');
        if (plan.caster?.accent) return plan.caster.accent;
        if (card.sp === 'scoville_hit' || card.em === 'HEAT' || card.em === 'BURN') return '#ff6338';
        if (card.sp === 'block_slam') return '#ffd068';
        if (card.sp === 'zen_align') return '#ffe588';
        if (card.sp === 'flora_heal') return '#74ff9e';
        if (card.sp === 'shift_bristol') return '#5ce8ff';
        return c;
    },
    roleLabel(card, plan) {
        if (plan.bound) return 'FUSION ART';
        if (plan.caster) return plan.caster.name.toUpperCase() + ' ART';
        if (card.type === 'block') return 'GUARD ART';
        if (card.type === 'power') return 'OVERDRIVE';
        if (card.type === 'skill') return card.sp === 'vibe_scan' ? 'TACTICAL SCAN' : 'RITUAL ART';
        if (plan.beats >= 3) return 'TRIPLE COMBO';
        if (plan.beats === 2) return 'TWIN STRIKE';
        if (plan.gesture === 'dive') return 'METEOR SLAM';
        if (plan.gesture === 'dash' || plan.gesture === 'skim') return 'BLITZ CUT';
        if (plan.heavy) return 'HEAVY STRIKE';
        return 'BATTLE ART';
    },
    // Style determines the physical choreography of the hero/companion & arena FX.
    style(inst, card, plan) {
        if (card.sp === 'vibe_scan') return 'scan';
        if (card.sp === 'str2press3') return 'roar';
        if (card.type === 'block') return 'guard';
        if (!plan.attack && card.sp !== 'lcourage') return 'channel';
        if (plan.gesture === 'drain' || card.sp === 'lcourage') return 'drain';
        if (plan.gesture === 'dive' || card.em === 'SLAM') return 'dive';
        if (plan.gesture === 'dash' || plan.gesture === 'skim') return 'blitz';
        if (plan.beats >= 2 || plan.gesture === 'twin' || plan.gesture === 'triple') return 'combo';
        if (plan.melee || plan.gesture === 'jab' || plan.gesture === 'stamp') return 'rush';
        return 'volley';
    },
    banner(arena, inst, card, plan, color) {
        arena.querySelectorAll('.cb-banner').forEach(n => n.remove());
        const el = this.trackNode(document.createElement('div'), 'cb-banner', plan.contact + plan.recovery + 260);
        el.style.setProperty('--cb-ink', color);
        el.innerHTML = `<span class="cb-ban-art">${Folio.art(inst.cid)}</span><span class="cb-ban-copy"><small>${this.roleLabel(card, plan)}</small><b>${card.name}</b></span>`;
        arena.append(el);
        const total = Math.max(680, plan.contact + plan.recovery + 110);
        this.anims.push(el.animate([
            { opacity: 0, translate: '-50% -18px', scale: '.88', easing: 'cubic-bezier(.2,.84,.28,1)' },
            { offset: .14, opacity: 1, translate: '-50% 0', scale: '1.03', easing: 'ease-out' },
            { offset: .24, opacity: 1, translate: '-50% 0', scale: '1' },
            { offset: .84, opacity: 1, translate: '-50% 0', scale: '1', easing: 'ease-in' },
            { opacity: 0, translate: '-50% -10px', scale: '.96' }
        ], { duration: total, easing: 'linear', fill: 'forwards' }));
    },
    ghost(arena, sprite, color, xOff, yOff, scaleX = 1, duration = 290) {
        const sr = sprite.getBoundingClientRect();
        const ar = arena.getBoundingClientRect();
        if (!sr.width || !ar.width) return;
        const g = this.trackNode(document.createElement('i'), 'cb-ghost', duration + 60);
        const cs = getComputedStyle(sprite);
        g.style.backgroundImage = cs.backgroundImage;
        g.style.backgroundSize = cs.backgroundSize;
        g.style.backgroundPosition = cs.backgroundPosition;
        g.style.setProperty('--cb-ink', color);
        Object.assign(g.style, {
            left: (sr.left - ar.left + xOff) + 'px',
            top: (sr.top - ar.top + yOff) + 'px',
            width: sr.width + 'px',
            height: sr.height + 'px'
        });
        arena.append(g);
        this.anims.push(g.animate([
            { opacity: .62, transform: `scale(${scaleX}, 1)` },
            { opacity: 0, transform: `translateX(${-18 * scaleX}px) scale(${scaleX * .94}, .96)` }
        ], { duration, easing: 'ease-out', fill: 'forwards' }));
    },
    speedLines(arena, color, duration, reverse = false) {
        const wrap = this.trackNode(document.createElement('div'), 'cb-speed', duration + 60);
        wrap.style.setProperty('--cb-ink', color);
        for (let i = 0; i < 7; i++) {
            const s = document.createElement('i');
            s.style.top = (14 + i * 11 + (i % 2) * 3) + '%';
            s.style.width = (22 + (i * 13) % 28) + '%';
            s.style.animationDelay = (i * 22) + 'ms';
            wrap.append(s);
        }
        arena.append(wrap);
        this.anims.push(wrap.animate([
            { opacity: 0, translate: reverse ? '14% 0' : '-14% 0' },
            { offset: .22, opacity: .88 },
            { offset: .76, opacity: .65 },
            { opacity: 0, translate: reverse ? '-16% 0' : '16% 0' }
        ], { duration, easing: 'ease-out', fill: 'forwards' }));
    },
    ring(arena, cx, cy, size, color, duration = 420, flat = false) {
        const el = this.trackNode(document.createElement('i'), flat ? 'cb-ring cb-ring-flat' : 'cb-ring', duration + 50);
        el.style.setProperty('--cb-ink', color);
        Object.assign(el.style, {
            left: (cx - size / 2) + 'px',
            top: (cy - size / 2) + 'px',
            width: size + 'px',
            height: size + 'px'
        });
        arena.append(el);
        this.anims.push(el.animate([
            { opacity: .95, transform: flat ? 'scale(.25, .1)' : 'scale(.22)' },
            { offset: .36, opacity: .88, transform: flat ? 'scale(.92, .36)' : 'scale(.88)' },
            { opacity: 0, transform: flat ? 'scale(1.48, .54)' : 'scale(1.36)' }
        ], { duration, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'forwards' }));
    },
    slash(arena, cx, cy, size, color, angle = -28, duration = 360) {
        const el = this.trackNode(document.createElement('i'), 'cb-slash', duration + 60);
        el.style.setProperty('--cb-ink', color);
        Object.assign(el.style, {
            left: (cx - size / 2) + 'px',
            top: (cy - size / 2) + 'px',
            width: size + 'px',
            height: size + 'px'
        });
        const gid = 'cbs' + (++this._gid);
        el.innerHTML = `<svg viewBox="0 0 120 120" fill="none"><path d="M10 100 Q54 44 112 14 Q70 58 24 110 Z" fill="url(#${gid})"/><defs><linearGradient id="${gid}" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="${color}" stop-opacity="0"/><stop offset="45%" stop-color="${color}"/><stop offset="80%" stop-color="#ffffff"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></linearGradient></defs></svg>`;
        arena.append(el);
        this.anims.push(el.animate([
            { opacity: 0, transform: `rotate(${angle}deg) scale(.28, .6) translateX(-28%)` },
            { offset: .22, opacity: 1, transform: `rotate(${angle}deg) scale(1.12, 1.04) translateX(0%)` },
            { offset: .56, opacity: .9, transform: `rotate(${angle}deg) scale(1.24, .82) translateX(12%)` },
            { opacity: 0, transform: `rotate(${angle}deg) scale(1.36, .3) translateX(24%)` }
        ], { duration, easing: 'cubic-bezier(.14,.86,.26,1)', fill: 'forwards' }));
    },
    burst(arena, cx, cy, color, big = false) {
        const flash = this.trackNode(document.createElement('i'), 'cb-burst', big ? 360 : 250);
        flash.style.setProperty('--cb-ink', color);
        const sz = big ? 176 : 118;
        Object.assign(flash.style, { left: (cx - sz / 2) + 'px', top: (cy - sz / 2) + 'px', width: sz + 'px', height: sz + 'px' });
        arena.append(flash);
        this.anims.push(flash.animate([
            { opacity: 1, scale: '.28' },
            { offset: .3, opacity: .95, scale: '1.08' },
            { opacity: 0, scale: '1.46' }
        ], { duration: big ? 320 : 220, easing: 'ease-out', fill: 'forwards' }));

        const count = big ? 14 : 8;
        for (let i = 0; i < count; i++) {
            const p = this.trackNode(document.createElement('i'), 'cb-streak', 420);
            p.style.setProperty('--cb-ink', i % 3 === 0 ? '#ffffff' : color);
            const ang = (Math.PI * 2 * i / count) + (Math.random() - .5) * .32;
            const dist = (big ? 78 : 48) + Math.random() * (big ? 62 : 36);
            p.style.left = cx + 'px';
            p.style.top = cy + 'px';
            arena.append(p);
            this.anims.push(p.animate([
                { opacity: 1, transform: `rotate(${ang}rad) translateX(6px) scaleX(1.3)` },
                { offset: .6, opacity: .88, transform: `rotate(${ang}rad) translateX(${dist * .72}px) scaleX(.9)` },
                { opacity: 0, transform: `rotate(${ang}rad) translateX(${dist}px) scaleX(.2)` }
            ], { duration: 240 + (i % 4) * 35, easing: 'cubic-bezier(.15,.85,.3,1)', fill: 'forwards' }));
        }
    },
    shieldDome(arena, cx, cy, color, duration) {
        const dome = this.trackNode(document.createElement('div'), 'cb-dome', duration + 90);
        dome.style.setProperty('--cb-ink', color);
        const sz = Math.min(arena.clientHeight * .86, 250);
        Object.assign(dome.style, { left: (cx - sz / 2) + 'px', top: (cy - sz / 2) + 'px', width: sz + 'px', height: sz + 'px' });
        dome.innerHTML = `<svg viewBox="0 0 120 120" fill="none"><polygon points="60,8 106,34 106,86 60,112 14,86 14,34" stroke="${color}" stroke-width="3.2" fill="${color}" fill-opacity="0.14"/><polygon points="60,20 95,40 95,80 60,100 25,80 25,40" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.4" fill="none"/></svg>`;
        arena.append(dome);
        this.anims.push(dome.animate([
            { opacity: 0, scale: '.42', rotate: '-18deg' },
            { offset: .26, opacity: 1, scale: '1.05', rotate: '0deg' },
            { offset: .74, opacity: .9, scale: '1.02', rotate: '4deg' },
            { opacity: 0, scale: '1.18', rotate: '12deg' }
        ], { duration, easing: 'cubic-bezier(.18,.84,.3,1)', fill: 'forwards' }));
        this.ring(arena, cx, cy + sz * .26, sz * 1.12, color, duration * .85, true);
    },
    pillar(arena, cx, cy, color, duration) {
        const beam = this.trackNode(document.createElement('div'), 'cb-pillar', duration + 80);
        beam.style.setProperty('--cb-ink', color);
        const w = Math.min(arena.clientWidth * .18, 170);
        Object.assign(beam.style, { left: (cx - w / 2) + 'px', top: '0px', width: w + 'px', height: '100%' });
        arena.append(beam);
        this.anims.push(beam.animate([
            { opacity: 0, transform: 'scaleX(.25)' },
            { offset: .24, opacity: .92, transform: 'scaleX(1.08)' },
            { offset: .7, opacity: .74, transform: 'scaleX(.95)' },
            { opacity: 0, transform: 'scaleX(1.3)' }
        ], { duration, easing: 'ease-out', fill: 'forwards' }));
        this.ring(arena, cx, cy + 46, w * 1.25, color, duration * .88, true);
    },
    reticle(arena, cx, cy, color, duration) {
        const lock = this.trackNode(document.createElement('div'), 'cb-reticle', duration + 80);
        lock.style.setProperty('--cb-ink', color);
        const sz = 162;
        Object.assign(lock.style, { left: (cx - sz / 2) + 'px', top: (cy - sz / 2) + 'px', width: sz + 'px', height: sz + 'px' });
        lock.innerHTML = `<svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="46" stroke="${color}" stroke-width="2.5" stroke-dasharray="14 8"/><circle cx="60" cy="60" r="24" stroke="#ffffff" stroke-width="1.8"/><path d="M60 4V22M60 98V116M4 60H22M98 60H116" stroke="${color}" stroke-width="3" stroke-linecap="round"/></svg>`;
        arena.append(lock);
        this.anims.push(lock.animate([
            { opacity: 0, scale: '1.65', rotate: '-60deg' },
            { offset: .32, opacity: 1, scale: '.92', rotate: '0deg' },
            { offset: .45, opacity: 1, scale: '1.04', rotate: '6deg' },
            { offset: .82, opacity: .95, scale: '1', rotate: '12deg' },
            { opacity: 0, scale: '.78', rotate: '30deg' }
        ], { duration, easing: 'cubic-bezier(.16,.84,.28,1)', fill: 'forwards' }));
    },
    cameraPunch(arena, heavy, dx = 0) {
        if (this.arenaAnim) { try { this.arenaAnim.cancel(); } catch {} }
        const s = heavy ? 1.032 : 1.016;
        const j = heavy ? 6 : 3;
        this.arenaAnim = arena.animate([
            { transform: `translate(${dx}px, 0) scale(${s})` },
            { offset: .24, transform: `translate(${dx + j}px, ${-j * .6}px) scale(${s})` },
            { offset: .52, transform: `translate(${dx - j * .7}px, ${j * .4}px) scale(${1 + (s - 1) * .5})` },
            { transform: 'translate(0, 0) scale(1)' }
        ], { duration: heavy ? 280 : 190, easing: 'ease-out' });
    },
    // Called from Director.windup when !Director.reduced(). Returns true if
    // CombatAnim took ownership of hero/companion movement choreography.
    stage(inst, card, plan) {
        this.clear();
        const arena = document.querySelector('#s-fight .f-arena');
        const heroEl = document.getElementById('hero-fight-sprite');
        const foeEl = document.getElementById('enemy-fight-sprite');
        if (!arena || !heroEl || !foeEl) return false;

        const color = this.palette(inst, card, plan);
        const mode = this.style(inst, card, plan);
        SFX.combatStage?.(mode, inst, card, plan);
        const ar = arena.getBoundingClientRect();
        const hr = heroEl.getBoundingClientRect();
        const fr = foeEl.getBoundingClientRect();
        const hcx = hr.left - ar.left + hr.width * .5;
        const hcy = hr.top - ar.top + hr.height * .54;
        const fcx = fr.left - ar.left + fr.width * .46;
        const fcy = fr.top - ar.top + fr.height * .52;
        const gap = Math.max(80, fr.left - hr.right);
        const total = plan.contact + plan.recovery;
        const at = plan.contact / Math.max(1, total);
        const stop = Math.min(.94, (plan.contact + (plan.heavy ? 88 : 48)) / Math.max(1, total));

        if (typeof CardCinema !== 'undefined') {
            CardCinema.stage(arena, inst, card, plan, { hcx, hcy, fcx, fcy });
        } else {
            this.banner(arena, inst, card, plan, color);
        }
        const chainCount = (S.cardsPlayedThisTurn || 0) + 1;
        if (chainCount >= 2) {
            this.comboBadge(arena, chainCount, color, plan.contact + plan.recovery + 240);
        }

        // Ambient colored spotlight pulse inside the arena
        const glow = this.trackNode(document.createElement('div'), 'cb-spotlight', total + 120);
        glow.style.setProperty('--cb-ink', color);
        glow.style.setProperty('--cb-x', (plan.attack || mode === 'scan' || mode === 'drain' ? fcx : hcx) + 'px');
        glow.style.setProperty('--cb-y', (plan.attack || mode === 'scan' || mode === 'drain' ? fcy : hcy) + 'px');
        arena.append(glow);
        this.anims.push(glow.animate([
            { opacity: 0 },
            { offset: Math.min(.45, at * .75), opacity: plan.heavy ? .62 : .42 },
            { offset: Math.min(.88, stop), opacity: plan.heavy ? .55 : .34 },
            { opacity: 0 }
        ], { duration: total + 60, easing: 'ease-out', fill: 'forwards' }));

        // Companion signature card choreography: ally physically leaps forward!
        if (plan.caster) {
            const ally = document.getElementById('battle-' + plan.caster.id);
            if (ally) {
                const allyLayer = ally.querySelector('.companion-frame-layer') || ally;
                const jumpX = plan.attack ? Math.min(gap * .62 + 95, ar.width * .32) : 42;
                const jumpY = plan.attack ? -34 : -22;
                this.anims.push(ally.animate([
                    { translate: '0 0', filter: 'none' },
                    { offset: at * .32, translate: '-12px 3px', filter: `drop-shadow(0 0 12px ${color})` },
                    { offset: at * .78, translate: `${jumpX * .82}px ${jumpY}px`, filter: `drop-shadow(0 0 18px ${color}) brightness(1.18)` },
                    { offset: at, translate: `${jumpX}px ${jumpY * .3}px`, filter: `drop-shadow(0 0 22px ${color}) brightness(1.24)` },
                    { offset: stop, translate: `${jumpX}px ${jumpY * .3}px` },
                    { translate: '0 0', filter: 'none' }
                ], { duration: total, easing: 'cubic-bezier(.22,.82,.26,1)' }));
                this.ring(arena, ally.getBoundingClientRect().left - ar.left + ally.offsetWidth * .5, hcy + 34, 128, color, 420, true);
                this.later(Math.round(plan.contact * .45), () => this.ghost(arena, allyLayer, color, 0, 0, 1, 260));
                if (!plan.attack) {
                    this.later(Math.round(plan.contact * .42), () => {
                        if (card.type === 'block') this.shieldDome(arena, hcx + 12, hcy, color, Math.max(520, total * .7));
                        else this.pillar(arena, hcx, hcy, color, Math.max(540, total * .72));
                    });
                }
            }
            return false;
        }

        // Hero 6-frame sheet pose animation (attack row or support row)
        const wrap = heroEl.parentElement;
        const row = plan.attack || mode === 'drain' ? '66.66667%' : '100%';
        Director.frameAnim = heroEl.animate([0, 1, 2, 3, 4, 4, 5, 5].map((frame, i) => ({
            offset: [0, at * .22, at * .46, at * .7, at, stop, stop + (1 - stop) * .42, 1][i],
            backgroundPosition: (frame * 20) + '% ' + row, easing: 'steps(1,end)'
        })), { duration: total });

        // Distinct physical choreography by card style!
        if (mode === 'dive') {
            const reach = Math.min(gap + hr.width * .32, ar.width * .48);
            const apex = -Math.min(118, ar.height * .38);
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px', transform: 'scale(1, 1)' },
                { offset: at * .24, translate: '-24px 8px', transform: 'scale(1.06, .91)' },
                { offset: at * .58, translate: `${reach * .56}px ${apex}px`, transform: 'scale(.96, 1.07) rotate(-10deg)', easing: 'cubic-bezier(.25,.7,.3,1)' },
                { offset: at * .82, translate: `${reach * .88}px ${apex * .55}px`, transform: 'scale(1.04, .98) rotate(11deg)', easing: 'cubic-bezier(.68,.06,.86,.45)' },
                { offset: at, translate: `${reach}px 6px`, transform: 'scale(1.12, .88) rotate(4deg)' },
                { offset: stop, translate: `${reach}px 2px`, transform: 'scale(1.02, .98)' },
                { offset: stop + (1 - stop) * .48, translate: `${reach * .42}px -42px`, transform: 'rotate(-8deg)' },
                { translate: '0px 0px', transform: 'scale(1, 1)' }
            ], { duration: total });
            this.ring(arena, hcx, hcy + hr.height * .32, 142, color, 340, true);
            [0.36, 0.56, 0.76].forEach(f => this.later(Math.round(plan.contact * f), () => this.ghost(arena, heroEl, color, 0, 0, 1, 290)));
            this.later(Math.round(plan.contact * .96), () => {
                this.ring(arena, fcx, fcy + fr.height * .3, 250, color, 480, true);
                this.cameraPunch(arena, true, -8);
            });
        } else if (mode === 'blitz') {
            const reach = Math.min(gap + hr.width * .42, ar.width * .52);
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px', transform: 'skewX(0deg)' },
                { offset: at * .3, translate: '-26px 4px', transform: 'skewX(9deg) scale(1.05, .94)' },
                { offset: at * .72, translate: `${reach * .82}px -18px`, transform: 'skewX(-14deg)', easing: 'cubic-bezier(.16,.88,.24,1)' },
                { offset: at, translate: `${reach}px -4px`, transform: 'skewX(-8deg) scale(1.06, .96)' },
                { offset: stop, translate: `${reach + 14}px 0px`, transform: 'skewX(0deg)' },
                { translate: '0px 0px', transform: 'skewX(0deg)' }
            ], { duration: total });
            this.speedLines(arena, color, Math.round(plan.contact * .95));
            [0.36, 0.5, 0.66, 0.82].forEach(f => this.later(Math.round(plan.contact * f), () => this.ghost(arena, heroEl, color, 0, 0, 1, 250)));
        } else if (mode === 'rush' || mode === 'combo') {
            const reach = Math.min(gap * (mode === 'combo' ? .76 : .84) + hr.width * .18, ar.width * .46);
            const lungeFrames = [
                { translate: '0px 0px', transform: 'scale(1, 1)' },
                { offset: at * .34, translate: '-22px 4px', transform: 'scale(1.06, .93)' },
                { offset: at * .78, translate: `${reach * .86}px -16px`, transform: 'scale(1.03, .98) rotate(5deg)', easing: 'cubic-bezier(.18,.84,.24,1)' },
                { offset: at, translate: `${reach}px 0px`, transform: 'scale(1.07, .94)' }
            ];
            if (plan.beats >= 2) {
                for (let b = 1; b < plan.beats; b++) {
                    const beatAt = Math.min(.9, (plan.contact + b * plan.spacing) / total);
                    const prev = Math.max(at + .02, beatAt - .07);
                    lungeFrames.push({ offset: prev, translate: `${reach - 22}px -12px`, transform: 'rotate(-5deg)' });
                    lungeFrames.push({ offset: beatAt, translate: `${reach + 10}px 0px`, transform: 'scale(1.08, .94) rotate(5deg)' });
                }
            } else {
                lungeFrames.push({ offset: stop, translate: `${reach}px 0px`, transform: 'scale(1, 1)' });
            }
            lungeFrames.push({ offset: Math.min(.95, stop + (1 - stop) * .5), translate: `${reach * .45}px -24px`, transform: 'rotate(-6deg)' });
            lungeFrames.push({ translate: '0px 0px', transform: 'scale(1, 1)' });
            Director.stepAnim = wrap.animate(lungeFrames, { duration: total });
            [0.4, 0.62, 0.82].forEach(f => this.later(Math.round(plan.contact * f), () => this.ghost(arena, heroEl, color, 0, 0, 1, 250)));
            if (plan.heavy || plan.beats >= 2) this.speedLines(arena, color, Math.round(plan.contact * .88));
        } else if (mode === 'volley') {
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px', transform: 'rotate(0deg)' },
                { offset: at * .36, translate: '-26px 4px', transform: 'rotate(-9deg) scale(1.05, .94)' },
                { offset: at * .68, translate: '52px -12px', transform: 'rotate(8deg) scale(1.04, .98)', easing: 'cubic-bezier(.16,.86,.24,1)' },
                { offset: at, translate: '38px 0px', transform: 'rotate(2deg)' },
                { translate: '0px 0px', transform: 'rotate(0deg)' }
            ], { duration: total });
            this.later(Math.round(plan.contact * .4), () => {
                this.ring(arena, hcx + hr.width * .32, hcy - 6, 118, color, 320);
                this.ghost(arena, heroEl, color, 0, 0, 1, 240);
            });
        } else if (mode === 'scan') {
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px' },
                { offset: at * .45, translate: '22px -6px' },
                { offset: stop, translate: '22px -4px' },
                { translate: '0px 0px' }
            ], { duration: total });
            this.reticle(arena, fcx, fcy, color, Math.max(640, total));
            this.speedLines(arena, color, 420);
        } else if (mode === 'drain') {
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px' },
                { offset: at * .45, translate: '34px -8px' },
                { offset: stop, translate: '20px 0px' },
                { translate: '0px 0px' }
            ], { duration: total });
            this.ring(arena, fcx, fcy, 155, '#d678ff', 420);
            this.later(Math.round(plan.contact * .55), () => this.pillar(arena, hcx, hcy, '#88ffb8', 560));
        } else if (mode === 'guard') {
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px', transform: 'scale(1, 1)' },
                { offset: at * .34, translate: '-10px 6px', transform: 'scale(1.08, .92)' },
                { offset: at * .78, translate: '24px -6px', transform: 'scale(1.04, 1.04)' },
                { offset: stop, translate: '18px 0px', transform: 'scale(1.02, .98)' },
                { translate: '0px 0px', transform: 'scale(1, 1)' }
            ], { duration: total });
            this.shieldDome(arena, hcx + hr.width * .16, hcy, color, Math.max(620, total * .92));
        } else if (mode === 'roar') {
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px', transform: 'scale(1)' },
                { offset: at * .35, translate: '-12px 6px', transform: 'scale(1.08, .9)' },
                { offset: at * .75, translate: '16px -14px', transform: 'scale(1.12, 1.06)' },
                { translate: '0px 0px', transform: 'scale(1)' }
            ], { duration: total });
            this.ring(arena, hcx, hcy, 220, color, 460);
            this.later(140, () => this.ring(arena, hcx, hcy, 300, '#ffcf70', 480));
            this.cameraPunch(arena, true, 0);
        } else {
            // channel / heal / buff / energy / zen
            Director.stepAnim = wrap.animate([
                { translate: '0px 0px', transform: 'scale(1)' },
                { offset: at * .42, translate: '0px -18px', transform: 'scale(1.05)' },
                { offset: stop, translate: '0px -12px', transform: 'scale(1.03)' },
                { translate: '0px 0px', transform: 'scale(1)' }
            ], { duration: total });
            this.pillar(arena, hcx, hcy, color, Math.max(620, total * .92));
        }
        return true;
    },
    popNum(arena, cx, cy, text, color, big = false) {
        if (!arena || !text) return;
        const el = this.trackNode(document.createElement('div'), big ? 'cb-popnum cb-popnum-big' : 'cb-popnum', 660);
        el.style.setProperty('--cb-ink', color);
        el.style.left = Math.round(cx) + 'px';
        el.style.top = Math.round(Math.max(46, cy - 34)) + 'px';
        el.textContent = text;
        arena.append(el);
        this.anims.push(el.animate([
            { opacity: 0, transform: 'translate(-50%,-10%) scale(.42)', easing: 'cubic-bezier(.16,.92,.26,1.15)' },
            { offset: .22, opacity: 1, transform: 'translate(-50%,-62%) scale(1.18)' },
            { offset: .76, opacity: 1, transform: 'translate(-50%,-86%) scale(1.02)', easing: 'ease-in' },
            { opacity: 0, transform: 'translate(-50%,-122%) scale(.9)' }
        ], { duration: 620, easing: 'linear', fill: 'forwards' }));
    },
    // Called on every hit beat from Impact.contact(scene, hit, i)
    hit(scene, hit, i) {
        SFX.combatHit?.(scene, hit, i);
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const foeEl = document.getElementById('enemy-fight-sprite');
        if (!arena || !foeEl) return;

        const ar = arena.getBoundingClientRect();
        const fr = foeEl.getBoundingClientRect();
        const cx = fr.left - ar.left + fr.width * (.44 + (i % 2 ? .08 : -.04));
        const cy = fr.top - ar.top + fr.height * (.48 + (i % 3 - 1) * .08);
        const color = hit.bonus ? '#e7b3ff' : this.palette({ cid: scene.card?.id || '' }, scene.card || {}, scene.plan || {});
        const heavy = hit.damage >= 14 || scene.plan?.heavy || i === scene.sequence.length - 1 && scene.sequence.length > 1;

        if (hit.damage > 0) {
            const angles = [-32, 34, -8, 22];
            const angle = angles[i % angles.length];
            const slashSize = Math.min(ar.height * (heavy ? .86 : .68), heavy ? 248 : 192);
            this.slash(arena, cx, cy, slashSize, color, angle, heavy ? 390 : 300);
            if (heavy && i === scene.sequence.length - 1) {
                this.slash(arena, cx, cy, slashSize * .84, '#ffffff', angle + 72, 320);
            }
            this.ring(arena, cx, cy, heavy ? 210 : 148, color, heavy ? 420 : 310);
            this.burst(arena, cx, cy, color, heavy);
            this.cameraPunch(arena, heavy, -4);
            this.popNum(arena, Math.min(ar.width - 54, cx + 64), cy + 6, `−${hit.damage}${heavy ? '!' : ''}`, color, heavy);
            if (hit.hp <= 0 && scene?.foe && !scene.foe._koShown) {
                scene.foe._koShown = true;
                this.koFinish(!!scene.foe.isBoss);
            } else if (hit.hp > 0 && scene?.foe) {
                if (hit.hp / Math.max(1, scene.foe.maxHp) <= 0.32) TacticsHUD?.banter?.('lowHp');
                else if (hit.damage >= 18) TacticsHUD?.banter?.('bigHit');
            }
        } else if (hit.blocked > 0) {
            this.ring(arena, cx - 18, cy, 152, '#80e8ff', 340);
            this.burst(arena, cx - 18, cy, '#80e8ff', !hit.block);
            if (!hit.block) this.popNum(arena, cx, cy - 26, 'GUARD BROKEN!', '#ffe066', true);
        }
    },

    // ── COMBO CHAIN BADGE, ENEMY CHOREOGRAPHY, PARRY, BOSS PHASE 2 & KO ──────
    comboBadge(arena, count, color, lifetime = 920) {
        arena.querySelectorAll('.cb-combo').forEach(n => n.remove());
        const tag = count >= 4 ? 'LIMIT SURGE' : count === 3 ? 'TRIPLE FLUSH' : 'CHAIN COMBO';
        const el = this.trackNode(document.createElement('div'), 'cb-combo', lifetime);
        el.style.setProperty('--cb-ink', count >= 4 ? '#ffdf6e' : color);
        el.innerHTML = `<b>${count} CHAIN!</b><small>${tag}</small>`;
        arena.append(el);
        this.anims.push(el.animate([
            { opacity: 0, translate: '26px 0', scale: '.82', easing: 'cubic-bezier(.18,.86,.28,1)' },
            { offset: .14, opacity: 1, translate: '0 0', scale: '1.08', easing: 'ease-out' },
            { offset: .24, opacity: 1, translate: '0 0', scale: '1' },
            { offset: .84, opacity: 1, translate: '0 0', scale: '1', easing: 'ease-in' },
            { opacity: 0, translate: '14px 0', scale: '.94' }
        ], { duration: Math.max(580, lifetime - 40), easing: 'linear', fill: 'forwards' }));
    },

    callout(arena, smallText, bigText, color, duration = 980, topPct = '26%') {
        arena.querySelectorAll('.cb-callout').forEach(n => n.remove());
        const el = this.trackNode(document.createElement('div'), 'cb-callout', duration + 90);
        el.style.setProperty('--cb-ink', color);
        el.style.top = topPct;
        el.innerHTML = `<small>${smallText}</small><strong>${bigText}</strong>`;
        arena.append(el);
        this.anims.push(el.animate([
            { opacity: 0, translate: '-50% 10px', scale: '.72', easing: 'cubic-bezier(.16,.88,.26,1)' },
            { offset: .15, opacity: 1, translate: '-50% 0', scale: '1.08', easing: 'ease-out' },
            { offset: .26, opacity: 1, translate: '-50% 0', scale: '1' },
            { offset: .82, opacity: 1, translate: '-50% 0', scale: '1', easing: 'ease-in' },
            { opacity: 0, translate: '-50% -14px', scale: '.94' }
        ], { duration, easing: 'linear', fill: 'forwards' }));
    },

    vignette(arena, color, duration = 340) {
        const el = this.trackNode(document.createElement('div'), 'cb-vignette', duration + 50);
        el.style.setProperty('--cb-ink', color);
        arena.append(el);
        this.anims.push(el.animate([
            { opacity: 0 },
            { offset: .18, opacity: .92 },
            { opacity: 0 }
        ], { duration, easing: 'ease-out', fill: 'forwards' }));
    },

    enemyPalette(phase, form) {
        if (form && /acid|toxin|poison|sludge|toot/i.test(form)) return '#a8ff56';
        if (form && /wave|splash|water|undertow|foam|bubble|rinse/i.test(form)) return '#5ee8ff';
        if (S.enemy?.isBoss || form === 'thronefall' || form === 'regal-rocket') return '#ff5c42';
        if (S.enemy?.name?.includes('Goldie')) return '#ffbe4d';
        return '#ff6470';
    },

    // Called at start of Counterplay.turn — full reverse enemy attack choreography!
    enemyStage(phase, strike, form, impactMs, totalMs) {
        SFX.enemyStage?.(phase, strike, form);
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const heroEl = document.getElementById('hero-fight-sprite');
        const foeEl = document.getElementById('enemy-fight-sprite');
        const foeWrap = document.getElementById('enemy-sprite-wrap');
        if (!arena || !heroEl || !foeEl || !foeWrap) return;

        const color = this.enemyPalette(phase, form);
        const ar = arena.getBoundingClientRect();
        const hr = heroEl.getBoundingClientRect();
        const fr = foeEl.getBoundingClientRect();
        const fcx = fr.left - ar.left + fr.width * .5;
        const fcy = fr.top - ar.top + fr.height * .52;
        const gap = Math.max(70, fr.left - hr.right);
        const moveName = (phase?.lbl || 'Enemy Strike').split(' — ')[0];
        const role = S.enemy?.isBoss ? 'ROYAL ART' : S.enemy?.name?.includes('Goldie') ? 'IMPERIAL ART' : 'ENEMY ART';

        // Enemy skill callout banner
        arena.querySelectorAll('.cb-banner').forEach(n => n.remove());
        const ban = this.trackNode(document.createElement('div'), 'cb-banner cb-enemy-banner', totalMs + 220);
        ban.style.setProperty('--cb-ink', color);
        ban.innerHTML = `<span class="cb-ban-copy"><small>${role} · ${S.enemy?.name || 'Foe'}</small><b>${moveName}</b></span>`;
        arena.append(ban);
        this.anims.push(ban.animate([
            { opacity: 0, translate: '-50% -18px', scale: '.88', easing: 'cubic-bezier(.2,.84,.28,1)' },
            { offset: .16, opacity: 1, translate: '-50% 0', scale: '1.04', easing: 'ease-out' },
            { offset: .84, opacity: 1, translate: '-50% 0', scale: '1', easing: 'ease-in' },
            { opacity: 0, translate: '-50% -10px', scale: '.95' }
        ], { duration: Math.max(660, totalMs + 120), easing: 'linear', fill: 'forwards' }));

        // Threat spotlight on the attacking foe
        const glow = this.trackNode(document.createElement('div'), 'cb-spotlight', totalMs + 120);
        glow.style.setProperty('--cb-ink', color);
        glow.style.setProperty('--cb-x', fcx + 'px');
        glow.style.setProperty('--cb-y', fcy + 'px');
        arena.append(glow);
        this.anims.push(glow.animate([
            { opacity: 0 },
            { offset: .28, opacity: .54 },
            { offset: .78, opacity: .36 },
            { opacity: 0 }
        ], { duration: Math.max(520, totalMs), easing: 'ease-out', fill: 'forwards' }));

        // Skip moving #enemy-sprite-wrap for moves with bespoke sprite choreography
        const bespoke = ['moon-dive', 'thronefall', 'regal-rocket'].includes(form) || (S.enemy?.isBoss && S.enemy?.phaseTwo);
        const ranged = !!form && /acid|toxin|poison|wave|splash|foam|bubble|bolt|beam|toot|dart|steam|orb|comet|rocket/i.test(form);

        if (!bespoke) {
            if (this.enemyAnim) { try { this.enemyAnim.cancel(); } catch {} }
            const span = Math.max(520, impactMs + 340);
            const at = Math.min(.72, Math.max(.34, impactMs / span));
            const stop = Math.min(.88, at + .14);
            if (!ranged) {
                // Physical melee rush across the arena toward the hero!
                const lunge = -Math.min(gap * .72 + 24, ar.width * .4);
                this.enemyAnim = foeWrap.animate([
                    { translate: '0px 0px', transform: 'scale(1, 1)' },
                    { offset: at * .34, translate: '22px 4px', transform: 'scale(1.06, .93)' },
                    { offset: at * .78, translate: `${lunge * .86}px -16px`, transform: 'scale(1.03, .98) rotate(-5deg)', easing: 'cubic-bezier(.18,.84,.24,1)' },
                    { offset: at, translate: `${lunge}px 0px`, transform: 'scale(1.08, .93)' },
                    { offset: stop, translate: `${lunge}px 0px`, transform: 'scale(1, 1)' },
                    { translate: '0px 0px', transform: 'scale(1, 1)' }
                ], { duration: span });
                this.speedLines(arena, color, Math.round(impactMs * .95), true);
                [0.42, 0.7].forEach(f => this.later(Math.round(impactMs * f), () => this.ghost(arena, foeEl, color, 0, 0, -1, 240)));
            } else {
                // Ranged cast recoil + launch shockwave ring
                this.enemyAnim = foeWrap.animate([
                    { translate: '0px 0px', transform: 'scale(1, 1)' },
                    { offset: at * .42, translate: '20px -6px', transform: 'scale(1.06, .95)' },
                    { offset: at, translate: '-26px -4px', transform: 'scale(1.04, 1.02)' },
                    { translate: '0px 0px', transform: 'scale(1, 1)' }
                ], { duration: span });
                this.later(Math.round(impactMs * .45), () => this.ring(arena, fcx - fr.width * .28, fcy, 136, color, 340));
            }
        } else {
            this.speedLines(arena, color, Math.round(Math.max(320, impactMs)), true);
        }
    },

    // Called on every hit beat from Counterplay.contact(scene, beat, i)
    enemyHit(scene, beat, i) {
        SFX.enemyHit?.(beat, i, scene?.beats?.length || 1);
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const heroEl = document.getElementById('hero-fight-sprite');
        if (!arena || !heroEl) return;

        const ar = arena.getBoundingClientRect();
        const hr = heroEl.getBoundingClientRect();
        const hcx = hr.left - ar.left + hr.width * (.5 + (i % 2 ? -.05 : .05));
        const hcy = hr.top - ar.top + hr.height * (.52 + ((i % 3) - 1) * .06);
        const last = i === (scene?.beats?.length || 1) - 1;
        const color = this.enemyPalette(null, scene?.form);

        if (beat.taken > 0) {
            const heavy = beat.taken >= 8 || beat.hp <= 0 || (last && (scene?.beats?.length || 1) > 1);
            const angles = [148, -146, 170, -128];
            const sz = Math.min(ar.height * (heavy ? .76 : .6), heavy ? 220 : 172);
            this.slash(arena, hcx, hcy, sz, color, angles[i % angles.length], heavy ? 340 : 260);
            if (heavy && last) this.slash(arena, hcx, hcy, sz * .8, '#ffffff', angles[i % angles.length] - 68, 280);
            this.ring(arena, hcx, hcy, heavy ? 196 : 138, color, heavy ? 360 : 280);
            this.burst(arena, hcx, hcy, color, heavy);
            this.vignette(arena, color, heavy ? 380 : 240);
            this.cameraPunch(arena, heavy, 5);
        } else if (beat.held > 0) {
            // Hero's guard holds! Flash hexagonal shield dome & cyan spark ring
            this.shieldDome(arena, hcx + hr.width * .14, hcy, '#7ce8ff', 420);
            this.burst(arena, hcx + hr.width * .18, hcy, '#88f2ff', false);
            this.cameraPunch(arena, false, 3);
        }

        if ((beat.strip > 0) || (beat.held > 0 && !beat.block && (beat.taken > 0 || !last))) {
            // Shield cracked or stripped!
            this.ring(arena, hcx + 12, hcy, 178, '#ffd278', 360);
            this.burst(arena, hcx + 12, hcy, '#90eeff', true);
        }
    },

    // Called on enemy support moves (Counterplay.prepare)
    enemySupport(phase, support) {
        SFX.enemySupport?.(phase, support);
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const foeEl = document.getElementById('enemy-fight-sprite');
        if (!arena || !foeEl) return;

        const ar = arena.getBoundingClientRect();
        const fr = foeEl.getBoundingClientRect();
        const fcx = fr.left - ar.left + fr.width * .5;
        const fcy = fr.top - ar.top + fr.height * .52;
        const color = phase?.type === 'charge' ? '#ffd562' : phase?.type === 'def' ? '#7ce4ff' : phase?.type === 'snack' ? '#7effa8' : '#80f4ff';
        this.pillar(arena, fcx, fcy, color, 620);
        this.ring(arena, fcx, fcy + fr.height * .26, 178, color, 500, true);
    },

    // Dramatic Perfect Parry spectacle (hooked from Director.parry)
    parry() {
        SFX.parryRing?.();
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const heroEl = document.getElementById('hero-fight-sprite');
        if (!arena || !heroEl) return;

        const ar = arena.getBoundingClientRect();
        const hr = heroEl.getBoundingClientRect();
        const hcx = hr.left - ar.left + hr.width * .56;
        const hcy = hr.top - ar.top + hr.height * .48;
        this.shieldDome(arena, hcx + 10, hcy, '#7efce8', 680);
        this.ring(arena, hcx, hcy, 240, '#88fff0', 480);
        this.later(90, () => this.ring(arena, hcx, hcy, 310, '#fff29c', 520));
        this.burst(arena, hcx, hcy, '#88fff0', true);
        this.cameraPunch(arena, true, 4);
        this.callout(arena, 'CLEAN GUARD · RIPOSTE ARMED', 'PERFECT PARRY!', '#80ffe8', 960, '24%');
    },

    // Boss Phase 2 Awakening spectacle (hooked from Regent.sync revealDue)
    phaseShift(title = 'FELINE FURY!', sub = 'PHASE II · ROYAL THRONE AWAKENS') {
        SFX.phaseShift?.();
        TacticsHUD?.banter?.('phase2');
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const foeEl = document.getElementById('enemy-fight-sprite');
        if (!arena || !foeEl) return;

        const ar = arena.getBoundingClientRect();
        const fr = foeEl.getBoundingClientRect();
        const fcx = fr.left - ar.left + fr.width * .5;
        const fcy = fr.top - ar.top + fr.height * .5;
        this.vignette(arena, '#ff4d36', 640);
        this.pillar(arena, fcx, fcy, '#ff7340', 840);
        this.ring(arena, fcx, fcy, 250, '#ff8e42', 560);
        this.later(120, () => this.ring(arena, fcx, fcy, 340, '#ffd86b', 620));
        this.burst(arena, fcx, fcy, '#ff9848', true);
        this.cameraPunch(arena, true, -7);
        this.callout(arena, sub, title, '#ff9848', 1180, '22%');
    },

    // Dramatic KO finisher burst (hooked from G.enemyDefeated)
    koFinish(isBoss = false) {
        SFX.koBoom?.(isBoss);
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const foeEl = document.getElementById('enemy-fight-sprite');
        if (!arena || !foeEl) return;

        const ar = arena.getBoundingClientRect();
        const fr = foeEl.getBoundingClientRect();
        const fcx = fr.left - ar.left + fr.width * .5;
        const fcy = fr.top - ar.top + fr.height * .48;
        const color = isBoss ? '#ffbe48' : '#ffe885';

        const flash = this.trackNode(document.createElement('div'), 'cb-ko-flash', isBoss ? 680 : 480);
        flash.style.setProperty('--cb-ink', color);
        flash.style.setProperty('--cb-x', fcx + 'px');
        flash.style.setProperty('--cb-y', fcy + 'px');
        arena.append(flash);
        this.anims.push(flash.animate([
            { opacity: 0 },
            { offset: .14, opacity: 1 },
            { offset: .36, opacity: .72 },
            { opacity: 0 }
        ], { duration: isBoss ? 640 : 440, easing: 'ease-out', fill: 'forwards' }));

        this.ring(arena, fcx, fcy, isBoss ? 340 : 250, color, 580);
        this.later(80, () => this.ring(arena, fcx, fcy, isBoss ? 440 : 320, '#ffffff', 640));
        this.burst(arena, fcx, fcy, color, true);
        this.cameraPunch(arena, true, -8);
        this.callout(arena, isBoss ? 'THRONE CLAIMED' : 'ENEMY VANQUISHED', isBoss ? 'ROYAL KNOCKOUT!' : 'KNOCKOUT!', color, isBoss ? 1150 : 880, '24%');
    },

    // Bristol Stance Shift arena aura (hooked from Director.stance)
    stanceShift(stance = 'log', badge = 'ZEN FORM', desc = '') {
        SFX.stanceShift?.(stance);
        if (Director.reduced()) return;
        const arena = document.querySelector('#s-fight .f-arena');
        const heroEl = document.getElementById('hero-fight-sprite');
        if (!arena || !heroEl) return;

        const ar = arena.getBoundingClientRect();
        const hr = heroEl.getBoundingClientRect();
        const hcx = hr.left - ar.left + hr.width * .5;
        const hcy = hr.top - ar.top + hr.height * .52;
        const palette = { pebble: '#e8b86d', log: '#ffe57a', spasm: '#d682ff', deluge: '#62efff' };
        const color = palette[stance] || '#ffe57a';
        const label = String(badge || stance).split('·').pop().trim().toUpperCase();

        if (stance === 'pebble') {
            this.shieldDome(arena, hcx, hcy, color, 620);
        } else if (stance === 'spasm') {
            this.speedLines(arena, color, 460);
            this.ring(arena, hcx, hcy, 210, color, 420);
        } else if (stance === 'deluge') {
            this.pillar(arena, hcx, hcy, color, 720);
            this.ring(arena, hcx, hcy, 290, color, 500);
            this.burst(arena, hcx, hcy, color, true);
            this.cameraPunch(arena, true, -5);
        } else {
            this.pillar(arena, hcx, hcy, color, 660);
            this.ring(arena, hcx, hcy + hr.height * .26, 210, color, 480, true);
        }
        this.callout(arena, 'BRISTOL STANCE SHIFT', label, color, 880, '22%');
    }
};
