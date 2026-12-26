// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXVI — ACT XIX)
// DYNAMIC 23-RELIC & CHARM TIER LIST + BUILD-SET PRIORITY MATRIX
// Ranks All 19 Run Charms + 4 Mythic Cursed Hybrids Against Live Run State!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const RelicTierlist = {
        stats: { opens: 0 },
        _filter: 'all',

        allRanked(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const owned = new Set(Array.isArray(st.charms) ? st.charms : []);
            const charms = (typeof CharmCompendium !== 'undefined' && typeof CharmCompendium.allCharms === 'function')
                ? CharmCompendium.allCharms() : [];
            const hybrids = (typeof CharmCompendium !== 'undefined' && typeof CharmCompendium.hybrids === 'function')
                ? CharmCompendium.hybrids() : [];
            const sets = (typeof CharmSynergies !== 'undefined' && CharmSynergies.SETS) ? CharmSynergies.SETS : {};

            const out = [];
            charms.forEach(c => {
                const setObj = sets[c.setId];
                const heldInSet = setObj ? setObj.charms.filter(id => owned.has(id)).length : 0;
                const isOwned = owned.has(c.id);
                let score = 74;
                let why = `${c.setIcon} ${c.setName} core piece`;
                if (!isOwned && heldInSet >= 1) {
                    score += 22;
                    why = `★ COMPLETES ${heldInSet + 1}/3 ${c.setName} SET!`;
                } else if (/bastion|pyro|vanguard|plunger/i.test(c.setId || '')) {
                    score += 14;
                    why = `Pro Hard anchor in ${c.setName}`;
                }
                if (isOwned) score += 6;
                const tier = score >= 92 ? 'S+' : score >= 84 ? 'S' : score >= 74 ? 'A' : 'B';
                out.push({
                    id: c.id,
                    name: c.name,
                    kind: 'charm',
                    setLabel: `${c.setIcon || '💍'} ${c.setName}`,
                    desc: c.desc,
                    tier,
                    score,
                    why,
                    owned: isOwned,
                    completesSet: !isOwned && heldInSet >= 1
                });
            });

            hybrids.forEach(h => {
                out.push({
                    id: h.id,
                    name: h.name,
                    kind: 'hybrid',
                    setLabel: '⚗️ Mythic Cursed Hybrid',
                    desc: h.desc || 'Forged by fusing 2 Run Charms in the Cursed Relic Forge.',
                    tier: 'S+',
                    score: 98,
                    why: 'Mythic 2-in-1 Fusion Power Spike!',
                    owned: owned.has(h.id),
                    completesSet: false
                });
            });

            return out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
        },

        setFilter(f) {
            this._filter = f || 'all';
            this.openModal(this._filter, typeof S !== 'undefined' ? S : {});
        },

        openModal(filter, state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (filter) this._filter = filter;
            const all = this.allRanked(state);
            const shown = all.filter(x => {
                if (this._filter === 'all') return true;
                if (this._filter === 'hybrid') return x.kind === 'hybrid';
                return x.tier === this._filter;
            });

            const tabs = [
                ['all', `All (${all.length})`],
                ['S+', `S+ (${all.filter(x => x.tier === 'S+').length})`],
                ['S', `S (${all.filter(x => x.tier === 'S').length})`],
                ['A', `A (${all.filter(x => x.tier === 'A').length})`],
                ['hybrid', `⚗️ Hybrids (${all.filter(x => x.kind === 'hybrid').length})`]
            ];
            const pills = tabs.map(([k, lbl]) =>
                `<button type="button" class="rt-pill${this._filter === k ? ' on' : ''}" onclick="RelicTierlist.setFilter('${k}')">${lbl}</button>`
            ).join('');

            const cards = shown.map(r =>
                `<article class="rt-card${r.owned ? ' is-own' : ''}${r.completesSet ? ' is-set' : ''}${r.kind === 'hybrid' ? ' is-hyb' : ''}">` +
                `<div class="rt-head"><strong>${esc(r.name)}</strong><span class="rt-tier t-${r.tier.replace('+', 'p')}">${r.tier}</span></div>` +
                `<div class="rt-sub"><span>${esc(r.setLabel)}</span>${r.owned ? '<b>✓ OWNED</b>' : ''}</div>` +
                `<div class="rt-why">${esc(r.why)}</div>` +
                `<p class="rt-desc">${esc(r.desc)}</p>` +
                `</article>`
            ).join('');

            const html = `<div class="rt-shell">` +
                `<div class="rt-pills">${pills}</div>` +
                `<div class="rt-grid">${cards}</div>` +
                `</div>`;

            G.popShow(`💍 23-Relic & Charm Tier List (${all.length} Relics · Build-Set Aware)`, html, null, 'Close Relic Tiers');
            return true;
        }
    };

    window.RelicTierlist = RelicTierlist;
})();
