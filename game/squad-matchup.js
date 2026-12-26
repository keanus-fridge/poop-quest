// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLVI — ACT XXIV · S2)
// 9/9 COMPANION SYNERGY & SQUAD ROLE COVERAGE ADVISOR (SYSTEM #98!)
// Scores Active Duo Across 4 Pillars & Recommends Best 9/9 Partners!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ROSTER_ROLES = [
        { id: 'solara',  icon: '🦊', name: 'Solara',  burst: 90, block: 45, status: 70, sustain: 50, tag: 'Astral Starfall Burst & Draw' },
        { id: 'bramble', icon: '🐰', name: 'Bramble', burst: 45, block: 92, status: 40, sustain: 85, tag: 'Three-Ply Rootwall & Heal' },
        { id: 'grit',    icon: '🦉', name: 'Grit',    burst: 85, block: 75, status: 60, sustain: 40, tag: 'Armor Breaker & Riot Shield' },
        { id: 'pip',     icon: '🦝', name: 'Pip',     burst: 70, block: 50, status: 80, sustain: 60, tag: 'Tempo Bard & Energy Support' },
        { id: 'tank',    icon: '🐊', name: 'Tank',    burst: 65, block: 96, status: 50, sustain: 70, tag: 'Iron Jaw Clamp Fortress' },
        { id: 'nyx',     icon: '🦇', name: 'Nyx',     burst: 82, block: 40, status: 96, sustain: 45, tag: 'Bleach Veil Venom Execution' },
        { id: 'ember',   icon: '🦊', name: 'Cinder',  burst: 92, block: 35, status: 88, sustain: 35, tag: 'Scoville Burn Catalyst' },
        { id: 'moss',    icon: '🐸', name: 'Moss',    burst: 50, block: 78, status: 72, sustain: 90, tag: 'Porcelain Medic & Cleanse' },
        { id: 'vex',     icon: '🦅', name: 'Vex',     burst: 88, block: 55, status: 75, sustain: 45, tag: 'Precision Poise Hunter' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const SquadMatchup = {
        ROSTER_ROLES,
        stats: { opens: 0 },

        evaluate(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const activeNames = Array.isArray(st.party) && st.party.length
                ? st.party.map(p => String(p.name || p.id || '').toLowerCase())
                : ['solara', 'bramble'];
            const duo = ROSTER_ROLES.filter(r => activeNames.some(n => n.includes(r.id) || n.includes(r.name.toLowerCase())));
            const picked = duo.length ? duo : [ROSTER_ROLES[0], ROSTER_ROLES[1]];
            const avg = (key) => Math.round(picked.reduce((s, r) => s + r[key], 0) / picked.length);
            const pillars = [
                { key: 'burst',   label: '⚔️ Burst DPS',       val: avg('burst') },
                { key: 'block',   label: '🛡️ Block & Intercept', val: avg('block') },
                { key: 'status',  label: '☠️ Status & Poise',  val: avg('status') },
                { key: 'sustain', label: '💚 Sustain & Triage', val: avg('sustain') }
            ];
            const weakest = pillars.slice().sort((a, b) => a.val - b.val)[0];
            const topRecs = ROSTER_ROLES
                .filter(r => !picked.includes(r))
                .sort((a, b) => b[weakest.key] - a[weakest.key])
                .slice(0, 3);
            return { picked, pillars, weakest, topRecs };
        },

        openModal(state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const ev = this.evaluate(state);

            const bars = ev.pillars.map(p =>
                `<div class="sm-bar"><div class="sm-bhead"><span>${esc(p.label)}</span><b>${p.val}/100</b></div><div class="sm-track"><i style="width:${p.val}%"></i></div></div>`
            ).join('');

            const recs = ev.topRecs.map(r =>
                `<article class="sm-rec"><strong>${r.icon} ${esc(r.name)}</strong><span>${esc(r.tag)}</span><b>Patches ${esc(ev.weakest.label)} (${r[ev.weakest.key]}/100)</b></article>`
            ).join('');

            const html = `<div class="sm-shell">` +
                `<div class="sm-top"><div><strong>Active Duo: ${esc(ev.picked.map(x => `${x.icon} ${x.name}`).join(' + '))}</strong><span>Weakest Pillar: <b>${esc(ev.weakest.label)} (${ev.weakest.val}/100)</b></span></div>` +
                `<div class="sm-btns"><button type="button" onclick="DuoMatrix?.openModal?.()">💞 36/36 Duo Matrix</button><button type="button" onclick="CompanionTrees?.openModal?.()">🐾 Skill Trees</button></div></div>` +
                `<div class="sm-box"><h4>📊 4-Pillar Squad Coverage Breakdown</h4><div class="sm-bars">${bars}</div></div>` +
                `<div class="sm-box"><h4>🌟 Top 3 Recommended Partners to Patch ${esc(ev.weakest.label)}</h4><div class="sm-recs">${recs}</div></div>` +
                `</div>`;

            G.popShow('🐾 9/9 Companion Synergy & Squad Role Coverage Advisor', html, null, 'Close Squad Advisor');
            return true;
        }
    };

    window.SquadMatchup = SquadMatchup;
})();
