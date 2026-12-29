/* Grand Corridor Overhaul — Multi-Enemy Corridors (3 Distinct Sewer Fiends!), Branching Paths
 * Inside Every Corridor (Main Causeway / Flooded Drain Vault / Royal Bidet Alcove), Meaningful Loot
 * (Gilded Chest, Sovereign Pipe Vault, Sacred Bidet Fountain, Pressurized Brass Valve), Live Patrol,
 * Pre-Emptive Plunger Ambush, Interactive Minimap Rail & Smooth 60fps Walking + Dust Puffs! */
(() => {
    'use strict';

    const BRANCHES = {
        main:   { id: 'main',   icon: '🏛️', label: 'Main Causeway',       desc: 'Balanced · Gilded Chest (+30 ATP · +1 Potion)' },
        vault:  { id: 'vault',  icon: '☠️', label: 'Flooded Drain Vault', desc: 'Risky · Sovereign Vault (+45 ATP · +1 STR · +1 Seal)' },
        alcove: { id: 'alcove', icon: '⛲', label: 'Royal Bidet Alcove',  desc: 'Recovery · Fountain (+8 HP · −3 Stress) & Valve' }
    };

    const CorridorOverhaul = {
        _hooked: false,
        _patrolRaf: 0,
        _lastDust: 0,
        stats: { branchesChosen: 0, chestsOpened: 0, shrinesUsed: 0, valvesPulled: 0, ambushes: 0 },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        isSpecialCorridor() {
            const s = window.S || {};
            if (s._corridorIsBoss) return true;
            if (['n10', 'n11', 'n14'].includes(s.mapCurrent)) return true;
            try { if (typeof Legacy !== 'undefined' && Legacy.line(s.mapCurrent)) return true; } catch (_) {}
            return false;
        },

        summary() {
            const s = window.S || {};
            const ents = Array.isArray(s.corrEnts) ? s.corrEnts : [];
            return {
                branch: s._coBranch || 'main',
                activeEnemies: ents.filter(e => e.type === 'enemy' && e.active).length,
                totalEnemies: ents.filter(e => e.type === 'enemy').length,
                activeLoot: ents.filter(e => ['treasure', 'chest', 'shrine', 'valve'].includes(e.type) && e.active).length,
                hasFork: ents.some(e => e.type === 'fork'),
                ambushReady: !!(s._coAmbushBonus),
                stats: { ...this.stats }
            };
        },

        _pickDistinctEnemies(count, excludeNames = []) {
            if (typeof ENEMIES === 'undefined' || !Array.isArray(ENEMIES)) return [];
            const region = typeof G !== 'undefined' && G.corridorRegion ? G.corridorRegion() : null;
            const banned = new Set(['The Mega Cat', ...excludeNames]);
            try {
                if (typeof Duel !== 'undefined' && Duel.guardian) banned.add(Duel.guardian.name);
                if (typeof Dojo !== 'undefined' && Dojo.pip) banned.add(Dojo.pip.name);
                if (typeof Palace !== 'undefined' && Palace.lord) banned.add(Palace.lord.name);
            } catch (_) {}
            const base = ENEMIES.filter(e => !banned.has(e.name) && !e.steam && !e.line);
            const regional = base.filter(e => region?.enemies?.includes(e.name));
            const pool = regional.length >= count ? [...regional] : [...base];
            const out = [];
            while (out.length < count && pool.length) {
                const idx = Math.floor(Math.random() * pool.length);
                out.push(pool.splice(idx, 1)[0]);
            }
            return out;
        },

        enrichEntities() {
            const s = window.S;
            if (!s || !Array.isArray(s.corrEnts) || this.isSpecialCorridor()) return;
            if (s._coEnriched) return;
            s._coEnriched = true;
            s._coBranch = s._coBranch || 'main';

            // Ensure lead enemy carries its explicit enemy reference
            const lead = s.corrEnts.find(e => e.id === 'e1');
            const exclude = [];
            if (lead) {
                lead.enemy = lead.enemy || s._corridorEnemy;
                lead.tier = 'skirmisher';
                lead.homeX = lead.x;
                if (lead.enemy?.name) exclude.push(lead.enemy.name);
            }

            // Guarantee a meaningful starting cache if none exists
            if (!s.corrEnts.some(e => e.type === 'treasure')) {
                s.corrEnts.push({ id: 't1', type: 'treasure', x: 76, em: '🧻', name: 'Sacred Supply Cache', active: true });
            }

            // Interactive Branching Path Junction Signpost
            if (!s.corrEnts.some(e => e.type === 'fork')) {
                s.corrEnts.push({ id: 'fork1', type: 'fork', x: 118, em: '🔀', name: 'Branching Junction', active: true });
            }

            // Push Exit Door to far end of 300% corridor so the whole journey feels rich
            const door = s.corrEnts.find(e => e.type === 'door');
            if (door && door.x < 268) door.x = 278;

            // Add 2 more distinct Final Fantasy sewer entities (total 3 per corridor!)
            const extras = this._pickDistinctEnemies(2, exclude);
            if (extras[0]) {
                s.corrEnts.push({
                    id: 'e2', type: 'enemy', x: 174, homeX: 174,
                    em: extras[0].em, name: extras[0].name,
                    enemy: extras[0], tier: 'patrol', active: true
                });
            }
            if (extras[1]) {
                s.corrEnts.push({
                    id: 'e3', type: 'enemy', x: 242, homeX: 242,
                    em: extras[1].em, name: extras[1].name,
                    enemy: extras[1], tier: 'captain', active: true
                });
            }

            // Inject initial branch loot (Main Causeway default)
            this._applyBranchEntities(s._coBranch);
        },

        _applyBranchEntities(branchId) {
            const s = window.S;
            if (!s || !Array.isArray(s.corrEnts)) return;
            // Remove previous branch-owned uncollected props
            s.corrEnts = s.corrEnts.filter(e => !e._branchProp);
            if (branchId === 'main') {
                s.corrEnts.push({
                    id: 'co_chest_main', type: 'chest', _branchProp: true, x: 146,
                    em: '💎', name: 'Gilded Porcelain Chest', tier: 'main', active: true
                });
            } else if (branchId === 'vault') {
                s.corrEnts.push({
                    id: 'co_chest_vault', type: 'chest', _branchProp: true, x: 208,
                    em: '👑', name: 'Sovereign Pipe Vault', tier: 'vault', active: true
                });
                s.corrEnts.push({
                    id: 'co_valve_vault', type: 'valve', _branchProp: true, x: 142,
                    em: '🔧', name: 'High-Pressure Valve', active: true
                });
            } else if (branchId === 'alcove') {
                s.corrEnts.push({
                    id: 'co_shrine_alcove', type: 'shrine', _branchProp: true, x: 148,
                    em: '⛲', name: 'Sacred Bidet Fountain', active: true
                });
                s.corrEnts.push({
                    id: 'co_valve_alcove', type: 'valve', _branchProp: true, x: 208,
                    em: '🔧', name: 'Steam Relief Valve', active: true
                });
            }
        },

        chooseBranch(branchId) {
            const s = window.S;
            if (!s || !BRANCHES[branchId]) return false;
            s._coBranch = branchId;
            this.stats.branchesChosen++;
            this._applyBranchEntities(branchId);

            const screen = document.getElementById('s-corridor');
            if (screen) {
                screen.classList.remove('co-branch-main', 'co-branch-vault', 'co-branch-alcove');
                screen.classList.add('co-branch-' + branchId);
            }
            const status = document.getElementById('corr-status');
            if (status) status.textContent = `${BRANCHES[branchId].icon} Path chosen: ${BRANCHES[branchId].label} — ${BRANCHES[branchId].desc}`;

            try { window.G?.buildCorridorWorld?.(); } catch (_) {}
            this.renderHUD();
            try {
                if (typeof Director !== 'undefined') {
                    Director.tone(branchId === 'vault' ? 293 : branchId === 'alcove' ? 523 : 392, branchId === 'vault' ? 440 : 659, 0.22, 0.08);
                }
            } catch (_) {}
            this.toast(`${BRANCHES[branchId].icon} ${BRANCHES[branchId].label} Active!`, branchId === 'vault' ? '#ff9d7a' : branchId === 'alcove' ? '#8cffdf' : '#ffe078');
            return true;
        },

        toast(msg, color = '#ffe078') {
            const vp = document.getElementById('corr-viewport');
            if (!vp) return;
            vp.querySelectorAll('.co-toast').forEach(n => n.remove());
            const el = document.createElement('div');
            el.className = 'co-toast';
            el.textContent = msg;
            el.style.color = color;
            vp.appendChild(el);
            setTimeout(() => el.remove(), 2200);
        },

        ambushNextEnemy() {
            const s = window.S;
            if (!s || s.screen !== 'corridor' || s._leavingRoom) return false;
            const px = typeof charX === 'number' ? charX : 40;
            const target = (s.corrEnts || [])
                .filter(e => e.type === 'enemy' && e.active && Math.abs(e.x - px) <= 26)
                .sort((a, b) => Math.abs(a.x - px) - Math.abs(b.x - px))[0];
            if (!target) {
                this.toast('Walk closer to an enemy to Plunger Ambush!', '#ffcfb8');
                return false;
            }
            this.stats.ambushes++;
            s._coAmbushBonus = { dmg: 5, block: 4 };
            this.toast('⚡ PLUNGER AMBUSH! +5 Opening DMG & +4 Block!', '#ffe078');
            try { window.SFX?.play?.('hit', 0.65); } catch (_) {}
            window.G?.queueEncounter?.(target, 160);
            return true;
        },

        handleCustomInteract(ent) {
            const s = window.S;
            if (!ent || !ent.active || !s) return false;
            const el = document.getElementById('cent-' + ent.id);

            if (ent.type === 'fork') {
                const order = ['main', 'vault', 'alcove'];
                const next = order[(order.indexOf(s._coBranch || 'main') + 1) % order.length];
                return this.chooseBranch(next);
            }

            if (ent.type === 'chest') {
                ent.active = false;
                this.stats.chestsOpened++;
                const isVault = ent.tier === 'vault';
                s.atp = (s.atp || 0) + (isVault ? 45 : 30);
                if (isVault) {
                    s.hero.str = (s.hero.str || 0) + 1;
                    s._royalSealsEarned = (s._royalSealsEarned || 0) + 1;
                    this.toast('👑 Sovereign Vault! +45 ATP · +1 STR · +1 Seal!', '#ffd859');
                } else {
                    s.potions = (s.potions || 0) + 1;
                    this.toast('💎 Gilded Chest! +30 ATP · +1 Gut Potion!', '#8cffd8');
                }
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.7); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'shrine') {
                ent.active = false;
                this.stats.shrinesUsed++;
                const heal = Math.min(8, Math.max(0, (s.hero.maxHp || 15) - (s.hero.hp || 15)));
                s.hero.hp = (s.hero.hp || 15) + heal;
                s.stress = Math.max(0, (s.stress || 0) - 3);
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 5;
                this.toast(`⛲ Sacred Bidet! +${heal} HP · −3 Stress · +5 Block!`, '#80f7ff');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.6); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'valve') {
                ent.active = false;
                this.stats.valvesPulled++;
                s._coValveWeaken = true;
                this.toast('🔧 Brass Valve Blasted! Next foe starts −15% HP & 2 Vuln!', '#ffbd72');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('metal', 0.6); } catch (_) {}
                this.renderHUD();
                return true;
            }

            return false;
        },

        dressExtraEntities() {
            const world = document.getElementById('corr-world');
            const s = window.S;
            if (!world || !s || !Array.isArray(s.corrEnts)) return;
            s.corrEnts.forEach(ent => {
                if (!ent.active) return;
                const el = document.getElementById('cent-' + ent.id);
                if (!el) return;

                if (ent.type === 'enemy' && !el.querySelector('.co-plate')) {
                    const plate = document.createElement('span');
                    plate.className = 'co-plate' + (ent.tier === 'captain' ? ' is-captain' : '');
                    const hp = ent.enemy?.hp ? ` · ${ent.enemy.hp} HP` : '';
                    plate.textContent = (ent.tier === 'captain' ? '☠ CAPT · ' : '') + ent.name + hp;
                    el.appendChild(plate);
                    el.classList.add('co-enemy-patrol');
                    if (ent.tier === 'captain') el.classList.add('co-captain');
                }

                if (['fork', 'chest', 'shrine', 'valve'].includes(ent.type)) {
                    el.classList.add('co-prop-ent', `co-ent-${ent.type}`);
                    el.style.backgroundImage = 'none';
                    el.innerHTML = `<span class="co-prop-ico">${ent.em}</span><span class="co-prop-lbl">${ent.name}</span>`;
                    el.onclick = (ev) => {
                        ev.stopPropagation();
                        this.walkOrInteract(ent);
                    };
                }
            });
        },

        walkOrInteract(ent) {
            const px = typeof charX === 'number' ? charX : 40;
            if (Math.abs(px - ent.x) < 10) {
                this.handleCustomInteract(ent);
            } else {
                const status = document.getElementById('corr-status');
                if (status) status.textContent = `Walking to ${ent.name}…`;
                window.charX = Math.max(4, ent.x - 2);
                window.dispX = window.charX;
                window.G?.updateCorrPlayerPos?.(0.3);
                window.G?.checkCorrCollisions?.();
            }
        },

        renderHUD() {
            const vp = document.getElementById('corr-viewport');
            const s = window.S;
            if (!vp || !s || this.isSpecialCorridor()) {
                document.getElementById('co-branch-bar')?.remove();
                document.getElementById('co-minimap')?.remove();
                return;
            }

            // 1. Live Route Branch Selector
            let bbar = document.getElementById('co-branch-bar');
            if (!bbar) {
                bbar = document.createElement('div');
                bbar.id = 'co-branch-bar';
                bbar.className = 'co-branch-bar';
                vp.appendChild(bbar);
            }
            const cur = s._coBranch || 'main';
            bbar.innerHTML = Object.values(BRANCHES).map(b =>
                `<button type="button" class="co-branch-btn${cur === b.id ? ' is-active' : ''}" data-branch="${b.id}" title="${b.desc}" onclick="CorridorOverhaul.chooseBranch('${b.id}')">` +
                `<span>${b.icon}</span><b>${b.label}</b></button>`
            ).join('') +
            `<button type="button" class="co-ambush-btn" title="Strike the nearest foe ahead for +5 Opening DMG & +4 Block!" onclick="CorridorOverhaul.ambushNextEnemy()">⚡ Ambush</button>`;

            // 2. Live 0->300% Corridor Minimap Rail
            let mm = document.getElementById('co-minimap');
            if (!mm) {
                mm = document.createElement('div');
                mm.id = 'co-minimap';
                mm.className = 'co-minimap';
                vp.appendChild(mm);
            }
            const px = Math.max(0, Math.min(100, ((typeof charX === 'number' ? charX : 40) / 300) * 100));
            const markers = (s.corrEnts || []).filter(e => e.active).map(e => {
                const pct = Math.max(2, Math.min(98, (e.x / 300) * 100));
                const ico = e.type === 'enemy' ? (e.tier === 'captain' ? '☠' : '⚔') : e.type === 'door' ? '🚪' : e.em;
                return `<span class="co-mm-dot is-${e.type}" style="left:${pct}%" title="${e.name} (${Math.round(e.x)}m)">${ico}</span>`;
            }).join('');
            mm.innerHTML = `<div class="co-mm-track">${markers}<span class="co-mm-hero" style="left:${px}%">🐱</span></div>`;
        },

        spawnDust() {
            if (this.reducedMotion()) return;
            const now = performance.now();
            if (now - this._lastDust < 120) return;
            const hero = document.getElementById('hero-sprite');
            const world = document.getElementById('corr-world');
            if (!hero || !world || !hero.classList.contains('moving')) return;
            this._lastDust = now;
            const p = document.createElement('span');
            p.className = 'co-dust';
            p.style.left = hero.style.left || '40%';
            world.appendChild(p);
            setTimeout(() => p.remove(), 460);
        },

        startPatrol() {
            if (this._patrolRaf) return;
            const tick = (now) => {
                const s = window.S;
                if (!s || s.screen !== 'corridor' || this.reducedMotion()) {
                    this._patrolRaf = 0;
                    return;
                }
                const px = typeof charX === 'number' ? charX : 40;
                (s.corrEnts || []).forEach((ent, i) => {
                    if (ent.type !== 'enemy' || !ent.active || s._corridorIsBoss) return;
                    if (!Number.isFinite(ent.homeX)) ent.homeX = ent.x;
                    if (Math.abs(px - ent.x) < 14) return;
                    const offset = Math.sin(now * 0.0014 + i * 2.1) * 3.2;
                    ent.x = ent.homeX + offset;
                    const el = document.getElementById('cent-' + ent.id);
                    if (el) el.style.left = ent.x + '%';
                });
                this._patrolRaf = requestAnimationFrame(tick);
            };
            this._patrolRaf = requestAnimationFrame(tick);
        },

        installHooks() {
            if (this._hooked || typeof window.G !== 'object' || !window.G) return;
            this._hooked = true;
            const G = window.G;

            const origStart = G.startCorridor;
            if (typeof origStart === 'function') {
                G.startCorridor = function (...args) {
                    const res = origStart.apply(this, args);
                    try {
                        if (!CorridorOverhaul.isSpecialCorridor()) {
                            CorridorOverhaul.enrichEntities();
                            const sc = document.getElementById('s-corridor');
                            if (sc) {
                                sc.classList.remove('co-branch-main', 'co-branch-vault', 'co-branch-alcove');
                                sc.classList.add('co-branch-' + (window.S?._coBranch || 'main'));
                            }
                            G.buildCorridorWorld();
                            CorridorOverhaul.renderHUD();
                            CorridorOverhaul.startPatrol();
                        }
                    } catch (_) {}
                    return res;
                };
            }

            const origBuild = G.buildCorridorWorld;
            if (typeof origBuild === 'function') {
                G.buildCorridorWorld = function (...args) {
                    const res = origBuild.apply(this, args);
                    try { CorridorOverhaul.dressExtraEntities(); CorridorOverhaul.renderHUD(); } catch (_) {}
                    return res;
                };
            }

            const origPos = G.updateCorrPlayerPos;
            if (typeof origPos === 'function') {
                G.updateCorrPlayerPos = function (...args) {
                    const res = origPos.apply(this, args);
                    try {
                        CorridorOverhaul.spawnDust();
                        const heroDot = document.querySelector('#co-minimap .co-mm-hero');
                        if (heroDot && typeof charX === 'number') {
                            heroDot.style.left = Math.max(0, Math.min(100, (charX / 300) * 100)) + '%';
                        }
                    } catch (_) {}
                    return res;
                };
            }

            const origInteract = G.corridorInteract;
            if (typeof origInteract === 'function') {
                G.corridorInteract = function (...args) {
                    const ent = window.S?._nearCorrEnt;
                    if (ent && ['fork', 'chest', 'shrine', 'valve'].includes(ent.type)) {
                        return CorridorOverhaul.handleCustomInteract(ent);
                    }
                    return origInteract.apply(this, args);
                };
            }

            const origReturn = G.returnToCorridor;
            if (typeof origReturn === 'function') {
                G.returnToCorridor = function (...args) {
                    const res = origReturn.apply(this, args);
                    try {
                        CorridorOverhaul.renderHUD();
                        CorridorOverhaul.startPatrol();
                    } catch (_) {}
                    return res;
                };
            }
        },

        openOverview() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const sum = this.summary();
            G.popShow(
                '🗺️ Corridor Overhaul — Paths, Multi-Enemy & Loot',
                `<div style="color:#f5f0e6;line-height:1.45;font-size:13px">` +
                `<p><strong>3 Distinct Sewer Entities Per Corridor:</strong> Vanguard Skirmisher, Mid-Hall Patrol, and Corridor Captain guarding the exit gate!</p>` +
                `<p><strong>3 Branching Paths Inside Every Corridor:</strong> Switch at the Fork or Top Bar between <b>🏛️ Main Causeway</b> (Gilded Chest), <b>☠️ Flooded Drain Vault</b> (Sovereign Vault: +45 ATP, +1 STR, +1 Seal), and <b>⛲ Royal Bidet Alcove</b> (Bidet Fountain + Steam Valve).</p>` +
                `<p><strong>Active Tactics:</strong> Click <b>⚡ Ambush</b> near an enemy for <b>+5 Opening DMG &amp; +4 Block</b>. Click any marker on the live minimap to travel straight there.</p>` +
                `<p style="opacity:.8">Current Branch: <b>${sum.branch}</b> · Enemies: ${sum.activeEnemies}/${sum.totalEnemies} · Active Loot: ${sum.activeLoot}</p>` +
                `</div>`,
                null,
                'Close'
            );
            return true;
        },

        boot() {
            const tryHook = () => {
                if (window.G && typeof G.startCorridor === 'function') {
                    this.installHooks();
                } else {
                    setTimeout(tryHook, 120);
                }
            };
            tryHook();
        }
    };

    window.CorridorOverhaul = CorridorOverhaul;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CorridorOverhaul.boot(), { once: true });
    } else {
        CorridorOverhaul.boot();
    }
})();
