// Bespoke 1.4–1.8s Per-Card Illustrated Prop & 60fps Canvas Cinema Engine.
// Powered by CardProps.defs (56 unique cards -> 56 unique hand-crafted SVG props, zero duplicates).
const CardCinema = {
    raf: 0,
    activeCanvas: null,
    _svgId: 0,
    _handBound: false,
    weaponCards: new Set(['basic_punch', 'plunger_comet', 'colonic_slam', 'double_flush', 'fusion_counterpounce']),
    stats: { played: 0, reactions: 0, lastCard: null, lastTheme: null },

    clear() {
        cancelAnimationFrame(this.raf);
        this.raf = 0;
        this.activeCanvas?.remove();
        this.activeCanvas = null;
        document.getElementById('s-fight')?.classList.remove('cc-cinematic-active');
    },

    // Automatically inject a cel-shaded painterly 3D bevel + glossy specular rim highlight into ALL 56 SVGs!
    enhanceSvg(rawSvg) {
        if (!rawSvg || !rawSvg.includes('<svg')) return rawSvg;
        const fid = 'cc-bevel-' + (++this._svgId);
        const filterDef = `<defs><filter id="${fid}" x="-18%" y="-18%" width="136%" height="136%" color-interpolation-filters="sRGB">` +
            `<feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="blur"/>` +
            `<feSpecularLighting in="blur" surfaceScale="3.2" specularConstant="0.62" specularExponent="22" lighting-color="#fff8e8" result="spec">` +
            `<fePointLight x="-80" y="-120" z="180"/></feSpecularLighting>` +
            `<feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip"/>` +
            `<feComposite in="SourceGraphic" in2="specClip" operator="arithmetic" k1="0" k2="1" k3="0.58" k4="0"/>` +
            `</filter></defs>`;
        const openEnd = rawSvg.indexOf('>');
        const closeStart = rawSvg.lastIndexOf('</svg>');
        if (openEnd < 0 || closeStart < 0) return rawSvg;
        return rawSvg.slice(0, openEnd + 1) + filterDef + `<g filter="url(#${fid})">` + rawSvg.slice(openEnd + 1, closeStart) + `</g></svg>`;
    },

    // Tactile hand card hover elemental glow & parchment brush SFX
    bindHandGlow() {
        if (this._handBound) return;
        this._handBound = true;
        document.addEventListener('pointerover', (e) => {
            const cardEl = e.target?.closest?.('#hand-area [data-card-id]');
            if (!cardEl || cardEl === this._lastHovered) return;
            this._lastHovered = cardEl;
            const cid = cardEl.dataset.cid || cardEl.dataset.cardId;
            const def = typeof CardProps !== 'undefined' ? CardProps.defs[cid] : null;
            if (def?.ink) cardEl.style.setProperty('--card-ink', def.ink);
            if (!cardEl.classList.contains('unafford')) SFX.cardHover?.();
        }, { passive: true });
    },

    specFor(inst, card) {
        const cid = inst?.cid || '';
        if (typeof CardProps !== 'undefined' && CardProps.defs[cid]) return CardProps.defs[cid];
        return CardProps.defs.basic_punch;
    },

    themeFor(inst, card, plan) {
        return this.specFor(inst, card).sfx || 'punch';
    },

    // 18 distinct physical prop motion choreographies tailored to each card's object!
    motionFrames(motion, coords, contact, total, size) {
        const { hcx, hcy, fcx, fcy } = coords;
        const at = Math.min(0.76, Math.max(0.46, contact / total));
        const [w, h] = size;
        const dx = fcx - hcx - w * 0.45, dy = fcy - hcy;

        switch (motion) {
            case 'hotsauce':
                return {
                    left: fcx - w * 0.62, top: Math.max(10, fcy - h - 18),
                    frames: [
                        { opacity: 0, transform: 'translate(-110px, 44px) rotate(-25deg) scale(.4)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .18, opacity: 1, transform: 'translate(0px, -10px) rotate(-135deg) scale(1.12)', easing: 'ease-in-out' },
                        { offset: .35, opacity: 1, transform: 'translate(10px, 16px) rotate(-158deg) scale(1.14)', easing: 'ease-in-out' },
                        { offset: .5, opacity: 1, transform: 'translate(-6px, -12px) rotate(-132deg) scale(1.1)', easing: 'ease-in-out' },
                        { offset: .66, opacity: 1, transform: 'translate(12px, 20px) rotate(-162deg) scale(1.18)', easing: 'ease-out' },
                        { offset: .84, opacity: 1, transform: 'translate(8px, 6px) rotate(-148deg) scale(1.06)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(22px, -38px) rotate(-110deg) scale(.72)' }
                    ]
                };
            case 'pourFoe':
                return {
                    left: fcx - w * 0.56, top: Math.max(10, fcy - h - 18),
                    frames: [
                        { opacity: 0, transform: 'translate(-95px, 38px) rotate(-20deg) scale(.4)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .22, opacity: 1, transform: 'translate(0px, -8px) rotate(-122deg) scale(1.12)' },
                        { offset: .56, opacity: 1, transform: 'translate(10px, 16px) rotate(-144deg) scale(1.18)' },
                        { offset: .84, opacity: 1, transform: 'translate(4px, 4px) rotate(-130deg) scale(1.06)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(18px, -36px) rotate(-95deg) scale(.72)' }
                    ]
                };
            case 'pourSelf':
                return {
                    left: hcx - w * 0.5, top: Math.max(10, hcy - h - 22),
                    frames: [
                        { opacity: 0, transform: 'translateY(-38px) rotate(0deg) scale(.4)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .22, opacity: 1, transform: 'translateY(0px) rotate(-52deg) scale(1.14)' },
                        { offset: .64, opacity: 1, transform: 'translateY(6px) rotate(-66deg) scale(1.18)' },
                        { offset: .84, opacity: 1, transform: 'translateY(-4px) rotate(-42deg) scale(1.06)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translateY(-36px) rotate(-12deg) scale(.72)' }
                    ]
                };
            case 'dragonHead':
                return {
                    left: hcx - 10, top: Math.max(14, hcy - h * 0.65),
                    frames: [
                        { opacity: 0, transform: 'translate(-50px, 16px) scale(.35) rotate(-18deg)', easing: 'cubic-bezier(.16,.9,.24,1)' },
                        { offset: .18, opacity: 1, transform: 'translate(14px, -6px) scale(1.18) rotate(4deg)' },
                        { offset: .48, opacity: 1, transform: 'translate(22px, -10px) scale(1.26) rotate(-4deg)' },
                        { offset: .82, opacity: 1, transform: 'translate(18px, -6px) scale(1.18) rotate(2deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(-12px, 12px) scale(.75)' }
                    ]
                };
            case 'chili':
                return {
                    left: hcx, top: hcy - h * 0.5,
                    frames: [
                        { opacity: 0, transform: 'translate(-16px, 0) scale(.35) rotate(-18deg)', easing: 'cubic-bezier(.18,.86,.26,1)' },
                        { offset: .24, opacity: 1, transform: `translate(${dx * .46}px, ${dy - 36}px) scale(1.14) rotate(10deg)` },
                        { offset: at * .84, opacity: 1, transform: `translate(${dx}px, ${dy - 8}px) scale(1.38) rotate(-10deg)` },
                        { offset: at, opacity: 1, transform: `translate(${dx + 14}px, ${dy}px) scale(1.62) rotate(12deg)` },
                        { offset: at + .14, opacity: 0, transform: `translate(${dx + 24}px, ${dy}px) scale(2.1) rotate(24deg)` },
                        { opacity: 0, transform: `translate(${dx + 24}px, ${dy}px) scale(2.1)` }
                    ]
                };
            case 'chop':
                return {
                    left: fcx - w * 0.58, top: Math.max(8, fcy - h - 30),
                    frames: [
                        { opacity: 0, transform: 'translate(-66px, -36px) rotate(-75deg) scale(.5)', easing: 'cubic-bezier(.18,.84,.24,1)' },
                        { offset: .32, opacity: 1, transform: 'translate(-22px, -24px) rotate(-52deg) scale(1.16)' },
                        { offset: at * .86, opacity: 1, transform: 'translate(-10px, -32px) rotate(-62deg) scale(1.22)', easing: 'cubic-bezier(.78,.04,.92,.2)' },
                        { offset: at, opacity: 1, transform: 'translate(22px, 82px) rotate(26deg) scale(1.2)' },
                        { offset: Math.min(.9, at + .18), opacity: 1, transform: 'translate(24px, 78px) rotate(22deg) scale(1.14)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(34px, 58px) rotate(12deg) scale(.86)' }
                    ]
                };
            case 'dropFoe':
                return {
                    left: fcx - w * 0.5, top: fcy - h * 0.5,
                    frames: [
                        { opacity: 0, transform: 'translate(0, -170px) scale(.65) rotate(-10deg)', easing: 'cubic-bezier(.66,.02,.88,.22)' },
                        { offset: .26, opacity: 1, transform: 'translate(0, -110px) scale(1.06) rotate(-4deg)', easing: 'cubic-bezier(.78,.04,.92,.2)' },
                        { offset: at, opacity: 1, transform: 'translate(0, 6px) scale(1.26, .88) rotate(3deg)' },
                        { offset: Math.min(.88, at + .16), opacity: 1, transform: 'translate(0, -6px) scale(1.12) rotate(0deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(0, 14px) scale(.85)' }
                    ]
                };
            case 'watch':
                return {
                    left: hcx + 46, top: Math.max(16, hcy - h * 0.72),
                    frames: [
                        { opacity: 0, transform: 'scale(.25) rotate(-30deg)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .18, opacity: 1, transform: 'scale(1.15) rotate(6deg)' },
                        { offset: .52, opacity: 1, transform: 'scale(1.24) rotate(-6deg)' },
                        { offset: .8, opacity: 1, transform: 'scale(1.3) rotate(4deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'scale(1.52) rotate(18deg)' }
                    ]
                };
            case 'lever':
                return {
                    left: hcx + 38, top: Math.max(18, hcy - h * 0.9),
                    frames: [
                        { opacity: 0, transform: 'scale(.4) rotate(-14deg)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .18, opacity: 1, transform: 'scale(1.12) rotate(0deg)' },
                        { offset: .38, opacity: 1, transform: 'scale(1.14) rotate(36deg)' },
                        { offset: .54, opacity: 1, transform: 'scale(1.12) rotate(4deg)' },
                        { offset: .74, opacity: 1, transform: 'scale(1.16) rotate(40deg)' },
                        { offset: .86, opacity: 1, transform: 'scale(1.08) rotate(24deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'scale(.75) rotate(10deg)' }
                    ]
                };
            case 'arrow':
                return {
                    left: hcx + 12, top: hcy - h * 0.5,
                    frames: [
                        { opacity: 0, transform: 'translate(-28px, 0) scale(.6)' },
                        { offset: .22, opacity: 1, transform: 'translate(-20px, 0) scale(1.06)' },
                        { offset: at * .78, opacity: 1, transform: 'translate(-36px, 0) scale(1.08)', easing: 'cubic-bezier(.78,.02,.92,.25)' },
                        { offset: at, opacity: 1, transform: `translate(${dx}px, ${dy}px) rotate(-3deg) scale(1.14)` },
                        { offset: at + .06, opacity: 1, transform: `translate(${dx}px, ${dy}px) rotate(4deg) scale(1.12)` },
                        { offset: at + .12, opacity: 1, transform: `translate(${dx}px, ${dy}px) rotate(-2deg) scale(1.1)` },
                        { offset: .86, opacity: 1, transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(1.08)`, easing: 'ease-in' },
                        { opacity: 0, transform: `translate(${dx + 14}px, ${dy}px) scale(.9)` }
                    ]
                };
            case 'arc':
                return {
                    left: hcx, top: hcy - h * 0.5,
                    frames: [
                        { opacity: 0, transform: 'translate(0, 0) scale(.45) rotate(0deg)' },
                        { offset: .18, opacity: 1, transform: `translate(${dx * .28}px, ${dy - 74}px) scale(1.05) rotate(160deg)` },
                        { offset: .45, opacity: 1, transform: `translate(${dx * .68}px, ${dy - 92}px) scale(1.16) rotate(360deg)` },
                        { offset: at * .92, opacity: 1, transform: `translate(${dx}px, ${dy - 10}px) scale(1.32) rotate(560deg)` },
                        { offset: at, opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(1.9) rotate(600deg)` },
                        { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(2)` }
                    ]
                };
            case 'meteor':
                return {
                    left: fcx - w * 0.5, top: fcy - h * 0.5,
                    frames: [
                        { opacity: 0, transform: 'translate(-250px, -165px) rotate(136deg) scale(.55)', easing: 'cubic-bezier(.55,.04,.88,.24)' },
                        { offset: .22, opacity: 1, transform: 'translate(-165px, -118px) rotate(136deg) scale(1.06)' },
                        { offset: at, opacity: 1, transform: 'translate(0px, 4px) rotate(142deg) scale(1.32)' },
                        { offset: Math.min(.9, at + .16), opacity: 1, transform: 'translate(4px, 0px) rotate(136deg) scale(1.18)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(18px, -28px) rotate(120deg) scale(.85)' }
                    ]
                };
            case 'surf':
                return {
                    left: hcx, top: hcy - h * 0.45,
                    frames: [
                        { opacity: 0, transform: 'translate(-30px, 18px) scale(.5) rotate(-14deg)', easing: 'cubic-bezier(.18,.86,.26,1)' },
                        { offset: .24, opacity: 1, transform: `translate(${dx * .35}px, ${dy - 36}px) scale(1.12) rotate(-8deg)` },
                        { offset: .56, opacity: 1, transform: `translate(${dx * .78}px, ${dy - 22}px) scale(1.22) rotate(8deg)` },
                        { offset: at, opacity: 1, transform: `translate(${dx + 12}px, ${dy}px) scale(1.26) rotate(-6deg)` },
                        { offset: .86, opacity: 1, transform: `translate(${dx + 38}px, ${dy - 14}px) scale(1.12) rotate(10deg)`, easing: 'ease-in' },
                        { opacity: 0, transform: `translate(${dx + 90}px, ${dy - 24}px) scale(.8)` }
                    ]
                };
            case 'guard':
                return {
                    left: hcx + 28, top: Math.max(18, hcy - h * 0.52),
                    frames: [
                        { opacity: 0, transform: 'translateY(-64px) scale(.4) rotate(-18deg)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .24, opacity: 1, transform: 'translateY(6px) scale(1.14) rotate(4deg)' },
                        { offset: .46, opacity: 1, transform: 'translateY(0px) scale(1.08) rotate(0deg)' },
                        { offset: .84, opacity: 1, transform: 'translateY(0px) scale(1.1) rotate(0deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translateY(-14px) scale(1.26)' }
                    ]
                };
            case 'scan':
                return {
                    left: fcx - w * 0.5, top: fcy - h * 0.52,
                    frames: [
                        { opacity: 0, transform: 'translate(-110px, 36px) scale(.45) rotate(-24deg)', easing: 'cubic-bezier(.18,.86,.26,1)' },
                        { offset: .24, opacity: 1, transform: 'translate(-22px, -20px) scale(1.16) rotate(-8deg)' },
                        { offset: .52, opacity: 1, transform: 'translate(22px, 12px) scale(1.22) rotate(10deg)' },
                        { offset: .8, opacity: 1, transform: 'translate(0px, -4px) scale(1.26) rotate(0deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translate(16px, -30px) scale(.85) rotate(14deg)' }
                    ]
                };
            case 'spinHero':
                return {
                    left: hcx - w * 0.5, top: Math.max(12, hcy - h * 0.92),
                    frames: [
                        { opacity: 0, transform: 'scale(.25) rotate(0deg)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .22, opacity: 1, transform: 'scale(1.18) rotate(180deg)' },
                        { offset: .78, opacity: 1, transform: 'scale(1.16) rotate(540deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'scale(1.36) rotate(720deg)' }
                    ]
                };
            case 'overheadHero':
                return {
                    left: hcx - w * 0.42, top: Math.max(12, hcy - h - 18),
                    frames: [
                        { opacity: 0, transform: 'translateY(36px) scale(.3) rotate(-14deg)', easing: 'cubic-bezier(.16,.88,.26,1)' },
                        { offset: .22, opacity: 1, transform: 'translateY(-4px) scale(1.16) rotate(8deg)' },
                        { offset: .54, opacity: 1, transform: 'translateY(4px) scale(1.18) rotate(-10deg)' },
                        { offset: .82, opacity: 1, transform: 'translateY(-6px) scale(1.12) rotate(4deg)', easing: 'ease-in' },
                        { opacity: 0, transform: 'translateY(-34px) scale(.82)' }
                    ]
                };
            default: // 'punch'
                return {
                    left: hcx, top: hcy - h * 0.5,
                    frames: [
                        { opacity: 0, transform: 'translate(-36px, 0) scale(.45)' },
                        { offset: .25, opacity: 1, transform: 'translate(-44px, 4px) scale(1.08) rotate(-10deg)', easing: 'cubic-bezier(.78,.04,.9,.22)' },
                        { offset: at, opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(1.42) rotate(4deg)` },
                        { offset: Math.min(.9, at + .15), opacity: 1, transform: `translate(${dx + 8}px, ${dy}px) scale(1.26)`, easing: 'ease-in' },
                        { opacity: 0, transform: `translate(${dx + 22}px, ${dy}px) scale(.85)` }
                    ]
                };
        }
    },

    stageProp(arena, spec, coords, contact, total) {
        if (!spec?.svg) return;
        const prop = CombatAnim.trackNode(document.createElement('div'), 'cc-prop', total + 120);
        prop.dataset.prop = spec.motion;
        prop.style.setProperty('--cc-ink', spec.ink);
        prop.innerHTML = this.enhanceSvg(spec.svg);

        const m = this.motionFrames(spec.motion, coords, contact, total, spec.size || [124, 124]);
        Object.assign(prop.style, {
            left: Math.round(m.left) + 'px',
            top: Math.round(m.top) + 'px',
            width: (spec.size?.[0] || 124) + 'px',
            height: (spec.size?.[1] || 124) + 'px'
        });
        arena.append(prop);
        CombatAnim.anims.push(prop.animate(m.frames, { duration: total, easing: 'linear', fill: 'forwards' }));

        if (spec.motion === 'watch') {
            const minHand = prop.querySelector('.cc-watch-m');
            const hrHand = prop.querySelector('.cc-watch-h');
            if (minHand) {
                minHand.style.transformOrigin = '70px 92px';
                CombatAnim.anims.push(minHand.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(1080deg)' }], { duration: total, easing: 'cubic-bezier(.3,0,.4,1)' }));
            }
            if (hrHand) {
                hrHand.style.transformOrigin = '70px 92px';
                CombatAnim.anims.push(hrHand.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(240deg)' }], { duration: total, easing: 'cubic-bezier(.3,0,.4,1)' }));
            }
        }
    },

    stageOnomat(arena, word, color, x, y, delayMs) {
        if (!word) return;
        CombatAnim.later(Math.max(80, delayMs), () => {
            const el = CombatAnim.trackNode(document.createElement('div'), 'cc-onomat', 720);
            el.style.setProperty('--cc-ink', color);
            el.style.left = Math.round(x) + 'px';
            el.style.top = Math.round(Math.max(36, y - 92)) + 'px';
            el.textContent = word;
            arena.append(el);
            CombatAnim.anims.push(el.animate([
                { opacity: 0, transform: 'translate(-50%, 14px) scale(.35) rotate(-10deg)', easing: 'cubic-bezier(.16,.92,.26,1.15)' },
                { offset: .22, opacity: 1, transform: 'translate(-50%, -6px) scale(1.18) rotate(-5deg)' },
                { offset: .76, opacity: 1, transform: 'translate(-50%, -14px) scale(1.04) rotate(-3deg)', easing: 'ease-in' },
                { opacity: 0, transform: 'translate(-50%, -32px) scale(.9) rotate(0deg)' }
            ], { duration: 680, easing: 'linear', fill: 'forwards' }));
        });
    },

    drawGear(ctx, x, y, r, teeth, rot, fill, stroke) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        ctx.beginPath();
        const outer = r, inner = r * 0.82;
        for (let i = 0; i < teeth; i++) {
            const a0 = (i / teeth) * Math.PI * 2, a1 = ((i + 0.25) / teeth) * Math.PI * 2;
            const a2 = ((i + 0.5) / teeth) * Math.PI * 2, a3 = ((i + 0.75) / teeth) * Math.PI * 2;
            if (i === 0) ctx.moveTo(Math.cos(a0) * inner, Math.sin(a0) * inner);
            else ctx.lineTo(Math.cos(a0) * inner, Math.sin(a0) * inner);
            ctx.lineTo(Math.cos(a1) * outer, Math.sin(a1) * outer);
            ctx.lineTo(Math.cos(a2) * outer, Math.sin(a2) * outer);
            ctx.lineTo(Math.cos(a3) * inner, Math.sin(a3) * inner);
        }
        ctx.closePath(); ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fillStyle = '#fff5cc'; ctx.fill();
        ctx.restore();
    },

    drawBolt(ctx, x1, y1, x2, y2, jag, color, width = 3) {
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.shadowColor = color; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(x1, y1);
        for (let i = 1; i < 9; i++) {
            const u = i / 9;
            ctx.lineTo(x1 + (x2 - x1) * u + (Math.random() - 0.5) * jag, y1 + (y2 - y1) * u + (Math.random() - 0.5) * jag);
        }
        ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.2, width * 0.42); ctx.stroke();
        ctx.restore();
    },

    drawStar(ctx, x, y, outerR, innerR, rot, fill) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? outerR : innerR, a = (i * Math.PI) / 5;
            if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
        ctx.restore();
    },

    // Rich 60fps Canvas 2D Physics Handlers (covers every unique fx key in CardProps.defs!)
    fxHandlers: {
        hotsauce(ctx, { fx, fy, sc, p, elapsed, seeds }) {
            if (p > 0.15 && p < 0.86) {
                const pour = Math.min(1, (p - 0.15) / 0.45);
                ctx.strokeStyle = '#e0160c'; ctx.lineWidth = (12 + Math.sin(elapsed * 0.03) * 4) * sc; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(fx - 12 * sc, fy - 92 * sc);
                ctx.quadraticCurveTo(fx + Math.sin(elapsed * 0.025) * 14 * sc, fy - 40 * sc, fx, fy - 92 * sc + pour * 115 * sc); ctx.stroke();
                ctx.strokeStyle = '#ff9880'; ctx.lineWidth = 3.5 * sc;
                ctx.beginPath(); ctx.moveTo(fx - 14 * sc, fy - 88 * sc); ctx.lineTo(fx - 4 * sc, fy - 88 * sc + pour * 105 * sc); ctx.stroke();
                for (const s of seeds.slice(0, 20)) {
                    const gp = Math.max(0, (p - 0.24 - s.d * 0.25) * 2.2);
                    if (gp <= 0) continue;
                    const u = Math.min(1, gp);
                    const sx = fx + Math.cos(s.a) * (16 + u * 72 * s.s) * sc;
                    const sy = fy - 18 * sc + Math.sin(s.a) * (12 + u * 54 * s.r) * sc + u * u * 35 * sc;
                    const rad = (5 + s.r * 9) * sc;
                    ctx.fillStyle = s.s > 0.5 ? '#ff2a14' : '#b80a06';
                    ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#ffc0a8'; ctx.beginPath(); ctx.arc(sx - rad * 0.3, sy - rad * 0.3, rad * 0.28, 0, Math.PI * 2); ctx.fill();
                }
            }
            if (p > 0.42) {
                const burn = (p - 0.42) / 0.58;
                ctx.globalCompositeOperation = 'lighter';
                for (const s of seeds.slice(0, 26)) {
                    const u = (burn * 1.6 + s.d) % 1;
                    const bx = fx + (s.r - 0.5) * 145 * sc + Math.sin(u * 8 + s.a) * 14 * sc;
                    const by = fy + 38 * sc - u * (135 + s.s * 65) * sc;
                    const rad = Math.max(2, (10 + s.s * 22) * sc * Math.sin(u * Math.PI));
                    const g = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
                    if (s.r > 0.72) { g.addColorStop(0, 'rgba(255,255,255,0.68)'); g.addColorStop(1, 'rgba(255,220,190,0)'); }
                    else { g.addColorStop(0, 'rgba(255,248,180,0.88)'); g.addColorStop(0.45, 'rgba(255,90,20,0.72)'); g.addColorStop(1, 'rgba(200,20,0,0)'); }
                    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();
                }
            }
        },
        dragonFlame(ctx, { hx, hy, fx, fy, sc, pre, post, elapsed, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            const sx = hx + 75 * sc, endX = sx + (fx - sx + 30 * sc) * Math.min(1, pre * 1.35);
            for (let layer = 0; layer < 2; layer++) {
                const spread = (34 + layer * 30) * sc;
                const grad = ctx.createLinearGradient(sx, hy, endX, fy);
                grad.addColorStop(0, layer ? 'rgba(255,140,28,0.7)' : 'rgba(255,255,210,0.92)');
                grad.addColorStop(0.6, layer ? 'rgba(255,58,18,0.62)' : 'rgba(255,180,36,0.85)');
                grad.addColorStop(1, 'rgba(200,20,0,0)');
                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.moveTo(sx, hy - 14 * sc);
                const wv = Math.sin(elapsed * 0.025 + layer * 2) * 18 * sc;
                ctx.quadraticCurveTo((sx + endX) * 0.5, (hy + fy) * 0.5 - spread + wv, endX, fy - spread * 0.85);
                ctx.lineTo(endX + 20 * sc, fy + spread * 0.85);
                ctx.quadraticCurveTo((sx + endX) * 0.5, (hy + fy) * 0.5 + spread - wv, sx, hy + 16 * sc);
                ctx.closePath(); ctx.fill();
            }
            for (const s of seeds.slice(0, 26)) {
                const u = (pre * 1.5 + s.d) % 1;
                const bx = sx + (fx - sx) * u, by = hy + (fy - hy) * u + Math.cos(u * 10 + s.a) * (18 + u * 52) * sc;
                const rad = (10 + s.s * 22) * sc;
                const g = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
                g.addColorStop(0, 'rgba(255,252,190,0.88)'); g.addColorStop(0.45, 'rgba(255,110,20,0.68)'); g.addColorStop(1, 'rgba(255,20,0,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();
            }
            if (post > 0) {
                const nr = (65 + post * 220) * sc;
                const ng = ctx.createRadialGradient(fx, fy, 0, fx, fy, nr);
                ng.addColorStop(0, `rgba(255,255,220,${(1 - post) * 0.92})`); ng.addColorStop(1, 'rgba(255,40,0,0)');
                ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(fx, fy, nr, 0, Math.PI * 2); ctx.fill();
            }
        },
        chili(ctx, { hx, hy, fx, fy, sc, pre, post, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            const cx = hx + (fx - hx) * Math.min(1, pre * 1.15);
            for (const s of seeds.slice(0, 32)) {
                const u = (pre * 1.4 + s.d) % 1;
                const bx = (post > 0 ? fx : cx) + Math.cos(s.a) * (post > 0 ? post * 220 * s.s : 20 + u * 55) * sc;
                const by = (post > 0 ? fy : hy + (fy - hy) * u) + Math.sin(s.a) * (post > 0 ? post * 170 * s.r : 36 * s.r) * sc - u * 38 * sc;
                const rad = (10 + s.s * 24) * sc;
                const g = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
                g.addColorStop(0, 'rgba(255,252,195,0.88)'); g.addColorStop(0.45, 'rgba(255,102,22,0.72)'); g.addColorStop(1, 'rgba(220,20,0,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();
            }
        },
        coldcut(ctx, { fx, fy, sc, pre, post, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            const fogR = (80 + pre * 60) * sc;
            const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fogR);
            fg.addColorStop(0, 'rgba(180,248,255,0.34)'); fg.addColorStop(1, 'rgba(60,180,255,0)');
            ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, fogR, 0, Math.PI * 2); ctx.fill();
            if (post > 0) {
                const cg = ctx.createLinearGradient(fx, fy - 150 * sc, fx, fy + 110 * sc);
                cg.addColorStop(0, 'rgba(255,255,255,0)'); cg.addColorStop(0.5, `rgba(225,255,255,${(1 - post) * 0.96})`); cg.addColorStop(1, 'rgba(120,232,255,0)');
                ctx.strokeStyle = cg; ctx.lineWidth = 18 * (1 - post * 0.7) * sc;
                ctx.beginPath(); ctx.moveTo(fx - 18 * sc, fy - 150 * sc); ctx.lineTo(fx + 22 * sc, fy + 110 * sc); ctx.stroke();
                for (const s of seeds.slice(0, 24)) {
                    const ix = fx + Math.cos(s.a) * (25 + post * 210 * s.s) * sc;
                    const iy = fy + Math.sin(s.a) * (20 + post * 150 * s.r) * sc + post * post * 95 * sc;
                    const sz = (7 + s.r * 10) * sc * (1 - post * 0.35);
                    ctx.save(); ctx.translate(ix, iy); ctx.rotate(s.a + post * 6);
                    ctx.fillStyle = s.s > 0.5 ? 'rgba(210,252,255,0.92)' : 'rgba(104,220,255,0.85)';
                    ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.65, 0); ctx.lineTo(0, sz); ctx.lineTo(-sz * 0.65, 0); ctx.closePath(); ctx.fill();
                    ctx.restore();
                }
            }
        },
        clockwork(ctx, { hx, hy, sc, pre, post, elapsed }) {
            const cx = hx + 110 * sc, cy = hy - 22 * sc, zoom = Math.min(1, pre * 2.1), spin = elapsed * 0.005 * (1 + pre * 1.6);
            const gears = [
                { x: cx + 88 * sc, y: cy - 36 * sc, r: 58 * sc * zoom, t: 10, dir: -1.6, col: 'rgba(255,198,74,0.3)', st: '#ffe082' },
                { x: cx - 72 * sc, y: cy + 48 * sc, r: 48 * sc * zoom, t: 9, dir: 1.8, col: 'rgba(92,216,255,0.28)', st: '#8ceeff' },
                { x: cx + 76 * sc, y: cy + 62 * sc, r: 42 * sc * zoom, t: 8, dir: 2.2, col: 'rgba(255,214,102,0.3)', st: '#fff2b0' }
            ];
            gears.forEach(g => CardCinema.drawGear(ctx, g.x, g.y, g.r, g.t, spin * g.dir, g.col, g.st));
            if (Math.floor(elapsed / 50) % 2 === 0 || post > 0) {
                CardCinema.drawBolt(ctx, cx, cy, gears[0].x, gears[0].y, 22 * sc, '#6ce6ff', 3.2 * sc);
                CardCinema.drawBolt(ctx, cx, cy, hx, hy, 26 * sc, '#ffe074', 3.4 * sc);
            }
            if (post > 0) {
                ctx.globalCompositeOperation = 'lighter';
                ctx.strokeStyle = `rgba(128,242,255,${1 - post})`; ctx.lineWidth = 5 * sc;
                ctx.beginPath(); ctx.arc(hx, hy, (50 + post * 210) * sc, 0, Math.PI * 2); ctx.stroke();
            }
        },
        caffeine(ctx, { hx, hy, fx, fy, sc, pre, seeds }) {
            for (const s of seeds.slice(0, 14)) {
                const u = Math.min(1, pre * 1.4);
                ctx.fillStyle = s.s > 0.5 ? '#5c2808' : '#b86824';
                ctx.beginPath(); ctx.arc(hx + Math.cos(s.a) * (25 + u * 85 * s.s) * sc, hy - 55 * sc + Math.sin(s.a) * (18 + u * 50 * s.r) * sc + u * u * 55 * sc, (4 + s.r * 5) * sc, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalCompositeOperation = 'lighter';
            [[hx, hy, fx + 45 * sc, fy - 72 * sc], [fx + 45 * sc, fy - 72 * sc, fx - 82 * sc, fy + 58 * sc], [fx - 82 * sc, fy + 58 * sc, fx + 24 * sc, fy - 8 * sc]].forEach((L, idx) => {
                const sp = Math.max(0, Math.min(1, (pre - idx * 0.26) / 0.34));
                if (sp > 0) CardCinema.drawBolt(ctx, L[0], L[1], L[0] + (L[2] - L[0]) * sp, L[1] + (L[3] - L[1]) * sp, 22 * sc, idx % 2 ? '#ffe568' : '#ff9f38', 4 * sc);
            });
        },
        sniper(ctx, { fx, fy, sc, pre, post }) {
            const lockP = Math.min(1, pre / 0.74), r = (145 - lockP * 84) * sc;
            ctx.save(); ctx.translate(fx, fy); ctx.rotate(pre * Math.PI * 1.3);
            ctx.strokeStyle = lockP > 0.85 ? '#fff2a0' : '#ffd25a'; ctx.lineWidth = 3 * sc;
            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
            for (let k = 0; k < 4; k++) {
                const a = (k * Math.PI) / 2;
                ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r + 16 * sc), Math.sin(a) * (r + 16 * sc)); ctx.lineTo(Math.cos(a) * (r * 0.45), Math.sin(a) * (r * 0.45)); ctx.stroke();
            }
            ctx.restore();
            if (post > 0) {
                ctx.globalCompositeOperation = 'lighter';
                ctx.strokeStyle = `rgba(255,232,128,${1 - post})`; ctx.lineWidth = 5 * sc;
                ctx.beginPath(); ctx.arc(fx, fy, (35 + post * 185) * sc, 0, Math.PI * 2); ctx.stroke();
            }
        },
        water(ctx, { hx, fx, fy, h, sc, pre, post, elapsed, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            const waveX = hx + (fx - hx + 75 * sc) * Math.pow(pre, 1.15), waveH = (120 + Math.sin(pre * Math.PI) * 85) * sc;
            const wg = ctx.createLinearGradient(waveX - 180 * sc, fy + 60 * sc, waveX + 40 * sc, fy - waveH);
            wg.addColorStop(0, 'rgba(18,136,220,0.2)'); wg.addColorStop(0.55, 'rgba(54,224,255,0.75)'); wg.addColorStop(1, 'rgba(225,255,255,0.94)');
            ctx.fillStyle = wg;
            ctx.beginPath(); ctx.moveTo(waveX - 240 * sc, h); ctx.quadraticCurveTo(waveX - 70 * sc, fy - waveH * 0.95, waveX + 35 * sc, fy - waveH * 0.45);
            ctx.quadraticCurveTo(waveX - 18 * sc, fy - waveH * 0.12, waveX + 55 * sc, h); ctx.closePath(); ctx.fill();
            for (let k = 0; k < 3; k++) {
                const wr = (55 + k * 42 + pre * 38) * sc;
                ctx.strokeStyle = `rgba(130,248,255,${0.75 - k * 0.16})`; ctx.lineWidth = (4 - k) * sc;
                ctx.beginPath(); ctx.ellipse(fx, fy + 44 * sc, wr, wr * 0.25, 0, elapsed * 0.012 + k, elapsed * 0.012 + k + Math.PI * 1.45); ctx.stroke();
            }
            for (const s of seeds.slice(0, 30)) {
                const sp = (pre + post + s.d) % 1;
                ctx.fillStyle = s.s > 0.5 ? '#e6ffff' : '#58e4ff';
                ctx.beginPath(); ctx.arc((post > 0 ? fx : waveX) + Math.cos(s.a) * (20 + sp * 170 * s.s) * sc, fy - Math.sin(sp * Math.PI) * (90 + s.r * 110) * sc + 30 * sc, (3 + s.r * 5) * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        bomb(ctx, { fx, fy, sc, post, seeds }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            const br = (60 + post * 245) * sc;
            const eg = ctx.createRadialGradient(fx, fy - post * 38 * sc, 0, fx, fy - post * 38 * sc, br);
            eg.addColorStop(0, `rgba(255,255,215,${(1 - post) * 0.96})`); eg.addColorStop(0.38, `rgba(255,148,38,${(1 - post) * 0.88})`); eg.addColorStop(0.72, `rgba(235,58,20,${(1 - post) * 0.65})`); eg.addColorStop(1, 'rgba(80,20,10,0)');
            ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(fx, fy - post * 38 * sc, br, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = `rgba(255,210,104,${1 - post})`; ctx.lineWidth = 6 * sc;
            ctx.beginPath(); ctx.ellipse(fx, fy + 44 * sc, br * 1.15, br * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
            for (const s of seeds.slice(0, 24)) {
                ctx.fillStyle = s.s > 0.5 ? '#ffca48' : '#ff6824';
                ctx.beginPath(); ctx.arc(fx + Math.cos(s.a) * post * 245 * s.s * sc, fy + Math.sin(s.a) * post * 175 * s.r * sc - 30 * sc * post, (4 + s.r * 7) * sc * (1 - post * 0.5), 0, Math.PI * 2); ctx.fill();
            }
        },
        cheeseOoze(ctx, { fx, fy, sc, p, seeds }) {
            if (p < 0.28) return;
            const u = Math.min(1, (p - 0.28) / 0.55);
            for (const s of seeds.slice(0, 22)) {
                const gx = fx + Math.cos(s.a) * (15 + u * 92 * s.s) * sc;
                const gy = fy - 24 * sc + Math.sin(s.a) * (12 + u * 62 * s.r) * sc + u * u * 48 * sc;
                ctx.fillStyle = s.s > 0.5 ? '#ffd638' : '#ffae18';
                ctx.beginPath(); ctx.arc(gx, gy, (6 + s.r * 10) * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        oilSlick(ctx, { fx, fy, sc, p, elapsed, seeds }) {
            const u = Math.min(1, p * 1.4);
            ctx.fillStyle = `rgba(48,30,14,${0.72 * u})`;
            ctx.strokeStyle = `rgba(255,204,96,${0.85 * u})`; ctx.lineWidth = 3 * sc;
            ctx.beginPath(); ctx.ellipse(fx, fy + 56 * sc, 125 * u * sc, 24 * u * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            for (const s of seeds.slice(0, 12)) {
                const ang = s.a + elapsed * 0.008;
                CardCinema.drawStar(ctx, fx + Math.cos(ang) * 75 * sc, fy - 42 * sc + Math.sin(ang) * 18 * sc, 11 * sc, 4.5 * sc, ang, '#ffe878');
            }
        },
        toxic(ctx, { fx, fy, sc, pre, post, elapsed, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 32)) {
                const u = (pre + post * 0.7 + s.d) % 1;
                const cx = fx + Math.cos(s.a + elapsed * 0.004) * (25 + s.r * 92) * sc, cy = fy + 45 * sc - u * (135 + s.s * 90) * sc;
                const rad = Math.max(2, (10 + s.r * 26) * sc * Math.sin(u * Math.PI));
                const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
                g.addColorStop(0, 'rgba(205,255,112,0.75)'); g.addColorStop(0.5, 'rgba(104,230,42,0.5)'); g.addColorStop(1, 'rgba(30,110,20,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
            }
        },
        tootCloud(ctx, { fx, fy, sc, p, seeds }) {
            for (const s of seeds.slice(0, 22)) {
                const u = Math.min(1, p * 1.35);
                const cx = fx + Math.cos(s.a) * (15 + u * 115 * s.s) * sc, cy = fy + Math.sin(s.a) * (12 + u * 75 * s.r) * sc - u * 28 * sc;
                const rad = (14 + s.r * 28) * sc * Math.sin(u * Math.PI);
                ctx.fillStyle = s.s > 0.5 ? 'rgba(176,255,78,0.42)' : 'rgba(220,255,120,0.34)';
                ctx.beginPath(); ctx.arc(cx, cy, Math.max(2, rad), 0, Math.PI * 2); ctx.fill();
            }
        },
        bubbles(ctx, { hx, hy, fx, fy, sc, p, elapsed, plan, seeds }) {
            const selfCast = !plan?.attack;
            for (const s of seeds.slice(0, 32)) {
                const u = Math.max(0, Math.min(1, p * 1.45 - s.d * 0.45));
                if (u <= 0) continue;
                const bx = selfCast ? hx + Math.cos(s.a + elapsed * 0.005) * (40 + u * 110 * s.s) * sc : hx + (fx - hx) * u + Math.sin(u * 8 + s.a) * 42 * sc;
                const by = selfCast ? hy + 40 * sc - u * (150 + s.r * 90) * sc : hy + (fy - hy) * u + Math.cos(u * 7 + s.a) * 65 * sc - Math.sin(u * Math.PI) * 50 * sc;
                const rad = (10 + s.r * 20) * sc;
                if (u > 0.88) CardCinema.drawStar(ctx, bx, by, rad * 1.15, rad * 0.35, s.a, 'rgba(225,255,255,0.92)');
                else {
                    const hue = Math.round((s.d * 360 + elapsed * 0.25) % 360);
                    ctx.fillStyle = `hsla(${hue},95%,78%,0.28)`; ctx.strokeStyle = `hsla(${hue},100%,85%,0.9)`; ctx.lineWidth = 2.2 * sc;
                    ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.beginPath(); ctx.arc(bx - rad * 0.32, by - rad * 0.32, rad * 0.24, 0, Math.PI * 2); ctx.fill();
                }
            }
        },
        shield(ctx, { hx, hy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = `rgba(170,248,255,${1 - post})`; ctx.lineWidth = 5 * sc;
            ctx.beginPath(); ctx.arc(hx + 76 * sc, hy, (60 + post * 175) * sc, 0, Math.PI * 2); ctx.stroke();
        },
        wheatShield(ctx, { hx, hy, sc, p, post, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 20)) {
                const u = (p + s.d) % 1;
                ctx.fillStyle = 'rgba(255,222,110,0.82)';
                ctx.beginPath(); ctx.ellipse(hx + 52 * sc + (s.r - 0.5) * 160 * sc, hy + 55 * sc - u * 180 * sc, 8 * sc, 3 * sc, u * 6 + s.a, 0, Math.PI * 2); ctx.fill();
            }
            if (post > 0) {
                ctx.strokeStyle = `rgba(255,226,118,${1 - post})`; ctx.lineWidth = 5 * sc;
                ctx.beginPath(); ctx.arc(hx + 68 * sc, hy, (55 + post * 175) * sc, 0, Math.PI * 2); ctx.stroke();
            }
        },
        chalice(ctx, { hx, hy, sc, p, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            const g = ctx.createLinearGradient(hx, hy - 140 * sc, hx, hy + 70 * sc);
            g.addColorStop(0, 'rgba(190,252,255,0.75)'); g.addColorStop(1, 'rgba(84,224,255,0)');
            ctx.fillStyle = g; ctx.fillRect(hx - 28 * sc, hy - 110 * sc, 56 * sc, 175 * sc * Math.min(1, p * 1.8));
            for (const s of seeds.slice(0, 22)) {
                const u = (p * 1.4 + s.d) % 1;
                ctx.fillStyle = s.s > 0.5 ? '#e6ffff' : '#ffe896';
                ctx.beginPath(); ctx.arc(hx + (s.r - 0.5) * 130 * sc, hy - 95 * sc + u * 175 * sc, (3 + s.s * 4) * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        hearth(ctx, { hx, hy, sc, p, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 24)) {
                const u = (p * 1.3 + s.d) % 1;
                ctx.fillStyle = s.s > 0.5 ? 'rgba(255,198,96,0.88)' : 'rgba(255,126,72,0.82)';
                ctx.beginPath(); ctx.arc(hx + (s.r - 0.5) * 180 * sc + Math.sin(u * 6 + s.a) * 14 * sc, hy + 60 * sc - u * 195 * sc, (3.5 + s.r * 5) * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        noodleWhip(ctx, { hx, hy, fx, fy, sc, pre, post, elapsed }) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = '#ffe278'; ctx.lineWidth = 8.5 * sc; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(hx + 24 * sc, hy);
            const reach = Math.min(1, pre * 1.32);
            for (let i = 1; i <= 22; i++) {
                const u = (i / 22) * reach;
                ctx.lineTo(hx + 24 * sc + (fx - hx - 24 * sc) * u, hy + (fy - hy) * u + Math.sin(u * 14 - elapsed * 0.032) * 44 * (1 - u * 0.4) * sc);
            }
            ctx.stroke();
            if (post > 0) {
                ctx.strokeStyle = `rgba(255,244,175,${1 - post})`; ctx.lineWidth = 6 * sc;
                ctx.beginPath(); ctx.arc(fx, fy, (40 + post * 160) * sc, 0, Math.PI * 2); ctx.stroke();
            }
        },
        feathers(ctx, { hx, hy, sc, p, seeds }) {
            for (const s of seeds.slice(0, 20)) {
                const u = (p + s.d) % 1;
                ctx.fillStyle = s.s > 0.5 ? 'rgba(255,244,252,0.88)' : 'rgba(255,188,228,0.85)';
                ctx.beginPath(); ctx.ellipse(hx + (s.r - 0.5) * 210 * sc + Math.sin(u * 5 + s.a) * 24 * sc, hy - 110 * sc + u * 185 * sc, 9 * sc, 4 * sc, Math.sin(u * 6 + s.a), 0, Math.PI * 2); ctx.fill();
            }
        },
        confetti(ctx, { hx, hy, sc, p, elapsed, seeds }) {
            for (const s of seeds.slice(0, 28)) {
                const u = Math.min(1, p * 1.35);
                const hue = Math.round((s.d * 360 + elapsed * 0.2) % 360);
                CardCinema.drawStar(ctx, hx + Math.cos(s.a) * (25 + u * 185 * s.s) * sc, hy - 35 * sc + Math.sin(s.a) * (20 + u * 135 * s.r) * sc, 9 * sc, 4 * sc, elapsed * 0.01 + s.a, `hsl(${hue},95%,72%)`);
            }
        },
        crimsonRage(ctx, { fx, fy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 4; k++) {
                ctx.strokeStyle = `rgba(255,58,42,${Math.max(0, 1 - post) * (0.95 - k * 0.18)})`; ctx.lineWidth = (9 - k * 2) * sc;
                ctx.beginPath(); ctx.arc(fx, fy, (40 + post * (180 + k * 55)) * sc, 0, Math.PI * 2); ctx.stroke();
            }
        },
        siphon(ctx, { hx, hy, fx, fy, sc, p }) {
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 5; k++) {
                const u = (p * 1.35 + k * 0.16) % 1;
                const sx = fx + (hx - fx) * u, sy = fy + (hy - fy) * u + Math.sin(u * Math.PI * 2 + k) * 65 * sc;
                const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 28 * sc);
                g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, k % 2 ? '#d87eff' : '#78ffba'); g.addColorStop(1, 'rgba(120,255,180,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 28 * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        fatigue(ctx, { fx, fy, sc, post, elapsed }) {
            if (post <= 0) return;
            for (let k = 0; k < 3; k++) {
                ctx.strokeStyle = `rgba(186,142,255,${Math.max(0, 1 - post)})`; ctx.lineWidth = 4 * sc;
                ctx.beginPath(); ctx.ellipse(fx, fy - 48 * sc + k * 24 * sc, (54 + post * 70) * sc, 16 * sc, 0, elapsed * 0.01 + k, elapsed * 0.01 + k + Math.PI * 1.4); ctx.stroke();
            }
        },
        armorCrack(ctx, { fx, fy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = `rgba(255,152,222,${1 - post})`; ctx.lineWidth = 4.5 * sc;
            for (let k = 0; k < 6; k++) {
                const a = (k / 6) * Math.PI * 2 + 0.3;
                ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.cos(a) * (40 + post * 130) * sc, fy + Math.sin(a) * (40 + post * 130) * sc); ctx.stroke();
            }
        },
        muscle(ctx, { hx, hy, sc, p }) {
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 3; k++) {
                const rp = Math.max(0, Math.min(1, p * 1.4 - k * 0.2));
                if (rp <= 0 || rp >= 1) continue;
                ctx.strokeStyle = `rgba(255,214,96,${1 - rp})`; ctx.lineWidth = (6 - k) * sc;
                ctx.beginPath(); ctx.arc(hx, hy, (38 + rp * 185) * sc, 0, Math.PI * 2); ctx.stroke();
            }
        },
        roar(ctx, { hx, hy, sc, p }) {
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 5; k++) {
                const rp = p * 1.4 - k * 0.14;
                if (rp <= 0 || rp >= 1) continue;
                ctx.strokeStyle = `rgba(255,176,64,${(1 - rp) * 0.92})`; ctx.lineWidth = (8 - k) * sc;
                ctx.beginPath(); ctx.arc(hx + 36 * sc, hy - 16 * sc, (42 + rp * 340) * sc, -Math.PI * 0.42, Math.PI * 0.42); ctx.stroke();
            }
        },
        meteor(ctx, { fx, fy, sc, post, seeds }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            const er = (80 + post * 265) * sc;
            ctx.strokeStyle = `rgba(255,212,96,${1 - post})`; ctx.lineWidth = 8 * sc;
            ctx.beginPath(); ctx.ellipse(fx, fy + 48 * sc, er, er * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
            for (const s of seeds.slice(0, 22)) {
                ctx.fillStyle = s.s > 0.5 ? '#ffe896' : '#ff7b30';
                ctx.beginPath(); ctx.arc(fx + Math.cos(s.a) * (40 + post * 230 * s.s) * sc, fy + 25 * sc - Math.abs(Math.sin(s.a)) * (60 + post * 190 * s.r) * sc + post * post * 140 * sc, (4 + s.r * 5) * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        waveFlow(ctx, { w, h, hy, sc, elapsed }) {
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 3; k++) {
                ctx.strokeStyle = `rgba(92,232,255,${0.75 - k * 0.2})`; ctx.lineWidth = (8 - k * 2) * sc;
                ctx.beginPath();
                for (let x = 0; x <= w; x += 28 * sc) {
                    const y = hy + 18 * sc + k * 22 * sc + Math.sin(x * 0.015 - elapsed * 0.014 + k) * 32 * sc;
                    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
        },
        nature(ctx, { hx, hy, sc, p, pre, seeds }) {
            const grow = Math.min(1, pre * 1.35);
            for (let v = 0; v < 5; v++) {
                const bx = hx + (v - 2) * 44 * sc, by = hy + 72 * sc;
                ctx.strokeStyle = v % 2 ? '#54eb88' : '#94ff9c'; ctx.lineWidth = (5.5 - Math.abs(v - 2)) * sc; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(bx, by);
                for (let i = 1; i <= 14; i++) {
                    const u = (i / 14) * grow;
                    ctx.lineTo(bx + Math.sin(u * 7 + v * 1.4) * 26 * sc, by - u * (165 + (v % 2) * 32) * sc);
                }
                ctx.stroke();
            }
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 24)) {
                const u = (p + s.d) % 1;
                ctx.fillStyle = s.s > 0.5 ? 'rgba(134,255,168,0.88)' : 'rgba(255,238,142,0.88)';
                ctx.beginPath(); ctx.ellipse(hx + (s.r - 0.5) * 240 * sc + Math.sin(u * 6 + s.a) * 22 * sc, hy + 65 * sc - u * 210 * sc, 7 * sc, 3.5 * sc, u * 5 + s.a, 0, Math.PI * 2); ctx.fill();
            }
        },
        zenMandala(ctx, { hx, hy, sc, pre, elapsed }) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.save(); ctx.translate(hx, hy); ctx.rotate(elapsed * 0.003);
            const r = 112 * sc * Math.min(1, pre * 1.5);
            ctx.strokeStyle = '#ffe684'; ctx.lineWidth = 3.5 * sc;
            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
            CardCinema.drawStar(ctx, 0, 0, r * 0.88, r * 0.42, 0, 'rgba(255,226,118,0.28)');
            ctx.restore();
        },
        parryArc(ctx, { hx, hy, sc, pre, post }) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = `rgba(130,248,255,${1 - post * 0.8})`; ctx.lineWidth = 10 * sc; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(hx + 34 * sc, hy, (85 + pre * 35) * sc, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
        },
        echoCut(ctx, { fx, fy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 3; k++) {
                const off = (k - 1) * 32 * sc, len = (110 + post * 80) * sc;
                ctx.strokeStyle = `rgba(204,152,255,${(1 - post) * (0.95 - k * 0.2)})`; ctx.lineWidth = (9 - k * 2) * sc;
                ctx.beginPath(); ctx.moveTo(fx - len + off, fy - len * 0.65); ctx.lineTo(fx + len + off, fy + len * 0.65); ctx.stroke();
            }
        },
        glassShards(ctx, { fx, fy, sc, post, seeds }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 22)) {
                const ix = fx + Math.cos(s.a) * (25 + post * 200 * s.s) * sc, iy = fy + Math.sin(s.a) * (20 + post * 150 * s.r) * sc;
                ctx.fillStyle = s.s > 0.5 ? '#c6ffff' : '#c6ffa2';
                CardCinema.drawStar(ctx, ix, iy, (8 + s.r * 8) * sc, 3 * sc, s.a + post * 5, ctx.fillStyle);
            }
        },
        anchor(ctx, { hx, hy, sc, post }) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = `rgba(116,232,255,${1 - post * 0.7})`; ctx.lineWidth = 6 * sc;
            ctx.beginPath(); ctx.ellipse(hx + 56 * sc, hy + 54 * sc, (75 + post * 130) * sc, (18 + post * 26) * sc, 0, 0, Math.PI * 2); ctx.stroke();
        },
        partyRelay(ctx, { hx, hy, fx, fy, sc, pre }) {
            ctx.globalCompositeOperation = 'lighter';
            const reach = Math.min(1, pre * 1.35);
            for (let k = -1; k <= 1; k++) {
                const sx = hx - 120 * sc + k * 40 * sc, sy = hy + k * 34 * sc;
                CardCinema.drawBolt(ctx, sx, sy, sx + (fx - sx) * reach, sy + (fy - sy) * reach, 16 * sc, k === 0 ? '#ffe478' : k < 0 ? '#d898ff' : '#78ffa8', 3.5 * sc);
            }
        },
        cometTrail(ctx, { fx, fy, sc, pre, post }) {
            ctx.globalCompositeOperation = 'lighter';
            const r = (50 + post * 185) * sc;
            ctx.strokeStyle = `rgba(255,178,86,${Math.max(0, 1 - post)})`; ctx.lineWidth = 6 * sc;
            if (post > 0) { ctx.beginPath(); ctx.arc(fx, fy, r, 0, Math.PI * 2); ctx.stroke(); }
        },
        foamComets(ctx, { fx, fy, sc, post, seeds }) {
            if (post <= 0) return;
            for (const s of seeds.slice(0, 24)) {
                const rad = (8 + s.r * 18) * sc;
                ctx.fillStyle = 'rgba(170,250,255,0.34)'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2 * sc;
                ctx.beginPath(); ctx.arc(fx + Math.cos(s.a) * post * 195 * s.s * sc, fy + Math.sin(s.a) * post * 145 * s.r * sc, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
        },
        clawPounce(ctx, { fx, fy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            const len = (130 + post * 85) * sc;
            ctx.strokeStyle = `rgba(255,228,112,${1 - post})`; ctx.lineWidth = 11 * sc;
            ctx.beginPath(); ctx.moveTo(fx - len, fy - len * 0.7); ctx.lineTo(fx + len, fy + len * 0.7); ctx.moveTo(fx - len, fy + len * 0.7); ctx.lineTo(fx + len, fy - len * 0.7); ctx.stroke();
        },
        lightning(ctx, { hx, hy, fx, fy, sc, pre }) {
            ctx.globalCompositeOperation = 'lighter';
            const reach = Math.min(1, pre * 1.45), tx = hx + 34 * sc + (fx - hx - 34 * sc) * reach, ty = hy + (fy - hy) * reach;
            CardCinema.drawBolt(ctx, hx + 34 * sc, hy, tx, ty, 34 * sc, '#64d8ff', 6 * sc);
            CardCinema.drawBolt(ctx, hx + 34 * sc, hy, tx, ty - 28 * sc, 42 * sc, '#b492ff', 3.4 * sc);
            CardCinema.drawBolt(ctx, hx + 34 * sc, hy, tx, ty + 28 * sc, 42 * sc, '#78eeff', 3.4 * sc);
        },
        plasmaScalpel(ctx, { fx, fy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            const len = (155 + post * 95) * sc;
            CardCinema.drawBolt(ctx, fx - len, fy - len * 0.65, fx + len, fy + len * 0.65, 18 * sc, '#64ecff', 5 * sc);
            CardCinema.drawBolt(ctx, fx - len, fy + len * 0.65, fx + len, fy - len * 0.65, 18 * sc, '#ffffff', 4 * sc);
        },
        purifySpiral(ctx, { hx, hy, sc, p, elapsed, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 26)) {
                const u = (p * 1.4 + s.d) % 1, ang = elapsed * 0.008 + s.a + u * 6;
                ctx.fillStyle = s.s > 0.5 ? '#88f8ff' : '#ffe896';
                ctx.beginPath(); ctx.arc(hx + Math.cos(ang) * (35 + u * 85) * sc, hy + 65 * sc - u * 215 * sc, (4 + s.r * 5) * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        miasmaWhip(ctx, { hx, hy, fx, fy, sc, pre, elapsed }) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = '#a2ff42'; ctx.lineWidth = 9 * sc; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(hx + 24 * sc, hy);
            const reach = Math.min(1, pre * 1.32);
            for (let i = 1; i <= 20; i++) {
                const u = (i / 20) * reach;
                ctx.lineTo(hx + 24 * sc + (fx - hx - 24 * sc) * u, hy + (fy - hy) * u + Math.sin(u * 12 - elapsed * 0.028) * 42 * sc);
            }
            ctx.stroke();
        },
        blade(ctx, { hx, hy, fx, fy, sc, pre, post }) {
            ctx.globalCompositeOperation = 'lighter';
            const cx = hx + (fx - hx + 55 * sc) * Math.pow(pre, 1.35), cy = hy + (fy - hy) * pre;
            ctx.save(); ctx.translate(cx, cy);
            ctx.strokeStyle = '#ffffff'; ctx.shadowColor = '#76e8ff'; ctx.shadowBlur = 22; ctx.lineWidth = 16 * sc; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(-28 * sc, 0, 110 * sc, -Math.PI * 0.42, Math.PI * 0.42); ctx.stroke();
            ctx.restore();
            if (post > 0) {
                const len = (140 + post * 90) * sc;
                ctx.strokeStyle = `rgba(220,252,255,${1 - post})`; ctx.lineWidth = (12 * (1 - post * 0.7)) * sc;
                ctx.beginPath(); ctx.moveTo(fx - len, fy - len * 0.7); ctx.lineTo(fx + len, fy + len * 0.7); ctx.moveTo(fx - len, fy + len * 0.7); ctx.lineTo(fx + len, fy - len * 0.7); ctx.stroke();
            }
        },
        starfall(ctx, { w, h, fx, fy, sc, p, pre, elapsed }) {
            ctx.fillStyle = `rgba(18,8,38,${0.36 * Math.sin(p * Math.PI)})`; ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 6; k++) {
                const sp = Math.max(0, Math.min(1, pre * 1.55 - k * 0.11));
                if (sp <= 0) continue;
                const tx = fx + (k - 2.5) * 34 * sc, ty = fy + ((k % 3) - 1) * 24 * sc;
                const sx = tx - 260 * sc * (1 - sp), sy = -60 * sc + (ty + 60 * sc) * sp;
                const g = ctx.createLinearGradient(sx, sy, sx - 120 * sc, sy - 110 * sc);
                g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, k % 2 ? '#e294ff' : '#ffde78'); g.addColorStop(1, 'rgba(140,60,255,0)');
                ctx.strokeStyle = g; ctx.lineWidth = 10 * sc; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 115 * sc, sy - 105 * sc); ctx.stroke();
                CardCinema.drawStar(ctx, sx, sy, 22 * sc, 9 * sc, elapsed * 0.015 + k, '#fff6cc');
            }
        },
        spinVortex(ctx, { hx, hy, sc, elapsed }) {
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 4; k++) {
                ctx.strokeStyle = `rgba(136,248,255,${0.8 - k * 0.16})`; ctx.lineWidth = (5 - k) * sc;
                ctx.beginPath(); ctx.arc(hx, hy, (54 + k * 28) * sc, elapsed * 0.016 + k, elapsed * 0.016 + k + Math.PI * 1.3); ctx.stroke();
            }
        },
        ticketPunch(ctx, { fx, fy, sc, post, seeds }) {
            if (post <= 0) return;
            for (const s of seeds.slice(0, 18)) {
                ctx.fillStyle = s.s > 0.5 ? '#ffe278' : '#ffffff';
                ctx.beginPath(); ctx.arc(fx + Math.cos(s.a) * post * 185 * s.s * sc, fy + Math.sin(s.a) * post * 135 * s.r * sc, 6 * sc, 0, Math.PI * 2); ctx.fill();
            }
        },
        rainUmbrella(ctx, { hx, hy, sc, p, seeds }) {
            ctx.globalCompositeOperation = 'lighter';
            for (const s of seeds.slice(0, 26)) {
                const u = (p * 1.8 + s.d) % 1;
                const rx = hx + 48 * sc + (s.r - 0.5) * 210 * sc, ry = hy - 140 * sc + u * 200 * sc;
                ctx.strokeStyle = 'rgba(132,238,255,0.72)'; ctx.lineWidth = 2.2 * sc;
                ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8 * sc, ry + 18 * sc); ctx.stroke();
            }
        },
        mirrorBeams(ctx, { hx, hy, sc, post }) {
            ctx.globalCompositeOperation = 'lighter';
            for (let k = -2; k <= 2; k++) {
                const ang = k * 0.24;
                ctx.strokeStyle = `hsla(${(k + 3) * 60},100%,82%,${1 - post * 0.7})`; ctx.lineWidth = 4.5 * sc;
                ctx.beginPath(); ctx.moveTo(hx + 66 * sc, hy); ctx.lineTo(hx + 66 * sc + Math.cos(ang) * 240 * sc, hy + Math.sin(ang) * 240 * sc); ctx.stroke();
            }
        },
        scan(ctx, { fx, fy, sc, p }) {
            ctx.globalCompositeOperation = 'lighter';
            const scanY = fy - 105 * sc + Math.sin(p * Math.PI * 2) * 100 * sc;
            const sg = ctx.createLinearGradient(fx - 135 * sc, scanY, fx + 135 * sc, scanY);
            sg.addColorStop(0, 'rgba(120,230,255,0)'); sg.addColorStop(0.5, 'rgba(184,148,255,0.95)'); sg.addColorStop(1, 'rgba(120,230,255,0)');
            ctx.fillStyle = sg; ctx.fillRect(fx - 135 * sc, scanY - 4 * sc, 270 * sc, 8 * sc);
            ctx.font = `800 ${Math.round(14 * sc)}px Consolas, monospace`; ctx.fillStyle = '#e8d8ff'; ctx.textAlign = 'center';
            ctx.fillText('WEAKPOINT LOCK · +50% DMG', fx, fy - 112 * sc);
        },
        punch(ctx, { fx, fy, sc, post }) {
            if (post <= 0) return;
            ctx.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 3; k++) {
                const rr = (45 + post * (165 + k * 55)) * sc;
                ctx.strokeStyle = `rgba(255,212,110,${Math.max(0, 1 - post) * (0.9 - k * 0.2)})`; ctx.lineWidth = (7 - k * 2) * sc;
                ctx.beginPath(); ctx.arc(fx, fy, rr, 0, Math.PI * 2); ctx.stroke();
            }
        }
    },

    stage(arena, inst, card, plan, coords) {
        this.clear();
        if (Director.reduced() || !arena) return null;

        const cid = inst?.cid || '';
        const spec = this.specFor(inst, card);
        const spd = typeof TacticsHUD !== 'undefined' ? TacticsHUD.speedScale() : 1;
        const total = Math.max(Math.round(1320 * spd), (plan?.contact || Math.round(920 * spd)) + (plan?.recovery || Math.round(480 * spd)));
        const contact = plan?.contact || Math.round(total * 0.65);
        const hitFrac = Math.min(0.76, Math.max(0.45, contact / total));
        this.stats.played++;
        this.stats.lastCard = cid;
        this.stats.lastTheme = spec.sfx;

        // 1. Crisp slanted JRPG Card-Art Cut-In
        arena.querySelectorAll('.cc-cutin, .cb-banner').forEach(n => n.remove());
        const cut = CombatAnim.trackNode(document.createElement('div'), 'cb-banner cc-cutin', total + 120);
        cut.dataset.card = cid;
        cut.style.setProperty('--cc-ink', spec.ink);
        cut.innerHTML = `<span class="cc-cutin-art">${Folio.art(cid)}</span>` +
            `<span class="cc-cutin-copy"><small>${spec.tag}</small><strong>${card.name}</strong><em>${spec.sub}</em></span>`;
        arena.append(cut);
        CombatAnim.anims.push(cut.animate([
            { opacity: 0, transform: 'translateX(-64px) skewX(-10deg) scale(.86)', easing: 'cubic-bezier(.16,.88,.24,1)' },
            { offset: .12, opacity: 1, transform: 'translateX(4px) skewX(-4deg) scale(1.04)', easing: 'ease-out' },
            { offset: .22, opacity: 1, transform: 'translateX(0px) skewX(-3deg) scale(1)' },
            { offset: .84, opacity: 1, transform: 'translateX(0px) skewX(-3deg) scale(1)', easing: 'ease-in' },
            { opacity: 0, transform: 'translateX(-28px) skewX(-6deg) scale(.94)' }
        ], { duration: total + 40, easing: 'linear', fill: 'forwards' }));

        // 2. Unique Illustrated SVG Prop for THIS Exact Card!
        this.stageProp(arena, spec, coords, contact, total);

        // 3. Comic-book impact stamp & live elemental hit-reaction on target!
        const onFoe = plan?.attack || ['scan', 'pourFoe', 'dropFoe', 'hotsauce', 'chop', 'arrow', 'arc', 'meteor', 'chili', 'surf'].includes(spec.motion);
        const tx = onFoe ? coords.fcx : coords.hcx;
        const ty = onFoe ? coords.fcy : coords.hcy;
        this.stageOnomat(arena, spec.word, spec.ink, tx, ty, Math.round(contact * 0.88));
        this.stageReaction(arena, spec, onFoe, tx, ty, contact, total, plan?.heavy);

        // Keep the spotlight 100% on the card's unique prop (soften generic weapon trail for non-weapon cards)
        const fightEl = document.getElementById('s-fight');
        if (fightEl && !this.weaponCards.has(cid)) {
            fightEl.classList.add('cc-cinematic-active');
            CombatAnim.later(total + 60, () => {
                if (this.stats.lastCard === cid) fightEl.classList.remove('cc-cinematic-active');
            });
        }

        // 4. 60fps Canvas 2D Physics Layer
        const canvas = CombatAnim.trackNode(document.createElement('canvas'), 'cc-canvas', total + 140);
        canvas.dataset.card = cid;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.round(arena.clientWidth * dpr));
        const h = Math.max(1, Math.round(arena.clientHeight * dpr));
        canvas.width = w; canvas.height = h;
        arena.append(canvas);
        this.activeCanvas = canvas;

        const hx = coords.hcx * dpr, hy = coords.hcy * dpr;
        const fx = coords.fcx * dpr, fy = coords.fcy * dpr;
        const sc = Math.min(w / 1280, h / 380);
        const start = performance.now();
        const handler = this.fxHandlers[spec.fx] || this.fxHandlers.punch;
        const seeds = Array.from({ length: 36 }, (_, i) => ({
            a: (i / 36) * Math.PI * 2 + (i % 5) * 0.27,
            r: 0.2 + ((i * 37) % 100) / 100,
            s: 0.45 + ((i * 53) % 100) / 100,
            d: ((i * 19) % 100) / 100
        }));

        const renderFrame = (now) => {
            if (!canvas.isConnected || this.activeCanvas !== canvas) return;
            const elapsed = Math.max(0, now - start);
            const p = Math.max(0, Math.min(1, elapsed / total));
            const ctx = canvas.getContext('2d');
            if (!ctx || !Number.isFinite(hx) || !Number.isFinite(fx)) return;
            ctx.clearRect(0, 0, w, h);

            const pre = Math.max(0, Math.min(1, p / hitFrac));
            const post = p <= hitFrac ? 0 : Math.max(0, Math.min(1, (p - hitFrac) / (1 - hitFrac)));
            const fadeOut = p > 0.84 ? Math.max(0, 1 - (p - 0.84) / 0.16) : 1;

            ctx.save();
            ctx.globalAlpha = fadeOut;
            handler(ctx, { w, h, hx, hy, fx, fy, sc, p, pre, post, elapsed, plan, seeds });
            ctx.restore();

            if (p < 1) {
                this.raf = requestAnimationFrame(renderFrame);
            } else {
                canvas.remove();
                if (this.activeCanvas === canvas) this.activeCanvas = null;
            }
        };

        this.raf = requestAnimationFrame(renderFrame);
        return spec.sfx;
    },

    stageReaction(arena, spec, onFoe, tx, ty, contact, total, heavy) {
        const at = Math.max(90, Math.round(contact * 0.9));
        const dur = Math.min(560, Math.max(340, total - at + 40));
        CombatAnim.later(at, () => {
            if (!arena.isConnected) return;
            this.stats.reactions++;
            const size = heavy ? 220 : 178;
            const react = CombatAnim.trackNode(document.createElement('div'), 'cc-react', dur + 40);
            react.style.setProperty('--cc-ink', spec.ink);
            Object.assign(react.style, {
                left: Math.round(tx) + 'px',
                top: Math.round(ty) + 'px',
                width: size + 'px',
                height: size + 'px'
            });
            arena.append(react);
            CombatAnim.anims.push(react.animate([
                { opacity: 0, transform: 'translate(-50%,-50%) scale(.35)', easing: 'cubic-bezier(.16,.9,.24,1)' },
                { offset: .22, opacity: .95, transform: 'translate(-50%,-50%) scale(1.12)' },
                { offset: .68, opacity: .72, transform: 'translate(-50%,-50%) scale(1.02)', easing: 'ease-in' },
                { opacity: 0, transform: 'translate(-50%,-50%) scale(1.36)' }
            ], { duration: dur, easing: 'linear', fill: 'forwards' }));

            // Crisp contact hit-flash + micro-recoil kick on attacks
            if (onFoe) {
                const flash = CombatAnim.trackNode(document.createElement('div'), 'cc-hitflash', 200);
                flash.style.setProperty('--cc-ink', spec.ink);
                flash.style.setProperty('--cc-hx', Math.round((tx / Math.max(1, arena.clientWidth)) * 100) + '%');
                flash.style.setProperty('--cc-hy', Math.round((ty / Math.max(1, arena.clientHeight)) * 100) + '%');
                arena.append(flash);
                CombatAnim.anims.push(flash.animate([
                    { opacity: heavy ? .78 : .52 },
                    { opacity: 0 }
                ], { duration: 170, easing: 'ease-out', fill: 'forwards' }));
            }
        });
    }
};
window.CardCinema = CardCinema;
CardCinema.bindHandGlow();
