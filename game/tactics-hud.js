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

    sync() {
        this.scanHand();
    }
};
window.TacticsHUD = TacticsHUD;
