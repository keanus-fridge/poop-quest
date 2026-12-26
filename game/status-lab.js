// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXIV — ACT XIX)
// LIVE BUFF/DEBUFF, BRISTOL STANCE & SQUAD FORMATION INTERACTION LAB
// Simulate Exact Outgoing DMG, Incoming Damage Taken, DoTs & Stress Risk!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const STANCES = [
        { id: 'pebble', icon: '🪨', name: 'Pebble Armor (1–2)',   atkMod: -1, blkMod: 3,  stressRisk: 0.0, note: '+3 Block/card, -1 ATK, rock-solid defense' },
        { id: 'log',    icon: '🪵', name: 'Sacred Log (3–4)',     atkMod: 0,  blkMod: 1,  stressRisk: 0.0, note: 'Balanced Zen Form · +1 Draw & Paw-Slam after 3 cards' },
        { id: 'spasm',  icon: '⚡', name: 'Spastic Motility (5–6)', atkMod: 2, blkMod: 0, stressRisk: 1.0, note: '1-cost attacks free · +2 ATK · Risk of +1 Stress' },
        { id: 'deluge', icon: '🌊', name: 'Deluge Surge (7)',     atkMod: 4,  blkMod: -2, stressRisk: 1.5, note: 'Maximum burst (+4 ATK), fragile Block (-2), high Stress' }
    ];

    const FORMATIONS = [
        { id: 'phalanx', icon: '🛡', name: 'Porcelain Phalanx', atkMult: 1.00, takenMult: 0.85, note: '-15% incoming DMG, +3 Squad Block' },
        { id: 'blitz',   icon: '⚔️', name: 'Vanguard Blitz',    atkMult: 1.20, takenMult: 1.10, note: '+20% outgoing ATK, +10% incoming DMG' },
        { id: 'tempo',   icon: '⚡', name: 'Arcane Tempo',      atkMult: 1.05, takenMult: 1.00, note: '3rd card +1 Limit & Draw 1, -1 Stress/turn' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const StatusLab = {
        STANCES,
        FORMATIONS,
        stats: { opens: 0, updates: 0 },
        state: {
            stance: 'log',
            formation: 'blitz',
            baseAtk: 14,
            incoming: 18,
            heroStr: 3,
            poison: 6,
            burn: 4,
            vuln: true,
            stagger: true,
            weak: false,
            heroBlock: 12
        },

        set(key, val) {
            if (typeof this.state[key] === 'boolean') this.state[key] = !this.state[key];
            else this.state[key] = typeof this.state[key] === 'number' ? Number(val) : String(val);
            this.stats.updates++;
            this.openModal();
        },

        syncLive(sObj) {
            const st = sObj || (typeof S !== 'undefined' ? S : null);
            if (!st) return false;
            const br = Number(st.bristol ?? 3.5);
            this.state.stance = br < 2.5 ? 'pebble' : br <= 4.5 ? 'log' : br <= 6.2 ? 'spasm' : 'deluge';
            this.state.heroStr = Number(st.hero?.buffs?.strength || 0);
            this.state.heroBlock = Number(st.block || 0);
            this.state.poison = Number(st.enemy?.debuffs?.poison || 0);
            this.state.vuln = Number(st.enemy?.debuffs?.vulnerable || 0) > 0;
            this.state.stagger = !!st.enemy?._staggered;
            this.state.weak = Number(st.hero?.debuffs?.weak || 0) > 0;
            const inc = Number(st.enemy?.intent?.val || 16) * Math.max(1, Number(st.enemy?.intent?.hits || 1));
            if (inc > 0) this.state.incoming = inc;
            this.stats.updates++;
            this.openModal();
            return true;
        },

        compute() {
            const st = this.state;
            const stance = STANCES.find(x => x.id === st.stance) || STANCES[1];
            const form = FORMATIONS.find(x => x.id === st.formation) || FORMATIONS[1];
            let atk = Math.max(1, st.baseAtk + st.heroStr + stance.atkMod);
            let mult = form.atkMult;
            if (st.vuln) mult *= 1.5;
            if (st.stagger) mult *= 1.35;
            if (st.weak) mult *= 0.75;
            const outDmg = Math.round(atk * mult);
            const dotTick = Math.max(0, st.poison) + Math.max(0, st.burn);
            const effBlock = Math.max(0, st.heroBlock + stance.blkMod);
            const rawTaken = Math.round(st.incoming * form.takenMult);
            const hpLoss = Math.max(0, rawTaken - effBlock);
            const netSwing = outDmg + dotTick - hpLoss;
            return { outDmg, dotTick, effBlock, rawTaken, hpLoss, netSwing, mult: Number(mult.toFixed(2)), stressRisk: stance.stressRisk, stance, form };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();
            const st = this.state;

            const stanceBtns = STANCES.map(x =>
                `<button type="button" class="sl-pill${st.stance === x.id ? ' on' : ''}" onclick="StatusLab.set('stance','${x.id}')">${x.icon} ${esc(x.name)}</button>`
            ).join('');
            const formBtns = FORMATIONS.map(x =>
                `<button type="button" class="sl-pill${st.formation === x.id ? ' on' : ''}" onclick="StatusLab.set('formation','${x.id}')">${x.icon} ${esc(x.name)}</button>`
            ).join('');

            const html = `<div class="sl-shell">` +
                `<div class="sl-kpis">` +
                `<div><strong>${r.outDmg}</strong><span>Effective Hit (${r.mult}×)</span></div>` +
                `<div><strong>+${r.dotTick}</strong><span>End-Turn DoT (Psn+Burn)</span></div>` +
                `<div class="${r.hpLoss === 0 ? 'safe' : 'warn'}"><strong>${r.hpLoss === 0 ? 'PARRIED ✓' : `-${r.hpLoss} HP`}</strong><span>Taken vs ${r.effBlock} Eff. Block</span></div>` +
                `<div><strong>+${r.stressRisk.toFixed(1)}</strong><span>Stance Stress Risk</span></div>` +
                `</div>` +
                `<div class="sl-section"><div class="sl-rowhead"><span>Bristol Stance</span><small>${esc(r.stance.note)}</small></div><div class="sl-pills">${stanceBtns}</div></div>` +
                `<div class="sl-section"><div class="sl-rowhead"><span>Squad Formation</span><small>${esc(r.form.note)}</small></div><div class="sl-pills">${formBtns}</div></div>` +
                `<div class="sl-controls">` +
                `<label>Base Attack: <b>${st.baseAtk}</b><input type="range" min="4" max="32" value="${st.baseAtk}" oninput="StatusLab.set('baseAtk',this.value)"></label>` +
                `<label>Hero STR: <b>+${st.heroStr}</b><input type="range" min="0" max="12" value="${st.heroStr}" oninput="StatusLab.set('heroStr',this.value)"></label>` +
                `<label>Poison Stacks: <b>${st.poison}</b><input type="range" min="0" max="20" value="${st.poison}" oninput="StatusLab.set('poison',this.value)"></label>` +
                `<label>Incoming Hit: <b>${st.incoming}</b><input type="range" min="0" max="45" value="${st.incoming}" oninput="StatusLab.set('incoming',this.value)"></label>` +
                `</div>` +
                `<div class="sl-toggles">` +
                `<button type="button" class="sl-tog${st.vuln ? ' on' : ''}" onclick="StatusLab.set('vuln')">🎯 Vulnerable (1.5×)</button>` +
                `<button type="button" class="sl-tog${st.stagger ? ' on' : ''}" onclick="StatusLab.set('stagger')">💥 Poise Staggered (1.35×)</button>` +
                `<button type="button" class="sl-tog${st.weak ? ' on warn' : ''}" onclick="StatusLab.set('weak')">⬇️ Hero Weak (0.75×)</button>` +
                `<button type="button" class="sl-sync" onclick="StatusLab.syncLive(S)">📋 Sync From Live Fight</button>` +
                `</div></div>`;

            G.popShow('⚗️ Buff/Debuff, Bristol Stance & Formation Interaction Lab', html, null, 'Close Status Lab');
            return true;
        }
    };

    window.StatusLab = StatusLab;
})();
