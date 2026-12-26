// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LIV — ACT II)
// INTERACTIVE TURN REPLAY THEATER & COMBAT TIMELINE SCRUBBER
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TurnReplay = {
        events: [],
        _idx: 0,
        _playTimer: 0,
        stats: { recorded: 0, opens: 0 },

        reset(state = (typeof S !== 'undefined' ? S : null)) {
            this.stop();
            this.events = [];
            this._idx = 0;
            if (state?.enemy) {
                this.record('start', `⚔️ Battle Started vs ${state.enemy.name}`, `Opening stance ready`, state);
            }
        },

        stop() {
            clearInterval(this._playTimer);
            this._playTimer = 0;
        },

        record(kind, title, detail = '', state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            const entry = {
                n: this.events.length + 1,
                turn: Number(state.turn) || 1,
                kind: kind || 'card',
                title: String(title || 'Action'),
                detail: String(detail || ''),
                heroHp: state.hero ? `${state.hero.hp}/${state.hero.maxHp}` : '—',
                heroBlk: Number(state.block) || 0,
                enemyName: state.enemy?.name || 'Foe',
                enemyHp: state.enemy ? `${state.enemy.hp}/${state.enemy.maxHp}` : '—',
                enemyBlk: Number(state.enemy?.block) || 0,
                energy: Number(state.energy) || 0
            };
            this.events.push(entry);
            if (this.events.length > 160) this.events.shift();
            this.stats.recorded++;
        },

        _kindMeta(kind) {
            const map = {
                start:    { icon: '⚔️', ink: '#ffd478', lbl: 'OPENING' },
                card:     { icon: '🃏', ink: '#74dcff', lbl: 'CARD PLAY' },
                combo:    { icon: '🔥', ink: '#ff8a48', lbl: 'COMBO FINISHER' },
                parry:    { icon: '🛡', ink: '#72f8b8', lbl: 'PERFECT PARRY' },
                stagger:  { icon: '💥', ink: '#ffe066', lbl: 'POISE BREAK' },
                assist:   { icon: '🤝', ink: '#c89cff', lbl: 'ALLY ASSIST' },
                summon:   { icon: '✦',  ink: '#ff78d4', lbl: 'SUMMON' },
                ultimate: { icon: '👑', ink: '#ff5258', lbl: 'ULTIMATE' },
                enemy:    { icon: '👹', ink: '#ff6e78', lbl: 'ENEMY MOVE' }
            };
            return map[kind] || map.card;
        },

        scrub(idx) {
            if (!this.events.length) return false;
            this._idx = Math.max(0, Math.min(this.events.length - 1, Number(idx) || 0));
            this._renderStage();
            return true;
        },

        step(delta) {
            return this.scrub(this._idx + delta);
        },

        togglePlay() {
            if (this._playTimer) {
                this.stop();
                this._renderStage();
                return false;
            }
            if (this._idx >= this.events.length - 1) this._idx = 0;
            this._playTimer = setInterval(() => {
                if (!document.querySelector('#game-popover .tr-modal')) { this.stop(); return; }
                if (this._idx >= this.events.length - 1) { this.stop(); this._renderStage(); return; }
                this._idx++;
                this._renderStage();
            }, 680);
            this._renderStage();
            return true;
        },

        _renderStage() {
            const modal = document.querySelector('#game-popover .tr-modal');
            if (!modal || !this.events.length) return;
            const e = this.events[this._idx] || this.events[0];
            const m = this._kindMeta(e.kind);
            const stage = modal.querySelector('.tr-stage');
            if (stage) {
                stage.style.setProperty('--tr-ink', m.ink);
                stage.innerHTML =
                    `<div class="tr-stage-top"><span class="tr-badge">${m.icon} ${m.lbl}</span><span class="tr-turn">TURN ${e.turn} · STEP ${this._idx + 1}/${this.events.length}</span></div>` +
                    `<strong class="tr-title">${e.title}</strong>` +
                    `<p class="tr-detail">${e.detail || 'Combat snapshot captured live.'}</p>` +
                    `<div class="tr-snap">` +
                    `<span>🐱 Hero: <b>${e.heroHp} HP</b> · 🛡 ${e.heroBlk} · ⚡ ${e.energy}</span>` +
                    `<span>👹 ${e.enemyName}: <b>${e.enemyHp} HP</b> · 🛡 ${e.enemyBlk}</span>` +
                    `</div>`;
            }
            const range = modal.querySelector('.tr-slider');
            if (range) range.value = String(this._idx);
            const playBtn = modal.querySelector('.tr-play-btn');
            if (playBtn) playBtn.textContent = this._playTimer ? '⏸ Pause' : '▶ Auto-Play';
            modal.querySelectorAll('.tr-row').forEach((row, i) => {
                row.classList.toggle('is-cur', i === this._idx);
            });
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stop();
            this.stats.opens++;
            if (!this.events.length) {
                this.record('start', '⚔️ Arena Ready', 'Play cards or end a turn to record live steps.', typeof S !== 'undefined' ? S : null);
            }
            this._idx = Math.max(0, this.events.length - 1);
            const rows = this.events.map((e, i) => {
                const m = this._kindMeta(e.kind);
                return `<button type="button" class="tr-row${i === this._idx ? ' is-cur' : ''}" onclick="TurnReplay.scrub(${i})">` +
                    `<span>T${e.turn}</span><b>${m.icon} ${e.title}</b><small>${e.enemyHp}</small></button>`;
            }).join('');

            G.popShow('🎬 Turn Replay Theater · Combat Timeline Scrubber',
                `<section class="tr-modal">` +
                `<div class="tr-stage"></div>` +
                `<div class="tr-controls">` +
                `<button type="button" class="tr-btn" onclick="TurnReplay.step(-1)">⏮ Prev</button>` +
                `<button type="button" class="tr-btn tr-play-btn" onclick="TurnReplay.togglePlay()">▶ Auto-Play</button>` +
                `<button type="button" class="tr-btn" onclick="TurnReplay.step(1)">⏭ Next</button>` +
                `<input type="range" class="tr-slider" min="0" max="${Math.max(0, this.events.length - 1)}" value="${this._idx}" oninput="TurnReplay.scrub(this.value)" />` +
                `</div>` +
                `<div class="tr-list">${rows}</div>` +
                `</section>`, null, 'Close Replay');
            this._renderStage();
            SFX.play?.('click');
            return true;
        }
    };

    window.TurnReplay = TurnReplay;
})();
