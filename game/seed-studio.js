// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCIV — ACT XI)
// VETERAN SEED STUDIO & CURATED CHALLENGE SEEDS
// Hash-Preview Any Custom Seed Word + 6 Iconic Curated Run Seeds!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CURATED = [
        { seed: 'SACRED-777',  icon: '🎰', name: 'High-Roller Market',   desc: 'Rich early ATP shops & prime Black Market cloning rhythm.' },
        { seed: 'EMPEROR-666', icon: '👑', name: 'Abyssal Catacomb Trial', desc: 'High-intensity Pro Hard seed tuned for Floor IV Emperor Clog.' },
        { seed: 'GOLDIE-888',  icon: '🎏', name: 'Koi Palace Blitz',     desc: 'Fast Turn-1 Limit burst route for early Royal Fishbowl claiming.' },
        { seed: 'VENOM-404',   icon: '☠️', name: 'Plague Syndicate Run', desc: 'Poison-heavy draft curve built for Venom Detonation combos.' },
        { seed: 'ZEN-334',     icon: '🧘', name: 'Sacred Log Purist',    desc: 'Balanced Bristol 3–4 stance stability & smooth draw cycling.' },
        { seed: 'CHAOS-999',   icon: '🎲', name: 'Unhinged Gutter RNG',  desc: 'Wild mystery rooms, cursed relics & unpredictable boss pressure.' }
    ];

    const SeedStudio = {
        CURATED,
        activeSeed: '',
        stats: { opens: 0, armed: 0 },

        previewHash(seedStr) {
            const clean = String(seedStr || 'VETERAN').trim().toUpperCase().slice(0, 24) || 'VETERAN';
            let h = 2166136261;
            for (let i = 0; i < clean.length; i++) {
                h ^= clean.charCodeAt(i);
                h = Math.imul(h, 16777619) >>> 0;
            }
            const weathers = ['🌙 Eclipse Calm', '🌊 High Tide Surge', '♨️ Scalding Steam', '☣️ Acid Drizzle'];
            const muts = typeof Progression !== 'undefined' && Progression.DAILY_MUTATORS ? Progression.DAILY_MUTATORS : [{ em: '⚡', name: 'Standard' }];
            const affs = typeof WeeklySpire !== 'undefined' && WeeklySpire.AFFIXES ? WeeklySpire.AFFIXES : [{ icon: '👑', name: 'Royal Bounty' }];
            return {
                seed: clean,
                hashHex: h.toString(16).toUpperCase().padStart(8, '0'),
                weather: weathers[h % weathers.length],
                mutator: muts[(h >>> 3) % muts.length],
                affix: affs[(h >>> 6) % affs.length]
            };
        },

        armSeed(seedStr) {
            const pv = this.previewHash(seedStr);
            this.activeSeed = pv.seed;
            this.stats.armed++;
            if (typeof S !== 'undefined') S.runSeed = pv.seed;
            if (typeof SeededRun !== 'undefined' && SeededRun.activate) {
                try { SeededRun.activate(pv.seed); } catch (_) {}
            }
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('RUN SEED ARMED!', `${pv.seed} · ${pv.weather} · ${pv.affix.name}`, '🌱', '#72f2b4');
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .sst-modal')) this.openModal(pv.seed);
            return pv;
        },

        syncPreview(val) {
            const pv = this.previewHash(val);
            const box = document.getElementById('sst-pv-box');
            if (box) {
                box.innerHTML = `<span>Hash <b>#${pv.hashHex}</b></span><span>Forecast <b>${pv.weather}</b></span><span>Suggested Affix <b>${pv.affix.icon || ''} ${pv.affix.name}</b></span>`;
            }
        },

        openModal(seed = this.activeSeed || 'SACRED-777') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const pv = this.previewHash(seed);
            const daily = typeof Progression !== 'undefined' ? Progression.dailySeedKey?.() : 'TODAY';
            const weekly = typeof WeeklySpire !== 'undefined' ? WeeklySpire.thisWeek?.()?.seed : 'WEEKLY';

            const cards = CURATED.map(c =>
                `<button type="button" class="sst-card${this.activeSeed === c.seed ? ' is-on' : ''}" onclick="SeedStudio.armSeed('${c.seed}')">` +
                `<strong>${c.icon} ${c.name}</strong><code>${c.seed}</code><small>${c.desc}</small></button>`
            ).join('');

            G.popShow('🌱 Veteran Seed Studio & Curated Challenge Seeds',
                `<section class="sst-modal">` +
                `<div class="sst-top">` +
                `<input id="sst-in" type="text" class="sst-in" value="${pv.seed}" placeholder="Type any custom seed phrase…" oninput="SeedStudio.syncPreview(this.value)"/>` +
                `<button type="button" class="sst-arm" onclick="SeedStudio.armSeed(document.getElementById('sst-in').value)">⚡ Arm Seed</button>` +
                `</div>` +
                `<div id="sst-pv-box" class="sst-pv"><span>Hash <b>#${pv.hashHex}</b></span><span>Forecast <b>${pv.weather}</b></span><span>Suggested Affix <b>${pv.affix.icon || ''} ${pv.affix.name}</b></span></div>` +
                `<div class="sst-live">` +
                `<button type="button" class="sst-quick" onclick="SeedStudio.armSeed('DAILY-${daily}')">📅 Today’s Daily (${daily})</button>` +
                `<button type="button" class="sst-quick" onclick="SeedStudio.armSeed('${weekly}')">🏆 Weekly Spire (${weekly})</button>` +
                `</div>` +
                `<div class="sst-grid">${cards}</div>` +
                `</section>`, null, 'Close Studio');
            SFX.play?.('click');
            return true;
        }
    };

    window.SeedStudio = SeedStudio;
})();
