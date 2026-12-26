// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXL — ACT XXIII · S2)
// INTERACTIVE PERFECT PARRY & FF8/FF9 QTE OVERDRIVE REFLEX DOJO
// Live Timing Bar Mini-Game · 3 Speed Tiers · Streak & Delta Tracking!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SPEEDS = [
        { id: 'std',   label: 'Standard (1.0×)',      mult: 1.0,  sweet: 16 },
        { id: 'hard',  label: 'Pro Hard (1.35×)',     mult: 1.35, sweet: 12 },
        { id: 'fury',  label: 'Phase II Fury (1.75×)', mult: 1.75, sweet: 9 }
    ];

    const ParryDojo = {
        SPEEDS,
        stats: { opens: 0, attempts: 0, perfects: 0, streak: 0, bestStreak: 0 },
        _speedId: 'hard',
        _pos: 50,
        _dir: 1,
        _raf: 0,
        _lastTs: 0,
        _lastMsg: 'Hit [SPACE] or click PARRY NOW inside the golden sweet-spot!',

        stopLoop() {
            if (this._raf) {
                cancelAnimationFrame(this._raf);
                this._raf = 0;
            }
        },

        startLoop() {
            this.stopLoop();
            this._lastTs = performance.now();
            const step = (now) => {
                const bar = document.getElementById('pd-needle');
                if (!bar || !document.getElementById('game-popover')?.matches(':popover-open')) {
                    this.stopLoop();
                    return;
                }
                const dt = Math.min(50, now - this._lastTs) / 1000;
                this._lastTs = now;
                const sp = SPEEDS.find(x => x.id === this._speedId) || SPEEDS[1];
                this._pos += this._dir * dt * 88 * sp.mult;
                if (this._pos >= 98) { this._pos = 98; this._dir = -1; }
                else if (this._pos <= 2) { this._pos = 2; this._dir = 1; }
                bar.style.left = `${this._pos.toFixed(1)}%`;
                this._raf = requestAnimationFrame(step);
            };
            this._raf = requestAnimationFrame(step);
        },

        setSpeed(id) {
            this._speedId = id || 'hard';
            this.openModal();
        },

        strike(forcePos) {
            const pos = Number.isFinite(forcePos) ? Number(forcePos) : this._pos;
            const sp = SPEEDS.find(x => x.id === this._speedId) || SPEEDS[1];
            const dist = Math.abs(pos - 50);
            const isPerfect = dist <= sp.sweet / 2;
            const isGood = !isPerfect && dist <= sp.sweet * 1.35;
            this.stats.attempts++;

            if (isPerfect) {
                this.stats.perfects++;
                this.stats.streak++;
                this.stats.bestStreak = Math.max(this.stats.bestStreak, this.stats.streak);
                this._lastMsg = `⚡ PERFECT PARRY & OVERDRIVE! (Δ ${dist.toFixed(1)}% · +25% DMG & +1⚡)`;
                try { Soundscape?.playSfx?.('parryRing'); } catch (_) {}
            } else if (isGood) {
                this.stats.streak = 0;
                this._lastMsg = `🛡️ SOLID GUARD! (Δ ${dist.toFixed(1)}% — close to sweet-spot!)`;
                try { Soundscape?.playSfx?.('shield'); } catch (_) {}
            } else {
                this.stats.streak = 0;
                this._lastMsg = `💥 TOO EARLY / LATE (Δ ${dist.toFixed(1)}%) — Watch the golden zone!`;
                try { Soundscape?.playSfx?.('enemyHit'); } catch (_) {}
            }

            const msgEl = document.getElementById('pd-msg');
            if (msgEl) msgEl.textContent = this._lastMsg;
            const stEl = document.getElementById('pd-stats');
            if (stEl) {
                const rate = this.stats.attempts ? Math.round((this.stats.perfects / this.stats.attempts) * 100) : 0;
                stEl.innerHTML = `<span>Streak: <b>${this.stats.streak}</b></span><span>Best: <b>${this.stats.bestStreak}</b></span><span>Perfect Rate: <b>${rate}%</b> (${this.stats.perfects}/${this.stats.attempts})</span>`;
            }
            return { isPerfect, isGood, dist };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const sp = SPEEDS.find(x => x.id === this._speedId) || SPEEDS[1];
            const rate = this.stats.attempts ? Math.round((this.stats.perfects / this.stats.attempts) * 100) : 0;

            const pills = SPEEDS.map(s =>
                `<button type="button" class="pd-pill${s.id === this._speedId ? ' on' : ''}" onclick="ParryDojo.setSpeed('${s.id}')">${s.label}</button>`
            ).join('');

            const html = `<div class="pd-shell">` +
                `<div class="pd-bar"><div class="pd-pills">${pills}</div><div id="pd-stats" class="pd-stats"><span>Streak: <b>${this.stats.streak}</b></span><span>Best: <b>${this.stats.bestStreak}</b></span><span>Perfect Rate: <b>${rate}%</b> (${this.stats.perfects}/${this.stats.attempts})</span></div></div>` +
                `<div class="pd-arena">` +
                `<div class="pd-track"><div class="pd-sweet" style="width:${sp.sweet}%"></div><div id="pd-needle" class="pd-needle" style="left:${this._pos}%"></div></div>` +
                `<div id="pd-msg" class="pd-msg">${this._lastMsg}</div>` +
                `<button type="button" class="pd-hit" onclick="ParryDojo.strike()">🛡️ PARRY / OVERDRIVE NOW! ([SPACE])</button>` +
                `</div></div>`;

            G.popShow('🛡️ Perfect Parry & FF9 QTE Overdrive Reflex Dojo', html, null, 'Close Reflex Dojo');
            this.startLoop();
            return true;
        }
    };

    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && document.querySelector('#game-popover:popover-open .pd-shell')) {
            e.preventDefault();
            ParryDojo.strike();
        }
    });

    window.ParryDojo = ParryDojo;
})();
