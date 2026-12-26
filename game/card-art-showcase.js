// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXII — ACT XVIII)
// INTERACTIVE 81-CARD CINEMA THEATER & BESPOKE SVG PROP STUDIO
// Inspect All 81 Hand-Crafted SVG Props, Motion Specs & Live Foley Audition!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const CardArtShowcase = {
        stats: { opens: 0, auditions: 0 },
        _filter: 'all',
        _selected: 'throne_breaker',

        list() {
            const defs = (typeof CardProps !== 'undefined' && CardProps.defs) ? CardProps.defs : {};
            const cards = (typeof CARDS !== 'undefined') ? CARDS : {};
            return Object.keys(defs).map(id => {
                const p = defs[id];
                const c = cards[id] || {};
                const type = String(c.type || (p.motion === 'guard' ? 'block' : 'attack')).toLowerCase();
                return {
                    id,
                    name: c.name || id.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()),
                    type,
                    cost: Number.isFinite(c.cost) ? c.cost : 1,
                    tag: p.tag || 'CARD CINEMA',
                    sub: p.sub || 'Bespoke animated prop',
                    word: p.word || 'HIT!',
                    ink: p.ink || '#ffd25a',
                    motion: p.motion || 'punch',
                    fx: p.fx || 'punch',
                    sfx: p.sfx || 'punch',
                    svg: p.svg || ''
                };
            });
        },

        select(id, audition = false) {
            this._selected = id;
            if (audition) this.audition(id);
            this.openModal(this._filter, id);
        },

        setFilter(f) {
            this._filter = f || 'all';
            this.openModal(this._filter, this._selected);
        },

        audition(id) {
            const item = this.list().find(x => x.id === (id || this._selected));
            if (!item) return false;
            this.stats.auditions++;
            try {
                if (typeof Soundscape !== 'undefined' && typeof Soundscape.playSfx === 'function') {
                    Soundscape.playSfx(item.sfx);
                } else if (typeof SFX !== 'undefined' && typeof SFX.cardPlay === 'function') {
                    SFX.cardPlay();
                }
            } catch (_) {}
            const stage = document.getElementById('cas-stage-prop');
            if (stage) {
                stage.classList.remove('pop');
                void stage.offsetWidth;
                stage.classList.add('pop');
            }
            return true;
        },

        openModal(filter, selectedId) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (filter) this._filter = filter;
            if (selectedId) this._selected = selectedId;

            const all = this.list();
            const shown = all.filter(x => this._filter === 'all' || x.type === this._filter);
            const active = all.find(x => x.id === this._selected) || shown[0] || all[0];
            if (active) this._selected = active.id;

            const cats = [
                ['all', `All (${all.length})`],
                ['attack', `Attack (${all.filter(x => x.type === 'attack').length})`],
                ['block', `Block (${all.filter(x => x.type === 'block').length})`],
                ['skill', `Skill (${all.filter(x => x.type === 'skill').length})`],
                ['power', `Power (${all.filter(x => x.type === 'power').length})`]
            ];

            const pills = cats.map(([k, lbl]) =>
                `<button type="button" class="cas-pill${this._filter === k ? ' on' : ''}" onclick="CardArtShowcase.setFilter('${k}')">${lbl}</button>`
            ).join('');

            const stageHtml = active ? (
                `<div class="cas-stage" style="--cas-ink:${esc(active.ink)}">` +
                `<div class="cas-stage-vis"><div id="cas-stage-prop" class="cas-stage-prop pop">${active.svg}</div><span class="cas-stamp">${esc(active.word)}</span></div>` +
                `<div class="cas-stage-info">` +
                `<div class="cas-shead"><strong>${esc(active.name)}</strong><span>${active.cost}⚡ · ${esc(active.type.toUpperCase())}</span></div>` +
                `<div class="cas-stag">${esc(active.tag)} — ${esc(active.sub)}</div>` +
                `<div class="cas-specs"><span>Motion: <b>${esc(active.motion)}</b></span><span>Canvas FX: <b>${esc(active.fx)}</b></span><span>Foley: <b>${esc(active.sfx)}</b></span></div>` +
                `<button type="button" class="cas-play" onclick="CardArtShowcase.audition('${esc(active.id)}')">🎬 Audition Prop Motion + Foley</button>` +
                `</div></div>`
            ) : '';

            const gridHtml = shown.map(x =>
                `<button type="button" class="cas-tile${active && x.id === active.id ? ' on' : ''}" style="--cas-ink:${esc(x.ink)}" onclick="CardArtShowcase.select('${esc(x.id)}', true)">` +
                `<span class="cas-ico">${x.svg}</span>` +
                `<span class="cas-tname">${esc(x.name)}</span>` +
                `</button>`
            ).join('');

            const html = `<div class="cas-shell">` +
                `${stageHtml}` +
                `<div class="cas-pills">${pills}</div>` +
                `<div class="cas-grid">${gridHtml}</div>` +
                `</div>`;

            G.popShow(`🎬 81-Card Cinema Theater & Bespoke SVG Prop Studio (${all.length}/${all.length})`, html, null, 'Close Cinema Studio');
            return true;
        }
    };

    window.CardArtShowcase = CardArtShowcase;
})();
