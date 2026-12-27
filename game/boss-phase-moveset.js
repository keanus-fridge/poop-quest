// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXC — 190!)
// 🔥 BOSS PHASE I → II → III MOVESET & ENRAGE DIFF VIEWER
// Side-by-side phase gates, Poise resets, signature moves & counterplay!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = { bossIdx: 15 };

    const BossPhaseMoveset = {
        cfg,
        stats: { opens: 0, views: 0 },

        roster() {
            if (typeof BossPhaseTimer !== 'undefined' && typeof BossPhaseTimer.roster === 'function') {
                return BossPhaseTimer.roster();
            }
            if (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function') {
                const live = BossTheater.roster();
                if (Array.isArray(live) && live.length) {
                    return live.map((b, i) => ({
                        name: b?.name || `Boss ${i + 1}`,
                        maxHp: Number(b?.maxHp || b?.hp || (i === 15 ? 310 : 180)),
                        phases: /Emperor Clog/i.test(b?.name || '') ? 3 : 2,
                        poise: Number(b?.poise || 4)
                    }));
                }
            }
            return [{ name: 'Emperor Clog', maxHp: 310, phases: 3, poise: 6 }];
        },

        inspect(idx = cfg.bossIdx) {
            this.stats.views++;
            const list = this.roster();
            const safeIdx = Math.max(0, Math.min(list.length - 1, Number(idx) || 0));
            const boss = list[safeIdx] || { name: 'Emperor Clog', maxHp: 310, phases: 3, poise: 6 };
            const isThree = /Emperor Clog/i.test(boss.name) || boss.phases === 3;
            const basePoise = Number(boss.poise || 4);

            const phases = [
                {
                    num: 'Phase I',
                    gate: isThree ? '100% → 66% HP' : '100% → 50% HP',
                    poise: `${basePoise} Poise`,
                    atk: 'Baseline (1.00×)',
                    move: 'Opening Armor + Telegraphed Opener',
                    tip: 'Stack Block/Buffs and park cleanly above the shift gate before bursting.'
                },
                {
                    num: 'Phase II',
                    gate: isThree ? '≤66% → 33% HP' : '≤50% → 0% HP',
                    poise: `${Math.min(6, basePoise + 1)} Poise (Reset!)`,
                    atk: '+25% Enrage Escalation',
                    move: 'Metamorphosis Volley + Ally Target Snipe',
                    tip: 'Trigger +2 Squad Intercept on targeted allies & apply Weak to cut multi-hits.'
                }
            ];

            if (isThree) {
                phases.push({
                    num: 'Phase III',
                    gate: '≤33% → 0% HP',
                    poise: '6 Poise (Full Restore!)',
                    atk: '+50% Sovereign Fury',
                    move: 'Block-Strip + Abyssal Enrage Finisher',
                    tip: 'Save QTE Overdrive / Limit Break to shatter Poise and execute inside 2 turns.'
                });
            }

            return {
                bossIdx: safeIdx,
                bossName: boss.name,
                maxHp: Number(boss.maxHp || 310),
                phaseCount: phases.length,
                poise: basePoise,
                phases
            };
        },

        setBoss(idx) {
            cfg.bossIdx = Number(idx);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.roster();
            const r = this.inspect();

            const opts = list.map((b, i) =>
                `<option value="${i}" ${i === r.bossIdx ? 'selected' : ''}>${i + 1}. ${esc(b.name)} (${b.maxHp} HP · ${b.phases}P)</option>`
            ).join('');

            const cardsHtml = r.phases.map((p, i) =>
                `<div class="bpm-phase is-p${i + 1}">` +
                `<div class="bpm-p-head"><strong>${esc(p.num)}</strong><span>${esc(p.gate)}</span></div>` +
                `<div class="bpm-stats"><span>🛡️ ${esc(p.poise)}</span><span>⚔️ ${esc(p.atk)}</span></div>` +
                `<div class="bpm-move"><b>Signature:</b> ${esc(p.move)}</div>` +
                `<div class="bpm-tip"><b>Counter:</b> ${esc(p.tip)}</div>` +
                `</div>`
            ).join('');

            const gridCls = r.phaseCount === 3 ? 'is-3' : 'is-2';
            const html = `<div class="bpm-shell">` +
                `<div class="bpm-bar">` +
                `<select class="bpm-select" onchange="BossPhaseMoveset.setBoss(this.value)">${opts}</select>` +
                `<button type="button" class="bpm-btn" onclick="BossTheater?.sparBoss?.(${r.bossIdx})">🏟️ Rehearse This Boss</button>` +
                `<button type="button" class="bpm-btn is-alt" onclick="BossPhaseTimer?.openModal?.()">⏱️ Phase-Shift Timer</button>` +
                `</div>` +
                `<div class="bpm-grid ${gridCls}">${cardsHtml}</div>` +
                `</div>`;

            G.popShow('🔥 Boss Phase I → II → III Moveset & Enrage Diff (Wave 190!)', html, null, 'Close Phase Diff');
            return true;
        }
    };

    window.BossPhaseMoveset = BossPhaseMoveset;
})();
