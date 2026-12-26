// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXV)
// 🎬 MULTI-TURN BOSS THREAT & BLOCK CADENCE TIMELINE
// Deterministic 5-Turn boss telegraph curve, min block & stance guide!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DIFFS = Object.freeze({
        normal: { label: 'Normal', mult: 1.0 },
        hard:   { label: 'Pro Hard', mult: 1.28 },
        asc10:  { label: 'Ascension X', mult: 1.55 }
    });

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = { bossIdx: 15, diff: 'hard' };

    const TurnOrderTimeline = {
        DIFFS,
        cfg,
        stats: { opens: 0, sims: 0 },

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

        simulate(override) {
            this.stats.sims++;
            const s = { ...cfg, ...(override || {}) };
            const list = this.roster();
            const idx = Math.max(0, Math.min(list.length - 1, Number(s.bossIdx) || 0));
            const boss = list[idx] || { name: 'Emperor Clog', maxHp: 310, phases: 3, poise: 6 };
            const diffKey = DIFFS[s.diff] ? s.diff : 'hard';
            const mult = DIFFS[diffKey].mult;
            const scale = 0.8 + (Number(boss.maxHp || 180) / 310) * 0.4;

            const templates = [
                { turn: 1, icon: '🛡️', telegraph: 'Opening Armor + Heavy Opener', baseDmg: 14, stance: '🛡️ Porcelain Phalanx', tip: 'Block first hit to trigger Weapon perk & avoid 3-card penalty.' },
                { turn: 2, icon: '⚔️', telegraph: 'Multi-Hit Volley (2× Strike)', baseDmg: 20, stance: '🛡️ Porcelain Phalanx + Parry', tip: 'Stack flat Block & shave Poise — Weak cuts BOTH hits!' },
                { turn: 3, icon: '🎯', telegraph: 'Ally Target Snipe + Debuff', baseDmg: 16, stance: '🛡️ Squad Intercept', tip: 'Play a Block card first for +2 Squad Intercept protecting your ally.' },
                { turn: 4, icon: '💥', telegraph: 'Block-Strip / Poise Guard', baseDmg: 18, stance: '⚔️ Vanguard Blitz', tip: 'Switch to Blitz and break the Poise shield to skip the enemy turn.' },
                { turn: 5, icon: '🔥', telegraph: 'Phase-Shift / Enrage Finisher', baseDmg: 26, stance: '⚡ Arcane Tempo', tip: 'Burn Limit/Overdrive to burst past or park cleanly before the gate.' }
            ];

            const turns = templates.map(t => {
                const dmg = Math.round(t.baseDmg * mult * scale);
                const minBlock = Math.max(6, dmg - 4);
                return { ...t, dmg, minBlock };
            });

            const total5TurnDmg = turns.reduce((a, t) => a + t.dmg, 0);
            const peakDmg = Math.max(...turns.map(t => t.dmg));
            const avgBlock = Math.round(turns.reduce((a, t) => a + t.minBlock, 0) / turns.length);

            return {
                bossIdx: idx,
                bossName: boss.name,
                phases: boss.phases || 2,
                poise: boss.poise || 4,
                diffKey,
                diffLabel: DIFFS[diffKey].label,
                turns,
                peakDmg,
                avgBlock,
                total5TurnDmg
            };
        },

        setField(k, v) {
            if (k === 'bossIdx') cfg.bossIdx = Number(v);
            else if (k === 'diff' && DIFFS[v]) cfg.diff = v;
            else return false;
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.roster();
            const r = this.simulate();

            const opts = list.map((b, i) =>
                `<option value="${i}" ${i === r.bossIdx ? 'selected' : ''}>${i + 1}. ${esc(b.name)} (${b.maxHp} HP · ${b.phases}P)</option>`
            ).join('');

            const diffBtns = Object.entries(DIFFS).map(([k, d]) =>
                `<button type="button" class="tot-diff ${k === r.diffKey ? 'is-on' : ''}" onclick="TurnOrderTimeline.setField('diff', '${k}')">${esc(d.label)}</button>`
            ).join('');

            const rowsHtml = r.turns.map(t =>
                `<div class="tot-turn">` +
                `<div class="tot-num">T${t.turn}</div>` +
                `<div class="tot-body">` +
                `<div class="tot-head"><strong>${t.icon} ${esc(t.telegraph)}</strong><span class="tot-dmg">~${t.dmg} DMG · Min ${t.minBlock} BLK</span></div>` +
                `<div class="tot-meta"><span class="tot-stance">${esc(t.stance)}</span> · ${esc(t.tip)}</div>` +
                `</div>` +
                `</div>`
            ).join('');

            const html = `<div class="tot-shell">` +
                `<div class="tot-bar">` +
                `<select class="tot-select" onchange="TurnOrderTimeline.setField('bossIdx', this.value)">${opts}</select>` +
                `<div class="tot-diffs">${diffBtns}</div>` +
                `<button type="button" class="tot-spar" onclick="BossTheater?.sparBoss?.(${r.bossIdx})">🏟️ Rehearse Turn 1–5 Now</button>` +
                `</div>` +
                `<div class="tot-kpis">` +
                `<span><b>Peak Turn DMG:</b> ${r.peakDmg}</span>` +
                `<span><b>Avg Block / Turn:</b> ${r.avgBlock}</span>` +
                `<span><b>5-Turn Total Threat:</b> ${r.total5TurnDmg}</span>` +
                `<span><b>Mode:</b> ${esc(r.diffLabel)} · ${r.phases}P</span>` +
                `</div>` +
                `<div class="tot-list">${rowsHtml}</div>` +
                `</div>`;

            G.popShow('🎬 Multi-Turn Boss Threat & Block Cadence Timeline', html, null, 'Close Threat Timeline');
            return true;
        }
    };

    window.TurnOrderTimeline = TurnOrderTimeline;
})();
