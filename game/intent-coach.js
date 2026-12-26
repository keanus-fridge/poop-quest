// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXV — ACT IV)
// LIVE ENEMY TELEGRAPH COUNTERPLAY COACH & THREAT FORECAST BAR
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const IntentCoach = {
        stats: { updates: 0, opens: 0 },

        assess(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || !state.enemy || state.enemy.hp <= 0) return null;
            const foe = state.enemy;
            const staggered = typeof BreakGauge !== 'undefined' && BreakGauge.isStaggered(foe);
            let incoming = 0;
            try {
                const mv = typeof G !== 'undefined' && typeof G.nextEnemyMove === 'function' ? G.nextEnemyMove() : null;
                const strike = mv && typeof G.enemyStrike === 'function' ? G.enemyStrike(mv) : null;
                if (strike && !staggered) {
                    incoming = (Number(strike.dmg) || 0) * (Number(strike.hits) || 1);
                }
            } catch (_) {}

            const blk = Number(state.block) || 0;
            const leak = staggered ? 0 : Math.max(0, incoming - blk);
            const isPhaseTwoEligible = !foe.phaseTwo && (foe.isBoss || foe.isElite || foe.rival || foe.name === 'Goldie the Unflushable' || foe.name === 'The Hush');
            const p2Threshold = foe.isBoss ? Math.floor(foe.maxHp * 0.6) : Math.floor(foe.maxHp * 0.5);
            const dmgToP2 = isPhaseTwoEligible ? Math.max(0, foe.hp - p2Threshold) : null;
            const weaks = Array.isArray(foe._weaknesses) ? foe._weaknesses.slice() : [];
            const poise = Number(foe._poise) || 0;

            let tone = 'safe', badge = '🛡 GUARDED';
            if (staggered) { tone = 'stagger'; badge = '💥 STAGGERED · SAFE TO NUKE!'; }
            else if (incoming === 0) { tone = 'safe'; badge = '✨ NO DIRECT HIT · SETUP TURN'; }
            else if (leak === 0) { tone = 'parry'; badge = `🛡 FULL PARRY READY (${blk}/${incoming})`; }
            else { tone = 'danger'; badge = `⚠️ LEAK −${leak} HP · NEED +${leak} BLK`; }

            return { incoming, blk, leak, staggered, dmgToP2, weaks, poise, tone, badge, enemyName: foe.name };
        },

        syncHud(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || state.screen !== 'fight') return false;
            const info = this.assess(state);
            const top = document.querySelector('#s-fight .f-top') || document.querySelector('#s-fight .f-arena');
            if (!top || !info) return false;

            let pill = document.getElementById('ic-threat-pill');
            if (!pill) {
                pill = document.createElement('button');
                pill.type = 'button';
                pill.id = 'ic-threat-pill';
                pill.className = 'ic-threat-pill';
                pill.onclick = () => this.openModal(S);
                top.append(pill);
            }
            pill.dataset.tone = info.tone;
            pill.textContent = info.badge;
            pill.title = `${info.enemyName} Threat Analysis — Click for live Counterplay Cheat-Sheet!`;
            this.stats.updates++;
            return true;
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const info = this.assess(state);
            if (!info) return false;
            this.stats.opens++;

            const tips = [];
            if (info.staggered) tips.push('💥 Enemy is STAGGERED! All hits deal +35% bonus damage and their next turn is skipped — dump every Attack & Ultimate now!');
            else if (info.leak > 0) tips.push(`⚠️ You are leaking ${info.leak} HP! Play a Block card, trigger Squad Intercept, swap to Porcelain Phalanx [M], or pop a 0-Energy Porcelain Aegis Flask [E]!`);
            else if (info.incoming > 0) tips.push('🛡 Perfect Parry armed! Zero incoming damage will trigger Riposte + Weapon Mastery + Bramble/Tank Parry passives!');
            else tips.push('✨ Enemy is buffing or guarding — great window to arm Setup Combos, shave Poise, or build Momentum!');

            if (info.poise > 0 && info.weaks.length) {
                tips.push(`🎯 Poise Shield: ${info.poise} pips left. Hit Weaknesses (${info.weaks.map(w => w.toUpperCase()).join(' / ')}) or fire a Setup Combo to STAGGER!`);
            }
            if (info.dmgToP2 !== null && info.dmgToP2 > 0) {
                tips.push(`⚡ Phase II Awakening triggers in ${info.dmgToP2} HP! Hold Block or a Poise Break before crossing the threshold!`);
            }

            G.popShow(`🎯 Tactical Counterplay Coach · ${info.enemyName}`,
                `<section class="ic-modal">` +
                `<div class="ic-banner" data-tone="${info.tone}"><strong>${info.badge}</strong><span>Incoming: ${info.incoming} DMG · Current Block: ${info.blk} · Poise: ${info.poise}</span></div>` +
                `<ul class="ic-tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>` +
                `</section>`, null, 'Back to Fight');
            SFX.play?.('click');
            return true;
        }
    };

    window.IntentCoach = IntentCoach;
})();
