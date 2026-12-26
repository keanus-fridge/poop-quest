// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XLV)
// 3 NEW VETERAN WEAPONS + MID-RUN WEAPON EVOLUTION (MK I → MK II → ASCENDED!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const EXTRA_WEAPONS = Object.freeze([
        {
            id: 'w_wrench',
            name: 'Steam Pipe Wrench',
            shortName: 'WRENCH',
            role: 'Veteran · Poise Breaker',
            desc: 'Heavy iron plumbing torque that shatters enemy Poise guards.',
            passive: 'First 2+ Cost Attack each turn shaves −1 extra Poise & deals +3 DMG.',
            perk: { type: 'poiseCrush', value: 3 },
            visualSheet: 'assets/sprites/hero_cat_veteran_frames.webp',
            visualGlow: 'rgba(255, 168, 72, .78)',
            cards: ['poise_cleaver', 'guard_up', 'basic_punch']
        },
        {
            id: 'w_ladle',
            name: 'Volcanic Spice Ladle',
            shortName: 'LADLE',
            role: 'Veteran · Combo Pyromancer',
            desc: 'Scorching cast-iron ladle built to chain explosive Setup Combos.',
            passive: 'First Attack each turn deals +2 Spice DMG & arms 🔥 OIL & SPARK.',
            perk: { type: 'spiceArm', value: 2 },
            visualSheet: 'assets/sprites/hero_weapon_golden_dorito_frames.webp',
            visualGlow: 'rgba(255, 98, 52, .82)',
            cards: ['pyro_catalyst', 'hot_sauce', 'guard_up']
        },
        {
            id: 'w_scepter',
            name: 'Porcelain Scepter',
            shortName: 'SCEPTER',
            role: 'Veteran · Squad Tactician',
            desc: 'Gilded throne scepter amplifying Limit charge & Dual-Ally Assists.',
            passive: 'Start fights with +1 Limit Charge & Dual-Ally Assist deals +3 DMG.',
            perk: { type: 'squadScepter', value: 3 },
            visualSheet: 'assets/sprites/hero_weapon_bidet_hose_frames.webp',
            visualGlow: 'rgba(104, 226, 255, .82)',
            cards: ['stance_waltz', 'momentum_feint', 'guard_up']
        }
    ]);

    const TIERS = Object.freeze([
        { tier: 1, tag: 'Mk I',       req: 0,  ink: '#b8c6d4', atkBonus: 0, openBlk: 0, pierce: 0, poise: 0, desc: 'Base Forged Armament · Earn Weapon Mastery via Combos, Parries, Staggers & Kills.' },
        { tier: 2, tag: 'Mk II',      req: 6,  ink: '#ffd066', atkBonus: 2, openBlk: 2, pierce: 0, poise: 0, desc: 'Tempered Steel: +2 DMG on 1st Attack/turn & +2 Opening Block every fight!' },
        { tier: 3, tag: '✦ ASCENDED', req: 14, ink: '#ff78c8', atkBonus: 4, openBlk: 4, pierce: 2, poise: 1, desc: 'Mythic Relic: +4 DMG on 1st Attack/turn, +4 Opening Block, +2 Pierce & −1 Poise on 1st Attack!' }
    ]);

    const WeaponEvolution = {
        EXTRA_WEAPONS,
        TIERS,
        stats: { evolutions: 0, totalPts: 0 },

        ensure(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return { tier: 1, pts: 0 };
            if (!state.weaponEvo || typeof state.weaponEvo !== 'object') {
                state.weaponEvo = { tier: 1, pts: 0 };
            }
            state.weaponEvo.tier = Math.max(1, Math.min(3, Number(state.weaponEvo.tier) || 1));
            state.weaponEvo.pts = Math.max(0, Number(state.weaponEvo.pts) || 0);
            return state.weaponEvo;
        },

        tierInfo(state = (typeof S !== 'undefined' ? S : null)) {
            const ev = this.ensure(state);
            return TIERS[ev.tier - 1] || TIERS[0];
        },

        weaponObj(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return null;
            return (state._weaponChoices || []).find(w => w.id === state.weapon)
                || EXTRA_WEAPONS.find(w => w.id === state.weapon)
                || null;
        },

        // Add Weapon Mastery points & trigger live Evolution to Mk II (6 pts) / Ascended (14 pts)!
        gainMastery(pts, reason = '', state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || pts <= 0) return false;
            const ev = this.ensure(state);
            const prevTier = ev.tier;
            ev.pts += pts;
            this.stats.totalPts += pts;

            let newTier = 1;
            if (ev.pts >= TIERS[2].req) newTier = 3;
            else if (ev.pts >= TIERS[1].req) newTier = 2;

            if (newTier > prevTier) {
                ev.tier = newTier;
                this.stats.evolutions++;
                const info = TIERS[newTier - 1];
                const wName = this.weaponObj(state)?.name || 'Weapon';
                G.addLog?.(`⚔️ WEAPON EVOLVED · ${wName} → ${info.tag}! (${info.desc})`, 'heal');
                G.spawnFloatingText?.('hero-box', `⚔️ ${info.tag} EVOLVED!`, 'ft-heal');
                if (typeof MilestoneToast !== 'undefined') MilestoneToast.push(`WEAPON EVOLVED · ${info.tag}!`, `${wName}: ${info.desc}`, '⚔️', info.ink);
                if (typeof ImpactPhysics !== 'undefined') {
                    ImpactPhysics.spawnBurst('hero', info.ink, 36, { power: 1.3, hex: true });
                    ImpactPhysics.popNumber('hero', `⚔️ ${wName.toUpperCase()} ${info.tag}!`, 'crit', info.ink);
                }
                if (typeof Director !== 'undefined' && typeof Director.tone === 'function') {
                    [392, 523, 659, 784].forEach((f, i) => Director.tone(f, f * 1.01, 0.4, 0.08, i * 0.05, 'triangle'));
                }
                SFX.play?.('loot');
                this.syncHud(state);
                return true;
            }
            this.syncHud(state);
            return false;
        },

        extraPierce(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 0;
            return this.tierInfo(state).pierce;
        },

        assistBonus(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 0;
            return state.weapon === 'w_scepter' ? 3 : 0;
        },

        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            const info = this.tierInfo(state);
            state._weFirstAtkTurn = 0;
            state._weHeavyUsedTurn = 0;
            if (info.openBlk > 0) {
                state.block = (state.block || 0) + info.openBlk;
            }
            if (state.weapon === 'w_scepter') {
                state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 1);
            }
            this.syncHud(state);
        },

        onAfterCard(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card || card.type !== 'attack' || !state.enemy || state.enemy.hp <= 0) return;
            const info = this.tierInfo(state);
            const turn = state.turn || 1;

            // 1. Mid-Run Weapon Evolution 1st Attack/turn perks (Mk II +2 DMG; Ascended +4 DMG & -1 Poise!)
            if (state._weFirstAtkTurn !== turn) {
                state._weFirstAtkTurn = turn;
                if (info.atkBonus > 0) {
                    G.dealDmg?.(info.atkBonus, { ...card, name: `Weapon ${info.tag}` });
                }
                if (info.poise > 0 && typeof BreakGauge !== 'undefined') {
                    BreakGauge.shave(info.poise, 'pierce', state);
                }
                // Volcanic Spice Ladle passive: +2 Spice DMG & arm OIL & SPARK
                if (state.weapon === 'w_ladle') {
                    G.dealDmg?.(2, { ...card, name: 'Spice Ladle' });
                    if (typeof ComboEngine !== 'undefined' && !ComboEngine.armed()) ComboEngine.arm('oil');
                }
            }

            // 2. Steam Pipe Wrench passive: 1st 2+ Cost Attack each turn shaves -1 extra Poise & +3 DMG!
            if (state.weapon === 'w_wrench' && Number(card.cost) >= 2 && state._weHeavyUsedTurn !== turn) {
                state._weHeavyUsedTurn = turn;
                G.dealDmg?.(3, { ...card, name: 'Steam Pipe Wrench' });
                if (typeof BreakGauge !== 'undefined') BreakGauge.shave(1, 'heavy', state);
            }
        },

        syncHud(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            const ev = this.ensure(state);
            const info = this.tierInfo(state);
            const wName = this.weaponObj(state)?.shortName || 'WEAPON';
            const nextReq = ev.tier < 3 ? TIERS[ev.tier].req : TIERS[2].req;
            const label = ev.tier >= 3
                ? `⚔️ ${wName} · ${info.tag}`
                : `⚔️ ${wName} ${info.tag} (${ev.pts}/${nextReq})`;

            const hdr = document.querySelector('#s-fight .f-top') || document.querySelector('#s-fight .f-hdr-left') || document.querySelector('#s-fight .f-hdr') || document.querySelector('#s-fight .f-arena');
            if (hdr && state.screen === 'fight') {
                let chip = document.getElementById('we-evo-chip');
                if (!chip) {
                    chip = document.createElement('button');
                    chip.type = 'button';
                    chip.id = 'we-evo-chip';
                    chip.className = 'we-evo-chip';
                    chip.onclick = () => this.openModal();
                    hdr.append(chip);
                }
                chip.style.setProperty('--we-ink', info.ink);
                chip.dataset.tier = String(ev.tier);
                chip.textContent = label;
                chip.title = `${this.weaponObj(state)?.name || 'Weapon'} (${info.tag}) — ${info.desc} Click to inspect Evolution Tree!`;
            }
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const ev = this.ensure(state);
            const w = this.weaponObj(state) || { name: 'Equipped Weapon', passive: 'Standard armament.' };
            const pct = Math.min(100, Math.round((ev.pts / TIERS[2].req) * 100));

            const tiersHtml = TIERS.map(t => {
                const active = ev.tier >= t.tier;
                const current = ev.tier === t.tier;
                return `<div class="we-tier${active ? ' is-on' : ''}${current ? ' is-cur' : ''}" style="--we-ink:${t.ink}">` +
                    `<strong>${active ? '✓ ' : '🔒 '}${t.tag} <span>(${t.req} Mastery Pts)</span></strong>` +
                    `<small>${t.desc}</small></div>`;
            }).join('');

            G.popShow(`⚔️ Weapon Evolution · ${w.name}`,
                `<section class="we-modal">` +
                `<div class="we-head"><div><b>Base Passive:</b> ${w.passive || 'None'}</div><span>Mastery: <b>${ev.pts} / ${TIERS[2].req}</b></span></div>` +
                `<div class="we-bar"><div class="we-bar-fill" style="width:${pct}%"></div></div>` +
                `<p class="we-gain-note">Earn Mastery automatically mid-run: <b>+1</b> Combo Finisher · <b>+1</b> Perfect Parry · <b>+2</b> Poise Break · <b>+2</b> Victory (<b>+4</b> Elite/Boss)</p>` +
                `<div class="we-tiers">${tiersHtml}</div>` +
                `</section>`, null, 'Close');
            SFX.play?.('click');
            return true;
        }
    };

    window.WeaponEvolution = WeaponEvolution;
})();
