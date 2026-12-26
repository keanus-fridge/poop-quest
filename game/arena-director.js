// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXX — 101ST GIGA-WAVE!)
// LIVE ARENA SANDBOX DIRECTOR & CUSTOM ENCOUNTER SPAWNER
// Pick Biome, Weather Front, Boss Target & Fire Live VFX / Sandbox Duels!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const BIOMES = [
        { id: 'palace',      icon: '🎏', name: 'Koi Palace Sakura' },
        { id: 'throne',      icon: '👑', name: 'Royal Porcelain Throne' },
        { id: 'baths',       icon: '♨️', name: 'The Steam Court' },
        { id: 'gurgleworks', icon: '⚙️', name: 'Gurgleworks Foundry' },
        { id: 'dungeon',     icon: '🌑', name: 'The Ninth Stall' },
        { id: 'catacombs',   icon: '🌋', name: 'Abyssal Catacombs' }
    ];

    const WEATHERS = [
        { id: 'calm',        icon: '✨', name: 'Calm Porcelain' },
        { id: 'high_tide',   icon: '🌊', name: 'High Tide Surge' },
        { id: 'acid_mist',   icon: '☠️', name: 'Acidic Sewer Mist' },
        { id: 'arcane_storm', icon: '⚡', name: 'Arcane Pipe Storm' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const ArenaDirector = {
        BIOMES,
        WEATHERS,
        stats: { opens: 0, launches: 0, vfxTests: 0 },
        cfg: { biome: 'palace', weather: 'high_tide', bossIdx: 15 },

        set(key, val) {
            this.cfg[key] = key === 'bossIdx' ? Number(val) : String(val);
            this.openModal();
        },

        testVfx(kind) {
            this.stats.vfxTests++;
            try {
                if (kind === 'parry') Soundscape?.playSfx?.('parryRing');
                else if (kind === 'phase2') Soundscape?.playSfx?.('phaseShift');
                else if (kind === 'overdrive') Soundscape?.playSfx?.('overdriveSwell');
                if (typeof MilestoneToast !== 'undefined') {
                    MilestoneToast.push('ARENA DIRECTOR FX!', `Auditioned live ${kind.toUpperCase()} combat spectacle cue.`, '🎬', '#5ce2ff');
                }
            } catch (_) {}
            return true;
        },

        launchSandbox() {
            this.stats.launches++;
            if (typeof S !== 'undefined') {
                S._directorBiome = this.cfg.biome;
                S._weather = this.cfg.weather;
            }
            if (typeof BossTheater !== 'undefined' && typeof BossTheater.sparBoss === 'function') {
                return BossTheater.sparBoss(this.cfg.bossIdx);
            }
            return false;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const bosses = (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function') ? BossTheater.roster() : [];

            const biomeBtns = BIOMES.map(b =>
                `<button type="button" class="ad-pill${this.cfg.biome === b.id ? ' on' : ''}" onclick="ArenaDirector.set('biome','${b.id}')">${b.icon} ${esc(b.name)}</button>`
            ).join('');
            const wxBtns = WEATHERS.map(w =>
                `<button type="button" class="ad-pill${this.cfg.weather === w.id ? ' on' : ''}" onclick="ArenaDirector.set('weather','${w.id}')">${w.icon} ${esc(w.name)}</button>`
            ).join('');
            const bossOpts = bosses.map((b, i) =>
                `<option value="${i}"${i === this.cfg.bossIdx ? ' selected' : ''}>${esc(b.name)} (${b.hp} HP · ${b.phases}P)</option>`
            ).join('');

            const html = `<div class="ad-shell">` +
                `<section class="ad-box"><h4>🗺️ 1. Choose Arena Biome Stage (${BIOMES.length})</h4><div class="ad-pills">${biomeBtns}</div></section>` +
                `<section class="ad-box"><h4>🌦️ 2. Choose Sewer Weather Front (${WEATHERS.length})</h4><div class="ad-pills">${wxBtns}</div></section>` +
                `<section class="ad-box"><h4>👹 3. Target Boss & Live Spectacle Cues</h4>` +
                `<div class="ad-row">` +
                `<select onchange="ArenaDirector.set('bossIdx',this.value)">${bossOpts}</select>` +
                `<button type="button" class="ad-fx" onclick="ArenaDirector.testVfx('parry')">🛡️ Test Parry Cue</button>` +
                `<button type="button" class="ad-fx" onclick="ArenaDirector.testVfx('phase2')">🔥 Test Phase II Cue</button>` +
                `<button type="button" class="ad-fx" onclick="ArenaDirector.testVfx('overdrive')">✨ Test Overdrive Cue</button>` +
                `</div></section>` +
                `<button type="button" class="ad-go" onclick="ArenaDirector.launchSandbox()">🎬 Launch Custom Sandbox Encounter (Zero Run Risk!)</button>` +
                `</div>`;

            G.popShow('🎬 Live Arena Sandbox Director & Encounter Spawner', html, null, 'Close Arena Director');
            return true;
        }
    };

    window.ArenaDirector = ArenaDirector;
})();
