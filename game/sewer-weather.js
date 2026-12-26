// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LV — ACT II)
// DYNAMIC SEWER TIDE & DUNGEON WEATHER SYSTEM
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const WEATHERS = Object.freeze({
        calm: {
            id: 'calm', icon: '🌙', name: 'Eclipse Calm', ink: '#9cc2d8',
            desc: 'Steady subterranean air · No elemental weather modifiers active.'
        },
        high_tide: {
            id: 'high_tide', icon: '🌊', name: 'High Tide Surge', ink: '#5ee8ff',
            desc: 'Rising cistern waters: Block cards gain +2 extra Block · Spice attacks deal −1 DMG.'
        },
        scalding_steam: {
            id: 'scalding_steam', icon: '♨️', name: 'Scalding Steam Front', ink: '#ff8a48',
            desc: 'Superheated pipes: Spice & 2+ Cost Attacks deal +2 Bonus DMG · +0.25 Stress on Turn 2+.'
        },
        acid_drizzle: {
            id: 'acid_drizzle', icon: '☣️', name: 'Acid Drizzle', ink: '#7dff66',
            desc: 'Corrosive mist: All Attacks pierce +1 Enemy Block · Poison cards inflict +1 extra Poison!'
        }
    });

    const ORDER = ['calm', 'high_tide', 'scalding_steam', 'acid_drizzle'];

    const SewerWeather = {
        WEATHERS,
        active: 'calm',
        stats: { changes: 0, procs: 0 },

        current() {
            return WEATHERS[this.active] || WEATHERS.calm;
        },

        // Deterministic per-node weather! Keeps n0 (Floor 1 tutorial/baseline node) Eclipse Calm so zero baseline drift!
        rollForNode(nodeId = null, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) { this.set('calm', state); return this.current(); }
            const nid = String(nodeId || state.mapCurrent || 'n0');
            if (nid === 'n0') {
                this.set('calm', state);
                return this.current();
            }
            let hash = 0;
            const key = `${nid}:${state.runSeed || 'std'}:${state.endlessLoop || 1}`;
            for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
            const pick = ORDER[1 + (hash % (ORDER.length - 1))];
            this.set(pick, state);
            return this.current();
        },

        set(id, state = (typeof S !== 'undefined' ? S : null)) {
            if (!WEATHERS[id]) return false;
            this.active = id;
            this.stats.changes++;
            if (state) state._sewerWeather = id;
            this.syncVisuals(state);
            return true;
        },

        adjustBlock(blk, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || this.active !== 'high_tide') return blk;
            this.stats.procs++;
            return blk + 2;
        },

        adjustAttack(raw, card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card || card.type !== 'attack') return raw;
            const isSpice = /spicy|hot|capsaicin|pyro/i.test(`${card.sp || ''} ${card.name || ''}`);
            if (this.active === 'scalding_steam' && (isSpice || Number(card.cost) >= 2)) {
                this.stats.procs++;
                return raw + 2;
            }
            if (this.active === 'high_tide' && isSpice) {
                return Math.max(1, raw - 1);
            }
            return raw;
        },

        extraPierce(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return 0;
            return this.active === 'acid_drizzle' ? 1 : 0;
        },

        onTurnStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.active === 'scalding_steam' && (state.turn || 1) > 1) {
                state.stress = Math.min(15, Math.round(((state.stress || 0) + 0.25) * 100) / 100);
                this.stats.procs++;
            }
        },

        onAfterCard(card, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin || !card || this.active !== 'acid_drizzle') return;
            if (state.enemy?.hp > 0 && /poison|toxic|venom|plague|miasma|moth_veil/i.test(`${card.sp || ''} ${card.desc || ''}`)) {
                state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 1);
                this.stats.procs++;
            }
        },

        syncVisuals(state = (typeof S !== 'undefined' ? S : null)) {
            const w = this.current();
            const fight = document.getElementById('s-fight');
            if (fight) {
                fight.dataset.weather = w.id;
                const arena = fight.querySelector('.f-arena');
                if (arena) {
                    let fx = document.getElementById('sw-weather-fx');
                    if (w.id === 'calm') {
                        fx?.remove();
                    } else {
                        if (!fx) {
                            fx = document.createElement('div');
                            fx.id = 'sw-weather-fx';
                            fx.className = 'sw-weather-fx';
                            fx.setAttribute('aria-hidden', 'true');
                            arena.append(fx);
                        }
                        fx.dataset.weather = w.id;
                    }
                }
                const hdr = fight.querySelector('.f-top') || fight.querySelector('.f-hdr-left') || fight.querySelector('.f-hdr') || fight.querySelector('.f-arena');
                if (hdr && (!state || state.screen === 'fight')) {
                    let chip = document.getElementById('sw-weather-chip');
                    if (!chip) {
                        chip = document.createElement('button');
                        chip.type = 'button';
                        chip.id = 'sw-weather-chip';
                        chip.className = 'sw-weather-chip';
                        chip.onclick = () => this.openForecast();
                        hdr.append(chip);
                    }
                    chip.style.setProperty('--sw-ink', w.ink);
                    chip.textContent = `${w.icon} ${w.name}`;
                    chip.title = `${w.name}: ${w.desc} Click to view Dungeon Weather Guide!`;
                }
            }
        },

        openForecast() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const cur = this.current();
            const rows = ORDER.map(id => {
                const w = WEATHERS[id];
                const on = id === cur.id;
                return `<div class="sw-row${on ? ' is-on' : ''}" style="--sw-ink:${w.ink}">` +
                    `<strong>${w.icon} ${w.name}${on ? ' · ACTIVE' : ''}</strong><small>${w.desc}</small></div>`;
            }).join('');
            G.popShow('🌊 Dynamic Sewer Tide & Floor Weather',
                `<section class="sw-modal"><p class="sw-sub">Each dungeon chamber rolls an active subterranean weather front affecting tactics for both sides.</p><div class="sw-list">${rows}</div></section>`,
                null, 'Close Forecast');
            SFX.play?.('click');
            return true;
        }
    };

    window.SewerWeather = SewerWeather;
})();
