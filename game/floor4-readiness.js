// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXII)
// 🗝️ FLOOR IV ABYSSAL CATACOMBS & EMPEROR CLOG GATE CHECKER
// 6-pillar readiness audit before stepping into the 3-Phase Superboss!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const POISE_IDS = new Set(['poise_cleaver', 'throne_breaker', 'shatter_guard', 'colonic_slam', 'crown_execution']);
    const BLOCK_IDS = new Set(['guard_up', 'porcelain_bastion', 'aegis_bulwark', 'fiber_shield', 'stance_waltz', 'momentum_feint', 'cistern_counter', 'iron_headbutt', 'mirror_mitt']);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardId(c) {
        return typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '');
    }

    const Floor4Readiness = {
        stats: { opens: 0, audits: 0 },

        audit(state = (typeof S !== 'undefined' ? S : null)) {
            this.stats.audits++;
            const prog = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? (Progression.read() || {}) : {};
            const keys = Number(state?._royalSealsEarned || state?.throneKeys || prog.throneKeys || 0);
            const heroHp = Number(state?.hero?.hp ?? 22);
            const allies = Array.isArray(state?.companions) ? state.companions : [];
            const alliesAlive = allies.length ? allies.filter(a => Number(a?.hp ?? 1) > 0).length : 2;
            const sup = state?.supplies || {};
            const totalSupplies = Number(sup.potions || 0) + Number(sup.phoenix || 0) + Number(sup.aegis || 0) + Number(sup.espresso || 0);

            const deck = (state && Array.isArray(state.deck) && state.deck.length) ? state.deck : [];
            const deckIds = deck.map(cardId).filter(Boolean);
            const poiseCount = deckIds.filter(id => POISE_IDS.has(id)).length;
            const blockCount = deckIds.filter(id => BLOCK_IDS.has(id)).length;

            const evoTag = (typeof WeaponEvolution !== 'undefined' && typeof WeaponEvolution.tierInfo === 'function')
                ? (WeaponEvolution.tierInfo(state)?.tag || 'Mk I')
                : 'Mk I';
            const evoReady = evoTag !== 'Mk I';

            const checks = [
                { icon: '🗝️', title: 'Catacombs Gate Keys',   detail: `${keys} / 3 Throne Keys earned`,         pass: keys >= 3, hint: 'Clear Floor bosses or S-Rank Mega Cat.' },
                { icon: '❤️', title: 'Hero & Squad HP Buffer', detail: `Hero ${heroHp} HP · ${alliesAlive} allies up`, pass: heroHp >= 18 && alliesAlive >= 1, hint: 'Heal above 18 HP before entering Floor IV.' },
                { icon: '🧪', title: 'Finite Supply Reserve',  detail: `${totalSupplies} Belt items stored`,      pass: totalSupplies >= 2, hint: 'Save at least 2 potions/flasks for Emperor Clog.' },
                { icon: '💥', title: '6-Poise Break Coverage', detail: `${poiseCount} / 2+ Poise breakers`,       pass: poiseCount >= 2, hint: 'Draft Poise Cleaver, Throne Breaker or Shatter.' },
                { icon: '🛡️', title: 'Enrage Block Density',   detail: `${blockCount} / 3+ Defense cards`,        pass: blockCount >= 3, hint: 'Pack Block to survive 36+ DMG Phase III hits.' },
                { icon: '⚔️', title: 'Weapon Evolution Tier',  detail: `Current Tier: ${evoTag}`,                 pass: evoReady, hint: 'Earn 6+ Mastery pts for Mk II or 14 for Ascended.' }
            ];

            const readyCount = checks.filter(c => c.pass).length;
            const readinessPct = Math.round((readyCount / checks.length) * 100);
            const gateOpen = keys >= 3;
            const verdict = readinessPct >= 83 ? 'SOVEREIGN READY ✓' : readinessPct >= 50 ? 'BORDERLINE ⚠️' : 'UNDERPREPARED ✕';

            return { keys, heroHp, alliesAlive, totalSupplies, poiseCount, blockCount, evoTag, checks, readyCount, total: checks.length, readinessPct, gateOpen, verdict };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.audit(state);

            const vCls = r.readinessPct >= 83 ? 'is-ready' : r.readinessPct >= 50 ? 'is-warn' : 'is-low';
            const cardsHtml = r.checks.map(c =>
                `<div class="f4r-card ${c.pass ? 'is-pass' : 'is-warn'}">` +
                `<div class="f4r-c-head"><strong>${c.icon} ${esc(c.title)}</strong><span>${c.pass ? 'PASS ✓' : 'PREP ⚠️'}</span></div>` +
                `<div class="f4r-detail">${esc(c.detail)}</div>` +
                `<div class="f4r-hint">${esc(c.pass ? 'Cleared for Abyssal Catacombs descent.' : c.hint)}</div>` +
                `</div>`
            ).join('');

            const html = `<div class="f4r-shell">` +
                `<div class="f4r-hero">` +
                `<div class="f4r-top"><strong>🗝️ Abyssal Catacombs &amp; Emperor Clog Readiness</strong><span class="f4r-badge ${vCls}">${esc(r.verdict)} · ${r.readinessPct}%</span></div>` +
                `<div class="f4r-track"><i style="width:${r.readinessPct}%"></i></div>` +
                `<div class="f4r-meta">${r.readyCount}/${r.total} pillars green · Gate Status: <b>${r.gateOpen ? 'OPEN ✓' : `LOCKED (${r.keys}/3 Keys)`}</b></div>` +
                `</div>` +
                `<div class="f4r-grid">${cardsHtml}</div>` +
                `<div class="f4r-actions">` +
                `<button type="button" class="f4r-btn" onclick="BossPhaseTimer?.openModal?.()">⏱️ Open Phase-Shift Timer</button>` +
                `<button type="button" class="f4r-btn is-alt" onclick="TriagePlanner?.openModal?.(S)">🩺 Open Field Triage</button>` +
                `</div>` +
                `</div>`;

            G.popShow('🗝️ Floor IV Abyssal Catacombs & Emperor Clog Gate Checker', html, null, 'Close Floor IV Audit');
            return true;
        }
    };

    window.Floor4Readiness = Floor4Readiness;
})();
