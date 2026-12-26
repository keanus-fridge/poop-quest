// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CVI — ACT XIV)
// MYSTERY ROOM (?) 12-EVENT ALMANAC & 36-CHOICE OUTCOME GUIDE
// Reads Live MapEvents.EVENTS · Risk/Safe/Magic Tags · Searchable
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const EventCodex = {
        stats: { opens: 0 },

        list() {
            return typeof MapEvents !== 'undefined' && Array.isArray(MapEvents.EVENTS) ? MapEvents.EVENTS : [];
        },

        filter(q = '') {
            const s = String(q || '').trim().toLowerCase();
            const all = this.list();
            if (!s) return all;
            return all.filter(ev => {
                const cTxt = (ev.choices || []).map(c => `${c.label} ${c.sub}`).join(' ');
                return `${ev.title} ${ev.tag} ${ev.story} ${cTxt}`.toLowerCase().includes(s);
            });
        },

        renderCards(q = '') {
            const items = this.filter(q);
            if (!items.length) return `<p class="ec-empty">No Mystery Room events matched "${q}".</p>`;
            return items.map(ev => {
                const ch = (ev.choices || []).map(c =>
                    `<li class="is-${c.tone || 'safe'}"><b>${c.label}:</b> ${c.sub}</li>`
                ).join('');
                return `<article class="ec-card" style="--ec-ink:${ev.ink || '#ffd066'}">` +
                    `<div class="ec-head"><strong>${ev.icon} ${ev.title}</strong><span>${(ev.choices || []).length} Branches</span></div>` +
                    `<p class="ec-story">${ev.story}</p>` +
                    `<ul class="ec-choices">${ch}</ul></article>`;
            }).join('');
        },

        syncSearch(val) {
            const box = document.querySelector('#game-popover .ec-grid');
            if (box) box.innerHTML = this.renderCards(val);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const total = this.list().length;
            const totalBranches = this.list().reduce((s, e) => s + (e.choices?.length || 0), 0);
            G.popShow(`❓ Mystery Room (?) Event Almanac (${total} Events · ${totalBranches} Outcomes)`,
                `<section class="ec-modal">` +
                `<input type="search" class="ec-search" placeholder="Search 12 Mystery Events & 36 outcomes (e.g. Rune, Charm, STR, Espresso, Seal)…" oninput="EventCodex.syncSearch(this.value)"/>` +
                `<div class="ec-grid">${this.renderCards('')}</div>` +
                `</section>`, null, 'Close Almanac');
            SFX.play?.('click');
            return true;
        }
    };

    window.EventCodex = EventCodex;
})();
