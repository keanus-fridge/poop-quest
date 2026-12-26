// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLVII — ACT XXIV · S2)
// JRPG BOSS PHASE II & 9/9 COMPANION BANTER THEATER (SYSTEM #99!)
// Revisit Iconic Boss Awakening Lines, Companion Trash-Talk & Foley Cues!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const LINES = [
        { who: 'The Mega Cat · Phase II', role: 'boss', icon: '👑', line: 'BRING ME THE DOWNSTAIRS THRONE!!', sfx: 'phaseShift' },
        { who: 'Goldie the Unflushable',  role: 'boss', icon: '🎏', line: 'You cracked my golden scales—now drown in the IMPERIAL TIDE!', sfx: 'phaseShift' },
        { who: 'Emperor Clog · Phase III', role: 'boss', icon: '🌋', line: 'Six Poise shields restored! Kneel before the Eternal Abyssal Sovereign!', sfx: 'koBoom' },
        { who: 'The Hush · Abyssal',      role: 'boss', icon: '🌑', line: 'The Ninth Stall seals shut. Not even a whisper escapes!', sfx: 'phaseShift' },
        { who: 'Cat Ninja · Shogun',      role: 'boss', icon: '🥷', line: 'Twin plungers drawn—taste Crimson Moonfall 5×3!', sfx: 'enemyStage' },
        { who: 'Madame Mousse · Empress', role: 'boss', icon: '🫧', line: 'Boil-over maelstrom online! Hope your rabbit brought a raincoat!', sfx: 'phaseShift' },
        { who: 'Scarred Veteran Hero',    role: 'squad', icon: '⚔️', line: 'Eye patch tightened, plunger greased. Let’s flush this tyrant.', sfx: 'parryRing' },
        { who: 'Solara (Astral Fox)',     role: 'squad', icon: '🦊', line: 'Starfall aligned! Chain one more card and we trigger the Duo!', sfx: 'overdriveSwell' },
        { who: 'Bramble (Root Knight)',   role: 'squad', icon: '🐰', line: 'Get behind my Three-Ply Rootwall—nobody drops on my watch!', sfx: 'shield' },
        { who: 'Tank (Sewer Juggernaut)', role: 'squad', icon: '🐊', line: 'Iron Jaw Clamp locked! Break his Poise while I hold the pipe!', sfx: 'punch' },
        { who: 'Nyx (Venom Stalker)',     role: 'squad', icon: '🦇', line: 'Armor doesn’t stop Poison. Count to three and watch him melt.', sfx: 'cardPlay' },
        { who: 'Grit (Iron Owl)',         role: 'squad', icon: '🦉', line: 'Target’s Poise is cracked—drop Throne Breaker right on his skull!', sfx: 'parryRing' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const BossQuotes = {
        LINES,
        stats: { opens: 0, cues: 0 },
        _filter: 'all',
        _spot: 0,

        spotlight(idx) {
            const i = Number.isFinite(idx) ? Number(idx) : Math.floor(Math.random() * LINES.length);
            this._spot = Math.max(0, Math.min(LINES.length - 1, i));
            this.stats.cues++;
            try { Soundscape?.playSfx?.(LINES[this._spot].sfx); } catch (_) {}
            this.openModal(this._filter);
        },

        setFilter(f) {
            this._filter = f || 'all';
            this.openModal(this._filter);
        },

        openModal(filter) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (filter) this._filter = filter;
            const cur = LINES[this._spot] || LINES[0];
            const shown = LINES.map((l, idx) => ({ ...l, idx })).filter(l => this._filter === 'all' || l.role === this._filter);

            const pills = [
                ['all', `All Banter (${LINES.length})`],
                ['boss', `Boss Phase II (${LINES.filter(x => x.role === 'boss').length})`],
                ['squad', `Gritty Squad (${LINES.filter(x => x.role === 'squad').length})`]
            ].map(([k, lbl]) =>
                `<button type="button" class="bq-pill${this._filter === k ? ' on' : ''}" onclick="BossQuotes.setFilter('${k}')">${lbl}</button>`
            ).join('');

            const grid = shown.map(l =>
                `<button type="button" class="bq-card${l.idx === this._spot ? ' on' : ''}" onclick="BossQuotes.spotlight(${l.idx})">` +
                `<strong>${l.icon} ${esc(l.who)}</strong><p>“${esc(l.line)}”</p></button>`
            ).join('');

            const html = `<div class="bq-shell">` +
                `<div class="bq-stage"><div class="bq-shead"><strong>${cur.icon} ${esc(cur.who)}</strong><button type="button" class="bq-rand" onclick="BossQuotes.spotlight()">🎲 Random Banter + Foley</button></div><blockquote>“${esc(cur.line)}”</blockquote></div>` +
                `<div class="bq-pills">${pills}</div>` +
                `<div class="bq-grid">${grid}</div>` +
                `</div>`;

            G.popShow('💬 JRPG Boss Phase II & Gritty Squad Banter Theater', html, null, 'Close Banter Theater');
            return true;
        }
    };

    window.BossQuotes = BossQuotes;
})();
