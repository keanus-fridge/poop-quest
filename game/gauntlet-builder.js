// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XC — ACT X)
// CUSTOM ARENA GAUNTLET BUILDER ("DUNGEON ARCHITECT" + PQGB1: SHARE CODES)
// Compose Custom 3-to-5-Boss Playlists, Weather & Affixes · 0-Risk Launch
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const WEATHERS = [
        { id: 'calm',      label: '🌙 Eclipse Calm' },
        { id: 'high_tide', label: '🌊 High Tide (+2 Blk)' },
        { id: 'steam',     label: '♨️ Scalding Steam (+2 DMG)' },
        { id: 'acid',      label: '☣️ Acid Drizzle (+1 Pierce)' }
    ];

    const GauntletBuilder = {
        WEATHERS,
        lineup: [0, 12, 14], // Cat Ninja -> Goldie -> Mega Cat
        weather: 'steam',
        affix: 'hasted',
        stats: { opens: 0, launches: 0 },

        roster() {
            return typeof BossTheater !== 'undefined' ? BossTheater.roster() : [];
        },

        toggleBoss(idx) {
            const i = Number(idx);
            const pos = this.lineup.indexOf(i);
            if (pos >= 0) {
                if (this.lineup.length > 1) this.lineup.splice(pos, 1);
            } else if (this.lineup.length < 5) {
                this.lineup.push(i);
            }
            if (document.querySelector('#game-popover .gb-modal')) this.openModal();
            return [...this.lineup];
        },

        setWeather(id) {
            if (WEATHERS.some(w => w.id === id)) this.weather = id;
            if (document.querySelector('#game-popover .gb-modal')) this.openModal();
        },

        setAffix(id) {
            this.affix = id;
            if (document.querySelector('#game-popover .gb-modal')) this.openModal();
        },

        encode() {
            return `PQGB1:${this.lineup.join(',')}|${this.weather}|${this.affix}`;
        },

        decode(code) {
            const raw = String(code || '').trim();
            if (!raw.startsWith('PQGB1:')) return { ok: false, msg: 'Must start with PQGB1:' };
            const [idxs, wx, af] = raw.slice(6).split('|');
            const parsed = (idxs || '').split(',').map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < 16).slice(0, 5);
            if (!parsed.length) return { ok: false, msg: 'No valid boss indices in code.' };
            this.lineup = [...new Set(parsed)];
            if (WEATHERS.some(w => w.id === wx)) this.weather = wx;
            if (af) this.affix = af;
            return { ok: true, lineup: [...this.lineup], weather: this.weather, affix: this.affix };
        },

        launch() {
            if (!this.lineup.length || typeof BossTheater === 'undefined') return false;
            this.stats.launches++;
            if (typeof S !== 'undefined') {
                S._customGauntlet = { lineup: [...this.lineup], weather: this.weather, affix: this.affix };
                S._weeklyAffixes = this.affix && this.affix !== 'none' ? [this.affix] : [];
            }
            const ok = BossTheater.sparBoss(this.lineup[0]);
            if (ok && typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('CUSTOM GAUNTLET LIVE!', `${this.lineup.length}-Boss Playlist · ${this.weather.toUpperCase()} · Zero run risk!`, '🏗️', '#ffad58');
            }
            return ok;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.roster();
            const affixes = [{ id: 'none', name: 'No Affix' }, ...(typeof WeeklySpire !== 'undefined' ? WeeklySpire.AFFIXES : [])];
            const pickedNames = this.lineup.map((i, n) => `<span class="gb-pick">${n + 1}. ${list[i]?.name || 'Boss'}</span>`).join('');

            const bossGrid = list.map((b, i) => {
                const pos = this.lineup.indexOf(i);
                return `<button type="button" class="gb-boss${pos >= 0 ? ' is-on' : ''}" onclick="GauntletBuilder.toggleBoss(${i})">` +
                    `<strong>${pos >= 0 ? `#${pos + 1} ` : ''}${b.name}</strong><small>${b.hp} HP · ${b.phases}P</small></button>`;
            }).join('');

            const wxOpts = WEATHERS.map(w =>
                `<button type="button" class="gb-chip${this.weather === w.id ? ' is-on' : ''}" onclick="GauntletBuilder.setWeather('${w.id}')">${w.label}</button>`
            ).join('');

            const afOpts = affixes.map(a =>
                `<button type="button" class="gb-chip${this.affix === a.id ? ' is-on' : ''}" onclick="GauntletBuilder.setAffix('${a.id}')">${a.icon || '✨'} ${a.name}</button>`
            ).join('');

            G.popShow('🏗️ Dungeon Architect · Custom Boss Gauntlet Builder',
                `<section class="gb-modal">` +
                `<div class="gb-lineup"><strong>Playlist (${this.lineup.length}/5):</strong><div class="gb-picks">${pickedNames}</div></div>` +
                `<div class="gb-grid">${bossGrid}</div>` +
                `<div class="gb-mods"><div><label>Weather Front:</label><div class="gb-chips">${wxOpts}</div></div>` +
                `<div><label>Boss Affix:</label><div class="gb-chips">${afOpts}</div></div></div>` +
                `<div class="gb-foot"><code class="gb-code">${this.encode()}</code>` +
                `<button type="button" class="gb-go" onclick="GauntletBuilder.launch()">⚔️ Launch Gauntlet (0 Risk)</button></div>` +
                `</section>`, null, 'Close Architect');
            SFX.play?.('click');
            return true;
        }
    };

    window.GauntletBuilder = GauntletBuilder;
})();
