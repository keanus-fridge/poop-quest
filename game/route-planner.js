// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXV — ACT IX)
// PORCELAIN CARTOGRAPHER · LIVE RUN ECONOMY & ROUTE PLANNER
// Purchasing Power, Throne Key / Floor IV Checklist & Squad Survival Budget
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RoutePlanner = {
        stats: { opens: 0 },

        analyze(state = (typeof S !== 'undefined' ? S : null)) {
            const atp = Math.max(0, Number(state?.atp) || 0);
            const keys = Math.max(0, Number(state?.throneKeys) || 0);
            const cleared = Array.isArray(state?.mapCleared) ? state.mapCleared : [];
            const koiDone = cleared.includes('n14');
            const steamDone = cleared.includes('n11');
            const loop = Math.max(1, Number(state?.endlessLoop) || 1);

            const heroHp = Number(state?.hero?.hp) || 0;
            const heroMax = Math.max(1, Number(state?.hero?.maxHp) || 20);
            const heroPct = Math.round((heroHp / heroMax) * 100);

            const allies = (state?.companions || []).map(c => {
                const v = typeof PartySurvival !== 'undefined' ? PartySurvival.vital?.(c.id) : null;
                const hp = v ? v.hp : 18;
                const maxHp = v ? v.maxHp : 18;
                return { id: c.id, name: c.name, em: c.em, hp, maxHp, pct: Math.round((hp / Math.max(1, maxHp)) * 100) };
            });

            const kit = state?.fieldKit || { potion: 1, phoenix: 1, aegis: 1, espresso: 0 };
            const mult = typeof RelicFusion !== 'undefined' ? RelicFusion.shopPriceMultiplier(state) : 1;
            const runeCost = Math.round(35 * mult);
            const chestCost = 40;
            const cloneCost = 55;
            const purgeCost = 35;

            const lowAlly = allies.find(a => a.pct <= 55);
            let advice = 'Your economy and party vitals look balanced — push deeper toward the Royal Throne!';
            if (heroPct <= 50 || lowAlly) {
                advice = `⚠️ Survival Priority: ${heroPct <= 50 ? `Hero at ${heroPct}% HP` : `${lowAlly.name} at ${lowAlly.pct}% HP`} — route to a Campfire Triage or use a Gut Potion before challenging an Elite/Boss!`;
            } else if (atp >= cloneCost) {
                advice = `🎩 High Buying Power (${atp} ATP) — duplicate your best Etched/Runed card at Monty’s Black Market (${cloneCost} ATP) or socket a Rune (${runeCost} ATP)!`;
            } else if (keys >= 3) {
                advice = `👑 All 3 Throne Keys Sealed! Defeat Mega Cat to immediately breach Floor IV: Abyssal Septic Catacombs!`;
            } else if (!koiDone) {
                advice = `🎏 Optional Power Spike: Detour to Koi Palace (Goldie) to claim the Royal Fishbowl (+1 Turn-1 Limit Charge every fight)!`;
            }

            return {
                atp, keys, koiDone, steamDone, loop, heroHp, heroMax, heroPct, allies, kit,
                afford: {
                    purges: Math.floor(atp / purgeCost),
                    runes: Math.floor(atp / runeCost),
                    chests: Math.floor(atp / chestCost),
                    clones: Math.floor(atp / cloneCost)
                },
                costs: { purgeCost, runeCost, chestCost, cloneCost },
                advice
            };
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.analyze(state);

            const vitals = [
                `<div class="rp-vit"><strong>🗡️ Hero</strong><span>${r.heroHp}/${r.heroMax} HP (${r.heroPct}%)</span><div class="rp-bar"><i style="width:${r.heroPct}%;background:${r.heroPct > 50 ? '#6ef2a8' : '#ff7272'}"></i></div></div>`,
                ...r.allies.map(a =>
                    `<div class="rp-vit"><strong>${a.em} ${a.name}</strong><span>${a.hp}/${a.maxHp} HP (${a.pct}%)</span><div class="rp-bar"><i style="width:${a.pct}%;background:${a.pct > 50 ? '#68dcff' : '#ff9c68'}"></i></div></div>`
                )
            ].join('');

            G.popShow('🧭 Porcelain Cartographer · Live Run Economy & Route Planner',
                `<section class="rp-modal">` +
                `<div class="rp-advice">${r.advice}</div>` +
                `<div class="rp-kpis">` +
                `<span><b>${r.atp} ATP</b>Current Bank</span>` +
                `<span><b>${r.keys}/3 🗝️</b>Throne Keys</span>` +
                `<span><b>Loop ${r.loop}</b>Descent Depth</span>` +
                `<span><b>${r.koiDone ? 'CLAIMED ✅' : 'OPEN 🎏'}</b>Koi Fishbowl</span>` +
                `</div>` +
                `<div class="rp-cols">` +
                `<div class="rp-box"><h4>💰 ATP Purchasing Power</h4><ul class="rp-list">` +
                `<li>✂️ Deck Doctor Purges (${r.costs.purgeCost} ATP): <b>${r.afford.purges}×</b></li>` +
                `<li>💎 Elemental Rune Sockets (${r.costs.runeCost} ATP): <b>${r.afford.runes}×</b></li>` +
                `<li>🎩 Black Market Chests (${r.costs.chestCost} ATP): <b>${r.afford.chests}×</b></li>` +
                `<li>🧬 Forbidden Card Clones (${r.costs.cloneCost} ATP): <b>${r.afford.clones}×</b></li>` +
                `</ul></div>` +
                `<div class="rp-box"><h4>🩺 Party Vitals &amp; Field Belt</h4><div class="rp-vits">${vitals}</div>` +
                `<div class="rp-belt"><span>🧪 ${r.kit.potion || 0}</span><span>🔥 ${r.kit.phoenix || 0}</span><span>🛡 ${r.kit.aegis || 0}</span><span>⚡ ${r.kit.espresso || 0}</span></div>` +
                `</div></div>` +
                `<div class="rp-check"><span>${r.koiDone ? '✅' : '⬜'} Koi Palace (n14)</span><span>${r.steamDone ? '✅' : '⬜'} Steam Court (n11)</span><span>${r.keys >= 3 ? '✅' : '⬜'} Floor IV Catacombs Key Gate (${r.keys}/3)</span></div>` +
                `</section>`, null, 'Close Planner');
            SFX.play?.('click');
            return true;
        }
    };

    window.RoutePlanner = RoutePlanner;
})();
