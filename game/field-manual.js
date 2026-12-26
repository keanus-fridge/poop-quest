// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXV — ACT VI)
// VETERAN PRO-TIPS & INTERACTIVE COMBAT FIELD MANUAL + 5 TACTICAL QUIZZES
// Zero new localStorage keys — solved quizzes saved in Progression.read().manualSolved
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CHAPTERS = [
        {
            id: 'stances', icon: '🌊', title: 'Bristol Stances',
            headline: 'Master the 4 Bristol Stances (Stop Throwing Away Free Draws!)',
            bullets: [
                '<b>1–2 · Pebble Fortress (Dense):</b> Extra defensive stability, slower tempo. Great right before heavy multi-hit Boss volleys.',
                '<b>3–4 · Sacred Log (ZEN FORM):</b> The Pro sweet-spot! Grants <b>+1 Extra Draw</b> and triggers free <b>Paw-Slams</b> after 3 cards.',
                '<b>5–6 · Spastic Motility (SURGE FORM):</b> Makes <b>1-cost Attacks FREE</b> at the risk of +1 Stress — deadly for lethal burst turns!',
                '<b>7 · Critical Deluge (PANIC):</b> Massive volatility — use Cleanse, Warmth, or Stance Waltz immediately unless closing out the boss this turn.'
            ]
        },
        {
            id: 'poise', icon: '💥', title: 'Poise & Break',
            headline: 'Octopath / FF7R Poise Shields & +35% Stagger Windows',
            bullets: [
                'Every Elite & Boss wears <b>Poise Shields</b> weak to highlighted tactical tags (Spice, Poison, Heavy 2+ Cost, or Setup Finishers).',
                'Cards that crack the active enemy’s weakness automatically glow in your hand — check the <b>Poise Shield pips</b> above the Boss.',
                'Shattering Poise triggers <b>💥 STAGGERED!</b>: cancels their lethal attack AND multiplies ALL damage by <b>+35%</b> for the turn!',
                'Stack <b>Combo Momentum</b> (`1.15× → 1.50×`) into a Staggered Boss before firing your Hero Ultimate or Tier-9 Resonance.'
            ]
        },
        {
            id: 'squad', icon: '🐾', title: 'Squad & Pantheon',
            headline: '9/9 Gritty Companions, Formations & 4 Secret Tier-9 Resonances',
            bullets: [
                'Allies do NOT auto-heal between fights — use <b>Porcelain Bastion</b>, <b>Ally Lifelink</b>, or <b>Porcelain Phalanx [M]</b> to protect low-HP partners.',
                'Cycle <b>Squad Formations [M]</b> at turn start: ⚔️ Vanguard Blitz (burst), 🛡 Porcelain Phalanx (intercept), ⚡ Arcane Tempo (cycle).',
                'Pair any 2 matching Pantheon Summons inside the Duel Altar to unleash <b>4 Secret Tier-9 Dual-Summon Resonances</b>.',
                'Equip custom branches in <b>Companion Skill Trees</b> (`[K] Hub → Companion Trees`) to reshape every ally’s role!'
            ]
        },
        {
            id: 'economy', icon: '⚗️', title: 'Forge & Market',
            headline: 'Rune Socketing, Weapon Evolution & Monty’s Shady Math',
            bullets: [
                '<b>Campfire Rune Forge:</b> Socket 1 of 6 Elemental Runes onto your highest-play-rate card (e.g., <b>🔥 Ember</b> on multi-hit attacks).',
                '<b>Weapon Evolution:</b> Land Combos, Parries, Poise Breaks & Kills to evolve your weapon <b>Mk I → Mk II (6 pts) → ✦ ASCENDED (14 pts)</b>.',
                '<b>Monty’s Black Market:</b> Duplicate an already Etched `+` & Runed card for <b>55 ATP</b> — the clone keeps BOTH upgrades!',
                '<b>Cursed Relic Fusion:</b> Combine two mismatched Run Charms into 1 Mythic Hybrid Relic once your defense can absorb the curse.'
            ]
        },
        {
            id: 'endgame', icon: '👑', title: 'Floor IV & Asc X',
            headline: 'Surviving Abyssal Septic Catacombs & Ascension X',
            bullets: [
                'Unlock <b>Floor IV (Emperor Clog — 3 Phases)</b> by collecting 3 Throne Keys or defeating Mega Cat at <b>S / S+ Efficiency</b>.',
                'Pro Hard & Ascension V+ require <b>90–95% card efficiency</b>: check the <b>Threat Forecast Pill</b> before spending your last 1⚡.',
                'Before entering a Phase II transition, hold 1 Block/Cleanse or a Poise-break card — bosses enrage immediately upon transforming.',
                'Practice tight Turn-1 lethal loops risk-free inside the <b>🥊 999 HP Sparring Arena</b> anytime from `[K] Hub`!'
            ]
        }
    ];

    const QUIZZES = [
        {
            id: 'q_stagger',
            prompt: 'Boss is charging a 22-DMG attack with 1 Poise Shield left (weak to Heavy 2⚡). You have 2⚡ and a 12-Block card OR a 2⚡ Poise Cleaver. Best play?',
            choices: [
                'Play the 12-Block card and eat 10 HP damage.',
                'Play 2⚡ Poise Cleaver to STAGGER the Boss, cancelling all 22 DMG + gaining +35% DMG!'
            ],
            answer: 1,
            explain: 'Breaking the last Poise Shield cancels the entire 22-DMG attack AND opens a +35% vulnerability window — strictly beating partial Block!'
        },
        {
            id: 'q_zen',
            prompt: 'You sit at Bristol 3.8 (Sacred Log · Zen Form) with 2 cards played this turn. Why play a 3rd card before hitting End Turn?',
            choices: [
                'Zen Form triggers a free Paw-Slam bonus strike on your 3rd card!',
                'No benefit — save the card in hand.'
            ],
            answer: 0,
            explain: 'Sacred Log (3–4) rewards 3-card turns with a free Paw-Slam and grants +1 extra card draw each turn.'
        },
        {
            id: 'q_clone',
            prompt: 'You have 60 ATP at Monty’s Black Market and an Etched Poise Cleaver+ socketed with a 🔥 Ember Rune. Why is the 55 ATP Duplicator insane here?',
            choices: [
                'It creates a fresh un-upgraded copy to dilute your deck.',
                'The Forbidden Duplicator preserves BOTH the Etched (+) upgrade AND the Socketed Rune!'
            ],
            answer: 1,
            explain: 'Cloning a fully forged card gives you two Etched + Runed powerhouses for 55 ATP, turbocharging synergy cohesion.'
        },
        {
            id: 'q_venom',
            prompt: 'The enemy has 10 Poison and you just armed ☠️ Venom Detonation. What happens to their Poison stack when you play an Attack?',
            choices: [
                'It deals instant burst damage equal to Poison WITHOUT consuming the Poison stack!',
                'It removes all Poison stacks from the enemy.'
            ],
            answer: 0,
            explain: 'Venom Detonation preserves every Poison stack while bursting for bonus damage — letting you trigger it repeatedly!'
        },
        {
            id: 'q_phase2',
            prompt: 'A Boss is at 1 HP above their Phase II threshold, and you have 0 Energy and 0 Block left, plus one 0⚡ attack in hand. Should you push Phase II right now?',
            choices: [
                'Yes, always slam every 0-cost card immediately!',
                'Hold off! Wait until next turn with full Energy & Block before triggering Phase II transformation.'
            ],
            answer: 1,
            explain: 'Entering Phase II at 0 Energy & 0 Block hands the enraged Boss a free unblocked turn. Control the threshold!'
        }
    ];

    const FieldManual = {
        CHAPTERS,
        QUIZZES,
        _tab: 'stances',
        _feedback: {},
        stats: { opens: 0, answered: 0 },

        solvedIds() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            return Array.isArray(d.manualSolved) ? d.manualSolved : [];
        },

        answerQuiz(qid, choiceIdx) {
            const q = QUIZZES.find(x => x.id === qid);
            if (!q) return false;
            this.stats.answered++;
            const ok = Number(choiceIdx) === q.answer;
            let awardedXp = 0;
            if (ok && typeof Progression !== 'undefined') {
                const cur = Progression.read();
                const solved = Array.isArray(cur.manualSolved) ? [...new Set(cur.manualSolved)] : [];
                if (!solved.includes(qid)) {
                    solved.push(qid);
                    cur.manualSolved = solved;
                    cur.xp = (Number(cur.xp) || 0) + 15;
                    Progression.write(cur);
                    awardedXp = 15;
                    if (typeof MilestoneToast !== 'undefined') {
                        MilestoneToast.push('TACTICAL DRILL MASTERED!', `${solved.length}/${QUIZZES.length} Drills Cleared · +15 Veteran XP!`, '📘', '#72f0c8');
                    }
                }
            }
            this._feedback[qid] = {
                ok,
                text: ok
                    ? `✅ Optimal Play! ${q.explain}${awardedXp ? ' (+15 Veteran XP awarded!)' : ''}`
                    : `❌ Suboptimal — ${q.explain}`
            };
            SFX.play?.(ok ? 'loot' : 'click');
            this.openModal('quiz');
            return ok;
        },

        setTab(tab) {
            this._tab = tab;
            this.openModal(tab);
        },

        openModal(tab = this._tab || 'stances') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this._tab = tab;
            this.stats.opens++;
            const solved = this.solvedIds();

            const nav = [
                ...CHAPTERS.map(c => ({ id: c.id, lbl: `${c.icon} ${c.title}` })),
                { id: 'quiz', lbl: `🧠 Tactical Drills (${solved.length}/${QUIZZES.length})` }
            ].map(t => `<button type="button" class="fm-tab${tab === t.id ? ' is-on' : ''}" onclick="FieldManual.setTab('${t.id}')">${t.lbl}</button>`).join('');

            let bodyHtml = '';
            if (tab === 'quiz') {
                bodyHtml = `<div class="fm-quizzes">` + QUIZZES.map((q, idx) => {
                    const isDone = solved.includes(q.id);
                    const fb = this._feedback[q.id];
                    return `<article class="fm-qcard${isDone ? ' is-solved' : ''}">` +
                        `<div class="fm-qhead"><strong>Drill #${idx + 1}</strong><span>${isDone ? '✅ MASTERED (+15 XP)' : '🎯 +15 Veteran XP'}</span></div>` +
                        `<p class="fm-qprompt">${q.prompt}</p>` +
                        `<div class="fm-qopts">${q.choices.map((ch, ci) =>
                            `<button type="button" class="fm-qbtn" onclick="FieldManual.answerQuiz('${q.id}', ${ci})">${ci === 0 ? 'A' : 'B'}. ${ch}</button>`
                        ).join('')}</div>` +
                        (fb ? `<p class="fm-qfb ${fb.ok ? 'is-ok' : 'is-bad'}">${fb.text}</p>` : '') +
                        `</article>`;
                }).join('') + `</div>`;
            } else {
                const ch = CHAPTERS.find(c => c.id === tab) || CHAPTERS[0];
                bodyHtml = `<div class="fm-chapter"><h3>${ch.icon} ${ch.headline}</h3>` +
                    `<ul class="fm-bullets">${ch.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` +
                    `<div class="fm-cta"><button type="button" class="fm-jump" onclick="FieldManual.setTab('quiz')">🧠 Test Your Mastery in Tactical Drills (${solved.length}/${QUIZZES.length}) →</button></div>` +
                    `</div>`;
            }

            G.popShow('📘 Veteran Tactical Field Manual & Pro-Tip Academy',
                `<section class="fm-modal"><div class="fm-tabs">${nav}</div>${bodyHtml}</section>`,
                null, 'Close Manual');
            SFX.play?.('click');
            return true;
        }
    };

    window.FieldManual = FieldManual;
})();
