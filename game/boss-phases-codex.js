// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXX — ACT XVIII)
// 16-BOSS PHASE II METAMORPHOSIS & COUNTERPLAY GALLERY
// Side-by-Side Phase I vs Phase II Forms, Enraged Moves, Poise & 1-Click Spar!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CATS = [
        { id: 'all', label: 'All (16)' },
        { id: 'boss', label: 'Throne & Detour Bosses' },
        { id: 'elite', label: 'Floor III Elites' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const BossPhasesCodex = {
        stats: { opens: 0, previews: 0 },
        _filter: 'all',
        _phaseView: 2,

        entries() {
            const roster = (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function')
                ? BossTheater.roster() : [];
            const forms = (typeof BossPhases !== 'undefined' && BossPhases.FORMS) ? BossPhases.FORMS : {};
            const moves = (typeof BossPhases !== 'undefined' && BossPhases.PHASE2_MOVESETS) ? BossPhases.PHASE2_MOVESETS : {};

            return roster.map((b, idx) => {
                const form = forms[b.name] || (b.name === 'Emperor Clog' ? {
                    sheet: 'assets/sprites/regent.webp', frames: 4, title: 'Emperor Clog · Abyssal Sovereign (3P)'
                } : null);
                const mList = moves[b.name] || [];
                const poise = (typeof BreakGauge !== 'undefined' && typeof BreakGauge.profileFor === 'function')
                    ? BreakGauge.profileFor({ name: b.name, isBoss: !!b.isBoss })
                    : { max: b.phases >= 3 ? 6 : 4, weak: ['SPICE', 'HEAVY'] };
                const p2Trigger = b.phases >= 3 ? '≤66% & ≤33% HP' : '≤50% HP';
                return {
                    idx,
                    name: b.name,
                    hp: b.hp,
                    phases: b.phases || 2,
                    isBoss: !!b.isBoss,
                    tier: b.tier || (b.isBoss ? 'THRONE BOSS' : 'TWO-PHASE ELITE'),
                    p1Sheet: b.sheet,
                    p1Frames: b.frames || 4,
                    p2Sheet: form?.sheet || b.sheet,
                    p2Frames: form?.frames || b.frames || 4,
                    p2Title: form?.title || `${b.name} · Awakened`,
                    p2Trigger,
                    poiseMax: poise?.max || (b.phases >= 3 ? 6 : 4),
                    weak: Array.isArray(poise?.weak) ? poise.weak : ['SPICE', 'HEAVY'],
                    p2Moves: mList.length
                        ? mList.map(m => m.lbl || m.name).slice(0, 2)
                        : (b.name === 'Emperor Clog'
                            ? ['Molten Iron Usurper (+12 Blk, +2 STR)', 'Abyssal Sovereign (6/6 Poise Restore!)']
                            : ['Enraged Multi-Hit Fury', 'Phase II Armor Surge'])
                };
            });
        },

        togglePhase(p) {
            this._phaseView = p === 1 ? 1 : 2;
            this.stats.previews++;
            this.openModal(this._filter);
        },

        setFilter(cat) {
            this._filter = cat || 'all';
            this.openModal(this._filter);
        },

        spar(idx) {
            if (typeof BossTheater !== 'undefined' && typeof BossTheater.sparBoss === 'function') {
                return BossTheater.sparBoss(idx);
            }
            return false;
        },

        openModal(filter) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (filter) this._filter = filter;
            const all = this.entries();
            const list = all.filter(e => {
                if (this._filter === 'boss') return e.isBoss;
                if (this._filter === 'elite') return !e.isBoss;
                return true;
            });
            const isP2 = this._phaseView === 2;

            const pills = CATS.map(c => {
                const cnt = c.id === 'all' ? all.length : all.filter(e => c.id === 'boss' ? e.isBoss : !e.isBoss).length;
                return `<button type="button" class="bpc-pill${this._filter === c.id ? ' on' : ''}" onclick="BossPhasesCodex.setFilter('${c.id}')">${esc(c.label.replace(/\(\d+\)/, '').trim())} (${cnt})</button>`;
            }).join('');

            const cards = list.map(e => {
                const sheet = isP2 ? e.p2Sheet : e.p1Sheet;
                const frames = isP2 ? e.p2Frames : e.p1Frames;
                const weakHtml = e.weak.map(w => `<span class="bpc-wk">${esc(w)}</span>`).join('');
                const moveHtml = e.p2Moves.map(m => `<li>${esc(m)}</li>`).join('');
                return `<article class="bpc-card${isP2 ? ' is-p2' : ''}">` +
                    `<div class="bpc-top">` +
                    `<div class="bpc-thumb" style="background-image:url('${esc(sheet)}');background-size:${frames * 100}% 300%"></div>` +
                    `<div class="bpc-meta">` +
                    `<div class="bpc-name"><strong>${esc(isP2 ? e.p2Title : e.name)}</strong><span class="bpc-hp">${e.hp} HP · ${e.phases}P</span></div>` +
                    `<div class="bpc-sub">${esc(e.tier)} · Shift @ <b>${esc(e.p2Trigger)}</b> · 🛡️ ${e.poiseMax} Poise</div>` +
                    `<div class="bpc-wks">${weakHtml}</div>` +
                    `</div></div>` +
                    `<ul class="bpc-moves">${moveHtml}</ul>` +
                    `<div class="bpc-foot"><button type="button" class="bpc-spar" onclick="BossPhasesCodex.spar(${e.idx})">⚔️ Spar ${esc(e.name)} (0 Risk)</button></div>` +
                    `</article>`;
            }).join('');

            const html = `<div class="bpc-shell">` +
                `<div class="bpc-bar">` +
                `<div class="bpc-pills">${pills}</div>` +
                `<div class="bpc-phase-sw">` +
                `<button type="button" class="bpc-sw${!isP2 ? ' on' : ''}" onclick="BossPhasesCodex.togglePhase(1)">Phase I Form</button>` +
                `<button type="button" class="bpc-sw${isP2 ? ' on p2' : ''}" onclick="BossPhasesCodex.togglePhase(2)">⚡ Phase II Awakened</button>` +
                `</div></div>` +
                `<div class="bpc-grid">${cards}</div>` +
                `</div>`;

            G.popShow('🔥 16-Boss Phase II Metamorphosis & Counterplay Gallery', html, null, 'Close Boss Gallery');
            return true;
        }
    };

    window.BossPhasesCodex = BossPhasesCodex;
})();
