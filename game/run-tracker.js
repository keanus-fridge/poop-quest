// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLI — ACT XXV · S2)
// LIVE CAMPAIGN RADAR, 3-KEY FLOOR IV GATE & PARTY SURVIVAL TRACKER
// Instant Overview of Throne Keys, Campaign Floor, Party HP & Supplies!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const KEYS = [
        { node: 'n6',  icon: '🗝️', name: 'Throne Key I',   where: 'Floor I–II Guardian Detour' },
        { node: 'n14', icon: '🎏', name: 'Throne Key II',  where: 'Koi Palace · Goldie the Unflushable' },
        { node: 'n11', icon: '♨️', name: 'Throne Key III', where: 'The Steam Court · Rival Boss' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const RunTracker = {
        KEYS,
        stats: { opens: 0 },

        snapshot(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const cleared = new Set(Array.isArray(st.mapCleared) ? st.mapCleared : []);
            const keysHeld = KEYS.filter(k => cleared.has(k.node)).length;
            const f4Open = keysHeld >= 3 || (typeof Catacombs !== 'undefined' && typeof Catacombs.isUnlocked === 'function' && Catacombs.isUnlocked(st));
            const sup = st.supplies || { potion: 1, phoenix: 1, aegis: 1, espresso: 1 };
            const totalSup = (Number(sup.potion) || 0) + (Number(sup.phoenix) || 0) + (Number(sup.aegis) || 0) + (Number(sup.espresso) || 0);
            const heroHp = Number(st.hero?.hp ?? 24);
            const heroMax = Number(st.hero?.maxHp ?? 24);
            const atp = Number(st.atp || 0);
            const charms = Array.isArray(st.charms) ? st.charms.length : 0;
            const nodesDone = cleared.size;
            return { keysHeld, f4Open, sup, totalSup, heroHp, heroMax, atp, charms, nodesDone, cleared };
        },

        openModal(state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const sn = this.snapshot(state);
            const keyPct = Math.round((sn.keysHeld / 3) * 100);

            const keyCards = KEYS.map(k => {
                const got = sn.cleared.has(k.node);
                return `<div class="rtk-key${got ? ' on' : ''}"><strong>${k.icon} ${esc(k.name)}</strong><span>${esc(k.where)}</span><b>${got ? '✓ UNSEALED' : 'LOCKED'}</b></div>`;
            }).join('');

            const html = `<div class="rtk-shell">` +
                `<div class="rtk-hero">` +
                `<div class="rtk-htop"><strong>🗺️ FLOOR IV CATACOMB GATE: ${sn.keysHeld}/3 THRONE KEYS</strong><span>${sn.f4Open ? '🌋 FLOOR IV UNLOCKED ✓' : 'COLLECT 3 KEYS OR S+ MEGA CAT'}</span></div>` +
                `<div class="rtk-track"><i style="width:${keyPct}%"></i></div>` +
                `<div class="rtk-kpis">` +
                `<span>❤️ Hero ${sn.heroHp}/${sn.heroMax} HP</span>` +
                `<span>💰 ${sn.atp} ATP</span>` +
                `<span>💍 ${sn.charms} Relics</span>` +
                `<span>🎒 ${sn.totalSup} Field Supplies</span>` +
                `<span>🚩 ${sn.nodesDone} Map Nodes Cleared</span>` +
                `</div></div>` +
                `<div class="rtk-keys">${keyCards}</div>` +
                `<div class="rtk-acts">` +
                `<button type="button" onclick="TriagePlanner?.openModal?.(S)">🩺 Open Field Triage</button>` +
                `<button type="button" onclick="RoutePlanner?.openModal?.(S)">🧭 Open Route Planner</button>` +
                `<button type="button" onclick="Catacombs?.openSanctum?.(1)">🌋 Preview Floor IV Sanctum</button>` +
                `</div></div>`;

            G.popShow('🗺️ Live Campaign Progress & 3-Key Floor IV Radar', html, null, 'Close Run Radar');
            return true;
        }
    };

    window.RunTracker = RunTracker;
})();
