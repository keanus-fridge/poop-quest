/* Grand Corridor Overhaul — Multi-Enemy Corridors (3 Distinct Sewer Fiends!), Branching Paths
 * Inside Every Corridor (Main Causeway / Flooded Drain Vault / Royal Bidet Alcove), Meaningful Loot
 * (Gilded Chest, Sovereign Pipe Vault, Sacred Bidet Fountain, Pressurized Brass Valve), Live Patrol,
 * Pre-Emptive Plunger Ambush, Interactive Minimap Rail & Smooth 60fps Walking + Dust Puffs! */
(() => {
    'use strict';

    const BRANCHES = {
        main:   { id: 'main',   icon: '🏛️', label: 'Main Causeway',       desc: 'Balanced · Gilded Chest (+30 ATP · +1 Potion)' },
        vault:  { id: 'vault',  icon: '☠️', label: 'Flooded Drain Vault', desc: 'Risky · +20% Coin/Chest ATP · Vault (+45 ATP · +1 STR · +1 Seal)' },
        alcove: { id: 'alcove', icon: '⛲', label: 'Royal Bidet Alcove',  desc: 'Recovery · +2 HP & −1 Stress bonus on Shrines/Towels' }
    };

    const LORE_ENTRIES = [
        '“Here fell Sir Flushalot. His two-ply broke before his will did.”',
        '“The Mega Cat didn’t conquer the house—he just locked the downstairs bathroom.”',
        '“Swear the Brass Plunger Oath: push down, pull hard, never look back.”',
        '“Forged in the Royal Cistern. Guaranteed clog-proof since Year Zero.”'
    ];

    const ALLY_QUIPS = [
        '“Three sewer fiends ahead. Dibs on the shiny one.”',
        '“Smells like boss music and questionable plumbing.”',
        '“Check every grate—the Mega Cat hides his rent money down here.”',
        '“Plunger up, tails high. Clear the whole hall for the Sweep Bounty!”'
    ];

    const CorridorOverhaul = {
        _hooked: false,
        _patrolRaf: 0,
        _atmoRaf: 0,
        _lastAtmoTs: 0,
        _lastPatrolTs: 0,
        _worldW: 1440,
        _resizeBound: false,
        _quipTimer: 0,
        _atmoParticles: null,
        _lastDust: 0,
        stats: { branchesChosen: 0, branchOaths: 0, chestsOpened: 0, shrinesUsed: 0, valvesPulled: 0, ambushes: 0, captainAmbushes: 0, coinsCollected: 0, coinSweeps: 0, perfectHalls: 0, geysersTriggered: 0, gratesOpened: 0, hazardsDisarmed: 0, towelsUsed: 0, loreRead: 0, pedestalsUsed: 0, lanternsLit: 0, peddlerDeals: 0, boostsUsed: 0, mirrorsUsed: 0, duelShrinesUsed: 0, sweeps: 0, captainCallouts: 0, treasureFrenzies: 0, sewerJackpots: 0, sRankRewards: 0, allyQuips: 0, ripples: 0, dashGhosts: 0, dashMomentums: 0, maxLootStreak: 0, streakBonusAtp: 0 },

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
                activeCoins: ents.filter(e => e.type === 'coin' && e.active).length,
                activeGeysers: ents.filter(e => e.type === 'geyser' && e.active).length,
                hasFork: ents.some(e => e.type === 'fork'),
                ambushReady: !!(s._coAmbushBonus),
                lootStreak: s._coLootStreak || 0,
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
            s._coDashMomentumClaimed = false;
            s._coCaptainCalled = false;
            s._coFrenzyClaimed = false;
            s._coJackpotClaimed = false;
            s._coSRankPaid = false;
            s._coBranchOathClaimed = false;
            s._coAllCoinsPaid = false;
            s._coPerfectHallPaid = false;

            // Ensure lead enemy sits cleanly in opening sightlines and carries its explicit enemy reference
            const lead = s.corrEnts.find(e => e.id === 'e1');
            const exclude = [];
            if (lead) {
                lead.enemy = lead.enemy || s._corridorEnemy;
                lead.tier = 'skirmisher';
                if (lead.x > 80) lead.x = 68;
                lead.homeX = lead.x;
                if (lead.enemy?.name) exclude.push(lead.enemy.name);
            }

            // Guarantee a meaningful starting cache inside early sightlines
            if (!s.corrEnts.some(e => e.type === 'treasure')) {
                s.corrEnts.push({ id: 't1', type: 'treasure', x: 56, em: '🧻', name: 'Sacred Supply Cache', active: true });
            }

            // 6 Magnetic Golden Sewer Coins along the passage (+3 ATP each!)
            [52, 86, 128, 162, 198, 232].forEach((cx, i) => {
                const cid = `co_coin_${i + 1}`;
                if (!s.corrEnts.some(e => e.id === cid)) {
                    s.corrEnts.push({ id: cid, type: 'coin', x: cx, em: '🪙', name: 'Sewer Coin', active: true });
                }
            });

            // 2 Interactive Brass Floor Steam Geysers (+2 Opening Block each!)
            [102, 190].forEach((gx, i) => {
                const gid = `co_geyser_${i + 1}`;
                if (!s.corrEnts.some(e => e.id === gid)) {
                    s.corrEnts.push({ id: gid, type: 'geyser', x: gx, em: '💨', name: 'Steam Vent', active: true });
                }
            });

            // Interactive Branching Path Junction Signpost
            if (!s.corrEnts.some(e => e.type === 'fork')) {
                s.corrEnts.push({ id: 'fork1', type: 'fork', x: 118, em: '🔀', name: 'Branching Junction', active: true });
            }

            // Secret Golden Drain Grate (bonus lucky sewer cache!)
            if (!s.corrEnts.some(e => e.id === 'co_grate_1')) {
                s.corrEnts.push({ id: 'co_grate_1', type: 'grate', x: 222, em: '🕳️', name: 'Golden Drain Grate', active: true });
            }

            // Sewer Chronicle Lore Plaque (+15 ATP & -1 Stress!)
            if (!s.corrEnts.some(e => e.id === 'co_lore_1')) {
                s.corrEnts.push({ id: 'co_lore_1', type: 'lore', x: 94, em: '📜', name: 'Sewer Chronicle Plaque', active: true });
            }

            // Royal Cistern Pedestal (2-option blessing choice before the Exit Gate!)
            if (!s.corrEnts.some(e => e.id === 'co_pedestal_1')) {
                s.corrEnts.push({ id: 'co_pedestal_1', type: 'pedestal', x: 262, em: '🏛️', name: 'Royal Cistern Pedestal', active: true });
            }

            // Cathedral Brass Lantern (illuminates the hall + grants +10 ATP & +2 Block!)
            if (!s.corrEnts.some(e => e.id === 'co_lantern_1')) {
                s.corrEnts.push({ id: 'co_lantern_1', type: 'lantern', x: 78, em: '🏮', name: 'Cathedral Brass Lantern', active: true });
            }

            // Phantom Sewer Peddler (mid-corridor 3-option field deals to spend ATP coins!)
            if (!s.corrEnts.some(e => e.id === 'co_peddler_1')) {
                s.corrEnts.push({ id: 'co_peddler_1', type: 'peddler', x: 196, em: '🧙', name: 'Phantom Sewer Peddler', active: true });
            }

            // Turbo Drain Boost Pad (launches hero +32m down the corridor with +5 ATP & +2 Block!)
            if (!s.corrEnts.some(e => e.id === 'co_boost_1')) {
                s.corrEnts.push({ id: 'co_boost_1', type: 'boost', x: 132, em: '🚀', name: 'Turbo Drain Grate', active: true });
            }

            // Golden Bidet Mirror (check your dark-anime hero pose for +1 Opening Energy & -1 Stress!)
            if (!s.corrEnts.some(e => e.id === 'co_mirror_1')) {
                s.corrEnts.push({ id: 'co_mirror_1', type: 'mirror', x: 154, em: '🪞', name: 'Golden Bidet Mirror', active: true });
            }

            // Forbidden Duel Shrine (draft a Seal, Trap+Equip, or Polymerization Fusion card!)
            if (!s.corrEnts.some(e => e.id === 'co_duel_shrine_1')) {
                s.corrEnts.push({ id: 'co_duel_shrine_1', type: 'duel_shrine', x: 214, em: '🃏', name: 'Forbidden Duel Shrine', active: true });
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
                s.corrEnts.push({
                    id: 'co_hazard_vault', type: 'hazard', _branchProp: true, x: 164,
                    em: '💥', name: 'Pipe Pressure Hazard', active: true
                });
            } else if (branchId === 'alcove') {
                s.corrEnts.push({
                    id: 'co_shrine_alcove', type: 'shrine', _branchProp: true, x: 148,
                    em: '⛲', name: 'Sacred Bidet Fountain', active: true
                });
                s.corrEnts.push({
                    id: 'co_towel_alcove', type: 'towel', _branchProp: true, x: 182,
                    em: '♨️', name: 'Royal Towel Warmer', active: true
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
            if ((branchId === 'vault' || branchId === 'alcove') && !s._coBranchOathClaimed) {
                s._coBranchOathClaimed = true;
                this.stats.branchOaths++;
                if (branchId === 'vault') {
                    s.atp = (s.atp || 0) + 10;
                    s._coAmbushBonus = { dmg: (s._coAmbushBonus?.dmg || 0) + 2, block: s._coAmbushBonus?.block || 0 };
                } else {
                    s._coOpeningBlock = (s._coOpeningBlock || 0) + 4;
                    s.stress = Math.max(0, (s.stress || 0) - 1);
                }
            }

            const screen = document.getElementById('s-corridor');
            if (screen) {
                screen.classList.remove('co-branch-main', 'co-branch-vault', 'co-branch-alcove');
                screen.classList.add('co-branch-' + branchId);
            }
            const status = document.getElementById('corr-status');
            if (status) status.textContent = `${BRANCHES[branchId].icon} Path chosen: ${BRANCHES[branchId].label} — ${BRANCHES[branchId].desc}`;

            try { window.G?.buildCorridorWorld?.(); } catch (_) {}
            this.renderHUD();
            this.ensureAtmoCanvas();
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
            const isCap = target.tier === 'captain';
            if (isCap) {
                this.stats.captainAmbushes++;
                s._coAmbushBonus = { dmg: 8, block: 6 };
                s._hoPracticeLimit = (s._hoPracticeLimit || 0) + 1;
                this.toast('☠️⚡ CAPTAIN AMBUSH! +8 Opening DMG · +6 Block · +1 Limit!', '#ffe46b');
                this.spawnDashTrail();
                this.sayAllyQuip('“☠️ AMBUSHED THE CAPTAIN! +8 DMG, +6 Block & +1 Limit!”');
            } else {
                s._coAmbushBonus = { dmg: 5, block: 4 };
                this.toast('⚡ PLUNGER AMBUSH! +5 Opening DMG & +4 Block!', '#ffe078');
                this.spawnDashTrail();
                this.sayAllyQuip('“⚡ PLUNGER AMBUSH! Strike first, flush questions later!”');
            }
            try { window.SFX?.play?.('hit', 0.65); } catch (_) {}
            window.G?.queueEncounter?.(target, 160);
            return true;
        },

        bumpLootStreak() {
            const s = window.S;
            if (!s) return 0;
            s._coLootStreak = (s._coLootStreak || 0) + 1;
            this.stats.maxLootStreak = Math.max(this.stats.maxLootStreak, s._coLootStreak);
            if (s._coLootStreak === 3) {
                this.sayAllyQuip('“🔥 ×3 Loot Streak! Every pickup now pays +2 bonus ATP!”');
            } else if (s._coLootStreak === 6) {
                this.sayAllyQuip('“🔥 ×6 Hot Hands! We’re cleaning this sewer out!”');
                if (!s._coFrenzyClaimed) {
                    s._coFrenzyClaimed = true;
                    this.stats.treasureFrenzies++;
                    s.atp = (s.atp || 0) + 10;
                    s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                    this.toast('💎×6 TREASURE FRENZY! +10 ATP · +2 Opening Block!', '#ffe27a');
                }
            } else if (s._coLootStreak === 9) {
                this.sayAllyQuip('“🔥 ×9 UNSTOPPABLE LOOT GREMLIN MODE!”');
                if (!s._coJackpotClaimed) {
                    s._coJackpotClaimed = true;
                    this.stats.sewerJackpots++;
                    s.atp = (s.atp || 0) + 15;
                    s.potions = (s.potions || 0) + 1;
                    s._hoPracticeLimit = (s._hoPracticeLimit || 0) + 1;
                    this.toast('👑×9 SEWER KING JACKPOT! +15 ATP · +1 Potion · +1 Limit!', '#ffe46b');
                }
            }
            if (s._coLootStreak >= 3) {
                s.atp = (s.atp || 0) + 2;
                this.stats.streakBonusAtp += 2;
                return 2;
            }
            return 0;
        },

        handleCustomInteract(ent) {
            const s = window.S;
            if (!ent || !ent.active || !s) return false;
            const el = document.getElementById('cent-' + ent.id);
            if (['chest', 'shrine', 'valve', 'geyser', 'coin', 'grate', 'hazard', 'towel', 'lore', 'lantern', 'boost', 'mirror'].includes(ent.type)) {
                this.bumpLootStreak();
            }

            if (ent.type === 'fork') {
                if (typeof window.G?.popShow === 'function') {
                    return this.openBranchChoice();
                }
                const order = ['main', 'vault', 'alcove'];
                const next = order[(order.indexOf(s._coBranch || 'main') + 1) % order.length];
                return this.chooseBranch(next);
            }

            if (ent.type === 'chest') {
                ent.active = false;
                this.stats.chestsOpened++;
                const isVault = ent.tier === 'vault';
                const vaultBonus = s._coBranch === 'vault' ? 6 : 0;
                const gain = (isVault ? 45 : 30) + vaultBonus;
                s.atp = (s.atp || 0) + gain;
                if (isVault) {
                    s.hero.str = (s.hero.str || 0) + 1;
                    s._royalSealsEarned = (s._royalSealsEarned || 0) + 1;
                    this.toast(`👑 Sovereign Vault! +${gain} ATP · +1 STR · +1 Seal!`, '#ffd859');
                } else {
                    s.potions = (s.potions || 0) + 1;
                    this.toast(`💎 Gilded Chest! +${gain} ATP · +1 Gut Potion!`, '#8cffd8');
                }
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.7); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'shrine') {
                ent.active = false;
                this.stats.shrinesUsed++;
                const isAlcove = s._coBranch === 'alcove';
                const maxHeal = isAlcove ? 10 : 8;
                const sDrop = isAlcove ? 4 : 3;
                const heal = Math.min(maxHeal, Math.max(0, (s.hero.maxHp || 15) - (s.hero.hp || 15)));
                s.hero.hp = (s.hero.hp || 15) + heal;
                s.stress = Math.max(0, (s.stress || 0) - sDrop);
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 5;
                this.toast(`⛲ Sacred Bidet${isAlcove ? ' (Alcove Bonus!)' : ''}! +${heal} HP · −${sDrop} Stress · +5 Block!`, '#80f7ff');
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

            if (ent.type === 'geyser') {
                ent.active = false;
                this.stats.geysersTriggered++;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                this.toast('💨 Steam Vent Boost! +2 Opening Block next fight!', '#9fffe9');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.45); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'coin') {
                ent.active = false;
                this.stats.coinsCollected++;
                const isVault = s._coBranch === 'vault';
                s.atp = (s.atp || 0) + (isVault ? 4 : 3);
                this.toast(isVault ? '🪙 +4 ATP Vault Coin (+20% Vault Bonus)!' : '🪙 +3 ATP Sewer Coin!', '#ffe27a');
                if (el) el.remove();
                try { window.SFX?.play?.('click', 0.55); } catch (_) {}
                this.checkCoinSweep();
                this.renderHUD();
                return true;
            }

            if (ent.type === 'grate') {
                ent.active = false;
                this.stats.gratesOpened++;
                if (this.stats.gratesOpened % 2 === 1) {
                    s.atp = (s.atp || 0) + 35;
                    s.potions = (s.potions || 0) + 1;
                    this.toast('🕳️ Golden Grate! +35 ATP · +1 Potion!', '#ffe27a');
                } else {
                    s._coOpeningBlock = (s._coOpeningBlock || 0) + 6;
                    s._hoPracticeLimit = (s._hoPracticeLimit || 0) + 1;
                    this.toast('🕳️ Golden Grate! +6 Opening Block · +1 Limit!', '#9fffe9');
                }
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.65); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'hazard') {
                ent.active = false;
                this.stats.hazardsDisarmed++;
                s.atp = (s.atp || 0) + 20;
                this.toast('💥 Pipe Hazard Disarmed! +20 ATP!', '#ffba72');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('metal', 0.6); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'towel') {
                ent.active = false;
                this.stats.towelsUsed++;
                const isAlcove = s._coBranch === 'alcove';
                s.hero.maxHp = (s.hero.maxHp || 15) + 2;
                s.hero.hp = Math.min(s.hero.maxHp, (s.hero.hp || 15) + 4);
                if (isAlcove) s.stress = Math.max(0, (s.stress || 0) - 1);
                this.toast(isAlcove ? '♨️ Royal Towel Warmer (Alcove Bonus!) +2 Max HP · +4 HP · −1 Stress!' : '♨️ Royal Towel Warmer! +2 Max HP & +4 HP!', '#8cffdf');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.55); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'lore') {
                ent.active = false;
                const quote = LORE_ENTRIES[this.stats.loreRead % LORE_ENTRIES.length];
                this.stats.loreRead++;
                s.atp = (s.atp || 0) + 15;
                s.stress = Math.max(0, (s.stress || 0) - 1);
                this.toast(`📜 ${quote} (+15 ATP · −1 Stress)`, '#ffe8a4');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.5); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'pedestal') {
                if (typeof window.G?.popShow === 'function') {
                    return this.openPedestalChoice(ent);
                }
                return this.applyPedestalBlessing('blk');
            }

            if (ent.type === 'lantern') {
                ent.active = false;
                this.stats.lanternsLit++;
                s.atp = (s.atp || 0) + 10;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                document.getElementById('s-corridor')?.classList.add('co-lit');
                this.toast('🏮 Brass Lantern Lit! Hall Illuminated · +10 ATP · +2 Block!', '#ffe694');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.55); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'peddler') {
                if (typeof window.G?.popShow === 'function') {
                    return this.openPeddlerChoice(ent);
                }
                return this.buyPeddlerDeal('lint');
            }

            if (ent.type === 'boost') {
                ent.active = false;
                this.stats.boostsUsed++;
                s.atp = (s.atp || 0) + 5;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                this.spawnDashTrail();
                const px = typeof charX === 'number' ? charX : 40;
                let nx = Math.min(268, Math.max(px, Number(ent.x) || px) + 32);
                const nearEnemy = () => (s.corrEnts || []).some(e => e.type === 'enemy' && e.active && Math.abs(e.x - nx) < 16);
                if (nearEnemy()) {
                    nx = Math.min(268, nx + 18);
                    if (nearEnemy()) nx = 164;
                }
                window.G?.setCorrPos?.(nx);
                this.toast('🚀 TURBO DRAIN LAUNCH! +32m · +5 ATP · +2 Block!', '#7cf0ff');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.6); } catch (_) {}
                this.renderHUD();
                return true;
            }

            if (ent.type === 'mirror') {
                ent.active = false;
                this.stats.mirrorsUsed++;
                s._nextTurnBonusEnergy = (s._nextTurnBonusEnergy || 0) + 1;
                s.stress = Math.max(0, (s.stress || 0) - 1);
                this.toast('🪞 Golden Bidet Mirror! “Looking devastating.” +1 Opening ⚡ · −1 Stress!', '#ffe8a6');
                if (el) el.classList.add('co-looted');
                try { window.SFX?.play?.('win', 0.55); } catch (_) {}
                this.sayAllyQuip('“Even with a plunger, you’ve got main-character lighting.”');
                this.renderHUD();
                return true;
            }

            if (ent.type === 'duel_shrine') {
                if (typeof window.G?.popShow === 'function') {
                    return this.openDuelShrineChoice(ent);
                }
                return this.claimDuelShrine('seal');
            }

            return false;
        },

        checkCoinSweep() {
            const s = window.S;
            if (!s || s._coAllCoinsPaid || this.isSpecialCorridor()) return false;
            const coins = (s.corrEnts || []).filter(e => e.type === 'coin');
            if (coins.length >= 4 && coins.every(c => !c.active)) {
                s._coAllCoinsPaid = true;
                this.stats.coinSweeps++;
                s.atp = (s.atp || 0) + 20;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 3;
                this.toast('🪙👑 ALL SEWER COINS COLLECTED! +20 ATP · +3 Block!', '#ffe46b');
                this.sayAllyQuip('“🪙 Every last sewer coin pocketed! +20 ATP & +3 Opening Block!”');
                try { window.SFX?.play?.('win', 0.65); } catch (_) {}
                this.checkPerfectHall();
                return true;
            }
            return false;
        },

        checkPerfectHall() {
            const s = window.S;
            if (!s || s._coPerfectHallPaid || this.isSpecialCorridor()) return false;
            if (s._coSweepClaimed && s._coAllCoinsPaid) {
                s._coPerfectHallPaid = true;
                this.stats.perfectHalls++;
                s.atp = (s.atp || 0) + 25;
                if (s.hero) s.hero.str = (s.hero.str || 0) + 1;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 4;
                this.toast('🏆👑 PERFECT HALL CLEAR! +25 ATP · +1 STR · +4 Block!', '#ffe46b');
                this.sayAllyQuip('“🏆👑 Every fiend AND every coin?! PERFECT HALL CLEAR! (+25 ATP · +1 STR · +4 Blk)”');
                try { window.SFX?.play?.('win', 0.78); } catch (_) {}
                return true;
            }
            return false;
        },

        collectNearbyCoins() {
            const s = window.S;
            if (!s || s.screen !== 'corridor' || !Array.isArray(s.corrEnts)) return 0;
            const px = typeof charX === 'number' ? charX : 40;
            const isVault = s._coBranch === 'vault';
            const perCoin = isVault ? 4 : 3;
            const magnetRadius = (s._coLootStreak || 0) >= 3 ? 11 : 6.5;
            let gained = 0;
            s.corrEnts.forEach(ent => {
                if (ent.type !== 'coin' || !ent.active) return;
                if (Math.abs(ent.x - px) <= magnetRadius) {
                    ent.active = false;
                    this.stats.coinsCollected++;
                    s.atp = (s.atp || 0) + perCoin;
                    const streakBonus = this.bumpLootStreak();
                    gained += perCoin + streakBonus;
                    const el = document.getElementById('cent-' + ent.id);
                    if (el) el.remove();
                }
            });
            if (gained > 0) {
                this.toast(`🪙 +${gained} ATP${isVault ? ' (Vault!)' : ''}${magnetRadius > 6.5 ? ' 🧲' : ''}!`, '#ffe27a');
                try { window.SFX?.play?.('click', 0.5); } catch (_) {}
                this.checkCoinSweep();
                this.renderHUD();
            }
            return gained;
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
                    const bang = document.createElement('span');
                    bang.className = 'co-alert-bang';
                    bang.setAttribute('aria-hidden', 'true');
                    bang.textContent = '!';
                    el.appendChild(bang);
                    el.classList.add('co-enemy-patrol');
                    el.title = `${ent.name} (${ent.enemy?.hp || '?'} HP) — Click within 26m or press [F] for ⚡ Ambush (+5 DMG & +4 Block)!`;
                    if (ent.tier === 'captain') el.classList.add('co-captain');
                    if (!el.dataset.coAmbushClick) {
                        el.dataset.coAmbushClick = '1';
                        el.addEventListener('click', (ev) => {
                            const px = typeof charX === 'number' ? charX : 40;
                            if (ent.active && Math.abs(ent.x - px) <= 26) {
                                ev.stopPropagation();
                                this.ambushNextEnemy();
                            }
                        });
                    }
                }

                if (['fork', 'chest', 'shrine', 'valve', 'geyser', 'coin', 'grate', 'hazard', 'towel', 'lore', 'pedestal', 'lantern', 'peddler', 'boost', 'mirror', 'duel_shrine'].includes(ent.type)) {
                    el.classList.add('co-prop-ent', `co-ent-${ent.type}`);
                    el.style.backgroundImage = 'none';
                    if (ent.type === 'coin') {
                        el.innerHTML = `<span class="co-coin-orb">${ent.em}</span>`;
                    } else if (ent.type === 'geyser') {
                        el.innerHTML = `<span class="co-geyser-puff" aria-hidden="true"></span><span class="co-prop-ico">${ent.em}</span><span class="co-prop-lbl">Steam +2 Blk</span>`;
                    } else if (ent.type === 'duel_shrine') {
                        el.innerHTML = `<img class="co-shrine-img" src="assets/sprites/corridor_duel_altar.png" alt="Forbidden Duel Shrine"><span class="co-prop-lbl">${ent.name}</span>`;
                    } else if (ent.type === 'peddler') {
                        el.innerHTML = `<img class="co-peddler-img" src="assets/sprites/corridor_phantom_peddler.png" alt="Phantom Sewer Peddler"><span class="co-prop-lbl">${ent.name}</span>`;
                    } else {
                        el.innerHTML = `<span class="co-prop-ico">${ent.em}</span><span class="co-prop-lbl">${ent.name}</span>`;
                    }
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
                if (Math.abs(px - ent.x) >= 10) this.spawnDashTrail();
                window.G?.setCorrPos?.(Math.max(4, ent.x - 2));
            }
        },

        spawnDashTrail() {
            if (this.reducedMotion()) return false;
            const hero = document.getElementById('hero-sprite');
            const world = document.getElementById('corr-world');
            if (!hero || !world) return false;
            const cs = getComputedStyle(hero);
            const baseLeft = parseFloat(hero.style.left) || 40;
            for (let i = 0; i < 3; i++) {
                const g = document.createElement('span');
                g.className = 'co-dash-ghost';
                g.setAttribute('aria-hidden', 'true');
                g.style.left = `${Math.max(2, baseLeft - (i + 1) * 2.2)}%`;
                g.style.width = `${hero.offsetWidth || 96}px`;
                g.style.height = `${hero.offsetHeight || 120}px`;
                g.style.backgroundImage = cs.backgroundImage;
                g.style.backgroundSize = cs.backgroundSize;
                g.style.backgroundPosition = cs.backgroundPosition;
                g.style.animationDelay = `${i * 35}ms`;
                world.insertBefore(g, hero);
                this.stats.dashGhosts++;
                setTimeout(() => g.remove(), 420);
            }
            return true;
        },

        renderHUD() {
            const vp = document.getElementById('corr-viewport');
            const s = window.S;
            if (!vp || !s || this.isSpecialCorridor()) {
                document.getElementById('co-branch-bar')?.remove();
                document.getElementById('co-minimap')?.remove();
                document.getElementById('co-progress-pill')?.remove();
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
            const rawX = typeof charX === 'number' ? charX : 40;
            const ambushTarget = (s.corrEnts || [])
                .filter(e => e.type === 'enemy' && e.active && Math.abs(e.x - rawX) <= 26)
                .sort((a, b) => Math.abs(a.x - rawX) - Math.abs(b.x - rawX))[0] || null;
            const ambushInRange = !!ambushTarget;
            const ambushDist = ambushTarget ? Math.round(Math.abs(ambushTarget.x - rawX)) : 0;
            const branchKey = { main: '1', vault: '2', alcove: '3' };
            bbar.innerHTML = Object.values(BRANCHES).map(b =>
                `<button type="button" class="co-branch-btn${cur === b.id ? ' is-active' : ''}" data-branch="${b.id}" title="[${branchKey[b.id]}] ${b.desc}" onclick="CorridorOverhaul.chooseBranch('${b.id}')">` +
                `<span>${b.icon}</span><b>${b.label}</b></button>`
            ).join('') +
            `<button type="button" class="co-ambush-btn${ambushInRange ? ' is-ready' : ''}" title="${ambushInRange ? `AMBUSH READY (${ambushDist}m) [F]! Strike ${ambushTarget.name} for +5 Opening DMG & +4 Block!` : 'Strike the nearest foe ahead for +5 Opening DMG & +4 Block!'}" onclick="CorridorOverhaul.ambushNextEnemy()">${ambushInRange ? '⚡ Ambush!' : '⚡ Ambush'}</button>`;

            // 1b. Live Corridor Completion Counter Pill
            const ents = Array.isArray(s.corrEnts) ? s.corrEnts : [];
            const foes = ents.filter(e => e.type === 'enemy');
            const foesLeft = foes.filter(e => e.active).length;
            const coins = ents.filter(e => e.type === 'coin');
            const coinsGot = coins.filter(e => !e.active).length;
            const loot = ents.filter(e => ['treasure', 'chest', 'shrine', 'valve', 'grate', 'hazard', 'towel', 'lore', 'pedestal', 'lantern', 'peddler', 'boost', 'mirror', 'duel_shrine'].includes(e.type));
            const lootGot = loot.filter(e => !e.active).length;
            const rank = this.computeRank();
            if ((rank === 'S' || rank === 'S+') && !s._coSRankPaid) {
                s._coSRankPaid = true;
                this.stats.sRankRewards++;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 5;
                s._hoPracticeLimit = (s._hoPracticeLimit || 0) + 1;
                this.toast('⭐ CORRIDOR S-RANK BONUS! +5 Opening Block · +1 Limit!', '#ffe46b');
            }
            let pill = document.getElementById('co-progress-pill');
            if (!pill) {
                pill = document.createElement('button');
                pill.type = 'button';
                pill.id = 'co-progress-pill';
                pill.className = 'co-progress-pill';
                pill.title = 'Click or press [R] for Corridor Tactical Field Report';
                pill.onclick = () => this.openCorridorReport();
                vp.appendChild(pill);
            }
            pill.classList.toggle('is-s-rank', rank === 'S' || rank === 'S+');
            const finalFoe = foesLeft === 1 && !s._coSweepClaimed;
            pill.classList.toggle('is-final-foe', finalFoe);
            pill.textContent = `⚔ Foes ${foesLeft}/${foes.length} · 🪙 Coins ${coinsGot}/${coins.length} · 💎 Loot ${lootGot}/${loot.length} · RANK ${rank}` + (s._coLootStreak >= 3 ? ` · 🔥 ×${s._coLootStreak}` : '') + (finalFoe ? ' · ⚡ 1 TO SWEEP!' : '') + (s._coSweepClaimed ? ' · 🏆 SWEPT!' : '');

            // 2. Live 0->300% Corridor Minimap Rail
            let mm = document.getElementById('co-minimap');
            if (!mm) {
                mm = document.createElement('div');
                mm.id = 'co-minimap';
                mm.className = 'co-minimap';
                vp.appendChild(mm);
            }
            const px = Math.max(0, Math.min(100, ((typeof charX === 'number' ? charX : 40) / 300) * 100));
            (s.corrEnts || []).forEach(e => {
                if (e.type !== 'enemy') return;
                const el = document.getElementById('cent-' + e.id);
                if (el) {
                    el.classList.toggle('co-aggro-near', !!(e.active && Math.abs(e.x - rawX) <= 28));
                    el.classList.toggle('co-ambush-target', !!(ambushTarget && e.id === ambushTarget.id));
                }
            });
            const markers = (s.corrEnts || []).filter(e => e.active && e.type !== 'coin').map(e => {
                const pct = Math.max(2, Math.min(98, (e.x / 300) * 100));
                const ico = e.type === 'enemy' ? (e.tier === 'captain' ? '☠' : '⚔') : e.type === 'door' ? '🚪' : e.em;
                return `<button type="button" class="co-mm-dot is-${e.type}" style="left:${pct}%" title="Walk to ${e.name} (${Math.round(e.x)}m)" onclick="CorridorOverhaul.walkToId('${e.id}')">${ico}</button>`;
            }).join('');
            mm.innerHTML = `<div class="co-mm-track" title="Click anywhere on the map bar to dash there!" onclick="CorridorOverhaul.onMinimapClick(event)"><span class="co-mm-fill" style="width:${px}%"></span>${markers}<span class="co-mm-hero" style="left:${px}%">🐱</span></div>`;
        },

        onMinimapClick(ev) {
            if (ev?.target?.closest?.('.co-mm-dot')) return false;
            const track = ev?.currentTarget;
            if (!track) return false;
            const r = track.getBoundingClientRect();
            const pct = Math.max(0, Math.min(1, (ev.clientX - r.left) / Math.max(1, r.width)));
            return this.jumpToMinimapPct(pct);
        },

        jumpToMinimapPct(pct) {
            const targetX = Math.max(4, Math.min(285, Math.round(Number(pct) * 300)));
            this.spawnDashTrail();
            window.G?.setCorrPos?.(targetX);
            const status = document.getElementById('corr-status');
            if (status) status.textContent = `Dashing to ${targetX}m…`;
            this.renderHUD();
            return true;
        },

        dashToNearestSecret() {
            const s = window.S;
            if (!s || !Array.isArray(s.corrEnts)) return null;
            const px = typeof charX === 'number' ? charX : 40;
            const types = ['duel_shrine', 'peddler', 'chest', 'grate', 'mirror', 'boost', 'pedestal', 'shrine', 'towel', 'lore', 'lantern'];
            const cands = s.corrEnts.filter(e => e.active && types.includes(e.type));
            if (!cands.length) return null;
            cands.sort((a, b) => Math.abs(a.x - px) - Math.abs(b.x - px));
            this.walkOrInteract(cands[0]);
            return cands[0].id;
        },

        computeRank() {
            const ents = Array.isArray(window.S?.corrEnts) ? window.S.corrEnts : [];
            const foes = ents.filter(e => e.type === 'enemy');
            const foesDone = foes.filter(e => !e.active).length;
            const loot = ents.filter(e => ['treasure', 'chest', 'shrine', 'valve', 'grate', 'hazard', 'towel', 'lore', 'pedestal', 'lantern', 'peddler', 'boost', 'mirror', 'duel_shrine'].includes(e.type));
            const lootDone = loot.filter(e => !e.active).length;
            const coins = ents.filter(e => e.type === 'coin');
            const coinsDone = coins.filter(e => !e.active).length;
            const total = foes.length + loot.length + coins.length;
            const done = foesDone + lootDone + coinsDone;
            const pct = total > 0 ? done / total : 0;
            if (window.S?._coSweepClaimed || pct >= 0.85) return 'S+';
            if (pct >= 0.6) return 'S';
            if (pct >= 0.35) return 'A';
            return 'B';
        },

        openCorridorReport() {
            if (typeof window.G?.popShow !== 'function') return false;
            const s = window.S || {};
            const ents = Array.isArray(s.corrEnts) ? s.corrEnts : [];
            const foesAlive = ents.filter(e => e.type === 'enemy' && e.active);
            const foesTotal = ents.filter(e => e.type === 'enemy').length;
            const coins = ents.filter(e => e.type === 'coin');
            const coinsGot = coins.filter(e => !e.active).length;
            const loot = ents.filter(e => ['treasure', 'chest', 'shrine', 'valve', 'grate', 'hazard', 'towel', 'lore', 'pedestal', 'lantern', 'peddler', 'boost', 'mirror', 'duel_shrine'].includes(e.type));
            const lootGot = loot.filter(e => !e.active).length;
            const branch = BRANCHES[s._coBranch || 'main'] || BRANCHES.main;
            const rank = this.computeRank();
            const foeHtml = foesAlive.length
                ? foesAlive.map(e =>
                    `<button type="button" class="co-report-btn" onclick="CorridorOverhaul.walkToId('${e.id}');document.getElementById('game-popover')?.hidePopover?.();">` +
                    `<span>${e.tier === 'captain' ? '☠' : '⚔'} ${e.name}</span><small>${Math.round(e.x)}m →</small></button>`
                ).join('')
                : `<div class="co-report-clear">✓ All corridor foes defeated!</div>`;
            const secretTypes = ['duel_shrine', 'peddler', 'chest', 'grate', 'mirror', 'boost', 'pedestal', 'shrine'];
            const secrets = ents.filter(e => e.active && secretTypes.includes(e.type)).slice(0, 3);
            const secretHtml = secrets.length
                ? `<div class="co-report-foes" style="margin-top:6px">` + secrets.map(e =>
                    `<button type="button" class="co-report-btn is-secret" onclick="CorridorOverhaul.walkToId('${e.id}');document.getElementById('game-popover')?.hidePopover?.();">` +
                    `<span>${e.em || '✨'} ${e.name}</span><small>${Math.round(e.x)}m →</small></button>`
                ).join('') +
                `<button type="button" class="co-report-btn is-secret" style="margin-top:4px;border-color:#ffd86b" onclick="document.getElementById('game-popover')?.hidePopover?.();CorridorOverhaul.dashToNearestSecret();"><span>✨ Dash to Nearest Secret</span><small>Auto-Guide →</small></button></div>`
                : '';
            const doorEnt = ents.find(e => e.type === 'door' && e.active);
            const exitDashHtml = doorEnt
                ? `<div class="co-report-foes" style="margin-top:6px"><button type="button" class="co-report-btn is-exit-dash" style="border-color:#8cffdf" onclick="document.getElementById('game-popover')?.hidePopover?.();CorridorOverhaul.walkToId('${doorEnt.id}');"><span>🚪 Dash to Exit Gate</span><small>${Math.round(doorEnt.x)}m →</small></button></div>`
                : '';
            window.G.popShow(
                `🗺️ Corridor Field Report · RANK ${rank}`,
                `<div class="co-report-modal">` +
                `<p><strong>Branch:</strong> ${branch.icon} ${branch.label} <em>(${branch.desc})</em> · <strong>Rank Tiers:</strong> 35% A · 60% S · 85%/Sweep S+</p>` +
                `<p><strong>Progress:</strong> Foes ${foesTotal - foesAlive.length}/${foesTotal} · Coins ${coinsGot}/${coins.length} · Loot ${lootGot}/${loot.length}</p>` +
                `<p><strong>Sweep Bounty:</strong> ${s._coSweepClaimed ? '🏆 CLAIMED (+50 ATP · +1 Potion)' : 'Clear all foes for +50 ATP & +1 Potion!'}</p>` +
                `<p><strong>Stacked Corridor Buffs:</strong> Opening Block +${s._coOpeningBlock || 0} · Ambush +${s._coAmbushBonus?.dmg || 0} DMG · Valve Weaken: ${s._coValveWeaken ? 'ACTIVE (−15% HP · 2 Vuln)' : 'None'} · Loot Streak: ×${s._coLootStreak || 0}${(s._coLootStreak || 0) >= 3 ? ' (🧲 Magnet 11m)' : ''}</p>` +
                `<p style="opacity:.82"><em>Tip: Walk within 26m &amp; click ⚡ Ambush! for +5 DMG/+4 Blk, or click anywhere on the minimap rail to dash!</em></p>` +
                `<p style="opacity:.82"><strong>⌨️ Hotkeys:</strong> [1/2/3] Branch · [F] Ambush · [R] Field Report · [P] Perf Monitor</p>` +
                `<div class="co-report-foes">${foeHtml}</div>${secretHtml}${exitDashHtml}` +
                `</div>`,
                null,
                'Back to Hall'
            );
            return true;
        },

        clearAllyQuip() {
            clearTimeout(this._quipTimer);
            document.querySelectorAll('#corr-viewport .co-ally-quip').forEach(n => n.remove());
        },

        sayAllyQuip(customLine = null) {
            const vp = document.getElementById('corr-viewport');
            if (!vp) return false;
            this.clearAllyQuip();
            const ally = (window.S?.companions || [])[0];
            const name = ally?.name || 'Stray Cat';
            const line = customLine || ALLY_QUIPS[this.stats.allyQuips % ALLY_QUIPS.length];
            this.stats.allyQuips++;
            const box = document.createElement('div');
            box.className = 'co-ally-quip';
            box.innerHTML = `<strong>🐾 ${name}:</strong> ${line}`;
            vp.appendChild(box);
            this._quipTimer = setTimeout(() => this.clearAllyQuip(), 3400);
            return true;
        },

        checkSweepBonus() {
            const s = window.S;
            if (!s || s._coSweepClaimed || this.isSpecialCorridor()) return false;
            const foes = (s.corrEnts || []).filter(e => e.type === 'enemy');
            const alive = foes.filter(e => e.active);
            if (foes.length >= 2 && alive.length === 0) {
                s._coSweepClaimed = true;
                this.stats.sweeps++;
                s.atp = (s.atp || 0) + 50;
                s.potions = (s.potions || 0) + 1;
                this.toast('🏆 CORRIDOR SWEEP! +50 ATP · +1 POTION!', '#ffe27a');
                try { window.SFX?.play?.('win', 0.72); } catch (_) {}
                this.sayAllyQuip('“Hall swept clean! That +50 ATP Sweep Bounty is ours!”');
                this.checkPerfectHall();
                this.renderHUD();
                return true;
            } else if (foes.length >= 2 && alive.length === 1 && !s._coCaptainCalled) {
                s._coCaptainCalled = true;
                this.stats.captainCallouts++;
                const lastFoe = alive[0];
                this.toast(`⚡ 1 FOE LEFT: ${lastFoe.name}! Defeat for +50 ATP Sweep!`, '#ffe27a');
                this.sayAllyQuip(`“One fiend left (${lastFoe.name})! Take it down for the +50 ATP Sweep Bounty!”`);
                this.renderHUD();
                return false;
            }
            return false;
        },

        walkToId(id) {
            const s = window.S;
            const ent = (s?.corrEnts || []).find(e => e.id === id && e.active);
            if (!ent) return false;
            return this.walkOrInteract(ent);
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

            const rip = document.createElement('span');
            rip.className = 'co-ripple';
            rip.style.left = hero.style.left || '40%';
            world.appendChild(rip);
            this.stats.ripples++;
            setTimeout(() => rip.remove(), 520);
        },

        openDuelShrineChoice(ent) {
            if (typeof window.G?.popShow !== 'function') return false;
            window.G.popShow(
                '🃏 Forbidden Duel Shrine — Claim a Legendary Card',
                `<div class="co-peddler-banner">` +
                `<img class="co-shrine-portrait co-peddler-portrait" src="assets/sprites/corridor_duel_altar.png" alt="Forbidden Duel Shrine">` +
                `<div><strong>“The Forbidden Cistern Altar hums with ancient Duelist power.”</strong><small>Claim one sacred relic card for your deck before pushing deeper.</small></div>` +
                `</div>` +
                `<div class="co-fork-grid">` +
                `<button type="button" class="co-fork-card is-main" onclick="CorridorOverhaul.claimDuelShrine('seal')">` +
                `<span class="co-fork-ico">👑</span><span class="co-fork-copy"><small>THRONEXIS RELIC</small><strong>Claim a Missing Seal</strong><em>Adds 1 missing Seal of Thronexis straight to your deck</em></span></button>` +
                `<button type="button" class="co-fork-card is-vault" onclick="CorridorOverhaul.claimDuelShrine('trap')">` +
                `<span class="co-fork-ico">🪞</span><span class="co-fork-copy"><small>TRAP &amp; EQUIP PACK</small><strong>Mirror Flush + Metal Claws</strong><em>Adds Mirror Flush Force &amp; Metal Claws of the Drain to your deck</em></span></button>` +
                `<button type="button" class="co-fork-card is-alcove" onclick="CorridorOverhaul.claimDuelShrine('fusion')">` +
                `<span class="co-fork-ico">🌀</span><span class="co-fork-copy"><small>FUSION ART</small><strong>Polymerization + Pot of Two-Ply + 15 ATP</strong><em>Adds Polymerization Flush, Pot of Two-Ply &amp; +15 ATP coins immediately</em></span></button>` +
                `</div>` +
                `<div style="margin-top:8px;text-align:center"><button type="button" class="co-shrine-duel-cta ho-duel-btn is-max-prep" onclick="document.getElementById('game-popover')?.hidePopover?.();DuelLegends?.openDuelHub?.();">👑 Open Duel Hub / 3-Boss Gauntlet</button></div>`,
                null,
                'Pass'
            );
            return true;
        },

        claimDuelShrine(choice) {
            const s = window.S;
            if (!s) return false;
            const ent = (s.corrEnts || []).find(e => e.id === 'co_duel_shrine_1' && e.active);
            if (ent) ent.active = false;
            this.stats.duelShrinesUsed++;
            s.deck = Array.isArray(s.deck) ? s.deck : [];
            if (choice === 'seal' && typeof mkInst === 'function') {
                const seals = ['seal_crown', 'seal_left_plunger', 'seal_right_brush', 'seal_left_bidet', 'seal_right_pipe'];
                const pick = seals.find(id => !s.deck.some(c => c.cid === id)) || 'seal_crown';
                s.deck.push(mkInst(pick));
                this.toast('👑 Shrine Seal Claimed! Added to deck!', '#ffe8a4');
            } else if (choice === 'trap' && typeof mkInst === 'function') {
                s.deck.push(mkInst('trap_mirror_flush'), mkInst('equip_metal_claws'));
                this.toast('🪞 Added Mirror Flush Force & Metal Claws!', '#ff9ee0');
            } else {
                if (typeof mkInst === 'function') s.deck.push(mkInst('spell_poly_flush'), mkInst('spell_pot_of_two_ply'));
                s.atp = (s.atp || 0) + 15;
                this.toast('🌀 Added Polymerization Flush, Pot of Two-Ply & +15 ATP!', '#9fffe9');
            }
            const el = document.getElementById('cent-co_duel_shrine_1');
            if (el) el.classList.add('co-looted');
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            try { window.SFX?.play?.('win', 0.65); } catch (_) {}
            this.renderHUD();
            return true;
        },

        openPeddlerChoice(ent) {
            if (typeof window.G?.popShow !== 'function') return false;
            const atp = Number(window.S?.atp || 0);
            const canTonic = atp >= 20;
            const canOver = atp >= 25;
            window.G.popShow(
                `🧙 Phantom Sewer Peddler (${atp} ATP)`,
                `<div class="co-peddler-banner">` +
                `<img class="co-peddler-portrait" src="assets/sprites/corridor_phantom_peddler.png" alt="Phantom Sewer Peddler">` +
                `<div><strong>“Psst… fresh plumbing contraband, warm off the grate.”</strong><small>Current Purse: <b>${atp} ATP</b> · Pick one field deal before moving on.</small></div>` +
                `</div>` +
                `<div class="co-fork-grid">` +
                `<button type="button" class="co-fork-card is-main${canTonic ? '' : ' is-unaffordable'}" onclick="CorridorOverhaul.buyPeddlerDeal('tonic')">` +
                `<span class="co-fork-ico">🧪</span><span class="co-fork-copy"><small>FIELD DEAL · 20 ATP${canTonic ? '' : ` (Need ${20 - atp} more ATP)`}</small><strong>Gut Tonic</strong><em>+1 Gut Potion &amp; heal +5 HP immediately</em></span></button>` +
                `<button type="button" class="co-fork-card is-vault${canOver ? '' : ' is-unaffordable'}" onclick="CorridorOverhaul.buyPeddlerDeal('overclock')">` +
                `<span class="co-fork-ico">⚡</span><span class="co-fork-copy"><small>FIELD DEAL · 25 ATP${canOver ? '' : ` (Need ${25 - atp} more ATP)`}</small><strong>Overclock Plunger</strong><em>+1 Opening Limit Charge &amp; +6 Opening Block</em></span></button>` +
                `<button type="button" class="co-fork-card is-alcove is-free-deal" onclick="CorridorOverhaul.buyPeddlerDeal('lint')">` +
                `<span class="co-fork-ico">🎲</span><span class="co-fork-copy"><small>HOUSE SPECIAL · FREE</small><strong>Mystery Pocket Lint</strong><em>+12 ATP &amp; −1 Stress (zero risk!)</em></span></button>` +
                `</div>`,
                null,
                'Pass'
            );
            return true;
        },

        buyPeddlerDeal(dealId) {
            const s = window.S;
            if (!s) return false;
            if (dealId === 'tonic' && (s.atp || 0) >= 20) {
                s.atp -= 20;
                s.potions = (s.potions || 0) + 1;
                s.hero.hp = Math.min(s.hero.maxHp || 15, (s.hero.hp || 15) + 5);
                this.toast('🧪 Gut Tonic! +1 Potion & +5 HP!', '#8cffd8');
            } else if (dealId === 'overclock' && (s.atp || 0) >= 25) {
                s.atp -= 25;
                s._hoPracticeLimit = (s._hoPracticeLimit || 0) + 1;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 6;
                this.toast('⚡ Overclock Plunger! +1 Limit & +6 Block!', '#ffd874');
            } else {
                s.atp = (s.atp || 0) + 12;
                s.stress = Math.max(0, (s.stress || 0) - 1);
                this.toast('🎲 Mystery Lint! +12 ATP & −1 Stress!', '#9fffe9');
            }
            const ent = (s.corrEnts || []).find(e => e.id === 'co_peddler_1' && e.active);
            if (ent) ent.active = false;
            this.stats.peddlerDeals++;
            const el = document.getElementById('cent-co_peddler_1');
            if (el) el.classList.add('co-looted');
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            try { window.SFX?.play?.('win', 0.6); } catch (_) {}
            this.sayAllyQuip('“Pleasure doing shady plumbing business with you.”');
            this.renderHUD();
            return true;
        },

        openPedestalChoice(ent) {
            if (typeof window.G?.popShow !== 'function') return false;
            window.G.popShow(
                '🏛️ Royal Cistern Pedestal — Claim a Blessing',
                `<div class="co-fork-grid">` +
                `<button type="button" class="co-fork-card is-vault" onclick="CorridorOverhaul.applyPedestalBlessing('str')">` +
                `<span class="co-fork-ico">⚔️</span><span class="co-fork-copy"><small>OFFENSIVE OATH</small><strong>Sharpen the Plunger</strong><em>+1 STR for the run &amp; +3 Opening DMG next fight</em></span></button>` +
                `<button type="button" class="co-fork-card is-alcove" onclick="CorridorOverhaul.applyPedestalBlessing('blk')">` +
                `<span class="co-fork-ico">🛡️</span><span class="co-fork-copy"><small>DEFENSIVE OATH</small><strong>Porcelain Polish</strong><em>+8 Opening Block &amp; −2 Stress immediately</em></span></button>` +
                `</div>`,
                null,
                'Decide Later'
            );
            return true;
        },

        applyPedestalBlessing(choice) {
            const s = window.S;
            if (!s) return false;
            const ent = (s.corrEnts || []).find(e => e.id === 'co_pedestal_1' && e.active);
            if (ent) ent.active = false;
            this.stats.pedestalsUsed++;
            if (choice === 'str') {
                s.hero.str = (s.hero.str || 0) + 1;
                s._coAmbushBonus = { dmg: ((s._coAmbushBonus?.dmg) || 0) + 3, block: (s._coAmbushBonus?.block) || 0 };
                this.toast('⚔️ Pedestal Oath: +1 STR & +3 Opening DMG!', '#ffbd72');
            } else {
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 8;
                s.stress = Math.max(0, (s.stress || 0) - 2);
                this.toast('🛡️ Pedestal Oath: +8 Opening Block & −2 Stress!', '#9fffe9');
            }
            const el = document.getElementById('cent-co_pedestal_1');
            if (el) el.classList.add('co-looted');
            try { document.getElementById('game-popover')?.hidePopover?.(); } catch (_) {}
            try { window.SFX?.play?.('win', 0.65); } catch (_) {}
            this.sayAllyQuip('“Now THAT is a proper pedestal blessing.”');
            this.renderHUD();
            return true;
        },

        openBranchChoice() {
            if (typeof window.G?.popShow !== 'function') return false;
            const cur = window.S?._coBranch || 'main';
            const risks = {
                main:   { tag: 'BALANCED ROUTE', cls: 'is-main',   loot: 'Gilded Porcelain Chest: +30 ATP & +1 Gut Potion' },
                vault:  { tag: 'HIGH RISK · HIGH REWARD', cls: 'is-vault', loot: 'Sovereign Pipe Vault (+45 ATP · +1 STR · +1 Seal) + Brass Valve' },
                alcove: { tag: 'RECOVERY ROUTE', cls: 'is-alcove', loot: 'Sacred Bidet Fountain (+8 HP · −3 Stress · +5 Block) + Relief Valve' }
            };
            const cards = Object.values(BRANCHES).map(b => {
                const r = risks[b.id];
                return `<button type="button" class="co-fork-card ${r.cls}${cur === b.id ? ' is-active' : ''}" onclick="CorridorOverhaul.chooseBranch('${b.id}');document.getElementById('game-popover')?.hidePopover?.();">` +
                    `<span class="co-fork-ico">${b.icon}</span>` +
                    `<span class="co-fork-copy"><small>${r.tag}${cur === b.id ? ' · ACTIVE' : ''}</small><strong>${b.label}</strong><em>${r.loot}</em></span>` +
                    `</button>`;
            }).join('');
            window.G.popShow(
                '🔀 Sewer Branch Fork — Choose Your Path',
                `<div class="co-fork-grid">${cards}</div>`,
                null,
                'Stay Current'
            );
            return true;
        },

        ensureAtmoCanvas() {
            const vp = document.getElementById('corr-viewport');
            if (!vp) return null;
            let cv = document.getElementById('co-atmo-canvas');
            if (!cv) {
                cv = document.createElement('canvas');
                cv.id = 'co-atmo-canvas';
                cv.className = 'co-atmo-canvas';
                cv.setAttribute('aria-hidden', 'true');
                vp.insertBefore(cv, vp.firstChild);
            }
            const rect = vp.getBoundingClientRect();
            const w = Math.max(320, Math.round(rect.width || 1120));
            const h = Math.max(180, Math.round(rect.height || 420));
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
                cv.width = Math.round(w * dpr);
                cv.height = Math.round(h * dpr);
            }
            if (!this._atmoParticles) {
                this._atmoParticles = Array.from({ length: 26 }, (_, i) => ({
                    x: (i * 0.039 + 0.017) % 1,
                    y: (i * 0.137 + 0.09) % 1,
                    r: 1.8 + (i % 4) * 1.1,
                    vx: ((i % 2 === 0 ? 1 : -1) * (0.008 + (i % 5) * 0.003)),
                    vy: -(0.018 + (i % 6) * 0.006),
                    ph: i * 0.9
                }));
            }
            const drawFrame = (ts, stepScale = 1) => {
                const ctx = cv.getContext('2d');
                if (!ctx) return;
                const branch = window.S?._coBranch || 'main';
                const cw = cv.width, ch = cv.height;
                ctx.clearRect(0, 0, cw, ch);
                const palette = window.S?._corridorIsBoss
                    ? ['rgba(255,96,112,', 'rgba(255,216,108,']
                    : branch === 'vault'
                        ? ['rgba(120,255,152,', 'rgba(255,96,112,']
                        : branch === 'alcove'
                            ? ['rgba(130,248,255,', 'rgba(255,228,148,']
                            : ['rgba(255,214,120,', 'rgba(255,168,84,'];
                this._atmoParticles.forEach((p, idx) => {
                    if (!this.reducedMotion()) {
                        p.x = (p.x + p.vx * 0.016 * stepScale + 1) % 1;
                        p.y = (p.y + p.vy * 0.016 * stepScale + 1) % 1;
                    }
                    const px = p.x * cw;
                    const py = p.y * ch;
                    const alpha = 0.24 + 0.34 * (0.5 + 0.5 * Math.sin(ts * 0.002 + p.ph));
                    const rad = p.r * dpr * (branch === 'alcove' ? 1.35 : 1);
                    ctx.beginPath();
                    ctx.fillStyle = palette[idx % 2] + alpha.toFixed(3) + ')';
                    ctx.arc(px, py, rad, 0, Math.PI * 2);
                    ctx.fill();
                    if (branch === 'alcove') {
                        ctx.strokeStyle = 'rgba(210,255,255,' + (alpha * 0.65).toFixed(3) + ')';
                        ctx.lineWidth = Math.max(1, dpr * 0.8);
                        ctx.stroke();
                    }
                });
            };
            drawFrame(performance.now(), 1);
            if (!this._resizeBound) {
                this._resizeBound = true;
                window.addEventListener('resize', () => {
                    const world = document.getElementById('corr-world');
                    if (world) this._worldW = world.clientWidth || 1440;
                    if (window.S?.screen === 'corridor') this.ensureAtmoCanvas();
                }, { passive: true });
            }
            if (this.reducedMotion() || window.PerfTurbo?.isTurboActive?.()) {
                this._atmoRaf = 0;
                return cv;
            }
            if (!this._atmoRaf) {
                this._lastAtmoTs = performance.now();
                const loop = (ts) => {
                    if (!window.S || window.S.screen !== 'corridor' || this.reducedMotion() || window.PerfTurbo?.isTurboActive?.()) {
                        this._atmoRaf = 0;
                        return;
                    }
                    if (ts - this._lastAtmoTs >= 33) {
                        const dt = Math.min(0.06, (ts - this._lastAtmoTs) / 1000);
                        this._lastAtmoTs = ts;
                        drawFrame(ts, dt * 60);
                    }
                    this._atmoRaf = requestAnimationFrame(loop);
                };
                this._atmoRaf = requestAnimationFrame(loop);
            }
            return cv;
        },

        startPatrol() {
            if (this._patrolRaf) return;
            const worldEl = document.getElementById('corr-world');
            if (worldEl) this._worldW = worldEl.clientWidth || 1440;
            const tick = (now) => {
                const s = window.S;
                if (!s || s.screen !== 'corridor' || this.reducedMotion()) {
                    this._patrolRaf = 0;
                    return;
                }
                if (now - this._lastPatrolTs >= 33) {
                    this._lastPatrolTs = now;
                    const px = typeof charX === 'number' ? charX : 40;
                    const ww = this._worldW || 1440;
                    (s.corrEnts || []).forEach((ent, i) => {
                        if (ent.type !== 'enemy' || !ent.active || s._corridorIsBoss) return;
                        if (!Number.isFinite(ent.homeX)) ent.homeX = ent.x;
                        const dist = Math.abs(px - ent.x);
                        const el = document.getElementById('cent-' + ent.id);
                        if (el) el.classList.toggle('co-aggro', dist <= 22);
                        if (dist < 14) return;
                        const offset = Math.sin(now * 0.0014 + i * 2.1) * 3.2;
                        ent.x = ent.homeX + offset;
                        if (el) {
                            if (el.dataset.coHomeSet !== '1') {
                                el.style.left = ent.homeX + '%';
                                el.dataset.coHomeSet = '1';
                            }
                            const dxPx = (offset / 100) * ww;
                            el.style.transform = `translate3d(${dxPx.toFixed(1)}px, 0, 0)`;
                        }
                    });
                }
                this._patrolRaf = requestAnimationFrame(tick);
            };
            this._patrolRaf = requestAnimationFrame(tick);
        },

        installHooks() {
            if (this._hooked || typeof window.G !== 'object' || !window.G) return;
            this._hooked = true;
            if (!this._keyBound) {
                this._keyBound = true;
                document.addEventListener('keydown', (e) => {
                    if (e.ctrlKey || e.metaKey || e.altKey) return;
                    const tag = (e.target?.tagName || '').toLowerCase();
                    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
                    if (!document.getElementById('s-corridor')?.classList.contains('active')) return;
                    if (document.getElementById('game-popover')?.matches?.(':popover-open')) return;
                    if (e.key === 'f' || e.key === 'F') {
                        this.ambushNextEnemy();
                    } else if (e.key === 'r' || e.key === 'R') {
                        this.openCorridorReport();
                    } else if (!this.isSpecialCorridor()) {
                        if (e.key === '1') this.chooseBranch('main');
                        else if (e.key === '2') this.chooseBranch('vault');
                        else if (e.key === '3') this.chooseBranch('alcove');
                    }
                });
            }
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
                                sc.classList.remove('co-branch-main', 'co-branch-vault', 'co-branch-alcove', 'dc-unseen', 'co-lit');
                                sc.classList.add('co-branch-' + (window.S?._coBranch || 'main'));
                            }
                            const statusEl = document.getElementById('corr-status');
                            if (statusEl) {
                                statusEl.textContent = '🏛️ 3 sewer fiends patrol ahead — clear all 3 for the 🏆 +50 ATP Sweep Bounty, or switch branches!';
                            }
                            G.buildCorridorWorld();
                            CorridorOverhaul.renderHUD();
                            CorridorOverhaul.ensureAtmoCanvas();
                            CorridorOverhaul.startPatrol();
                        } else {
                            CorridorOverhaul.ensureAtmoCanvas();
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
                        CorridorOverhaul.collectNearbyCoins();
                        if (!window.S?._coAllySpoke && typeof charX === 'number' && charX >= 110 && !CorridorOverhaul.isSpecialCorridor()) {
                            window.S._coAllySpoke = true;
                            CorridorOverhaul.sayAllyQuip();
                        }
                        const heroDot = document.querySelector('#co-minimap .co-mm-hero');
                        const mmFill = document.querySelector('#co-minimap .co-mm-fill');
                        if (typeof charX === 'number') {
                            const pct = Math.max(0, Math.min(100, (charX / 300) * 100)) + '%';
                            if (heroDot) heroDot.style.left = pct;
                            if (mmFill) mmFill.style.width = pct;
                        }
                    } catch (_) {}
                    return res;
                };
            }

            const origInteract = G.corridorInteract;
            if (typeof origInteract === 'function') {
                G.corridorInteract = function (...args) {
                    const ent = window.S?._nearCorrEnt;
                    if (ent && ['fork', 'chest', 'shrine', 'valve', 'geyser', 'coin', 'grate', 'hazard', 'towel', 'lore', 'pedestal', 'lantern', 'peddler', 'boost', 'mirror', 'duel_shrine'].includes(ent.type)) {
                        return CorridorOverhaul.handleCustomInteract(ent);
                    }
                    return origInteract.apply(this, args);
                };
            }

            const origDash = G.corridorDash;
            if (typeof origDash === 'function') {
                G.corridorDash = function (...args) {
                    try {
                        CorridorOverhaul.spawnDashTrail();
                        if (window.S && !window.S._coDashMomentumClaimed && !CorridorOverhaul.isSpecialCorridor()) {
                            window.S._coDashMomentumClaimed = true;
                            window.S._coOpeningBlock = (window.S._coOpeningBlock || 0) + 3;
                            CorridorOverhaul.stats.dashMomentums++;
                            CorridorOverhaul.toast('💨 DASH MOMENTUM! +3 Opening Block!', '#8cffdf');
                        }
                    } catch (_) {}
                    return origDash.apply(this, args);
                };
            }

            const origReturn = G.returnToCorridor;
            if (typeof origReturn === 'function') {
                G.returnToCorridor = function (...args) {
                    const res = origReturn.apply(this, args);
                    try {
                        CorridorOverhaul.checkSweepBonus();
                        CorridorOverhaul.renderHUD();
                        CorridorOverhaul.ensureAtmoCanvas();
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
                `<p style="opacity:.8">Current Branch: <b>${sum.branch}</b> · Enemies: ${sum.activeEnemies}/${sum.totalEnemies} · Active Loot: ${sum.activeLoot} · Coins: ${sum.stats.coinsCollected} · Lantern Lit: ${sum.stats.lanternsLit ? '✓' : '—'} · Pedestal: ${sum.stats.pedestalsUsed ? '✓' : '—'} · Sweeps: ${sum.stats.sweeps} · Dash Momentums: ${sum.stats.dashMomentums} · Loot Streak: ×${sum.lootStreak}${sum.lootStreak >= 3 ? ' (🧲 Magnet)' : ''} · Duel Shrines: ${sum.stats.duelShrinesUsed}</p>` +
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
