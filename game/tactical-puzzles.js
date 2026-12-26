// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLIX — ACT XXV · S2)
// 6 INTERACTIVE PRO HARD LETHAL & SURVIVAL TACTICAL PUZZLES (+35 XP EACH!)
// Solve Exact 3-Energy Lethal, Poise-Break & Guard-Strip Lines for XP!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PUZZLES = [
        {
            id: 'pz_goldie_lethal', title: '1. Goldie 3-Energy Lethal (38 HP · 1 Poise)',
            setup: 'Goldie sits at 38 HP with 1 Poise left (Weak: HEAVY) & 0 Block. You have 3⚡, 0 STR. Hand: Visual Analysis (1⚡, Vuln 1.5×), Throne Breaker (2⚡, 20 DMG + Heavy), Basic Punch (1⚡, 7 DMG).',
            choices: [
                'Visual Analysis → Throne Breaker (Breaks Poise → 20 × 1.5 × 1.35 = 40.5 → 41 DMG LETHAL!)',
                'Throne Breaker → Basic Punch (20 + 7 = 27 DMG — Goldie survives & awakens!)',
                'Basic Punch ×3 (21 DMG — wasted energy!)'
            ],
            ans: 0,
            why: 'Visual Analysis applies Vulnerable (1.5×) BEFORE Throne Breaker shatters the final Poise shield (+35% Stagger), multiplying 20 → 41 exact lethal!'
        },
        {
            id: 'pz_strip_survive', title: '2. Duchess Downpour Block-Strip Survival',
            setup: 'Duchess telegraphs Quad Monsoon Torrent: "Strip 6 Block then hit for 11". You have 9 HP left and 2⚡. Hand: Porcelain Bastion (1⚡, +10 Blk), Guard Up (1⚡, +8 Blk), Hot Sauce (2⚡, 14 DMG).',
            choices: [
                'Hot Sauce (14 DMG) — Race her HP!',
                'Porcelain Bastion only (+10 Blk → Strip 6 leaves 4 Blk → take 7 DMG → 2 HP)',
                'Porcelain Bastion + Guard Up (+18 Blk → Strip 6 leaves 12 Blk → 0 DMG PERFECT PARRY!)'
            ],
            ans: 2,
            why: 'Block-Strip removes armor BEFORE damage resolves! Stacking 18 Block absorbs the 6-Strip AND fully parries the 11-DMG hit with 0 HP lost!'
        },
        {
            id: 'pz_venom_bypass', title: '3. Mega Cat 40-Block Fortress Kill (22 HP)',
            setup: 'Mega Cat has 22 HP left but hides behind 40 Block! You have 2⚡. Hand: Toxic Miasma (1⚡, +8 Poison), Venom Rupture (1⚡, detonate 1.5× Poison ignoring Block), Throne Breaker (2⚡, 22 DMG).',
            choices: [
                'Throne Breaker (Hits Block for 22 — Mega Cat stays at 22 HP!)',
                'Toxic Miasma → Venom Rupture (8 Psn + 12 Rupture + 8 End-Turn = 28 Armor-Bypass LETHAL!)',
                'Venom Rupture → Toxic Miasma (Ruptures 0 Poison first — misses kill!)'
            ],
            ans: 1,
            why: 'Always apply Poison BEFORE Venom Rupture! Poison & Rupture bypass Block entirely, killing straight through 40 armor.'
        },
        {
            id: 'pz_tempo_duo', title: '4. 4-Card Overdrive & Duo Chain on 3⚡',
            setup: 'You need 4 cards played this turn to trigger 1.50× Overdrive + Duo Ultimate on 3⚡. Hand: Zero-Cost Spark (0⚡), Stance Waltz (1⚡), Jitter Strike (1⚡, Draw 1), Guard Up (1⚡).',
            choices: [
                'Zero-Cost Spark → Jitter Strike → Stance Waltz → Guard Up (4 Cards for 3⚡!)',
                'Stance Waltz → Guard Up → End Turn (Only 2 cards played!)',
                'Save Energy for next turn (Energy does not carry over!)'
            ],
            ans: 0,
            why: 'Zero-Cost Spark costs 0⚡ and counts toward the 4-card threshold, enabling a full 4-card Overdrive + Duo Ultimate on a standard 3⚡ turn!'
        },
        {
            id: 'pz_clog_phase3', title: '5. Emperor Clog 33% Phase III Threshold',
            setup: 'Emperor Clog sits at 36% HP (Phase III triggers ≤33% HP and restores 6/6 Poise + huge AoE). You have 1⚡ left and low Block. Should you poke him to 32% HP now?',
            choices: [
                'Yes! Always push bosses across thresholds at 0⚡ left!',
                'No! Hold at 36% HP, guard up this turn, and cross 33% next turn with full 3⚡ + Poise-Breakers!',
                'Discard your hand and skip Block.'
            ],
            ans: 1,
            why: 'Never push a boss into Phase II/III with 0⚡ left! Park just above the threshold, fortify, then cross next turn with full energy to break their fresh Poise!'
        },
        {
            id: 'pz_ally_intercept', title: '6. Saving Targeted Bramble (6 HP Left)',
            setup: 'Enemy targets Bramble (6/28 HP) for 10 DMG! Remember Squad Intercept: your first Block card when an Ally is targeted gains +2 Bonus Block & shields the Ally!',
            choices: [
                'Ignore Bramble and attack — Allies auto-heal after fights anyway!',
                'Play Guard Up (8 + 2 Intercept = 10 Block) to save Bramble at 0 DMG taken!',
                'Use Phoenix Plunger before Bramble even dies.'
            ],
            ans: 1,
            why: 'There is NO free auto-heal between fights! Playing Guard Up triggers Squad Intercept (+2 Bonus Block → 10 total) and keeps Bramble alive for Dual-Ally Assists!'
        }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const TacticalPuzzles = {
        PUZZLES,
        stats: { opens: 0, solvedNow: 0 },
        _idx: 0,
        _feedback: '',

        solvedSet() {
            const d = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? Progression.read() : {};
            return new Set(Array.isArray(d.manualSolved) ? d.manualSolved : []);
        },

        select(i) {
            this._idx = Math.max(0, Math.min(PUZZLES.length - 1, Number(i)));
            this._feedback = '';
            this.openModal(this._idx);
        },

        answer(choiceIdx) {
            const pz = PUZZLES[this._idx];
            if (!pz) return false;
            const correct = Number(choiceIdx) === pz.ans;
            if (correct) {
                const done = this.solvedSet();
                let awarded = false;
                if (!done.has(pz.id)) {
                    done.add(pz.id);
                    awarded = true;
                    this.stats.solvedNow++;
                    if (typeof Progression !== 'undefined' && typeof Progression.read === 'function' && typeof Progression.write === 'function') {
                        const d = Progression.read();
                        d.manualSolved = [...done];
                        d.xp = (Number(d.xp) || 0) + 35;
                        Progression.write(d);
                    }
                    try { Soundscape?.playSfx?.('parryRing'); } catch (_) {}
                }
                this._feedback = `✅ CORRECT! ${awarded ? '(+35 Veteran XP Earned!) ' : ''}${pz.why}`;
            } else {
                this._feedback = `❌ Not optimal! Think about energy order, multipliers, and damage timing — try again!`;
                try { Soundscape?.playSfx?.('enemyHit'); } catch (_) {}
            }
            if (document.querySelector('#game-popover .tp6-shell')) this.openModal(this._idx);
            return correct;
        },

        openModal(idx) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (idx !== undefined && idx !== null) this._idx = Number(idx);
            const pz = PUZZLES[this._idx] || PUZZLES[0];
            const done = this.solvedSet();
            const solvedCount = PUZZLES.filter(x => done.has(x.id)).length;

            const tabs = PUZZLES.map((x, i) =>
                `<button type="button" class="tp6-tab${i === this._idx ? ' on' : ''}${done.has(x.id) ? ' ok' : ''}" onclick="TacticalPuzzles.select(${i})">${done.has(x.id) ? '✓ ' : ''}#${i + 1}</button>`
            ).join('');

            const choices = pz.choices.map((ch, i) =>
                `<button type="button" class="tp6-ch" onclick="TacticalPuzzles.answer(${i})"><span>${String.fromCharCode(65 + i)}</span><b>${esc(ch)}</b></button>`
            ).join('');

            const html = `<div class="tp6-shell">` +
                `<div class="tp6-bar"><div class="tp6-tabs">${tabs}</div><span class="tp6-prog">Solved: <b>${solvedCount}/${PUZZLES.length}</b> (+35 XP Each)</span></div>` +
                `<div class="tp6-card"><h4>${esc(pz.title)}</h4><p>${esc(pz.setup)}</p><div class="tp6-choices">${choices}</div>` +
                (this._feedback ? `<div class="tp6-fb">${esc(this._feedback)}</div>` : '') +
                `</div></div>`;

            G.popShow('🧩 6 Pro Hard Lethal & Survival Tactical Puzzles (+XP)', html, null, 'Close Puzzles');
            return true;
        }
    };

    window.TacticalPuzzles = TacticalPuzzles;
})();
