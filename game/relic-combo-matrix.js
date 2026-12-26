// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXIV)
// 🔮 RELIC & CHARM FUSION RECIPE MATRIX
// 4 Mythic Hybrid Recipes, 6 Core Charm Sets & 2-Set Synergy Checker!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SETS = Object.freeze([
        { id: 'iron',     icon: '🛡️', name: 'Iron Bastion',     pc2: '+3 Opening Block',      pc3: '+4 Counter Thorns' },
        { id: 'spice',    icon: '🔥', name: 'Spice Pyromancer', pc2: '+2 Spice DMG',          pc3: 'Oil & Spark +35% Burst' },
        { id: 'astral',   icon: '⚡', name: 'Astral Tempo',     pc2: 'Draw +1 Turn 1',        pc3: '4th Card Refunds +1⚡' },
        { id: 'gutter',   icon: '☣️', name: 'Gutter Syndicate', pc2: '+1 Poison/Debuff',      pc3: 'Poison Never Decays Below 2' },
        { id: 'squad',    icon: '🐾', name: 'Squad Vanguard',   pc2: '+3 Ally Max HP',        pc3: 'Intercept Grants +3 Bonus Block' },
        { id: 'royal',    icon: '👑', name: 'Royal Plunger',    pc2: '+15% ATP Drops',        pc3: '+1 Opening Limit Charge' }
    ]);

    const HYBRIDS = Object.freeze([
        { id: 'iron_pyre',       pair: [0, 1], icon: '🔥🛡️', name: 'Crucible Aegis',    inputs: ['Iron Bastion Charm', 'Spice Pyromancer Charm'], effect: '+5 Opening Block + 1st Attack Ignites +2 Burn' },
        { id: 'venom_chrono',    pair: [3, 2], icon: '☣️⚡', name: 'Toxic Hourglass',   inputs: ['Gutter Syndicate Charm', 'Astral Tempo Charm'], effect: '+1⚡ Turn 1 + Every Skill applies +2 Poison' },
        { id: 'squad_crown',     pair: [4, 5], icon: '🐾👑', name: 'Sovereign Banner',  inputs: ['Squad Vanguard Charm', 'Royal Plunger Charm'],  effect: 'Dual-Ally Assist +4 DMG & +1 Opening Limit Charge' },
        { id: 'eclipse_bastion', pair: [2, 0], icon: '✨🛡️', name: 'Astral Bulwark',    inputs: ['Astral Tempo Charm', 'Iron Bastion Charm'],     effect: 'Playing 3+ Cards refunds +1⚡ & grants +6 Squad Block' }
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const sel = { a: 0, b: 1 };

    const RelicComboMatrix = {
        SETS,
        HYBRIDS,
        sel,
        stats: { opens: 0, checks: 0 },

        checkPair(idxA = sel.a, idxB = sel.b) {
            this.stats.checks++;
            const a = Math.max(0, Math.min(SETS.length - 1, Number(idxA) || 0));
            const b = Math.max(0, Math.min(SETS.length - 1, Number(idxB) || 0));
            const setA = SETS[a];
            const setB = SETS[b];
            const sameSet = a === b;
            const hybridMatch = HYBRIDS.find(h =>
                (h.pair[0] === a && h.pair[1] === b) || (h.pair[0] === b && h.pair[1] === a)
            ) || null;

            let rating = 'FLEX MIX';
            let summary = `Pairs ${setA.name} (${setA.pc2}) with ${setB.name} (${setB.pc2}) — flexible 2-pc + 2-pc utility.`;
            if (hybridMatch) {
                rating = 'MYTHIC FUSION ★';
                summary = `Unlocks ${hybridMatch.icon} ${hybridMatch.name}: ${hybridMatch.effect}!`;
            } else if (sameSet) {
                rating = 'PURE 3-PC RESONANCE';
                summary = `Stacks straight to ${setA.name} 3-pc peak: ${setA.pc3}!`;
            }
            return { setA, setB, sameSet, hybridMatch, rating, summary };
        },

        setPair(slot, idx) {
            if (slot !== 'a' && slot !== 'b') return false;
            sel[slot] = Math.max(0, Math.min(SETS.length - 1, Number(idx) || 0));
            this.openModal();
            return true;
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const owned = Array.isArray(state?.charms) ? state.charms.length : 0;
            const chk = this.checkPair(sel.a, sel.b);

            const opts = (cur) => SETS.map((s, i) =>
                `<option value="${i}" ${i === cur ? 'selected' : ''}>${s.icon} ${esc(s.name)}</option>`
            ).join('');

            const hybridHtml = HYBRIDS.map(h =>
                `<div class="rcm-hybrid">` +
                `<div class="rcm-hy-head"><strong>${h.icon} ${esc(h.name)}</strong><span>MYTHIC</span></div>` +
                `<div class="rcm-hy-in">${esc(h.inputs[0])} + ${esc(h.inputs[1])}</div>` +
                `<div class="rcm-hy-eff">${esc(h.effect)}</div>` +
                `</div>`
            ).join('');

            const setsHtml = SETS.map(s =>
                `<div class="rcm-set">` +
                `<strong>${s.icon} ${esc(s.name)}</strong>` +
                `<span><b>2-pc:</b> ${esc(s.pc2)}</span>` +
                `<span><b>3-pc:</b> ${esc(s.pc3)}</span>` +
                `</div>`
            ).join('');

            const badgeCls = chk.hybridMatch ? 'is-mythic' : chk.sameSet ? 'is-pure' : 'is-flex';
            const html = `<div class="rcm-shell">` +
                `<div class="rcm-checker">` +
                `<div class="rcm-pickers">` +
                `<select class="rcm-sel" onchange="RelicComboMatrix.setPair('a', this.value)">${opts(sel.a)}</select>` +
                `<span class="rcm-plus">×</span>` +
                `<select class="rcm-sel" onchange="RelicComboMatrix.setPair('b', this.value)">${opts(sel.b)}</select>` +
                `<span class="rcm-owned">Owned Charms: ${owned}</span>` +
                `<button type="button" class="rcm-forge-btn" onclick="RelicFusion?.openModal?.(S)">⚗️ Open Fusion Forge</button>` +
                `</div>` +
                `<div class="rcm-verdict"><span class="rcm-badge ${badgeCls}">${esc(chk.rating)}</span> <span>${esc(chk.summary)}</span></div>` +
                `</div>` +
                `<div class="rcm-scroll">` +
                `<h4 class="rcm-sub">4 Mythic Hybrid Fusion Recipes</h4>` +
                `<div class="rcm-hybrids">${hybridHtml}</div>` +
                `<h4 class="rcm-sub">6 Core Relic Sets (2-pc &amp; 3-pc Bonuses)</h4>` +
                `<div class="rcm-sets">${setsHtml}</div>` +
                `</div>` +
                `</div>`;

            G.popShow('🔮 Relic & Charm Fusion Recipe Matrix', html, null, 'Close Relic Matrix');
            return true;
        }
    };

    window.RelicComboMatrix = RelicComboMatrix;
})();
