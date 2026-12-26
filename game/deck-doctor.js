// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXVIII — ACT VII)
// DR. PORCELAIN'S LIVE DECK DOCTOR & PRO HARD READINESS DIAGNOSIS
// Grades deck S+..D, ranks Upgrade & Purge priorities + 35 ATP Live Purge
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PURGE_COST = 35;

    const DeckDoctor = {
        PURGE_COST,
        stats: { opens: 0, purges: 0 },

        diagnose(state = (typeof S !== 'undefined' ? S : null)) {
            const all = typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.allCards(state) : [];
            const a = typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.analyze(state) : { count: 0, avgCost: '0.00', types: { block: 0 }, arch: { poise: 0 } };
            const g = typeof SynergyWeb !== 'undefined' ? SynergyWeb.buildGraph(state) : { cohesion: 0, orphans: [] };

            const count = Math.max(1, a.count);
            const blockPct = Math.round((a.types.block / count) * 100);
            const avgCost = Number(a.avgCost) || 0;
            const poiseCnt = Number(a.arch?.poise) || 0;
            const cohesion = Number(g.cohesion) || 0;

            const pillars = [
                { id: 'block',    icon: '🛡', name: 'Block Floor',    val: `${blockPct}%`,   ok: blockPct >= 26, tip: 'Target ≥26% Block cards to survive Pro Hard multi-hits.' },
                { id: 'curve',    icon: '⚡', name: 'Mana Curve',     val: `${avgCost.toFixed(2)}⚡`, ok: avgCost > 0 && avgCost <= 1.38, tip: 'Keep Avg Cost ≤1.38⚡ to prevent bricked 3⚡ hands.' },
                { id: 'poise',    icon: '💥', name: 'Poise Breakers', val: `${poiseCnt} cards`, ok: poiseCnt >= 2, tip: 'Carry ≥2 Heavy/Break cards to force +35% Boss Staggers.' },
                { id: 'cohesion', icon: '🕸️', name: 'Synergy Score',  val: `${cohesion}%`,   ok: cohesion >= 65, tip: 'Aim for ≥65% Synergy Cohesion via Bridge cards & Runes.' },
                { id: 'size',     icon: '✂️', name: 'Deck Lean-ness', val: `${a.count} cards`, ok: a.count >= 10 && a.count <= 18, tip: '10–18 cards cycles your Win-Con & Etched (+) cards fastest.' }
            ];

            const passed = pillars.filter(p => p.ok).length;
            const score = Math.min(100, Math.round(passed * 17 + Math.min(15, cohesion * 0.15)));
            const grade = score >= 96 ? 'S+' : score >= 88 ? 'S' : score >= 76 ? 'A' : score >= 62 ? 'B' : score >= 48 ? 'C' : 'D';

            // Rank Top 3 Upgrade Priorities (un-upgraded cards with high cost/synergy)
            const upgradePicks = all
                .filter(inst => !inst.upgraded && CARDS[inst.cid])
                .map(inst => {
                    const c = CARDS[inst.cid];
                    const tags = typeof SynergyWeb !== 'undefined' ? SynergyWeb.tagsFor(inst).length : 1;
                    const prio = tags * 3 + (Number(c.cost) >= 2 ? 3 : 1) + (inst.rune ? 4 : 0) + (c.partyOnly ? 3 : 0);
                    return { id: inst.id, cid: inst.cid, name: c.name, prio, reason: inst.rune ? 'Already Runed — massive + multiplier!' : (tags >= 2 ? 'Multi-synergy bridge card' : 'High base scaling') };
                })
                .sort((x, y) => y.prio - x.prio)
                .filter((v, i, arr) => arr.findIndex(o => o.cid === v.cid) === i)
                .slice(0, 3);

            // Rank Top 3 Purge Candidates (orphans, basic_punch, or un-runed duplicates)
            const purgePicks = all
                .filter(inst => CARDS[inst.cid])
                .map(inst => {
                    const c = CARDS[inst.cid];
                    const tags = typeof SynergyWeb !== 'undefined' ? SynergyWeb.tagsFor(inst).length : 1;
                    const isBasic = inst.cid === 'basic_punch' || inst.cid === 'slap';
                    const bloat = (tags === 0 ? 10 : 0) + (isBasic ? 8 : 0) + (!inst.upgraded && !inst.rune ? 3 : -6);
                    return { id: inst.id, cid: inst.cid, name: c.name + (inst.upgraded ? '+' : ''), bloat, reason: tags === 0 ? 'Orphan card (0 synergy links)' : (isBasic ? 'Low-value starter filler' : 'Lowest synergy overlap') };
                })
                .sort((x, y) => y.bloat - x.bloat)
                .filter((v, i, arr) => arr.findIndex(o => o.cid === v.cid) === i)
                .slice(0, 3);

            const bosses = [
                { name: 'Goldie (Koi Palace)', ok: passed >= 3, note: passed >= 3 ? 'Ready ✅' : 'Draft Block/Burst ⚠️' },
                { name: 'Mega Cat Phase II',   ok: passed >= 4 && blockPct >= 25, note: (passed >= 4 && blockPct >= 25) ? 'Strong Odds ✅' : 'Need Block + Poise ⚠️' },
                { name: 'Emperor Clog (F-IV)', ok: passed === 5 && cohesion >= 75, note: (passed === 5 && cohesion >= 75) ? 'True Sovereign Ready 👑' : 'Forge Runes & Trim ⚠️' }
            ];

            return { count: a.count, score, grade, passed, pillars, upgradePicks, purgePicks, bosses };
        },

        purgeCard(instId, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || !Array.isArray(state.deck)) return { ok: false, msg: 'No active deck to purge.' };
            const total = (state.deck?.length || 0) + (state.hand?.length || 0) + (state.discard?.length || 0);
            if (total <= 8) return { ok: false, msg: 'Deck must stay at 8+ cards!' };
            if ((state.atp || 0) < PURGE_COST) return { ok: false, msg: `Need ${PURGE_COST} ATP for Dr. Porcelain’s Purge!` };
            const idx = state.deck.findIndex(c => c.id === instId);
            if (idx < 0) return { ok: false, msg: 'Card must be in your main deck (out of combat) to purge.' };
            const [removed] = state.deck.splice(idx, 1);
            state.atp -= PURGE_COST;
            this.stats.purges++;
            const name = CARDS[removed.cid]?.name || removed.cid;
            SFX.play?.('loot');
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('DECK PURGED · +CONSISTENCY', `Dr. Porcelain removed ${name} (−${PURGE_COST} ATP)!`, '✂️', '#72f0c8');
            }
            this.openModal(state, `✂️ Purged ${name} for ${PURGE_COST} ATP!`);
            return { ok: true, removed, msg: `Purged ${name}` };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null), notice = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const d = this.diagnose(state);
            const atp = Number(state?.atp) || 0;
            const canPurge = !!(state && state.screen !== 'fight' && d.count > 8 && atp >= PURGE_COST);

            const pillHtml = d.pillars.map(p =>
                `<div class="dd-pil${p.ok ? ' is-ok' : ' is-warn'}">` +
                `<strong>${p.icon} ${p.name}</strong><span>${p.val} ${p.ok ? '✅' : '⚠️'}</span><small>${p.tip}</small></div>`
            ).join('');

            const upHtml = d.upgradePicks.length
                ? d.upgradePicks.map(u => `<li><b>${u.name}</b> — ${u.reason}</li>`).join('')
                : `<li>All core deck cards are already Etched (+)!</li>`;

            const purgeHtml = d.purgePicks.length
                ? d.purgePicks.map(p =>
                    `<li><span><b>${p.name}</b> — ${p.reason}</span>` +
                    (canPurge ? `<button type="button" class="dd-pbtn" onclick="DeckDoctor.purgeCard('${p.id}')">✂️ Purge (${PURGE_COST} ATP)</button>` : '') +
                    `</li>`
                ).join('')
                : `<li>Lean deck — nothing to purge!</li>`;

            const bossHtml = d.bosses.map(b =>
                `<span class="dd-boss${b.ok ? ' is-ok' : ''}"><b>${b.name}</b>${b.note}</span>`
            ).join('');

            G.popShow('🩺 Dr. Porcelain’s Deck Doctor & Pro Hard Diagnosis',
                `<section class="dd-modal">` +
                `<div class="dd-hero"><div class="dd-grade">${d.grade}</div><div class="dd-hcopy">` +
                `<strong>Readiness Score: ${d.score}/100 (${d.passed}/5 Pillars Passed)</strong>` +
                `<small>${notice || `Active Deck: ${d.count} cards · Banked ATP: ${atp} · Out-of-combat Purge costs ${PURGE_COST} ATP.`}</small>` +
                `</div></div>` +
                `<div class="dd-pillars">${pillHtml}</div>` +
                `<div class="dd-cols">` +
                `<div class="dd-box"><h4>⚒️ Top Campfire Upgrade Priorities</h4><ul>${upHtml}</ul></div>` +
                `<div class="dd-box"><h4>✂️ Top Purge Candidates</h4><ul>${purgeHtml}</ul></div>` +
                `</div>` +
                `<div class="dd-bosses">${bossHtml}</div>` +
                `</section>`, null, 'Close Doctor');
            SFX.play?.('click');
            return true;
        }
    };

    window.DeckDoctor = DeckDoctor;
})();
