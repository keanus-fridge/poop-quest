// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: VETERAN'S CUT — EXPANDED 4-ITEM TACTICAL FIELD SUPPLY BELT
// Finite Field Kit (Gut Potion, Phoenix Plunger, Porcelain Aegis Flask,
// Espresso Shot), Modal Emergency Gear Strip, Boss Crate Drops & Arena VFX
// ═══════════════════════════════════════════════════════════════════════

const FieldKit = {
    DEFAULTS: {
        potion: 2,
        phoenix: 1,
        aegis: 1,
        espresso: 0
    },

    ITEMS: {
        potion: {
            id: 'potion',
            icon: '🧪',
            name: 'Gut Potion',
            short: 'Potion',
            start: 2,
            combatOnly: false,
            desc: 'Restore +7 HP to Hero or any living Ally.'
        },
        phoenix: {
            id: 'phoenix',
            icon: '🔥',
            name: 'Phoenix Plunger',
            short: 'Phoenix',
            start: 1,
            combatOnly: false,
            desc: 'Revive a KO’d Ally at 50% Max HP (or +4 HP to Hero).'
        },
        aegis: {
            id: 'aegis',
            icon: '🛡',
            name: 'Porcelain Aegis Flask',
            short: 'Aegis Flask',
            start: 1,
            combatOnly: true,
            desc: '+10 Emergency Block this turn (0 Energy).'
        },
        espresso: {
            id: 'espresso',
            icon: '⚡',
            name: 'Espresso Shot',
            short: 'Espresso',
            start: 0,
            combatOnly: true,
            desc: '+2 Energy & Draw 1 Card this turn (0 Energy).'
        }
    },

    _nodes: [],
    _anims: [],
    _timers: [],
    _gid: 0,
    _lastFxKey: '',
    _lastFxAt: 0,
    _bound: false,

    _state(state) {
        if (state && typeof state === 'object') return state;
        return typeof S !== 'undefined' && S ? S : null;
    },

    _reduced() {
        if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) {
            return true;
        }
        return !!document.documentElement?.classList?.contains('user-reduced-motion');
    },

    // Ensure all 4 finite supply keys exist on state.supplies without resetting existing counts.
    ensure(state) {
        const st = this._state(state);
        if (!st) return null;
        if (!st.supplies || typeof st.supplies !== 'object') {
            st.supplies = { ...this.DEFAULTS };
        }
        const sup = st.supplies;
        for (const key of Object.keys(this.DEFAULTS)) {
            if (typeof sup[key] !== 'number' || !Number.isFinite(sup[key])) {
                sup[key] = this.DEFAULTS[key];
            } else {
                sup[key] = Math.max(0, Math.floor(sup[key]));
            }
        }
        return sup;
    },

    totalSupplies(state) {
        const sup = this.ensure(state);
        if (!sup) return 0;
        return (sup.potion || 0) + (sup.phoenix || 0) + (sup.aegis || 0) + (sup.espresso || 0);
    },

    canUseCombatItem(kind, state) {
        const st = this._state(state);
        if (!st) return false;
        this.ensure(st);
        if (kind !== 'aegis' && kind !== 'espresso') return false;
        return !!(
            st.screen === 'fight' &&
            !st._spin &&
            !st._turnEnding &&
            !st._finished &&
            st.enemy &&
            st.enemy.hp > 0 &&
            (st.supplies?.[kind] || 0) > 0
        );
    },

    _closePopover() {
        const pop = document.getElementById('game-popover');
        if (!pop || typeof pop.hidePopover !== 'function') return;
        try {
            if (!pop.matches || pop.matches(':popover-open')) {
                pop.hidePopover();
            }
        } catch {
            // Ignore InvalidStateError if already closed
        }
    },

    // Use a 0-Energy combat emergency item ('aegis' or 'espresso')
    useCombatItem(kind) {
        const st = this._state();
        if (!st) return false;
        this.ensure(st);
        if (kind !== 'aegis' && kind !== 'espresso') return false;
        if (!(st.screen === 'fight' && !st._spin && !st._turnEnding && !st._finished && st.enemy?.hp > 0 && (st.supplies?.[kind] || 0) > 0)) {
            return false;
        }

        // Close modal first so the player sees the on-stage VFX burst cleanly
        this._closePopover();

        if (kind === 'aegis') {
            st.supplies.aegis = Math.max(0, (st.supplies.aegis || 0) - 1);
            st.block = (st.block || 0) + 10;

            if (typeof SFX !== 'undefined' && SFX) {
                if (typeof SFX.aegisFlask === 'function') SFX.aegisFlask();
                else SFX.play?.('block');
            }

            this.fx('aegis');

            if (typeof G !== 'undefined' && G) {
                G.addLog?.('🛡 Porcelain Aegis Flask: +10 Emergency Block!', 'block');
                G.spawnFloatingText?.('hero-box', '🛡 +10 BLOCK', 'ft-block');
                G.updateFightUI?.();
            }
            if (typeof TacticsHUD !== 'undefined') TacticsHUD.sync?.();
            if (typeof PartySurvival !== 'undefined') PartySurvival.syncUI?.();
            this.syncHud(st);
            return true;
        }

        if (kind === 'espresso') {
            st.supplies.espresso = Math.max(0, (st.supplies.espresso || 0) - 1);
            st.energy = (st.energy || 0) + 2;

            if (typeof G !== 'undefined' && G) {
                G.drawCards?.(1);
            }

            if (typeof SFX !== 'undefined' && SFX) {
                if (typeof SFX.espressoShot === 'function') SFX.espressoShot();
                else SFX.play?.('heal');
            }

            this.fx('espresso');

            if (typeof G !== 'undefined' && G) {
                G.addLog?.('⚡ Espresso Shot: +2 Energy & Draw 1!', 'heal');
                G.spawnFloatingText?.('hero-box', '⚡ +2 ENERGY · +1 CARD', 'ft-heal');
                G.updateFightUI?.();
            }
            if (typeof TacticsHUD !== 'undefined') TacticsHUD.sync?.();
            if (typeof PartySurvival !== 'undefined') PartySurvival.syncUI?.();
            this.syncHud(st);
            return true;
        }

        return false;
    },

    // Award 1 random scarce tactical supply after beating an Elite or Optional Boss
    grantBossCrate(state) {
        const st = this._state(state);
        if (!st) return '+1 🛡 Aegis Flask';
        this.ensure(st);
        const pick = Math.random() < 0.5 ? 'aegis' : 'espresso';
        st.supplies[pick] = (st.supplies[pick] || 0) + 1;
        this.syncHud(st);
        return pick === 'aegis' ? '+1 🛡 Aegis Flask' : '+1 ⚡ Espresso Shot';
    },

    // Embeddable HTML for the Combat Emergency Gear strip inside .ps-sup-modal
    combatGearHtml(state) {
        const st = this._state(state);
        const sup = this.ensure(st) || { ...this.DEFAULTS };
        const inFight = !!(st && st.screen === 'fight' && !st._spin && !st._turnEnding && !st._finished && st.enemy?.hp > 0);
        const canAegis = inFight && sup.aegis > 0;
        const canEspresso = inFight && sup.espresso > 0;

        return (
            `<div class="fk-gear-strip" data-fk-gear="1">` +
                `<div class="fk-gear-head">` +
                    `<strong>⚔️ Combat Emergency Gear</strong>` +
                    `<small class="${inFight ? '' : 'is-standby'}">${inFight ? '0 Energy · Instant Use' : 'Combat-Only · 0 Energy'}</small>` +
                `</div>` +
                `<div class="fk-gear-grid">` +
                    `<div class="fk-gear-card fk-gear-aegis${sup.aegis <= 0 ? ' is-empty' : ''}">` +
                        `<div class="fk-gear-top">` +
                            `<span class="fk-gear-title">🛡 Porcelain Aegis Flask</span>` +
                            `<span class="fk-gear-count">×${sup.aegis}</span>` +
                        `</div>` +
                        `<p class="fk-gear-desc">+10 Emergency Block this turn. Saves Hero or a targeted Ally.</p>` +
                        `<button type="button" class="pg-btn fk-btn-aegis" ${canAegis ? '' : 'disabled'} onclick="FieldKit.useCombatItem('aegis')">🛡 Aegis Flask (+10 Blk)</button>` +
                    `</div>` +
                    `<div class="fk-gear-card fk-gear-espresso${sup.espresso <= 0 ? ' is-empty' : ''}">` +
                        `<div class="fk-gear-top">` +
                            `<span class="fk-gear-title">⚡ Espresso Shot</span>` +
                            `<span class="fk-gear-count">×${sup.espresso}</span>` +
                        `</div>` +
                        `<p class="fk-gear-desc">+2 Energy &amp; Draw 1 Card this turn. Ignite lethal combos.</p>` +
                        `<button type="button" class="pg-btn fk-btn-espresso" ${canEspresso ? '' : 'disabled'} onclick="FieldKit.useCombatItem('espresso')">⚡ Espresso Shot (+2⚡ Draw 1)</button>` +
                    `</div>` +
                `</div>` +
            `</div>`
        );
    },

    // Idempotently enriches .ps-sup-modal with all-4 supply counts & Combat Emergency Gear strip
    enhanceSuppliesModal() {
        const modal = document.querySelector('#game-popover .ps-sup-modal, .ps-sup-modal');
        if (!modal) return false;
        const st = this._state();
        const sup = this.ensure(st) || { ...this.DEFAULTS };

        const banner = modal.querySelector('.ps-sup-banner');
        if (banner && !(banner.textContent || '').includes('Aegis')) {
            let aegisPill = banner.querySelector('[data-fk-pill="aegis"]');
            if (!aegisPill) {
                aegisPill = document.createElement('span');
                aegisPill.className = 'fk-ban-aegis';
                aegisPill.dataset.fkPill = 'aegis';
                banner.append(aegisPill);
            }
            aegisPill.innerHTML = `🛡 <b>Aegis Flasks: ${sup.aegis}</b> (+10 Emergency Block)`;

            let espPill = banner.querySelector('[data-fk-pill="espresso"]');
            if (!espPill) {
                espPill = document.createElement('span');
                espPill.className = 'fk-ban-espresso';
                espPill.dataset.fkPill = 'espresso';
                banner.append(espPill);
            }
            espPill.innerHTML = `⚡ <b>Espresso Shots: ${sup.espresso}</b> (+2⚡ &amp; Draw 1)`;
        }

        const existing = modal.querySelector('.fk-gear-strip');
        if (existing) {
            existing.outerHTML = this.combatGearHtml(st);
        } else {
            const list = modal.querySelector('.ps-sup-list');
            if (list) list.insertAdjacentHTML('afterend', this.combatGearHtml(st));
            else modal.insertAdjacentHTML('beforeend', this.combatGearHtml(st));
        }

        return true;
    },

    // Keep Combat HUD & Map Supplies buttons synced with all 4 finite supplies
    syncHud(state) {
        const st = this._state(state);
        if (!st) return;
        const sup = this.ensure(st);
        if (!sup) return;
        const total = this.totalSupplies(st);

        const sBtn = document.querySelector('#s-fight .f-hud .ps-sup-btn');
        if (sBtn) {
            sBtn.textContent = `🎒 ${sup.potion}🧪 ${sup.phoenix}🔥 ${sup.aegis}🛡 ${sup.espresso}⚡`;
            sBtn.title = `Field Supplies (Shortcut: E) — ${sup.potion} Gut Potions (+7 HP), ${sup.phoenix} Phoenix Plungers (Revive), ${sup.aegis} Porcelain Aegis Flasks (+10 Blk), ${sup.espresso} Espresso Shots (+2⚡ Draw 1).`;
            sBtn.classList.toggle('empty', total === 0);
        }

        const mapBtn = document.getElementById('map-supplies-btn');
        if (mapBtn) {
            mapBtn.textContent = `🎒 Supplies (${sup.potion}🧪 ${sup.phoenix}🔥 ${sup.aegis}🛡 ${sup.espresso}⚡)`;
            mapBtn.title = 'Limited Field Supplies: Potions & Phoenix Plungers work anytime; Aegis Flasks & Espresso Shots trigger at 0 Energy in combat.';
        }
    },

    // ── ON-STAGE VFX BURSTS (<950ms, self-cleaning, reduced-motion safe) ──
    clear() {
        this._timers.forEach(clearTimeout);
        this._timers = [];
        this._anims.forEach(a => { try { a.cancel(); } catch {} });
        this._anims = [];
        this._nodes.forEach(n => n.remove());
        this._nodes = [];
        document.querySelectorAll('#s-fight .f-arena .fk-fx').forEach(n => n.remove());
    },

    _anim(el, keyframes, opts) {
        if (!el || typeof el.animate !== 'function') return null;
        try {
            const a = el.animate(keyframes, opts);
            this._anims.push(a);
            return a;
        } catch {
            return null;
        }
    },

    _resolveAnchor(arena, targetElId, kind) {
        const ar = arena.getBoundingClientRect();
        const fallback = {
            cx: ar.width * 0.27,
            cy: ar.height * 0.62,
            w: 118,
            h: 132,
            ar
        };
        if (!ar.width || !ar.height) return fallback;

        let el = null;
        if (targetElId && targetElId !== 'hero' && targetElId !== 'hero-box' && targetElId !== 'hero-fight-sprite') {
            el = document.getElementById(targetElId) || document.getElementById('battle-' + targetElId);
        } else {
            el = document.getElementById('hero-fight-sprite') || document.getElementById('hero-box');
        }

        if (!el) return fallback;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return fallback;

        let cx = r.left - ar.left + r.width * 0.5;
        let cy = r.top - ar.top + r.height * 0.52;
        let w = r.width;
        let h = r.height;

        // For Aegis, gently encompass hero + adjacent living party if visible
        if (kind === 'aegis' && (!targetElId || targetElId === 'hero' || targetElId === 'hero-box')) {
            const party = document.getElementById('battle-party');
            if (party) {
                const pr = party.getBoundingClientRect();
                if (pr.width > 12 && pr.height > 12) {
                    const left = Math.min(r.left, pr.left);
                    const right = Math.max(r.right, pr.right);
                    const top = Math.min(r.top, pr.top);
                    const bottom = Math.max(r.bottom, pr.bottom);
                    const spanW = right - left;
                    if (spanW > 0 && spanW < ar.width * 0.65) {
                        cx = (left + right) * 0.5 - ar.left;
                        cy = (top + bottom) * 0.52 - ar.top;
                        w = Math.max(w, spanW);
                        h = Math.max(h, bottom - top);
                    }
                }
            }
        }

        cx = Math.max(ar.width * 0.1, Math.min(ar.width * 0.9, cx));
        cy = Math.max(ar.height * 0.18, Math.min(ar.height * 0.84, cy));
        return { cx, cy, w, h, ar };
    },

    fx(kind, targetElId) {
        if (this._reduced()) return false;
        if (!['potion', 'phoenix', 'aegis', 'espresso'].includes(kind)) return false;

        const now = performance.now();
        const key = `${kind}:${targetElId || ''}`;
        if (key === this._lastFxKey && now - this._lastFxAt < 35) return false;
        this._lastFxKey = key;
        this._lastFxAt = now;

        const arena = document.querySelector('#s-fight .f-arena');
        if (!arena) return false;

        // Cap concurrent bursts to prevent clutter
        while (this._nodes.length >= 6) {
            const oldest = this._nodes.shift();
            oldest?.remove();
        }

        const anchor = this._resolveAnchor(arena, targetElId, kind);
        const { cx, cy, ar } = anchor;

        const lifeMap = { potion: 860, phoenix: 920, aegis: 900, espresso: 840 };
        const life = lifeMap[kind];

        const wrap = document.createElement('div');
        wrap.className = `fk-fx fk-fx-${kind}`;
        wrap.setAttribute('aria-hidden', 'true');
        const localAnims = [];
        const runAnim = (el, kf, opts) => {
            const a = this._anim(el, kf, opts);
            if (a) localAnims.push(a);
            return a;
        };

        if (kind === 'potion') {
            this._fxPotion(wrap, cx, cy, runAnim);
        } else if (kind === 'phoenix') {
            this._fxPhoenix(wrap, cx, cy, ar, runAnim);
        } else if (kind === 'aegis') {
            this._fxAegis(wrap, cx, cy, anchor, runAnim);
        } else if (kind === 'espresso') {
            this._fxEspresso(wrap, cx, cy, ar, runAnim);
        }

        arena.append(wrap);
        this._nodes.push(wrap);

        const timer = setTimeout(() => {
            localAnims.forEach(a => {
                try { a.cancel(); } catch {}
                const idx = this._anims.indexOf(a);
                if (idx >= 0) this._anims.splice(idx, 1);
            });
            wrap.remove();
            const nIdx = this._nodes.indexOf(wrap);
            if (nIdx >= 0) this._nodes.splice(nIdx, 1);
            const tIdx = this._timers.indexOf(timer);
            if (tIdx >= 0) this._timers.splice(tIdx, 1);
        }, life);
        this._timers.push(timer);

        return true;
    },

    // 1. POTION: Sparkling emerald healing droplets rising over target (<860ms)
    _fxPotion(wrap, cx, cy, runAnim) {
        const aura = document.createElement('i');
        aura.className = 'fk-potion-aura';
        const sz = 168;
        Object.assign(aura.style, { left: (cx - sz / 2) + 'px', top: (cy - sz / 2) + 'px', width: sz + 'px', height: sz + 'px' });
        wrap.append(aura);
        runAnim(aura, [
            { opacity: 0, transform: 'scale(.35)' },
            { offset: .28, opacity: .9, transform: 'scale(1.06)' },
            { offset: .7, opacity: .55, transform: 'scale(1.18)' },
            { opacity: 0, transform: 'scale(1.34)' }
        ], { duration: 760, easing: 'ease-out', fill: 'forwards' });

        // Rising ground halo ring
        const ring = document.createElement('i');
        ring.className = 'fk-ring';
        ring.style.setProperty('--fk-ink', '#4effa4');
        const rsz = 128;
        Object.assign(ring.style, { left: (cx - rsz / 2) + 'px', top: (cy + 26 - rsz / 2) + 'px', width: rsz + 'px', height: rsz + 'px' });
        wrap.append(ring);
        runAnim(ring, [
            { opacity: .92, transform: 'scale(.3, .12) translateY(10px)' },
            { offset: .45, opacity: .82, transform: 'scale(1.02, .36) translateY(-18px)' },
            { opacity: 0, transform: 'scale(1.32, .44) translateY(-56px)' }
        ], { duration: 680, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'forwards' });

        // 12 rising emerald droplets + sparkles
        for (let i = 0; i < 12; i++) {
            const isPlus = i % 3 === 0;
            const p = document.createElement('i');
            p.className = isPlus ? 'fk-spark-plus' : 'fk-drop';
            const ox = (Math.random() - 0.5) * 96;
            const oy = 32 - Math.random() * 44;
            const sway = (i % 2 === 0 ? 1 : -1) * (8 + Math.random() * 14);
            const lift = 68 + Math.random() * 58;
            const delay = Math.round((i % 5) * 42);
            const dur = Math.min(820 - delay, 520 + Math.round(Math.random() * 180));
            const sc = 0.72 + Math.random() * 0.52;
            p.style.left = (cx + ox) + 'px';
            p.style.top = (cy + oy) + 'px';
            wrap.append(p);
            runAnim(p, [
                { opacity: 0, transform: `translate(0px, 8px) scale(${sc * .4})` },
                { offset: .22, opacity: 1, transform: `translate(${sway * .45}px, ${-lift * .24}px) scale(${sc})` },
                { offset: .72, opacity: .9, transform: `translate(${-sway * .3}px, ${-lift * .76}px) scale(${sc * .92})` },
                { opacity: 0, transform: `translate(${sway * .5}px, ${-lift}px) scale(${sc * .35})` }
            ], { duration: dur, delay, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
        }

        const tag = document.createElement('span');
        tag.className = 'fk-tag';
        tag.style.setProperty('--fk-ink', '#b6ffd8');
        tag.style.setProperty('--fk-glow', '#38ee94');
        tag.style.left = cx + 'px';
        tag.style.top = Math.max(26, cy - 54) + 'px';
        tag.textContent = '🧪 GUT POTION';
        wrap.append(tag);
        runAnim(tag, [
            { opacity: 0, transform: 'translate(-50%, -30%) scale(.75)' },
            { offset: .2, opacity: 1, transform: 'translate(-50%, -60%) scale(1.04)' },
            { offset: .75, opacity: 1, transform: 'translate(-50%, -74%) scale(1)' },
            { opacity: 0, transform: 'translate(-50%, -98%) scale(.92)' }
        ], { duration: 820, easing: 'ease-out', fill: 'forwards' });
    },

    // 2. PHOENIX: Golden-orange rising flame pillar + halo flash on revive (<920ms)
    _fxPhoenix(wrap, cx, cy, ar, runAnim) {
        const pillarW = Math.min(ar.width * 0.2, 168);
        const pillar = document.createElement('div');
        pillar.className = 'fk-phoenix-pillar';
        Object.assign(pillar.style, { left: (cx - pillarW / 2) + 'px', width: pillarW + 'px' });
        wrap.append(pillar);
        runAnim(pillar, [
            { opacity: 0, transform: 'scaleX(.18) translateY(18%)' },
            { offset: .22, opacity: .98, transform: 'scaleX(1.16) translateY(0%)' },
            { offset: .68, opacity: .82, transform: 'scaleX(.92) translateY(-4%)' },
            { opacity: 0, transform: 'scaleX(1.38) translateY(-10%)' }
        ], { duration: 880, easing: 'cubic-bezier(.16,.86,.26,1)', fill: 'forwards' });

        // Warm halo flash
        const flash = document.createElement('i');
        flash.className = 'fk-phoenix-flash';
        const fsz = 230;
        Object.assign(flash.style, { left: (cx - fsz / 2) + 'px', top: (cy - fsz / 2) + 'px', width: fsz + 'px', height: fsz + 'px' });
        wrap.append(flash);
        runAnim(flash, [
            { opacity: 0, transform: 'scale(.25)' },
            { offset: .18, opacity: 1, transform: 'scale(1.12)' },
            { offset: .52, opacity: .68, transform: 'scale(1.24)' },
            { opacity: 0, transform: 'scale(1.48)' }
        ], { duration: 760, easing: 'ease-out', fill: 'forwards' });

        // Twin rising golden wing arcs + revive halo SVG
        const wings = document.createElement('div');
        wings.className = 'fk-phoenix-wings';
        const wsz = 216;
        const gid = 'fkPhx' + (++this._gid);
        Object.assign(wings.style, { left: (cx - wsz / 2) + 'px', top: (cy - wsz * 0.56) + 'px', width: wsz + 'px', height: wsz + 'px' });
        wings.innerHTML =
            `<svg viewBox="0 0 180 180" fill="none">` +
                `<defs><linearGradient id="${gid}" x1="0" y1="1" x2="0" y2="0">` +
                    `<stop offset="0%" stop-color="#ff6214"/>` +
                    `<stop offset="52%" stop-color="#ffc238"/>` +
                    `<stop offset="100%" stop-color="#fff8d8"/>` +
                `</linearGradient></defs>` +
                `<ellipse cx="90" cy="42" rx="34" ry="10" stroke="#fff4c4" stroke-width="3.2" fill="none" opacity="0.92"/>` +
                `<path d="M90 124 C64 114 34 86 14 48 C42 62 62 72 80 94 C66 72 52 54 34 36 C60 48 76 66 90 90 C104 66 120 48 146 36 C128 54 114 72 100 94 C118 72 138 62 166 48 C146 86 116 114 90 124 Z" fill="url(#${gid})" fill-opacity="0.88" stroke="#fff7d6" stroke-width="1.6"/>` +
            `</svg>`;
        wrap.append(wings);
        runAnim(wings, [
            { opacity: 0, transform: 'translateY(34px) scale(.42, .6)' },
            { offset: .26, opacity: 1, transform: 'translateY(-4px) scale(1.06, 1.04)' },
            { offset: .72, opacity: .88, transform: 'translateY(-22px) scale(1.12, 1.08)' },
            { opacity: 0, transform: 'translateY(-44px) scale(1.24, .92)' }
        ], { duration: 880, easing: 'cubic-bezier(.16,.84,.28,1)', fill: 'forwards' });

        // 14 spiraling phoenix embers
        for (let i = 0; i < 14; i++) {
            const e = document.createElement('i');
            e.className = 'fk-ember';
            const ang = (Math.PI * 2 * i) / 14;
            const rx = Math.cos(ang) * (24 + (i % 4) * 14);
            const ry = 36 - (i % 3) * 18;
            const driftX = rx * 1.45 + (Math.random() - 0.5) * 24;
            const lift = 92 + Math.random() * 88;
            const delay = (i % 5) * 34;
            const dur = Math.min(890 - delay, 560 + Math.round(Math.random() * 190));
            e.style.left = (cx + rx * 0.5) + 'px';
            e.style.top = (cy + ry) + 'px';
            wrap.append(e);
            runAnim(e, [
                { opacity: 0, transform: 'translate(0, 0) scale(.5)' },
                { offset: .2, opacity: 1, transform: `translate(${driftX * .3}px, ${-lift * .25}px) scale(1.15)` },
                { offset: .75, opacity: .85, transform: `translate(${driftX * .82}px, ${-lift * .78}px) scale(.8)` },
                { opacity: 0, transform: `translate(${driftX}px, ${-lift}px) scale(.2)` }
            ], { duration: dur, delay, easing: 'ease-out', fill: 'forwards' });
        }

        const tag = document.createElement('span');
        tag.className = 'fk-tag';
        tag.style.setProperty('--fk-ink', '#fff2b6');
        tag.style.setProperty('--fk-glow', '#ff9624');
        tag.style.left = cx + 'px';
        tag.style.top = Math.max(26, cy - 76) + 'px';
        tag.textContent = '🔥 PHOENIX RISE';
        wrap.append(tag);
        runAnim(tag, [
            { opacity: 0, transform: 'translate(-50%, -20%) scale(.74)' },
            { offset: .22, opacity: 1, transform: 'translate(-50%, -56%) scale(1.06)' },
            { offset: .76, opacity: 1, transform: 'translate(-50%, -68%) scale(1)' },
            { opacity: 0, transform: 'translate(-50%, -94%) scale(.92)' }
        ], { duration: 880, easing: 'ease-out', fill: 'forwards' });
    },

    // 3. AEGIS: Crystalline cyan-gold hexagonal shield dome pulse around hero/party (<900ms)
    _fxAegis(wrap, cx, cy, anchor, runAnim) {
        const { ar } = anchor;

        const sheen = document.createElement('div');
        sheen.className = 'fk-aegis-sheen';
        sheen.style.setProperty('--fk-x', cx + 'px');
        sheen.style.setProperty('--fk-y', cy + 'px');
        wrap.append(sheen);
        runAnim(sheen, [
            { opacity: 0 },
            { offset: .22, opacity: .95 },
            { offset: .68, opacity: .52 },
            { opacity: 0 }
        ], { duration: 820, easing: 'ease-out', fill: 'forwards' });

        // Crystalline hexagonal shield dome SVG
        const dome = document.createElement('div');
        dome.className = 'fk-aegis-dome';
        const dsz = Math.max(196, Math.min(Math.max(anchor.w, anchor.h) * 1.38, ar.height * 0.9, 290));
        const gid = 'fkAeg' + (++this._gid);
        Object.assign(dome.style, { left: (cx - dsz / 2) + 'px', top: (cy - dsz / 2) + 'px', width: dsz + 'px', height: dsz + 'px' });
        dome.innerHTML =
            `<svg viewBox="0 0 160 160" fill="none">` +
                `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">` +
                    `<stop offset="0%" stop-color="#e8fdff"/>` +
                    `<stop offset="45%" stop-color="#58e4ff"/>` +
                    `<stop offset="100%" stop-color="#ffd56b"/>` +
                `</linearGradient></defs>` +
                `<polygon points="80,8 142,44 142,116 80,152 18,116 18,44" stroke="url(#${gid})" stroke-width="4" fill="#64ecff" fill-opacity="0.14"/>` +
                `<polygon points="80,22 130,51 130,109 80,138 30,109 30,51" stroke="#ffe492" stroke-opacity="0.88" stroke-width="2" fill="#ffd978" fill-opacity="0.06"/>` +
                `<path d="M80 8V152M18 44L142 116M142 44L18 116" stroke="#c4f8ff" stroke-opacity="0.34" stroke-width="1.2"/>` +
                `<polygon points="80,44 111,62 111,98 80,116 49,98 49,62" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5" fill="none"/>` +
            `</svg>`;
        wrap.append(dome);
        runAnim(dome, [
            { opacity: 0, transform: 'scale(.38) rotate(-22deg)' },
            { offset: .24, opacity: 1, transform: 'scale(1.06) rotate(0deg)' },
            { offset: .68, opacity: .94, transform: 'scale(1.02) rotate(5deg)' },
            { opacity: 0, transform: 'scale(1.18) rotate(14deg)' }
        ], { duration: 860, easing: 'cubic-bezier(.16,.86,.28,1)', fill: 'forwards' });

        // Twin ground-plane ward rings
        [0, 1].forEach(idx => {
            const gRing = document.createElement('i');
            gRing.className = 'fk-aegis-ground';
            const rsz = dsz * (idx === 0 ? 1.05 : 0.78);
            Object.assign(gRing.style, {
                left: (cx - rsz / 2) + 'px',
                top: (cy + dsz * 0.24 - rsz / 2) + 'px',
                width: rsz + 'px',
                height: rsz + 'px',
                borderColor: idx === 0 ? '#74eeff' : '#ffd872'
            });
            wrap.append(gRing);
            runAnim(gRing, [
                { opacity: .95, transform: 'scale(.24, .1)' },
                { offset: .4, opacity: .88, transform: 'scale(1.02, .34)' },
                { opacity: 0, transform: 'scale(1.36, .46)' }
            ], { duration: 720, delay: idx * 90, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'forwards' });
        });

        // 8 crystalline hex shards orbiting outward
        for (let i = 0; i < 8; i++) {
            const sh = document.createElement('i');
            sh.className = 'fk-hex-shard';
            const ang = (Math.PI * 2 * i) / 8 - Math.PI / 2;
            const r0 = dsz * 0.26;
            const r1 = dsz * 0.56;
            sh.style.left = (cx - 7) + 'px';
            sh.style.top = (cy - 7) + 'px';
            wrap.append(sh);
            runAnim(sh, [
                { opacity: 0, transform: `translate(${Math.cos(ang) * r0}px, ${Math.sin(ang) * r0}px) scale(.4) rotate(0deg)` },
                { offset: .26, opacity: 1, transform: `translate(${Math.cos(ang) * r1 * .88}px, ${Math.sin(ang) * r1 * .88}px) scale(1.1) rotate(30deg)` },
                { offset: .72, opacity: .88, transform: `translate(${Math.cos(ang + .18) * r1}px, ${Math.sin(ang + .18) * r1}px) scale(.95) rotate(60deg)` },
                { opacity: 0, transform: `translate(${Math.cos(ang + .32) * r1 * 1.15}px, ${Math.sin(ang + .32) * r1 * 1.15}px) scale(.25) rotate(90deg)` }
            ], { duration: 780, delay: i * 18, easing: 'cubic-bezier(.18,.84,.3,1)', fill: 'forwards' });
        }

        const tag = document.createElement('span');
        tag.className = 'fk-tag';
        tag.style.setProperty('--fk-ink', '#c4f8ff');
        tag.style.setProperty('--fk-glow', '#5ce4ff');
        tag.style.left = cx + 'px';
        tag.style.top = Math.max(26, cy - dsz * 0.42) + 'px';
        tag.textContent = '🛡 AEGIS +10 BLOCK';
        wrap.append(tag);
        runAnim(tag, [
            { opacity: 0, transform: 'translate(-50%, -20%) scale(.76)' },
            { offset: .2, opacity: 1, transform: 'translate(-50%, -54%) scale(1.05)' },
            { offset: .76, opacity: 1, transform: 'translate(-50%, -62%) scale(1)' },
            { opacity: 0, transform: 'translate(-50%, -86%) scale(.92)' }
        ], { duration: 840, easing: 'ease-out', fill: 'forwards' });
    },

    // 4. ESPRESSO: Electric amber lightning burst & speed flash (<840ms)
    _fxEspresso(wrap, cx, cy, ar, runAnim) {
        const flash = document.createElement('div');
        flash.className = 'fk-espresso-flash';
        flash.style.setProperty('--fk-x', cx + 'px');
        flash.style.setProperty('--fk-y', cy + 'px');
        wrap.append(flash);
        runAnim(flash, [
            { opacity: 0 },
            { offset: .12, opacity: 1 },
            { offset: .32, opacity: .45 },
            { offset: .48, opacity: .78 },
            { opacity: 0 }
        ], { duration: 640, easing: 'ease-out', fill: 'forwards' });

        // Horizontal speed flash streaks
        for (let i = 0; i < 6; i++) {
            const s = document.createElement('i');
            s.className = 'fk-speed-streak';
            const topPct = 16 + i * 12 + (i % 2) * 3;
            const wPct = 24 + (i * 11) % 28;
            Object.assign(s.style, { left: '6%', top: topPct + '%', width: wPct + '%' });
            wrap.append(s);
            runAnim(s, [
                { opacity: 0, transform: 'translateX(-18%) scaleX(.6)' },
                { offset: .24, opacity: .95, transform: 'translateX(14%) scaleX(1.15)' },
                { opacity: 0, transform: 'translateX(64%) scaleX(.85)' }
            ], { duration: 540, delay: i * 28, easing: 'cubic-bezier(.16,.86,.26,1)', fill: 'forwards' });
        }

        // High-voltage SVG lightning bolts crackling from hero
        const boltAngles = [-58, -16, 26, 142, 198];
        boltAngles.forEach((deg, idx) => {
            const b = document.createElement('div');
            b.className = 'fk-bolt';
            const bw = 118;
            const bh = 54;
            Object.assign(b.style, {
                left: (cx - 10) + 'px',
                top: (cy - bh / 2) + 'px',
                width: bw + 'px',
                height: bh + 'px',
                transformOrigin: '10px 50%'
            });
            b.innerHTML =
                `<svg viewBox="0 0 120 54" fill="none">` +
                    `<polyline points="4,27 30,18 46,34 74,12 92,28 116,16" stroke="#ffbe2e" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` +
                    `<polyline points="4,27 30,18 46,34 74,12 92,28 116,16" stroke="#fffce8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
                `</svg>`;
            wrap.append(b);
            runAnim(b, [
                { opacity: 0, transform: `rotate(${deg}deg) scale(.25, .6)` },
                { offset: .16, opacity: 1, transform: `rotate(${deg}deg) scale(1.08, 1.05)` },
                { offset: .36, opacity: .4, transform: `rotate(${deg + 4}deg) scale(.96, .88)` },
                { offset: .56, opacity: 1, transform: `rotate(${deg - 3}deg) scale(1.14, 1.02)` },
                { opacity: 0, transform: `rotate(${deg}deg) scale(1.25, .3)` }
            ], { duration: 580, delay: idx * 32, easing: 'ease-out', fill: 'forwards' });
        });

        // Twin amber snap rings
        [0, 1].forEach(idx => {
            const ring = document.createElement('i');
            ring.className = 'fk-ring';
            ring.style.setProperty('--fk-ink', idx === 0 ? '#ffd44c' : '#fff4b8');
            const sz = 148 + idx * 32;
            Object.assign(ring.style, { left: (cx - sz / 2) + 'px', top: (cy - sz / 2) + 'px', width: sz + 'px', height: sz + 'px' });
            wrap.append(ring);
            runAnim(ring, [
                { opacity: .98, transform: 'scale(.2)' },
                { offset: .35, opacity: .9, transform: 'scale(.95)' },
                { opacity: 0, transform: 'scale(1.42)' }
            ], { duration: 520, delay: idx * 95, easing: 'cubic-bezier(.14,.86,.26,1)', fill: 'forwards' });
        });

        // 10 radial electric spark needles
        for (let i = 0; i < 10; i++) {
            const sp = document.createElement('i');
            sp.className = 'fk-volt-spark';
            const ang = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.25;
            const dist = 74 + Math.random() * 68;
            sp.style.left = cx + 'px';
            sp.style.top = cy + 'px';
            wrap.append(sp);
            runAnim(sp, [
                { opacity: 1, transform: `rotate(${ang}rad) translateX(8px) scaleX(1.3)` },
                { offset: .55, opacity: .92, transform: `rotate(${ang}rad) translateX(${dist * .7}px) scaleX(.95)` },
                { opacity: 0, transform: `rotate(${ang}rad) translateX(${dist}px) scaleX(.2)` }
            ], { duration: 420 + (i % 4) * 45, delay: (i % 3) * 24, easing: 'cubic-bezier(.15,.85,.3,1)', fill: 'forwards' });
        }

        const tag = document.createElement('span');
        tag.className = 'fk-tag';
        tag.style.setProperty('--fk-ink', '#fff2a8');
        tag.style.setProperty('--fk-glow', '#ffba28');
        tag.style.left = cx + 'px';
        tag.style.top = Math.max(26, cy - 68) + 'px';
        tag.textContent = '⚡ ESPRESSO +2⚡ +1🃏';
        wrap.append(tag);
        runAnim(tag, [
            { opacity: 0, transform: 'translate(-50%, -20%) scale(.72)' },
            { offset: .18, opacity: 1, transform: 'translate(-50%, -58%) scale(1.08)' },
            { offset: .76, opacity: 1, transform: 'translate(-50%, -66%) scale(1)' },
            { opacity: 0, transform: 'translate(-50%, -92%) scale(.92)' }
        ], { duration: 780, easing: 'ease-out', fill: 'forwards' });
    },

    // Lightweight auto-binding so #game-popover opening .ps-sup-modal always enhances cleanly
    bind() {
        if (this._bound) return;
        this._bound = true;

        const attach = () => {
            this.ensure();
            const pop = document.getElementById('game-popover');
            if (pop && !pop.dataset.fkBound) {
                pop.dataset.fkBound = '1';
                const maybeEnhance = () => {
                    const modal = pop.querySelector('.ps-sup-modal');
                    if (!modal) return;
                    const needsGear = !modal.querySelector('.fk-gear-strip');
                    const banner = modal.querySelector('.ps-sup-banner');
                    const needsBanner = !!(banner && !banner.querySelector('[data-fk-pill="aegis"]') && !(banner.textContent || '').includes('Aegis'));
                    if (needsGear || needsBanner) this.enhanceSuppliesModal();
                };
                pop.addEventListener('toggle', (e) => {
                    if (e.newState === 'open') maybeEnhance();
                });
                if (typeof MutationObserver !== 'undefined') {
                    const mo = new MutationObserver(maybeEnhance);
                    mo.observe(pop, { childList: true, subtree: true });
                }
            }
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', attach, { once: true });
        } else {
            attach();
        }
    }
};

window.FieldKit = FieldKit;
FieldKit.bind();
