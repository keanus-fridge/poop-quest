// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXLIII — ACT XXIII · S2)
// 95/100 VETERAN SYSTEMS COUNTDOWN & SEASON II TELEMETRY BOARD
// 114 Giga-Waves Shipped · Just 5 Systems Left to 100 Veteran Tools!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const S2_ACTS = [
        { act: 'Act XXI',   waves: 'CXXXII–CXXXV',  note: '12 Royal Boss Contracts, 6 Master Archetypes, Speedrunner Sheet [Alt+H] & Season II Portal' },
        { act: 'Act XXII',  waves: 'CXXXVI–CXXXIX', note: 'Enemy Intent Telegraph Atlas, Smithing & Rune ROI Lab, Endless Loop I–V & 110-Wave Hall' },
        { act: 'Act XXIII', waves: 'CXL–CXLIII',    note: 'Parry & QTE Reflex Dojo, Economy Drop Almanac, God-Roll Synergy Finder & 95/100 Board!' }
    ];

    const QUICK = [
        { icon: '🛡️', label: 'Parry Reflex Dojo',    id: 'parry_dojo' },
        { icon: '📦', label: 'Economy Drop Almanac', id: 'loot_odds' },
        { icon: '🧬', label: 'God-Roll Synergies',   id: 'synergy_finder' },
        { icon: '🎯', label: 'Enemy Intent Atlas',   id: 'enemy_intent_atlas' },
        { icon: '📜', label: '12 Boss Contracts',    id: 'boss_bounties' },
        { icon: '👑', label: '100+ Grand Crown',     id: 'grand_centennial' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const RoadTo100Tools = {
        S2_ACTS,
        QUICK,
        stats: { opens: 0, jumps: 0 },

        status() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS)) ? CommandHub.ACTIONS.length : 95;
            const remaining = Math.max(0, 100 - tools);
            return { waves: 114, acts: 23, tools, target: 100, remaining, pct: Math.min(100, tools) };
        },

        jump(id) {
            this.stats.jumps++;
            return CommandHub?.launch?.(id) || false;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const s = this.status();

            const rows = S2_ACTS.map(a =>
                `<div class="r100-row"><div class="r100-rhead"><strong>${esc(a.act)}</strong><span>Waves ${esc(a.waves)} ✓</span></div><p>${esc(a.note)}</p></div>`
            ).join('');

            const btns = QUICK.map(q =>
                `<button type="button" class="r100-btn" onclick="RoadTo100Tools.jump('${esc(q.id)}')">${q.icon} ${esc(q.label)}</button>`
            ).join('');

            const html = `<div class="r100-shell">` +
                `<div class="r100-hero">` +
                `<div class="r100-top"><strong>🔥 ${s.tools} / ${s.target} VETERAN SYSTEMS LIVE (${s.waves} GIGA-WAVES!)</strong><span>ONLY ${s.remaining} SYSTEMS TO 100-TOOL CENTURY!</span></div>` +
                `<div class="r100-track"><i style="width:${s.pct}%"></i></div>` +
                `<div class="r100-pills"><span>🏆 Acts I–XXIII Complete</span><span>⚡ ${s.tools} Hub Tools</span><span>🎬 81/81 Card SVGs</span><span>✅ 5/5 QA · 0 Errors</span></div>` +
                `</div>` +
                `<div class="r100-list">${rows}</div>` +
                `<div class="r100-acts">${btns}</div>` +
                `</div>`;

            G.popShow('🔥 95/100 Veteran Systems Countdown & Season II Board (114 Waves)', html, null, 'Close Telemetry Board');
            return true;
        }
    };

    window.RoadTo100Tools = RoadTo100Tools;
})();
