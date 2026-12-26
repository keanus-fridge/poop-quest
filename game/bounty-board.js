// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LVII — ACT II)
// MONTY'S IN-RUN SIDE QUESTS & BOUNTY CONTRACTS (1 ACTIVE CONTRACT/FLOOR!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CONTRACTS = Object.freeze([
        {
            id: 'parry_master', icon: '🛡', name: 'Iron Wall Contract', event: 'parry', goal: 2,
            desc: 'Land 2 Perfect Parries in combat.', rewardLabel: '+65 ATP & +1🛡 Aegis Flask',
            payout(st) {
                st.atp = (st.atp || 0) + 65;
                if (typeof PartySurvival !== 'undefined') { PartySurvival.ensure(st); st.supplies.aegis = (st.supplies.aegis || 0) + 1; }
            }
        },
        {
            id: 'poise_crusher', icon: '💥', name: 'Stagger Hunter', event: 'stagger', goal: 2,
            desc: 'Break Enemy Poise 2 times.', rewardLabel: '+70 ATP & +2 Weapon Mastery',
            payout(st) {
                st.atp = (st.atp || 0) + 70;
                if (typeof WeaponEvolution !== 'undefined') WeaponEvolution.gainMastery(2, 'Bounty', st);
            }
        },
        {
            id: 'combo_artist', icon: '🔥', name: 'Combo Maestro', event: 'combo', goal: 3,
            desc: 'Trigger 3 Setup → Finisher Combos.', rewardLabel: '+60 ATP & +1⚡ Espresso Shot',
            payout(st) {
                st.atp = (st.atp || 0) + 60;
                if (typeof PartySurvival !== 'undefined') { PartySurvival.ensure(st); st.supplies.espresso = (st.supplies.espresso || 0) + 1; }
            }
        },
        {
            id: 'flawless_duel', icon: '💎', name: 'Untouchable Contract', event: 'flawless', goal: 1,
            desc: 'Win any battle taking 0 Hero HP damage.', rewardLabel: '+85 ATP & +1🧪 Gut Potion',
            payout(st) {
                st.atp = (st.atp || 0) + 85;
                if (typeof PartySurvival !== 'undefined') { PartySurvival.ensure(st); st.supplies.potion = (st.supplies.potion || 0) + 1; }
            }
        },
        {
            id: 'assist_squad', icon: '🤝', name: 'Vanguard Synergy', event: 'assist', goal: 2,
            desc: 'Trigger 2 Dual-Ally Assist Chains.', rewardLabel: '+65 ATP & Heal Living Allies +5 HP',
            payout(st) {
                st.atp = (st.atp || 0) + 65;
                if (typeof PartySurvival !== 'undefined') {
                    PartySurvival.livingAllies(st).forEach(c => {
                        const v = PartySurvival.vital(c.id, st);
                        if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 5), st);
                    });
                }
            }
        },
        {
            id: 'swift_flush', icon: '⚡', name: 'Speed Flush Contract', event: 'swiftWin', goal: 1,
            desc: 'Defeat any enemy in 3 turns or fewer.', rewardLabel: '+75 ATP & +2 Weapon Mastery',
            payout(st) {
                st.atp = (st.atp || 0) + 75;
                if (typeof WeaponEvolution !== 'undefined') WeaponEvolution.gainMastery(2, 'Speed Bounty', st);
            }
        }
    ]);

    const BountyBoard = {
        CONTRACTS,
        stats: { accepted: 0, completed: 0 },

        active(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || !state._activeBounty) return null;
            const c = CONTRACTS.find(x => x.id === state._activeBounty.id);
            return c ? { ...c, progress: state._activeBounty.progress || 0, done: !!state._activeBounty.done } : null;
        },

        accept(id, state = (typeof S !== 'undefined' ? S : null)) {
            const c = CONTRACTS.find(x => x.id === id);
            if (!c || !state || state._spin) return false;
            if (!Array.isArray(state._completedBounties)) state._completedBounties = [];
            if (state._completedBounties.includes(id)) return false;
            state._activeBounty = { id, progress: 0, done: false };
            this.stats.accepted++;
            G.addLog?.(`🎯 BOUNTY ACCEPTED · ${c.name}: ${c.desc} (${c.rewardLabel})`, 'sys');
            SFX.play?.('click');
            this.syncMapButton(state);
            return true;
        },

        onEvent(eventName, amount = 1, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !state._activeBounty || state._activeBounty.done) return false;
            const c = CONTRACTS.find(x => x.id === state._activeBounty.id);
            if (!c || c.event !== eventName) return false;
            state._activeBounty.progress = Math.min(c.goal, (state._activeBounty.progress || 0) + amount);
            if (state._activeBounty.progress >= c.goal) {
                state._activeBounty.done = true;
                if (!Array.isArray(state._completedBounties)) state._completedBounties = [];
                if (!state._completedBounties.includes(c.id)) state._completedBounties.push(c.id);
                this.stats.completed++;
                c.payout(state);
                G.addLog?.(`🎯 BOUNTY CLAIMED · ${c.name.toUpperCase()}! Earned ${c.rewardLabel}!`, 'heal');
                G.spawnFloatingText?.('hero-box', `🎯 BOUNTY CLAIMED!`, 'ft-heal');
                if (typeof MilestoneToast !== 'undefined') MilestoneToast.push(`BOUNTY CLAIMED · ${c.name}!`, `Earned ${c.rewardLabel}`, '🎯', '#ffd466');
                SFX.play?.('loot');
                this.syncMapButton(state);
                return true;
            }
            this.syncMapButton(state);
            return false;
        },

        syncMapButton(state = (typeof S !== 'undefined' ? S : null), tools = null) {
            const bar = tools || document.getElementById('map-colosseum-btn')?.parentElement || document.getElementById('map-mystery-btn')?.parentElement || document.querySelector('#s-map .map-top-actions');
            if (!bar) return;
            let btn = document.getElementById('map-bounty-btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'map-bounty-btn';
                btn.className = 'map-bestiary';
                btn.onclick = () => this.openBoard();
                const colBtn = document.getElementById('map-colosseum-btn');
                if (colBtn) colBtn.after(btn); else bar.append(btn);
            }
            const act = this.active(state);
            btn.textContent = act
                ? (act.done ? '🎯 Bounty ✓' : `🎯 ${act.icon} ${act.progress}/${act.goal}`)
                : '🎯 Bounties';
            btn.title = act
                ? `Active Bounty — ${act.name}: ${act.desc} (${act.progress}/${act.goal}) → ${act.rewardLabel}`
                : 'Monty’s Bounty Board: Accept an optional In-Run Side Quest for ATP, Supplies & Weapon Mastery!';
        },

        openBoard(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function' || !state) return false;
            const act = this.active(state);
            const doneSet = new Set(state._completedBounties || []);
            const rows = CONTRACTS.map(c => {
                const isDone = doneSet.has(c.id);
                const isCur = act?.id === c.id && !act.done;
                return `<article class="bb-card${isDone ? ' is-done' : isCur ? ' is-cur' : ''}">` +
                    `<div class="bb-top"><strong>${c.icon} ${c.name}</strong><span>${isDone ? '✓ CLAIMED' : isCur ? `ACTIVE ${act.progress}/${c.goal}` : c.rewardLabel}</span></div>` +
                    `<small>${c.desc} · Reward: <b>${c.rewardLabel}</b></small>` +
                    `<button type="button" class="bb-btn" ${isDone || isCur ? 'disabled' : ''} onclick="BountyBoard.accept('${c.id}',S);BountyBoard.openBoard(S)">${isDone ? 'Completed' : isCur ? 'Tracking Live' : '🎯 Accept Contract'}</button>` +
                    `</article>`;
            }).join('');

            G.popShow('🎯 Monty’s In-Run Bounty Board (6 Side Quests)',
                `<section class="bb-modal"><p class="bb-sub">Pick 1 active Bounty Contract at a time. Complete it mid-combat for instant ATP, Supplies &amp; Mastery payouts!</p><div class="bb-grid">${rows}</div></section>`,
                null, 'Close Board');
            SFX.play?.('click');
            return true;
        }
    };

    window.BountyBoard = BountyBoard;
})();
