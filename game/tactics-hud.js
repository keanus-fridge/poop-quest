// Live Tactical Card Badges (LETHAL / PARRY / BOND / BREAKER),
// Per-Fight Tactical Efficiency Grade (S+ / S / A / B / C), and Low-HP Danger Pulse.
const TacticsHUD = {
    fight: null,
    stats: { scans: 0, badgesShown: 0, lastGrade: null, lastPct: null },

    onFightStart() {
        this.fight = {
            startHp: S.hero?.hp || 15,
            maxHp: S.hero?.maxHp || 15,
            wastedEnergy: 0,
            turns: 0,
            parries: 0,
            bonds: 0,
            overdrives: 0
        };
        this.syncDanger();
    },

    onTurnEnd() {
        if (!this.fight || S._spin) return;
        this.fight.turns++;
        // Track wasted playable energy (only if the player still had an affordable card in hand!)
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

        const rank = pct >= 95 ? 'S+' : pct >= 88 ? 'S' : pct >= 78 ? 'A' : pct >= 66 ? 'B' : 'C';
        const ink = rank === 'S+' ? '#ffe066' : rank === 'S' ? '#7ef8c0' : rank === 'A' ? '#7ce4ff' : rank === 'B' ? '#ffb868' : '#ff848c';
        const tags = [
            hpLost === 0 ? 'Flawless No-Damage' : `−${hpLost} HP taken`,
            f.parries ? `${f.parries} Parry${f.parries > 1 ? 's' : ''}` : null,
            f.wastedEnergy === 0 ? '0 wasted Energy' : `${f.wastedEnergy} wasted Energy`,
            `${S.turn} turn${S.turn === 1 ? '' : 's'}`
        ].filter(Boolean);
        return { rank, pct, ink, summary: tags.join(' · ') };
    },

    onVictory(lootCont) {
        if (!lootCont || S._spin) return;
        document.getElementById('s-fight')?.classList.remove('th-low-hp');
        const g = this.computeGrade();
        this.stats.lastGrade = g.rank;
        this.stats.lastPct = g.pct;

        const el = document.createElement('div');
        el.className = 'th-grade-banner';
        el.style.setProperty('--th-ink', g.ink);
        el.innerHTML = `<span class="th-grade-seal" aria-hidden="true">${g.rank}</span>` +
            `<span class="th-grade-meta"><strong>Tactical Efficiency · ${g.pct}%</strong><small>${g.summary}</small></span>`;
        lootCont.prepend(el);
        SFX.victoryFanfare?.(g.rank);
    },

    sync() {
        this.scanHand();
    }
};
window.TacticsHUD = TacticsHUD;
