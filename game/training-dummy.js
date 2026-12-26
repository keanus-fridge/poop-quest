// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXI — ACT V)
// ZERO-RISK SPARRING ARENA ("THE PORCELAIN AUTOMATON" 999 HP DUMMY!)
// Test Blueprints, 8-Combos, Mod Cards & Pantheon Resonances Risk-Free!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TrainingDummy = {
        active: false,
        _snapshot: null,
        stats: { sessions: 0 },

        enter() {
            if (typeof S === 'undefined' || typeof G === 'undefined') return false;
            document.getElementById('game-popover')?.hidePopover?.();
            document.getElementById('pq-homecoming')?.close?.();
            if (!this.active) {
                this._snapshot = {
                    screen: S.screen,
                    heroHp: S.hero?.hp,
                    heroMaxHp: S.hero?.maxHp,
                    stress: S.stress,
                    atp: S.atp,
                    mapCurrent: S.mapCurrent
                };
            }
            this.active = true;
            this.stats.sessions++;

            const base = (typeof ENEMIES !== 'undefined' && ENEMIES[0]) ? ENEMIES[0] : {};
            const dummy = {
                ...base,
                name: 'Porcelain Automaton',
                maxHp: 999,
                hp: 999,
                intro: 'Zero-Risk Sparring Dummy · Test Combos, Runes, Mod Cards & Tier-9 Resonances!',
                isElite: false,
                isBoss: false,
                moves: [
                    { name: 'Clockwork Guard', type: 'block', val: 12 },
                    { name: 'Polite Plunger Tap', type: 'attack', val: 2 }
                ]
            };
            S._practiceDummy = true;
            S._corridorEnemy = dummy;
            if (!S.deck?.length && typeof G.quickAutoPrep === 'function') G.quickAutoPrep();
            G.startFight(false, 'training-dummy');
            if (S.enemy) {
                S.enemy.name = 'Porcelain Automaton';
                S.enemy.maxHp = 999;
                S.enemy.hp = 999;
                S.enemy.block = 20;
                S.enemy._poise = 4;
                S.enemy._maxPoise = 4;
            }
            S.energy = Math.max(4, S.energy || 4);
            S.pounceCharge = 3;
            if (S.duel && typeof mkInst === 'function') {
                S.duel.echoes = [mkInst('basic_punch'), mkInst('guard_up')];
                S.duel.used = null;
                Duel?.refresh?.();
            }
            this._mountExitButton();
            G.updateFightUI?.();
            G.addLog?.('🥊 SPARRING ARENA ACTIVE · Porcelain Automaton (999 HP · 20 Block · 4 Poise) — Zero run risk!', 'heal');
            if (typeof MilestoneToast !== 'undefined') MilestoneToast.push('SPARRING ARENA READY!', '999 HP Automaton · 4⚡ · Duel & Limit Primed!', '🥊', '#68dcff');
            return true;
        },

        _mountExitButton() {
            const top = document.querySelector('#s-fight .f-top') || document.querySelector('#s-fight .f-arena');
            if (!top) return;
            let btn = document.getElementById('td-exit-btn');
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'td-exit-btn';
                btn.className = 'td-exit-btn';
                btn.onclick = () => this.exit();
                top.append(btn);
            }
            btn.textContent = '🥊 Exit Sparring';
            btn.title = 'Leave the zero-risk Sparring Arena and restore your campaign state untouched!';
        },

        exit() {
            if (!this.active) return false;
            this.active = false;
            if (typeof S !== 'undefined') {
                S._practiceDummy = false;
                if (this._snapshot) {
                    if (S.hero && Number.isFinite(this._snapshot.heroHp)) S.hero.hp = this._snapshot.heroHp;
                    if (Number.isFinite(this._snapshot.stress)) S.stress = this._snapshot.stress;
                    if (Number.isFinite(this._snapshot.atp)) S.atp = this._snapshot.atp;
                    S.mapCurrent = this._snapshot.mapCurrent;
                }
            }
            document.getElementById('td-exit-btn')?.remove();
            const back = this._snapshot?.screen === 'map' ? 'map' : 'house';
            this._snapshot = null;
            if (typeof G !== 'undefined') {
                if (back === 'map') G.showMap?.();
                else G.show?.('house');
            }
            SFX.play?.('click');
            return true;
        }
    };

    window.TrainingDummy = TrainingDummy;
})();
