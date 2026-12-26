// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXX — 170!)
// ⏱️ BOSS PHASE-TRANSITION THRESHOLD & BURST-WINDOW TIMER
// Plan exact Safe-Park vs Phase-Trigger vs Overkill damage windows!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FALLBACK_BOSSES = Object.freeze([
        { name: 'Pipe Rat Baron', maxHp: 110, phases: 2, poise: 3, note: 'Phase II at 50% HP' },
        { name: 'Sludge Toad', maxHp: 125, phases: 2, poise: 3, note: 'Phase II at 50% HP' },
        { name: 'Soap Wraith', maxHp: 132, phases: 2, poise: 3, note: 'Phase II at 50% HP' },
        { name: 'Clog Golem', maxHp: 148, phases: 2, poise: 4, note: 'Phase II at 50% HP' },
        { name: 'Lint Admiral', maxHp: 155, phases: 2, poise: 4, note: 'Phase II at 50% HP' },
        { name: 'Bath Admiral', maxHp: 164, phases: 2, poise: 4, note: 'Phase II at 50% HP' },
        { name: 'Mousse Duchess', maxHp: 170, phases: 2, poise: 4, note: 'Phase II at 50% HP' },
        { name: 'Trickster Imp', maxHp: 178, phases: 2, poise: 4, note: 'Phase II at 50% HP' },
        { name: 'Cramp Warlord', maxHp: 186, phases: 2, poise: 4, note: 'Phase II at 50% HP' },
        { name: 'Tummy Colossus', maxHp: 196, phases: 2, poise: 5, note: 'Phase II at 50% HP' },
        { name: 'Drain Kraken', maxHp: 210, phases: 2, poise: 5, note: 'Phase II at 50% HP' },
        { name: 'Undrainable Koi', maxHp: 222, phases: 2, poise: 5, note: 'Phase II at 50% HP' },
        { name: 'Cat Ninja', maxHp: 235, phases: 2, poise: 5, note: 'Phase II at 50% HP' },
        { name: 'Porcelain Seraph', maxHp: 252, phases: 2, poise: 5, note: 'Phase II at 50% HP' },
        { name: 'Mega Cat Sovereign', maxHp: 278, phases: 2, poise: 6, note: 'Phase II at 50% HP' },
        { name: 'Emperor Clog', maxHp: 310, phases: 3, poise: 6, note: '3-Phase Final Sovereign · Transitions at 66% & 33% HP!' }
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        bossIdx: 15,
        curHpPct: 72,
        plannedDmg: 45
    };

    const BossPhaseTimer = {
        cfg,
        FALLBACK_BOSSES,
        stats: { opens: 0, checks: 0 },

        roster() {
            const live = (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function')
                ? BossTheater.roster()
                : [];
            if (Array.isArray(live) && live.length) {
                return live.map((b, idx) => {
                    const name = b?.name || FALLBACK_BOSSES[idx]?.name || `Boss ${idx + 1}`;
                    const isEmp = /Emperor Clog/i.test(name);
                    return {
                        name,
                        maxHp: Number(b?.maxHp || b?.hp || FALLBACK_BOSSES[idx]?.maxHp || (isEmp ? 310 : 180)),
                        phases: isEmp ? 3 : (Number(b?.phases) || 2),
                        poise: Number(b?.poise || FALLBACK_BOSSES[idx]?.poise || 4),
                        note: b?.note || (isEmp ? '3-Phase Final Sovereign · Transitions at 66% & 33% HP!' : 'Two-Phase Boss · Transforms at 50% HP!')
                    };
                });
            }
            return FALLBACK_BOSSES.slice();
        },

        compute(override) {
            this.stats.checks++;
            const s = { ...cfg, ...(override || {}) };
            const list = this.roster();
            const idx = Math.max(0, Math.min(list.length - 1, Number(s.bossIdx) || 0));
            const boss = list[idx] || FALLBACK_BOSSES[15];
            const maxHp = Number(boss.maxHp || boss.hp || 310);
            const phases = /Emperor Clog/i.test(boss.name) ? 3 : (Number(boss.phases) || 2);
            const curHpPct = Math.max(5, Math.min(100, Math.round(Number(s.curHpPct) || 72)));
            const plannedDmg = Math.max(0, Math.min(180, Math.round(Number(s.plannedDmg) || 0)));

            const curHp = Math.round((maxHp * curHpPct) / 100);
            const afterHp = Math.max(0, curHp - plannedDmg);
            const afterPct = Math.round((afterHp / maxHp) * 100);
            const thresholds = phases === 3 ? [66, 33] : [50];
            const nextThreshold = thresholds.find(t => curHpPct > t) ?? null;
            const crossed = thresholds.filter(t => curHpPct > t && afterPct <= t);

            let status = 'SAFE_PARK';
            let advice = nextThreshold !== null
                ? `Safe hold! Boss stays above the ${nextThreshold}% shift line (${afterHp - Math.ceil((maxHp * nextThreshold) / 100)} HP buffer). Stack Block/Buffs before bursting.`
                : `Final phase active! No more phase gates remain — push steady damage to close out.`;

            if (afterHp === 0) {
                status = 'OVERKILL';
                advice = `Clean lethal window! ${plannedDmg} DMG eliminates ${boss.name} outright before another turn cycle.`;
            } else if (crossed.length) {
                status = 'TRIGGERS_SHIFT';
                advice = `Phase shift warning! Crosses ${crossed.map(t => `${t}%`).join(' & ')} HP — expect enrage telegraph, armor reset & minion/status spike next turn.`;
            }

            return {
                bossIdx: idx,
                bossName: boss.name,
                maxHp,
                phases,
                poise: boss.poise,
                note: boss.note,
                curHp,
                curHpPct,
                plannedDmg,
                afterHp,
                afterPct,
                thresholds,
                nextThreshold,
                crossed,
                status,
                advice
            };
        },

        setField(k, v) {
            if (!(k in cfg)) return false;
            cfg[k] = Number(v);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.roster();
            const r = this.compute();

            const opts = list.map((b, i) =>
                `<option value="${i}" ${i === r.bossIdx ? 'selected' : ''}>${i + 1}. ${esc(b.name)} (${b.maxHp} HP · ${b.phases}P)</option>`
            ).join('');

            const ticks = r.thresholds.map(t =>
                `<div class="bpt-tick" style="left:${t}%"><span>${t}%</span></div>`
            ).join('');

            const badgeLabel = r.status === 'OVERKILL' ? '☠️ OVERKILL' : r.status === 'TRIGGERS_SHIFT' ? '⚠️ TRIGGERS SHIFT' : '🟢 SAFE PARK';
            const badgeCls = r.status === 'OVERKILL' ? 'is-overkill' : r.status === 'TRIGGERS_SHIFT' ? 'is-shift' : 'is-safe';
            const dmgLeft = r.afterPct;
            const dmgWidth = Math.max(0, r.curHpPct - r.afterPct);

            const html = `<div class="bpt-shell">` +
                `<div class="bpt-controls">` +
                `<label class="bpt-field bpt-wide"><span>Target Boss (16 Roster)</span>` +
                `<select class="bpt-select" onchange="BossPhaseTimer.setField('bossIdx', this.value)">${opts}</select>` +
                `</label>` +
                `<label class="bpt-field"><span>Current Boss HP: <b>${r.curHpPct}% (${r.curHp}/${r.maxHp})</b></span>` +
                `<input type="range" min="5" max="100" step="1" value="${r.curHpPct}" oninput="BossPhaseTimer.setField('curHpPct', this.value)">` +
                `</label>` +
                `<label class="bpt-field"><span>Planned Turn Burst: <b>${r.plannedDmg} DMG</b></span>` +
                `<input type="range" min="0" max="180" step="1" value="${r.plannedDmg}" oninput="BossPhaseTimer.setField('plannedDmg', this.value)">` +
                `</label>` +
                `</div>` +
                `<div class="bpt-stage">` +
                `<div class="bpt-stage-head">` +
                `<strong>${esc(r.bossName)} · ${r.phases}-Phase (${r.thresholds.map(t => `${t}%`).join(' / ')} Gates)</strong>` +
                `<span class="bpt-badge ${badgeCls}">${badgeLabel}</span>` +
                `</div>` +
                `<div class="bpt-hpbar">` +
                `<div class="bpt-hp-after" style="width:${r.afterPct}%"></div>` +
                `<div class="bpt-hp-dmg" style="left:${dmgLeft}%;width:${dmgWidth}%"></div>` +
                `${ticks}` +
                `</div>` +
                `<div class="bpt-stats">` +
                `<span>HP Now: <b>${r.curHp}</b> (${r.curHpPct}%)</span>` +
                `<span>After Burst: <b>${r.afterHp}</b> (${r.afterPct}%)</span>` +
                `<span>Poise Guard: <b>${r.poise}</b></span>` +
                `<span>Crossed Gate: <b>${r.crossed.length ? r.crossed.map(t => `${t}%`).join(', ') : 'None'}</b></span>` +
                `</div>` +
                `<p class="bpt-advice">${esc(r.advice)}</p>` +
                `<div class="bpt-actions">` +
                `<button type="button" class="bpt-btn" onclick="BossTheater?.sparBoss?.(${r.bossIdx})">🏟️ Rehearse This Boss Now</button>` +
                `<button type="button" class="bpt-btn is-alt" onclick="BossPhaseTimer.setField('curHpPct', 72);BossPhaseTimer.setField('plannedDmg', 45)">↺ Reset Window</button>` +
                `</div>` +
                `</div>` +
                `</div>`;

            G.popShow('⏱️ Boss Phase-Transition Threshold & Burst-Window Timer (Wave 170!)', html, null, 'Close Phase Timer');
            return true;
        }
    };

    window.BossPhaseTimer = BossPhaseTimer;
})();
