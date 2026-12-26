// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCII — ACT XI)
// INTERACTIVE RUNE FORGE SANDBOX & CARD MUTATOR LAB
// Theorycraft Any of the 81 Cards × Etched (+) × 6 Runes + Sparring Test!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RuneSandbox = {
        selCid: 'poise_cleaver',
        selRune: 'ember',
        upgraded: true,
        stats: { opens: 0, sparTests: 0 },

        cardIds() {
            return typeof CARDS !== 'undefined' ? Object.keys(CARDS).sort((a, b) => (CARDS[a].name || a).localeCompare(CARDS[b].name || b)) : [];
        },

        runes() {
            return typeof CardForge !== 'undefined' && CardForge.RUNES ? Object.values(CardForge.RUNES) : [];
        },

        preview(cid = this.selCid, runeId = this.selRune, upgraded = this.upgraded) {
            const c = typeof CARDS !== 'undefined' ? CARDS[cid] : null;
            if (!c) return null;
            const inst = { id: 'sim', cid, upgraded: !!upgraded, rune: runeId && runeId !== 'none' ? runeId : null };
            const est = typeof CombatCalc !== 'undefined' ? CombatCalc.estimateCard(inst, typeof S !== 'undefined' ? S : {}) : { dmg: 8, blk: 0, cost: Number(c.cost) || 1 };
            const r = runeId && typeof CardForge !== 'undefined' ? CardForge.RUNES[runeId] : null;
            const extraDmg = runeId === 'ember' ? 4 : 0;
            const extraBlk = runeId === 'aegis' ? 5 : 0;
            const totalDmg = est.dmg + extraDmg;
            const totalBlk = est.blk + extraBlk;
            const critStagger = Math.round(totalDmg * 1.35 * 1.5);
            const eff = ((totalDmg + totalBlk) / Math.max(0.5, est.cost || 0.5)).toFixed(1);
            const hubs = typeof SynergyWeb !== 'undefined' ? SynergyWeb.tagsFor(inst) : [];
            return { c, inst, est, rune: r, totalDmg, totalBlk, critStagger, eff, hubs };
        },

        setCard(cid) {
            if (typeof CARDS !== 'undefined' && CARDS[cid]) this.selCid = cid;
            if (document.querySelector('#game-popover .rsx-modal')) this.openModal();
        },

        setRune(rid) {
            this.selRune = rid || 'none';
            if (document.querySelector('#game-popover .rsx-modal')) this.openModal();
        },

        toggleUpgrade() {
            this.upgraded = !this.upgraded;
            if (document.querySelector('#game-popover .rsx-modal')) this.openModal();
        },

        testInSparring() {
            if (typeof TrainingDummy === 'undefined' || typeof mkInst !== 'function' || typeof S === 'undefined') return false;
            this.stats.sparTests++;
            TrainingDummy.enter();
            const forged = mkInst(this.selCid);
            forged.upgraded = !!this.upgraded;
            if (this.selRune && this.selRune !== 'none') forged.rune = this.selRune;
            S.hand = [forged, ...(S.hand || []).slice(0, 5)];
            G.updateFightUI?.();
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('FORGED CARD IN HAND!', `${CARDS[this.selCid]?.name}${forged.upgraded ? '+' : ''} ready to test on 999 HP Automaton!`, '💎', '#ff9268');
            }
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const ids = this.cardIds();
            if (!ids.includes(this.selCid) && ids.length) this.selCid = ids[0];
            const pv = this.preview();
            if (!pv) return false;

            const opts = ids.map(id => `<option value="${id}"${id === this.selCid ? ' selected' : ''}>${CARDS[id].name} (${CARDS[id].cost}⚡ · ${CARDS[id].type})</option>`).join('');
            const runeBtns = [{ id: 'none', icon: '○', name: 'No Rune', ink: '#9db0c6', desc: 'Un-socketed baseline card.' }, ...this.runes()].map(r =>
                `<button type="button" class="rsx-rbtn${this.selRune === r.id ? ' is-on' : ''}" style="--rsx-ink:${r.ink}" onclick="RuneSandbox.setRune('${r.id}')">${r.icon} ${r.name}</button>`
            ).join('');

            const hubBadges = pv.hubs.length
                ? pv.hubs.map(h => `<span class="rsx-hub">${h.toUpperCase()}</span>`).join('')
                : `<span class="rsx-hub">NEUTRAL</span>`;

            G.popShow('💎 Rune Forge Sandbox & 81-Card Mutator Lab',
                `<section class="rsx-modal">` +
                `<div class="rsx-controls">` +
                `<select class="rsx-sel" onchange="RuneSandbox.setCard(this.value)">${opts}</select>` +
                `<button type="button" class="rsx-upg${this.upgraded ? ' is-on' : ''}" onclick="RuneSandbox.toggleUpgrade()">${this.upgraded ? '✦ Etched (+) ON' : '○ Standard Base'}</button>` +
                `</div>` +
                `<div class="rsx-runes">${runeBtns}</div>` +
                `<div class="rsx-cardbox">` +
                `<div class="rsx-chead"><strong>${pv.c.name}${this.upgraded ? '+' : ''}</strong><span>${pv.c.cost}⚡ · ${pv.c.type.toUpperCase()}${pv.rune ? ` · ${pv.rune.short}` : ''}</span></div>` +
                `<p>${pv.c.desc}</p>` +
                (pv.rune ? `<p class="rsx-rdesc">💎 ${pv.rune.name}: ${pv.rune.desc}</p>` : '') +
                `<div class="rsx-kpis">` +
                `<span><b>${pv.totalDmg}</b>Projected DMG</span>` +
                `<span><b>${pv.critStagger}</b>Stagger+Vuln Crit</span>` +
                `<span><b>${pv.totalBlk}</b>Projected Block</span>` +
                `<span><b>${pv.eff}</b>Value / ⚡</span>` +
                `</div>` +
                `<div class="rsx-foot"><div class="rsx-hubs">Synergy Hubs: ${hubBadges}</div>` +
                `<button type="button" class="rsx-test" onclick="RuneSandbox.testInSparring()">🥊 Test Forged Card in Sparring</button></div>` +
                `</div>` +
                `</section>`, null, 'Close Lab');
            SFX.play?.('click');
            return true;
        }
    };

    window.RuneSandbox = RuneSandbox;
})();
