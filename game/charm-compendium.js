// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXIV — ACT IX)
// GRAND RELIC & CHARM COMPENDIUM + INTERACTIVE SET RESONANCE SIMULATOR
// All 19/19 Run Charms (6 Sets) + 4 Mythic Hybrid Cursed Relics!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CharmCompendium = {
        _filter: 'all',
        _simSet: new Set(),
        stats: { opens: 0, simToggles: 0 },

        allCharms() {
            const sets = typeof CharmSynergies !== 'undefined' ? Object.values(CharmSynergies.SETS) : [];
            const catalog = typeof CHARMS !== 'undefined' ? CHARMS : {};
            const list = [];
            sets.forEach(s => {
                s.charms.forEach(cid => {
                    const meta = catalog[cid] || {};
                    list.push({
                        id: cid,
                        name: meta.name || cid.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()),
                        desc: meta.desc || `Part of the ${s.name} Synergy Set.`,
                        setId: s.id,
                        setName: s.name,
                        setIcon: s.icon,
                        ink: s.ink
                    });
                });
            });
            return list;
        },

        hybrids() {
            return typeof RelicFusion !== 'undefined' ? [...RelicFusion.HYBRIDS] : [];
        },

        toggleSim(cid) {
            if (!cid) return false;
            if (this._simSet.has(cid)) this._simSet.delete(cid);
            else this._simSet.add(cid);
            this.stats.simToggles++;
            if (document.querySelector('#game-popover .ccmp-modal')) this.openModal(this._filter);
            return this._simSet.has(cid);
        },

        clearSim() {
            this._simSet.clear();
            if (document.querySelector('#game-popover .ccmp-modal')) this.openModal(this._filter);
        },

        activeSimSets() {
            const sets = typeof CharmSynergies !== 'undefined' ? Object.values(CharmSynergies.SETS) : [];
            const out = [];
            sets.forEach(s => {
                const hits = s.charms.filter(c => this._simSet.has(c)).length;
                if (hits >= 2) {
                    out.push({ set: s, hits, tier: hits >= 3 ? 3 : 2, bonus: hits >= 3 ? s.p3 : s.p2 });
                }
            });
            return out;
        },

        setFilter(f) {
            this._filter = f;
            this.openModal(f);
        },

        openModal(filter = this._filter || 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this._filter = filter;
            this.stats.opens++;
            const charms = this.allCharms();
            const hybs = this.hybrids();
            const owned = new Set(typeof S !== 'undefined' && Array.isArray(S.charms) ? S.charms : []);
            const sets = typeof CharmSynergies !== 'undefined' ? Object.values(CharmSynergies.SETS) : [];

            const tabs = [
                { id: 'all', lbl: `All (${charms.length + hybs.length})` },
                ...sets.map(s => ({ id: s.id, lbl: `${s.icon} ${s.name.split(' ')[0]}` })),
                { id: 'hybrid', lbl: `⚗️ Hybrids (${hybs.length})` }
            ].map(t => `<button type="button" class="ccmp-tab${filter === t.id ? ' is-on' : ''}" onclick="CharmCompendium.setFilter('${t.id}')">${t.lbl}</button>`).join('');

            let itemsHtml = '';
            if (filter === 'hybrid') {
                itemsHtml = hybs.map(h =>
                    `<article class="ccmp-card is-hyb" style="--cc-ink:${h.ink}">` +
                    `<div class="ccmp-chead"><strong>${h.icon} ${h.name}</strong><span>MYTHIC HYBRID</span></div>` +
                    `<p>${h.boon}</p><small class="ccmp-curse">${h.curse}</small></article>`
                ).join('');
            } else {
                const visible = filter === 'all' ? charms : charms.filter(c => c.setId === filter);
                itemsHtml = visible.map(c => {
                    const isSim = this._simSet.has(c.id);
                    const isOwned = owned.has(c.id);
                    return `<button type="button" class="ccmp-card${isSim ? ' is-sim' : ''}${isOwned ? ' is-owned' : ''}" style="--cc-ink:${c.ink}" onclick="CharmCompendium.toggleSim('${c.id}')">` +
                        `<div class="ccmp-chead"><strong>${c.setIcon} ${c.name}</strong><span>${isSim ? '✦ SIM' : isOwned ? '✓ OWNED' : c.setName.split(' ')[0]}</span></div>` +
                        `<p>${c.desc}</p></button>`;
                }).join('');
                if (filter === 'all') {
                    itemsHtml += hybs.map(h =>
                        `<article class="ccmp-card is-hyb" style="--cc-ink:${h.ink}">` +
                        `<div class="ccmp-chead"><strong>${h.icon} ${h.name}</strong><span>HYBRID</span></div>` +
                        `<p>${h.boon}</p><small class="ccmp-curse">${h.curse}</small></article>`
                    ).join('');
                }
            }

            const simActive = this.activeSimSets();
            const simBanner = simActive.length
                ? simActive.map(x => `<span class="ccmp-sbadge" style="border-color:${x.set.ink}">${x.set.icon} <b>${x.set.name} (${x.hits}-pc):</b> ${x.bonus.name} — ${x.bonus.desc}</span>`).join('')
                : `<span class="ccmp-sdim">Click any 2+ charms from the same Set below to preview their Set Resonance live (${this._simSet.size} simulated).</span>`;

            G.popShow('💍 Grand Relic & Charm Compendium + Set Simulator',
                `<section class="ccmp-modal">` +
                `<div class="ccmp-simbar"><div class="ccmp-simlist">${simBanner}</div>` +
                (this._simSet.size ? `<button type="button" class="ccmp-clear" onclick="CharmCompendium.clearSim()">↺ Clear Sim</button>` : '') +
                `</div>` +
                `<div class="ccmp-tabs">${tabs}</div>` +
                `<div class="ccmp-grid">${itemsHtml}</div>` +
                `</section>`, null, 'Close Vault');
            SFX.play?.('click');
            return true;
        }
    };

    window.CharmCompendium = CharmCompendium;
})();
