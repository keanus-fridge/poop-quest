// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LIX — ACT II FINALE)
// LOCAL 2P CO-OP HOTSEAT HANDOFF & BOSS RUSH CHAOS MODIFIER WHEEL
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const WHEEL_MODS = Object.freeze([
        { id: 'overclock',  icon: '⚡', name: 'Overclocked Arena',  ink: '#ffe066', desc: '+1 Bonus Energy on Turn 1 of every fight!' },
        { id: 'poise_rush', icon: '💥', name: 'Shatter Frenzy',     ink: '#ff8a48', desc: 'Shave −1 Enemy Poise automatically at Fight Start!' },
        { id: 'glass_fort', icon: '🛡', name: 'Glass Bastion',      ink: '#68dcff', desc: '+6 Opening Block for Hero, Enemies +1 ATK!' },
        { id: 'toxic_fog',  icon: '☠️', name: 'Toxic Pit Fog',      ink: '#7dff66', desc: 'Enemies start every fight with +3 Poison!' },
        { id: 'jackpot',    icon: '💰', name: 'Jackpot Colosseum',  ink: '#ffd470', desc: 'Double ATP reward (+25 bonus ATP) on victory!' },
        { id: 'hyper_lim',  icon: '👑', name: 'Hyper Overdrive',    ink: '#ff78d4', desc: 'Start every fight with +2 Limit Charge!' }
    ]);

    const CoopHotseat = {
        WHEEL_MODS,
        enabled: false,
        pilot: 1, // 1 = P1 Hero Commander, 2 = P2 Squad Tactician
        activeMod: null,
        stats: { handoffs: 0, spins: 0 },

        toggleCoop(on = !this.enabled) {
            this.enabled = !!on;
            this.pilot = 1;
            this.syncHud();
            SFX.play?.('click');
            return this.enabled;
        },

        passControl() {
            if (!this.enabled) return false;
            this.pilot = this.pilot === 1 ? 2 : 1;
            this.stats.handoffs++;
            this.syncHud();
            const label = this.pilot === 1
                ? '🎮 P1 HERO COMMANDER · Play Hero Cards & Limits!'
                : '🐾 P2 SQUAD TACTICIAN · Fire Tag-Ins, Formations, Props & Belt!';
            G.addLog?.(label, 'sys');
            G.spawnFloatingText?.('hero-box', this.pilot === 1 ? '🎮 P1 TURN!' : '🐾 P2 SQUAD TURN!', 'ft-heal');
            SFX.play?.('click');
            return true;
        },

        spinWheel(forcedId = null) {
            const pick = forcedId
                ? (WHEEL_MODS.find(m => m.id === forcedId) || WHEEL_MODS[0])
                : WHEEL_MODS[Math.floor(Math.random() * WHEEL_MODS.length)];
            this.activeMod = pick;
            this.stats.spins++;
            G.addLog?.(`🎡 CHAOS WHEEL LOCKED · ${pick.icon} ${pick.name}: ${pick.desc}`, 'heal');
            SFX.play?.('loot');
            return pick;
        },

        clearMod() {
            this.activeMod = null;
        },

        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            this.pilot = 1;
            this.syncHud();
            const m = this.activeMod;
            if (!m) return;
            if (m.id === 'overclock') state.energy = (state.energy || 0) + 1;
            if (m.id === 'poise_rush' && typeof BreakGauge !== 'undefined') BreakGauge.shave(1, 'heavy', state);
            if (m.id === 'glass_fort') { state.block = (state.block || 0) + 6; if (state.enemy) state.enemy.atkBonus = (state.enemy.atkBonus || 0) + 1; }
            if (m.id === 'toxic_fog' && state.enemy?.buffs) state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 3);
            if (m.id === 'hyper_lim') state.pounceCharge = Math.min(4, (state.pounceCharge || 0) + 2);
        },

        onFightWon(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if (this.activeMod?.id === 'jackpot') {
                state.atp = (state.atp || 0) + 25;
                G.addLog?.('💰 Jackpot Wheel Bonus: +25 ATP!', 'heal');
            }
        },

        syncHud() {
            const top = document.querySelector('#s-fight .f-top') || document.querySelector('#s-fight .f-hdr') || document.querySelector('#s-fight .f-arena');
            if (!top) return;
            let pill = document.getElementById('ch-turn-pill');
            if (!this.enabled) {
                pill?.remove();
                return;
            }
            if (!pill) {
                pill = document.createElement('button');
                pill.type = 'button';
                pill.id = 'ch-turn-pill';
                pill.className = 'ch-turn-pill';
                pill.onclick = () => this.passControl();
                top.append(pill);
            }
            pill.dataset.pilot = String(this.pilot);
            pill.textContent = this.pilot === 1 ? '🤝 P1 HERO · Pass → P2' : '🤝 P2 SQUAD · Pass → P1';
            pill.title = 'Local 2-Player Co-Op Hotseat: Click to hand control between P1 (Hero) and P2 (Squad/Formations/Belt)!';
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const wheelHtml = WHEEL_MODS.map(m => {
                const on = this.activeMod?.id === m.id;
                return `<div class="ch-slice${on ? ' is-on' : ''}" style="--ch-ink:${m.ink}"><strong>${m.icon} ${m.name}</strong><small>${m.desc}</small></div>`;
            }).join('');

            G.popShow('🤝 Local 2P Co-Op Hotseat & Chaos Modifier Wheel',
                `<section class="ch-modal">` +
                `<div class="ch-coop-box">` +
                `<div><h4>🎮 Local 2-Player Pass-and-Play Co-Op</h4><p><b>Player 1 (Hero Commander):</b> Plays Hero cards, combos &amp; Ultimates. <b>Player 2 (Squad Tactician):</b> Controls Companion Tag-Ins, Formations, Arena Props &amp; Field Kit Belt!</p></div>` +
                `<button type="button" class="btn-gold ch-toggle-btn" onclick="CoopHotseat.toggleCoop();CoopHotseat.openModal()">${this.enabled ? '✓ 2P Co-Op ON (Disable)' : '🤝 Enable 2P Co-Op'}</button>` +
                `</div>` +
                `<div class="ch-wheel-head"><h4>🎡 Boss Rush &amp; Run Chaos Modifier Wheel</h4>` +
                `<div style="display:flex;gap:6px"><button type="button" class="ch-spin-btn" onclick="CoopHotseat.spinWheel();CoopHotseat.openModal()">🎲 Spin Wheel</button>` +
                `<button type="button" class="ch-clear-btn" ${this.activeMod ? '' : 'disabled'} onclick="CoopHotseat.clearMod();CoopHotseat.openModal()">Clear</button></div></div>` +
                `<div class="ch-grid">${wheelHtml}</div>` +
                `</section>`, null, 'Close');
            SFX.play?.('click');
            return true;
        }
    };

    window.CoopHotseat = CoopHotseat;
})();
