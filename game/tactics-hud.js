// Live Tactical Card Badges (LETHAL / PARRY / BOND / BREAKER),
// Per-Fight & Full-Run Tactical Efficiency Grade + S/S+ ATP Bonus,
// Reactive Boss & Enemy JRPG Banter Bubbles, and Low-HP Danger Pulse.
const TacticsHUD = {
    fight: null,
    _banterTimer: 0,
    stats: { scans: 0, badgesShown: 0, banterShown: 0, lastGrade: null, lastPct: null, bonusAtp: 0 },

    lines: {
        'Cat Ninja': {
            ink: '#ff6470',
            intro: ['Twin plungers drawn. Let’s see if you actually read your hand.', 'Hope you brought Block—my slash doesn’t miss.'],
            parry: ['Impossible—you parried BOTH plungers?!', 'Tch! Clean guard… I won’t underestimate you again!'],
            bigHit: ['Gah! Watch the scarf, rookie!', 'Okay, that combo actually stung!'],
            lowHp: ['Not bad… now face the shadow of the stall!', 'My ninja pride refuses to get flushed!']
        },
        'Goldie the Unflushable': {
            ink: '#ffd066',
            intro: ['You told the kids I went to a farm. I bought the farm.', 'Bow before royal fins—or taste The Great Flush!'],
            parry: ['You dare deflect imperial porcelain?!', 'Splendid footwork, land-dweller!'],
            bigHit: ['My golden scales! How uncouth!', 'A worthy strike against the Koi Throne!'],
            lowHp: ['The Koi Palace shall NEVER drain!', 'Guards! Bring the deluxe fish flakes!'],
            pardon: ['A Crown Fusion?! …Magnificent. Have a royal snack instead.']
        },
        'The Mega Cat': {
            ink: '#ff5248',
            intro: ['Kneel before the Porcelain Monarch! Every card counts here.', 'A challenger on MY throne? Let’s test your efficiency!'],
            parry: ['HISS! Stop blocking my royal magnificence!', 'Insolent furball—how dare you parry the King!'],
            bigHit: ['MRROW!! That dented my crown!', 'Guards! Who taught this peasant real combos?!'],
            lowHp: ['Impossible! The Royal Throne does NOT yield!', 'You’ll have to pry this toilet from my cold paws!'],
            phase2: ['Enough warm-ups! BRING ME THE DOWNSTAIRS THRONE!!']
        },
        'Cistern Warden': {
            ink: '#ffbe55',
            intro: ['Pressure climbing. Brace when the faultline hums.', 'Stone shell sealed. Show me your best break.'],
            parry: ['My faultline… deflected?! Impressive.', 'Solid armor, little cat!'],
            bigHit: ['Cracks in the cistern wall!', 'Heavy impact—recalibrating shell!'],
            lowHp: ['Pressure critical! Hold the pipes!']
        },
        'Sump Leviathan': {
            ink: '#56e8ff',
            intro: ['Riptide strips weak shields. Anchor your guard or sink.', 'The deep drain claims careless decks!'],
            parry: ['You rode the Riptide untouched?!', 'Steady paws against the tide!'],
            bigHit: ['ROAR! The waters boil!', 'Sharp strike through the scales!'],
            lowHp: ['The abyss will not be silenced!']
        },
        'The Hush': {
            ink: '#c48eff',
            intro: ['Silence falls on the Ninth Stall. Summon or perish.', 'One wasted Energy and the Eclipse takes you.'],
            parry: ['Even silence bends to a perfect guard…'],
            bigHit: ['A loud strike in my quiet hall!'],
            lowHp: ['No… the curtain cannot close on me!']
        },
        default: {
            ink: '#ffb468',
            intro: ['Hope you planned your turn—no free rides down here!', 'Show me what that deck can really do!'],
            parry: ['Whoa—completely blocked?!', 'Hey! That was supposed to hurt!'],
            bigHit: ['Ouch!! Okay, nice combo!', 'Whoa, watch where you aim that card!'],
            lowHp: ['Wait—can we call a timeout?!', 'Hanging on by a single ply!']
        }
    },

    clearBanter() {
        clearTimeout(this._banterTimer);
        this._banterTimer = 0;
        document.querySelectorAll('#s-fight .th-banter').forEach(n => n.remove());
    },

    banter(kind = 'intro') {
        if (typeof Director !== 'undefined' && Director.reduced()) return;
        if (S.screen !== 'fight' || S._spin || S._finished || !S.enemy) return;
        const arena = document.querySelector('#s-fight .f-arena');
        if (!arena) return;
        if (kind === 'lowHp' && this.fight?.lowBantered) return;
        if (kind === 'bigHit' && this.fight && (performance.now() - (this.fight.lastBigBanter || 0) < 3500)) return;

        const name = S.enemy.name || 'Foe';
        const pack = this.lines[name] || this.lines.default;
        const pool = pack[kind] || this.lines.default[kind];
        if (!pool?.length) return;
        const text = pool[Math.floor(Math.random() * pool.length)];

        if (kind === 'lowHp' && this.fight) this.fight.lowBantered = true;
        if (kind === 'bigHit' && this.fight) this.fight.lastBigBanter = performance.now();

        this.clearBanter();
        this.stats.banterShown++;
        const el = document.createElement('aside');
        el.className = 'th-banter';
        el.setAttribute('aria-hidden', 'true');
        el.style.setProperty('--th-ink', pack.ink || '#ffb468');
        el.innerHTML = `<small>${name}</small><q>“${text}”</q>`;
        arena.append(el);
        const dur = kind === 'phase2' || kind === 'pardon' ? 2900 : 2350;
        el.animate([
            { opacity: 0, transform: 'translateY(10px) scale(.88)', easing: 'cubic-bezier(.16,.88,.26,1)' },
            { offset: .12, opacity: 1, transform: 'translateY(0) scale(1.03)' },
            { offset: .84, opacity: 1, transform: 'translateY(0) scale(1)', easing: 'ease-in' },
            { opacity: 0, transform: 'translateY(-8px) scale(.96)' }
        ], { duration: dur, easing: 'linear', fill: 'forwards' });
        this._banterTimer = setTimeout(() => el.remove(), dur + 40);
    },

    onFightStart() {
        this.clearBanter();
        this.fight = {
            startHp: S.hero?.hp || 15,
            maxHp: S.hero?.maxHp || 15,
            wastedEnergy: 0,
            turns: 0,
            parries: 0,
            bonds: 0,
            overdrives: 0,
            lowBantered: false,
            lastBigBanter: 0
        };
        this.syncDanger();
        if (!S._spin) {
            setTimeout(() => {
                if (S.screen === 'fight' && S.turn === 1 && !S._finished && S.enemy?.hp > 0) this.banter('intro');
            }, 950);
        }
    },

    onTurnEnd() {
        if (!this.fight || S._spin) return;
        this.fight.turns++;
        const leftover = Math.max(0, Number(S.energy) || 0);
        if (leftover > 0 && Array.isArray(S.hand)) {
            const hadPlayable = S.hand.some(inst => {
                const c = cardDataForInstance(inst);
                return c && G.handCost(inst, c) <= leftover;
            });
            if (hadPlayable) this.fight.wastedEnergy += leftover;
        }
        if (S._bondUsed) this.fight.bonds++;
        if (S.pounceUsedThisTurn || S.duel?.used || S.duel?.crowned) this.fight.overdrives++;
    },

    onParry() {
        if (this.fight) this.fight.parries++;
        this.banter('parry');
    },

    syncDanger() {
        const fightEl = document.getElementById('s-fight');
        if (!fightEl) return;
        const low = S.screen === 'fight' && !S._finished && S.hero && S.hero.hp > 0 && S.hero.maxHp > 0 && (S.hero.hp / S.hero.maxHp) <= 0.35;
        fightEl.classList.toggle('th-low-hp', !!low);
    },

    // Scan playable cards in hand via Folio.predict and stamp LETHAL! / PARRY! / BOND! / BREAKER pills
    scanHand() {
        this.syncDanger();
        if (S.screen !== 'fight' || S._turnEnding || S._ultimateAnimating || S._finished || !S.enemy || S.enemy.hp <= 0) return;
        if (typeof Folio === 'undefined' || !Array.isArray(S.hand)) return;
        const ha = document.getElementById('hand-area');
        if (!ha) return;
        this.stats.scans++;
        let count = 0;

        const cards = [...ha.children];
        for (let i = 0; i < cards.length && i < S.hand.length; i++) {
            const el = cards[i];
            el.querySelector('.th-pill')?.remove();
            if (el.classList.contains('unafford')) continue;
            const inst = S.hand[i];
            if (!inst) continue;
            const card = cardDataForInstance(inst);
            if (!card) continue;
            const cost = G.handCost(inst, card);
            if (cost > S.energy) continue;

            let p;
            try { p = Folio.predict(inst, card, cost); } catch { continue; }
            if (!p) continue;

            let kind = null, label = null;
            if (p.rolls.every(r => r.down)) {
                kind = 'lethal'; label = 'LETHAL!';
            } else if (p.rolls.every(r => r.parry)) {
                kind = 'parry'; label = 'PARRY!';
            } else if (p.bond) {
                kind = 'bond'; label = 'BOND!';
            } else if ((S.enemy.block || 0) > 0 && p.range('shield') !== '0') {
                kind = 'breaker'; label = 'BREAKER';
            }

            if (kind) {
                const pill = document.createElement('span');
                pill.className = `th-pill th-pill-${kind}`;
                pill.textContent = label;
                pill.setAttribute('aria-hidden', 'true');
                el.append(pill);
                count++;
            }
        }
        this.stats.badgesShown = count;
    },

    rankFromPct(pct) {
        const rank = pct >= 95 ? 'S+' : pct >= 88 ? 'S' : pct >= 78 ? 'A' : pct >= 66 ? 'B' : 'C';
        const ink = rank === 'S+' ? '#ffe066' : rank === 'S' ? '#7ef8c0' : rank === 'A' ? '#7ce4ff' : rank === 'B' ? '#ffb868' : '#ff848c';
        return { rank, ink };
    },

    computeGrade() {
        const f = this.fight || { startHp: S.hero?.hp || 15, maxHp: S.hero?.maxHp || 15, wastedEnergy: 0, turns: S.turn || 1, parries: 0, bonds: 0, overdrives: 0 };
        const hpLost = Math.max(0, f.startHp - (S.hero?.hp || 0));
        const hpLossRatio = hpLost / Math.max(1, f.maxHp);
        let pct = 92;
        pct -= Math.round(hpLossRatio * 48);
        pct -= f.wastedEnergy * 6;
        pct += Math.min(12, f.parries * 6);
        pct += Math.min(8, (f.bonds + (S._bondUsed ? 1 : 0)) * 3);
        pct += Math.min(6, (f.overdrives + (S.pounceUsedThisTurn || S.duel?.used ? 1 : 0)) * 3);
        if (S.turn <= 2) pct += 4;
        if (hpLost === 0) pct += 6;
        pct = Math.max(45, Math.min(100, pct));

        const { rank, ink } = this.rankFromPct(pct);
        const bonusAtp = rank === 'S+' ? 12 : rank === 'S' ? 6 : 0;
        const tags = [
            hpLost === 0 ? 'Flawless No-Damage' : `−${hpLost} HP taken`,
            f.parries ? `${f.parries} Parry${f.parries > 1 ? 's' : ''}` : null,
            f.wastedEnergy === 0 ? '0 wasted Energy' : `${f.wastedEnergy} wasted Energy`,
            `${S.turn} turn${S.turn === 1 ? '' : 's'}`
        ].filter(Boolean);
        return { rank, pct, ink, bonusAtp, parries: f.parries, flawless: hpLost === 0, summary: tags.join(' · ') };
    },

    onVictory(lootCont) {
        this.clearBanter();
        if (!lootCont || S._spin) return;
        document.getElementById('s-fight')?.classList.remove('th-low-hp');
        const g = this.computeGrade();
        this.stats.lastGrade = g.rank;
        this.stats.lastPct = g.pct;

        // Reward S+ / S tactical efficiency with bonus ATP for Monty's Shop!
        if (g.bonusAtp > 0) {
            S.atp = (S.atp || 0) + g.bonusAtp;
            this.stats.bonusAtp += g.bonusAtp;
            G.addLog(`🏆 Rank ${g.rank} Efficiency Bonus: +${g.bonusAtp} ATP!`, 'heal');
        }

        // Record into the Run Tactical Ledger for the End-of-Run Report Card
        S._runTactics = S._runTactics || { fights: 0, pctSum: 0, parries: 0, flawless: 0, sRanks: 0 };
        S._runTactics.fights++;
        S._runTactics.pctSum += g.pct;
        S._runTactics.parries += g.parries;
        if (g.flawless) S._runTactics.flawless++;
        if (g.rank === 'S+' || g.rank === 'S') S._runTactics.sRanks++;

        const bonusChip = g.bonusAtp ? `<span class="th-bonus-chip">+${g.bonusAtp} ATP ${g.rank} BONUS</span>` : '';
        const el = document.createElement('div');
        el.className = 'th-grade-banner';
        el.style.setProperty('--th-ink', g.ink);
        el.innerHTML = `<span class="th-grade-seal" aria-hidden="true">${g.rank}</span>` +
            `<span class="th-grade-meta"><strong>Tactical Efficiency · ${g.pct}%${bonusChip}</strong><small>${g.summary}</small></span>`;
        lootCont.prepend(el);
        SFX.victoryFanfare?.(g.rank);
    },

    onResult() {
        const statsEl = document.getElementById('res-stats');
        if (!statsEl) return;
        statsEl.parentElement?.querySelector('.th-run-report')?.remove();
        const rt = S._runTactics;
        if (!rt || !rt.fights) return;
        const avg = Math.round(rt.pctSum / rt.fights);
        const { rank, ink } = this.rankFromPct(avg);
        const card = document.createElement('div');
        card.className = 'th-grade-banner th-run-report';
        card.style.setProperty('--th-ink', ink);
        card.innerHTML = `<span class="th-grade-seal" aria-hidden="true">${rank}</span>` +
            `<span class="th-grade-meta"><strong>Run Tactical Mastery · ${avg}% Avg</strong>` +
            `<small>${rt.fights} fight${rt.fights === 1 ? '' : 's'} · ${rt.sRanks} S-Rank · ${rt.flawless} Flawless · ${rt.parries} Parries</small></span>`;
        statsEl.before(card);
    },

    // Universal Next-Turn Enemy Intent Peek (gives players 1-turn tactical foresight on Normal & Pro Hard!)
    syncNextMove() {
        const box = document.getElementById('enemy-box');
        if (!box) return;
        let pill = box.querySelector('.th-next-move');
        const hide = S.screen !== 'fight' || S._finished || !S.enemy || S.enemy.hp <= 0 ||
            (typeof Palace !== 'undefined' && Palace.inside(S.enemy)) ||
            S.enemy.name === Duel?.guardian?.name;
        if (hide) {
            pill?.remove();
            return;
        }
        const foe = S.enemy;
        const phases = foe.isBoss ? (foe.phaseTwo ? null : null) : foe.phases;
        // Predict next turn's move via a read-only enemy clone with phaseIdx + 1 (and berserked=true if current turn already triggers the half-HP move!)
        const halfTriggeredNow = !foe.berserked && !foe.isBoss && (foe.bell || foe.hp <= foe.maxHp / 2);
        const clone = { ...foe, phaseIdx: (foe.phaseIdx || 0) + (halfTriggeredNow ? 0 : 1), bell: false, berserked: foe.berserked || halfTriggeredNow };
        let next = null;
        try { next = G.nextEnemyMove(foe.hp, clone); } catch { next = null; }
        if (!next) { pill?.remove(); return; }

        const strike = G.enemyStrike(next, { ...S, enemy: clone, block: 0, cardsPlayedThisTurn: 0, playedGuard: false });
        const title = (next.lbl || 'Move').split(' — ')[0];
        let detail = '';
        let tone = 'normal';
        if (strike) {
            detail = strike.hits > 1 ? `${strike.perHit}×${strike.hits}` : `${strike.perHit} dmg`;
            if (next.strip) detail += ` · −${next.strip} Blk`;
            if (strike.damage >= 12 || strike.hits >= 3 || next.strip) tone = 'danger';
        } else if (next.type === 'def') {
            const defVal = next.val + (S._spin ? 0 : S.difficulty === 'panic' ? 6 : 2);
            detail = `+${defVal} Blk`;
            tone = 'safe';
        } else if (next.type === 'charge') {
            detail = `+${next.val} Charge`;
            tone = 'danger';
        } else {
            detail = next.type === 'tnt' ? 'Cost +1' : next.type === 'poison' ? 'Poison' : 'Special';
        }

        if (!pill) {
            pill = document.createElement('div');
            pill.className = 'th-next-move';
            pill.setAttribute('aria-hidden', 'true');
            box.append(pill);
        }
        pill.dataset.tone = tone;
        pill.innerHTML = `<span>NEXT →</span><b>${title} · ${detail}</b>`;
    },

    // Highlight Companion Tag-In buttons if their free signature gives a LETHAL or PARRY this turn!
    syncClutchTags() {
        const btns = document.querySelectorAll('#hero-companions .tag-button');
        btns.forEach((btn, idx) => {
            btn.classList.remove('th-clutch');
            if (btn.disabled || S.screen !== 'fight' || S._turnEnding || S._finished || !S.enemy || S.enemy.hp <= 0) return;
            const ally = S.companions?.[idx];
            if (!ally?.starterCard) return;
            const inst = mkInst(ally.starterCard);
            const card = cardDataForInstance(inst);
            if (!card) return;
            const cost = G.handCost(inst, card);
            if (cost > S.energy) return;
            try {
                const p = Folio.predict(inst, card, cost);
                if (p && (p.rolls.every(r => r.down) || p.rolls.every(r => r.parry))) {
                    btn.classList.add('th-clutch');
                }
            } catch {}
        });
    },

    // Stamp Role Tags & Build-Aware ★ SYNERGY Badges onto Victory Draft Cards!
    tagRewards(overlay) {
        if (!overlay || S._spin) return;
        const bond = typeof Legacy !== 'undefined' ? Legacy.bond() : null;
        const bondKind = bond?.[2] || '';
        const bondName = bond?.[0] || '';
        const weapon = (S._weaponChoices || []).find(w => w.id === S.weapon);
        const wPerk = weapon?.perk?.type || '';
        const arch = S.dietaryArchetype?.tag || '';

        const cards = overlay.querySelectorAll('.reward-wrap .reward-card[data-cid]');
        cards.forEach((btn) => {
            btn.querySelector('.th-syn-row')?.remove();
            const cid = btn.dataset.cid;
            const card = cid ? CARDS[cid] : null;
            if (!card) return;

            let role = '⚔ STRIKE';
            if (card.type === 'block') role = '🛡 GUARD';
            else if (['scoville_hit', 'stress_hit'].includes(card.sp) || /hot|spicy|capsaicin/i.test(cid)) role = '🔥 SPICE';
            else if (['poison3', 'glass_dart', 'miasma'].includes(card.sp) || /poison|miasma/i.test(cid)) role = '☠ POISON';
            else if (['energy', 'draw', 'shift_bristol'].includes(card.sp) || /overclock|jitter|sugar/i.test(cid)) role = '⚡ TEMPO';
            else if (['morale', 'flora_heal', 'pressure', 'signature_spin'].includes(card.sp)) role = '✨ HEAL/CALM';
            else if (['vibe_scan', 'weak2', 'vuln2', 'slow'].includes(card.sp)) role = '🎯 DEBUFF';

            let syn = '';
            if (card.type === 'block' && ['guard', 'draw', 'heal', 'rain'].includes(bondKind)) syn = bondName;
            else if (card.type === 'attack' && ['energy', 'weak', 'poison', 'guard'].includes(bondKind) && (card.cost <= 1 || card.sp === 'twice')) syn = bondName;
            else if (card.type === 'skill' && ['cash', 'ward', 'poison', 'rain'].includes(bondKind)) syn = bondName;
            else if (role === '☠ POISON' && (wPerk === 'attackPoison' || bondKind === 'poison')) syn = 'Poison Build';
            else if (card.type === 'block' && (arch === 'COMPACTED BULK' || S.bristolStance === 'pebble')) syn = 'Pebble +50%';
            else if (card.cost === 0 && (bondKind === 'calm' || S.difficulty === 'panic')) syn = '0-Cost Combo';
            else if (card.sp === 'vibe_scan' || card.sp === 'vuln2' || card.sp === 'slow') syn = 'Pro Debuff';

            const row = document.createElement('div');
            row.className = 'th-syn-row';
            row.innerHTML = `<span class="th-role-tag">${role}</span>` +
                (syn ? `<span class="th-syn-badge" title="Combos with ${syn}">★ ${syn}</span>` : '');
            btn.append(row);
        });
    },

    // Live DMC-style Combat Efficiency Rank Meter in .f-hud
    syncLiveRank() {
        const hud = document.querySelector('#s-fight .f-hud');
        if (!hud) return;
        let badge = hud.querySelector('.th-live-rank');
        if (S.screen !== 'fight' || S._spin || S._finished || !S.enemy || S.enemy.hp <= 0) {
            badge?.remove();
            return;
        }
        const g = this.computeGrade();
        const prev = badge?.dataset.rank;
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'th-live-rank';
            badge.setAttribute('aria-label', 'Live tactical efficiency grade');
            const turnEl = document.getElementById('hud-turn');
            if (turnEl) turnEl.after(badge); else hud.append(badge);
        }
        badge.style.setProperty('--th-ink', g.ink);
        badge.dataset.rank = g.rank;
        badge.title = `Live Tactical Efficiency: ${g.pct}% (${g.rank}) — ${g.summary}. Earn S+ (≥95%) for +12 Bonus ATP or S (≥88%) for +6 Bonus ATP!`;
        badge.innerHTML = `<b>${g.rank}</b><span>${g.pct}%</span>`;
        if (prev && prev !== g.rank && !(typeof Director !== 'undefined' && Director.reduced())) {
            badge.animate([
                { transform: 'scale(1.26)' }, { transform: 'scale(0.96)' }, { transform: 'scale(1)' }
            ], { duration: 280, easing: 'cubic-bezier(.16,.88,.26,1)' });
        }
    },

    // Pre-Run Tactical Readiness Strip in House Sidebar (Difficulty, Live Party Bond & Quick Throne Workshop!)
    syncHousePrep() {
        const card = document.querySelector('#s-house .sb-card-status');
        if (!card) return;
        let box = card.querySelector('.th-house-prep');
        if (!box) {
            box = document.createElement('div');
            box.className = 'th-house-prep';
            card.append(box);
        }
        const meta = typeof readThroneMeta === 'function' ? readThroneMeta() : { seals: 0, levels: {} };
        const diff = (typeof Tide !== 'undefined' && (Tide.selected || meta.difficulty)) || S.difficulty || 'chill';
        const isHard = diff === 'panic';
        const totalPerks = Object.values(meta.levels || {}).reduce((a, b) => a + (Number(b) || 0), 0);
        const maxPerks = (typeof THRONE_UPGRADES !== 'undefined' ? THRONE_UPGRADES.length : 6) * 3;
        const bond = typeof Legacy !== 'undefined' ? Legacy.bond() : null;
        box.innerHTML =
            `<div class="th-house-prep-row">` +
            `<span class="th-house-diff" data-mode="${isHard ? 'panic' : 'chill'}">${isHard ? 'PRO HARD · +70% HP' : 'NORMAL · +30% HP'}</span>` +
            `<button type="button" class="th-house-work" onclick="G.openThroneWorkshop()">👑 ${totalPerks}/${maxPerks} · ${meta.seals} Seals</button>` +
            `</div>` +
            `<div class="th-house-bond${bond ? '' : ' muted'}">${bond ? `★ ${bond[0]} · ${bond[1]}` : 'Pick 2 allies to awaken a Party Bond passive'}</div>`;
    },

    // Smart Tactical Recommendation Badges inside Monty's Shop
    enhanceShop() {
        const list = document.getElementById('shop-items');
        if (!list) return;
        if (list.dataset.tab === 'stock') {
            const lowHp = S.hero && S.hero.maxHp > 0 && (S.hero.hp / S.hero.maxHp) <= 0.65;
            const healBtn = list.querySelector('button[data-buy="heal"]:not(:disabled)');
            if (lowHp && healBtn && !healBtn.querySelector('.th-shop-tag')) {
                healBtn.querySelector('strong')?.insertAdjacentHTML('beforeend', '<span class="th-shop-tag th-shop-warn">⚠ LOW HP</span>');
            }
            const fuseBtn = list.querySelector('button[data-tab="fuse"]:not(:disabled)');
            if (fuseBtn && typeof Monty !== 'undefined' && Monty.fusions?.().some(f => !f.missing.length) && !fuseBtn.querySelector('.th-shop-tag')) {
                fuseBtn.querySelector('strong')?.insertAdjacentHTML('beforeend', '<span class="th-shop-tag th-shop-go">★ READY</span>');
            }
        }
    },

    // Smart End-Turn Safety Guardrail (non-blocking visual cue preventing Pro Hard misclicks!)
    syncEndTurn() {
        const btn = document.getElementById('btn-end-turn');
        if (!btn) return;
        if (S.screen !== 'fight' || S._turnEnding || S._ultimateAnimating || S._finished || !S.enemy || S.enemy.hp <= 0) {
            delete btn.dataset.warn;
            btn.textContent = 'END TURN ↵';
            return;
        }
        const strike = G.enemyStrike(G.nextEnemyMove());
        const lethal = !!(strike && (strike.damage >= S.hero.hp || (strike.damage > 0 && S.stress >= 15)));
        const crownReady = typeof Crown !== 'undefined' && !!Crown.pair();
        const reqCharge = S.bristolStance === 'log' ? 3 : 4;
        const limitReady = !S.pounceUsedThisTurn && (S.pounceCharge || 0) >= reqCharge;
        const playableLeft = (S.energy || 0) > 0 && Array.isArray(S.hand) && S.hand.some(inst => {
            const c = cardDataForInstance(inst);
            return c && G.handCost(inst, c) <= S.energy;
        });

        const setWarn = (warn, sub, tip) => {
            btn.dataset.warn = warn;
            btn.innerHTML = `<span class="th-end-main">END TURN</span><span class="th-end-sub">${sub}</span>`;
            btn.title = tip;
        };
        if (lethal) {
            setWarn('lethal', '⚠ LETHAL', 'Warning: ending turn now risks lethal damage! Check Block, Parry, Tag-In, or Limits.');
        } else if (crownReady) {
            setWarn('overdrive', '★ FUSION', 'Crown Fusion is FREE this turn (press D)!');
        } else if (limitReady) {
            setWarn('overdrive', '★ LIMIT', 'A Limit Break is charged and FREE this turn (press U or P/Q/W/R)!');
        } else if (playableLeft) {
            setWarn('energy', `⚡${S.energy} LEFT`, `You still have ${S.energy} Energy and playable cards in hand.`);
        } else {
            delete btn.dataset.warn;
            btn.textContent = 'END TURN ↵';
            btn.title = 'End your turn (Enter)';
        }
    },

    // Map Header Full-Deck Inspector Button + Live Run Efficiency Badge
    syncMap() {
        const tools = document.querySelector('#s-map .route-tools');
        if (!tools) return;
        const allCards = [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])];
        let deckBtn = document.getElementById('map-deck-btn');
        if (!deckBtn) {
            deckBtn = document.createElement('button');
            deckBtn.type = 'button';
            deckBtn.id = 'map-deck-btn';
            deckBtn.className = 'map-bestiary';
            deckBtn.setAttribute('aria-haspopup', 'dialog');
            deckBtn.setAttribute('aria-controls', 'game-popover');
            deckBtn.onclick = () => this.openDeckModal();
            tools.prepend(deckBtn);
        }
        deckBtn.textContent = `Deck (${allCards.length})`;

        let rankChip = document.getElementById('map-rank-chip');
        const rt = S._runTactics;
        if (rt && rt.fights > 0) {
            const avg = Math.round(rt.pctSum / rt.fights);
            const { rank, ink } = this.rankFromPct(avg);
            if (!rankChip) {
                rankChip = document.createElement('span');
                rankChip.id = 'map-rank-chip';
                rankChip.className = 'th-live-rank';
                tools.prepend(rankChip);
            }
            rankChip.style.setProperty('--th-ink', ink);
            rankChip.title = `Run Tactical Average: ${avg}% across ${rt.fights} fight${rt.fights === 1 ? '' : 's'} (${rt.sRanks} S-Rank, ${rt.parries} Parries)`;
            rankChip.innerHTML = `<b>${rank}</b><span>${avg}% AVG</span>`;
        } else {
            rankChip?.remove();
        }
    },

    openDeckModal() {
        const all = [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])];
        const order = { attack: 0, block: 1, skill: 2, power: 3 };
        const sorted = all.slice().sort((a, b) => {
            const ca = cardDataForInstance(a), cb = cardDataForInstance(b);
            return (order[ca?.type] ?? 9) - (order[cb?.type] ?? 9) || (ca?.cost ?? 0) - (cb?.cost ?? 0) || (ca?.name || '').localeCompare(cb?.name || '');
        });
        const counts = { attack: 0, block: 0, skill: 0, power: 0 };
        sorted.forEach(inst => { const t = cardDataForInstance(inst)?.type; if (t in counts) counts[t]++; });
        const rows = sorted.map(inst => {
            const c = cardDataForInstance(inst);
            if (!c) return '';
            const up = inst.upgraded || inst.boonInfused;
            return `<div class="th-deck-item${up ? ' upgraded' : ''}">` +
                `<span class="th-deck-art">${Folio.art(inst.cid)}</span>` +
                `<span class="th-deck-copy"><strong>${c.name}${up ? ' ★' : ''}</strong>` +
                `<small>${c.cost}⚡ · ${c.type.toUpperCase()}</small>` +
                `<em>${c.desc || ''}</em></span></div>`;
        }).join('');
        G.popShow(`Run Deck · ${sorted.length} Cards`,
            `<section class="th-deck-modal">` +
            `<div class="th-deck-summary"><span>⚔ ${counts.attack} Attack</span><span>🛡 ${counts.block} Block</span><span>✦ ${counts.skill} Skill</span><span>⚡ ${counts.power} Power</span></div>` +
            `<div class="th-deck-grid">${rows}</div></section>`, null, 'Close');
    },

    bindMapHover() {
        if (this._mapBound) return;
        this._mapBound = true;
        document.addEventListener('pointerover', (e) => {
            const node = e.target?.closest?.('#map-nodes .map-node:not(:disabled)');
            if (!node || node === this._lastMapNode) return;
            this._lastMapNode = node;
            SFX.cardHover?.();
        }, { passive: true });
    },

    sync() {
        this.scanHand();
        this.syncNextMove();
        this.syncClutchTags();
        this.syncLiveRank();
        this.syncEndTurn();
    }
};
window.TacticsHUD = TacticsHUD;
TacticsHUD.bindMapHover();
