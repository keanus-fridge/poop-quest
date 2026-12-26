// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXVII — ACT IV)
// GRAND 81-CARD ENCYCLOPEDIA (SEARCHABLE · FILTERABLE · BESPOKE SVGs!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CardCodex = {
        stats: { opens: 0 },

        allCards() {
            const list = [];
            if (typeof CARDS !== 'undefined') {
                Object.entries(CARDS).forEach(([id, c]) => {
                    if (c && !c.customMod) list.push({ id, ...c });
                });
            }
            if (typeof Dojo !== 'undefined' && Dojo.cards) {
                Object.entries(Dojo.cards).forEach(([id, c]) => {
                    if (c && !list.some(x => x.id === id)) list.push({ id, ...c, dojo: true });
                });
            }
            return list;
        },

        filter(query = '', type = 'all') {
            const q = String(query || '').trim().toLowerCase();
            return this.allCards().filter(c => {
                const typeOk = type === 'all'
                    || (type === 'party' ? !!c.partyOnly : c.type === type);
                const qOk = !q || `${c.name} ${c.desc || ''} ${c.type} ${c.id}`.toLowerCase().includes(q);
                return typeOk && qOk;
            });
        },

        renderGrid(query = '', type = 'all') {
            const list = this.filter(query, type);
            if (!list.length) return `<p class="ccx-empty">No cards match "${query}".</p>`;
            return list.map(c => {
                const prop = typeof CardProps !== 'undefined' ? CardProps.defs?.[c.id] : null;
                const ink = prop?.ink || '#ffd066';
                const svg = prop?.svg ? prop.svg.replace('<svg ', '<svg class="ccx-svg" ') : '';
                return `<article class="ccx-card" style="--ccx-ink:${ink}">` +
                    `<div class="ccx-art">${svg || '🃏'}</div>` +
                    `<div class="ccx-body">` +
                    `<div class="ccx-head"><strong>${c.name}</strong><span>${c.cost ?? 0}⚡</span></div>` +
                    `<small class="ccx-meta">${(c.type || 'card').toUpperCase()}${c.partyOnly ? ' · SIGNATURE' : c.fusionOnly ? ' · FUSION' : c.unlockable ? ' · VAULT' : ''}</small>` +
                    `<p>${c.desc || ''}</p></div></article>`;
            }).join('');
        },

        syncSearch(val) {
            const modal = document.querySelector('#game-popover .ccx-modal');
            if (!modal) return;
            const t = modal.dataset.type || 'all';
            const grid = modal.querySelector('.ccx-grid');
            if (grid) grid.innerHTML = this.renderGrid(val, t);
        },

        setType(t) {
            const modal = document.querySelector('#game-popover .ccx-modal');
            if (!modal) return;
            modal.dataset.type = t;
            modal.querySelectorAll('.ccx-tab').forEach(b => b.classList.toggle('is-on', b.dataset.t === t));
            const q = modal.querySelector('.ccx-search')?.value || '';
            const grid = modal.querySelector('.ccx-grid');
            if (grid) grid.innerHTML = this.renderGrid(q, t);
        },

        openModal(type = 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const total = this.allCards().length;
            const tabs = [
                { id: 'all', lbl: `All (${total})` },
                { id: 'attack', lbl: '⚔️ Attack' },
                { id: 'block', lbl: '🛡 Block' },
                { id: 'skill', lbl: '✨ Skill' },
                { id: 'power', lbl: '🔮 Power' },
                { id: 'party', lbl: '🐾 Signatures' }
            ].map(t => `<button type="button" class="ccx-tab${type === t.id ? ' is-on' : ''}" data-t="${t.id}" onclick="CardCodex.setType('${t.id}')">${t.lbl}</button>`).join('');

            G.popShow(`📚 Grand Card Encyclopedia (${total} Cards · Bespoke SVGs)`,
                `<section class="ccx-modal" data-type="${type}">` +
                `<input type="search" class="ccx-search" placeholder="Filter cards by name or keyword (e.g. Poison, Poise, Block, Stagger, Draw)…" oninput="CardCodex.syncSearch(this.value)" />` +
                `<div class="ccx-tabs">${tabs}</div>` +
                `<div class="ccx-grid">${this.renderGrid('', type)}</div>` +
                `</section>`, null, 'Close Encyclopedia');
            SFX.play?.('click');
            return true;
        }
    };

    window.CardCodex = CardCodex;
})();
