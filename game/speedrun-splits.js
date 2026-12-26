// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXIII — ACT VI)
// PRO SPEEDRUN LIVESPLIT HUD, PERSONAL BESTS & GOLD SPLITS (ALT+T)
// Zero new localStorage keys — persisted inside Progression.read().speedSplits
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SEGMENTS = [
        { id: 'f1', label: 'Floor I · Gurgleworks' },
        { id: 'f2', label: 'Floor II · Koi Palace' },
        { id: 'f3', label: 'Floor III · Steam Court' },
        { id: 'f4', label: 'Royal Throne · Mega Cat' },
        { id: 'f5', label: 'Floor IV · Emperor Clog' }
    ];

    const SpeedrunSplits = {
        SEGMENTS,
        visible: false,
        running: false,
        startedAt: 0,
        elapsedMs: 0,
        splits: {},
        _raf: null,
        _lastPaint: 0,
        stats: { opens: 0, splitsRecorded: 0 },

        fmt(ms) {
            const safe = Math.max(0, Math.round(Number(ms) || 0));
            const tenths = Math.floor((safe % 1000) / 100);
            const totalSec = Math.floor(safe / 1000);
            const sec = totalSec % 60;
            const min = Math.floor(totalSec / 60);
            return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${tenths}`;
        },

        fmtDelta(deltaMs) {
            if (!Number.isFinite(deltaMs)) return '—';
            const sign = deltaMs <= 0 ? '−' : '+';
            return `${sign}${this.fmt(Math.abs(deltaMs))}`;
        },

        readStore() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            const ss = d.speedSplits && typeof d.speedSplits === 'object' ? d.speedSplits : {};
            return {
                pbTotalMs: Math.max(0, Number(ss.pbTotalMs) || 0),
                pbSplits: ss.pbSplits && typeof ss.pbSplits === 'object' ? { ...ss.pbSplits } : {},
                bestSplits: ss.bestSplits && typeof ss.bestSplits === 'object' ? { ...ss.bestSplits } : {}
            };
        },

        writeStore(next) {
            if (typeof Progression === 'undefined') return;
            const cur = Progression.read();
            cur.speedSplits = next;
            Progression.write(cur);
        },

        nowMs() {
            return this.running ? (Date.now() - this.startedAt) : this.elapsedMs;
        },

        startRun(force = false) {
            if (this.running && !force) return;
            this.startedAt = Date.now();
            this.elapsedMs = 0;
            this.splits = {};
            this.running = true;
            this._loop();
            this.syncOverlay();
        },

        reset() {
            this.running = false;
            this.startedAt = 0;
            this.elapsedMs = 0;
            this.splits = {};
            if (this._raf) { cancelAnimationFrame(this._raf); this._raf = null; }
            this.syncOverlay();
        },

        recordSplit(segId) {
            if (!SEGMENTS.some(s => s.id === segId)) return null;
            if (!this.running && !this.elapsedMs) this.startRun(true);
            const splitMs = Math.max(100, this.nowMs());
            const prevIdx = SEGMENTS.findIndex(s => s.id === segId) - 1;
            const prevCumulative = prevIdx >= 0 ? (this.splits[SEGMENTS[prevIdx].id]?.timeMs || 0) : 0;
            const segDuration = Math.max(100, splitMs - prevCumulative);

            const store = this.readStore();
            const pbRef = store.pbSplits[segId];
            const deltaMs = Number.isFinite(pbRef) && pbRef > 0 ? (splitMs - pbRef) : null;
            const prevBestSeg = store.bestSplits[segId];
            const isGold = !prevBestSeg || segDuration < prevBestSeg;
            if (isGold) {
                store.bestSplits[segId] = segDuration;
                this.writeStore(store);
            }

            const entry = { timeMs: splitMs, segDuration, deltaMs, isGold };
            this.splits[segId] = entry;
            this.stats.splitsRecorded++;
            this.syncOverlay();
            if (isGold && this.visible && typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('GOLD SPLIT ★', `${SEGMENTS.find(s => s.id === segId)?.label} · ${this.fmt(splitMs)}`, '⏱️', '#ffe066');
            }
            return entry;
        },

        finishRun(won = true) {
            if (!this.running && !this.elapsedMs) return null;
            this.elapsedMs = this.nowMs();
            this.running = false;
            if (this._raf) { cancelAnimationFrame(this._raf); this._raf = null; }
            if (won) {
                const store = this.readStore();
                const isNewPB = !store.pbTotalMs || this.elapsedMs < store.pbTotalMs;
                if (isNewPB) {
                    store.pbTotalMs = this.elapsedMs;
                    SEGMENTS.forEach(s => {
                        if (this.splits[s.id]?.timeMs) store.pbSplits[s.id] = this.splits[s.id].timeMs;
                    });
                    this.writeStore(store);
                }
                this.syncOverlay();
                return { totalMs: this.elapsedMs, isNewPB };
            }
            this.syncOverlay();
            return { totalMs: this.elapsedMs, isNewPB: false };
        },

        sumOfBest() {
            const store = this.readStore();
            return SEGMENTS.reduce((sum, s) => sum + (Number(store.bestSplits[s.id]) || 0), 0);
        },

        toggle(force) {
            this.visible = typeof force === 'boolean' ? force : !this.visible;
            if (this.visible && !this.running && !this.elapsedMs) this.startRun(true);
            this.syncOverlay();
            if (this.visible && this.running) this._loop();
            SFX.play?.('click');
            return this.visible;
        },

        _loop() {
            if (!this.running || !this.visible) return;
            const t = performance.now();
            if (t - this._lastPaint >= 90) {
                this._lastPaint = t;
                const clk = document.getElementById('ss-clock-val');
                if (clk) clk.textContent = this.fmt(this.nowMs());
            }
            this._raf = requestAnimationFrame(() => this._loop());
        },

        syncOverlay() {
            let hud = document.getElementById('ss-hud');
            if (!this.visible) {
                hud?.remove();
                return;
            }
            if (!hud) {
                hud = document.createElement('aside');
                hud.id = 'ss-hud';
                hud.className = 'ss-hud';
                document.body.append(hud);
            }
            const store = this.readStore();
            const rows = SEGMENTS.map(seg => {
                const cur = this.splits[seg.id];
                const pb = store.pbSplits[seg.id];
                const deltaCls = cur?.isGold ? 'is-gold' : (cur && cur.deltaMs !== null ? (cur.deltaMs <= 0 ? 'is-ahead' : 'is-behind') : '');
                const deltaStr = cur?.isGold ? `★ ${cur.deltaMs !== null ? this.fmtDelta(cur.deltaMs) : 'GOLD'}` : (cur && cur.deltaMs !== null ? this.fmtDelta(cur.deltaMs) : '');
                const tStr = cur ? this.fmt(cur.timeMs) : (pb ? this.fmt(pb) : '—');
                return `<div class="ss-row${cur ? ' is-done' : ''}">` +
                    `<span class="ss-seg">${seg.label.split('·')[0].trim()}</span>` +
                    `<span class="ss-delta ${deltaCls}">${deltaStr}</span>` +
                    `<span class="ss-time">${tStr}</span></div>`;
            }).join('');

            hud.innerHTML = `<div class="ss-head"><span>⏱️ LIVESPLIT</span><div class="ss-btns">` +
                `<button type="button" onclick="SpeedrunSplits.openModal()" title="Open Splits & PB Studio">📊</button>` +
                `<button type="button" onclick="SpeedrunSplits.toggle(false)" title="Hide Speedrun Overlay">✕</button>` +
                `</div></div>` +
                `<div class="ss-rows">${rows}</div>` +
                `<div class="ss-clock"><strong id="ss-clock-val">${this.fmt(this.nowMs())}</strong><small>PB ${store.pbTotalMs ? this.fmt(store.pbTotalMs) : '—'}</small></div>`;
        },

        clearPB() {
            this.writeStore({ pbTotalMs: 0, pbSplits: {}, bestSplits: {} });
            this.syncOverlay();
            this.openModal();
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const store = this.readStore();
            const sob = this.sumOfBest();
            const tableRows = SEGMENTS.map(seg => {
                const cur = this.splits[seg.id];
                const pb = store.pbSplits[seg.id];
                const best = store.bestSplits[seg.id];
                const dCls = cur?.isGold ? 'is-gold' : (cur && cur.deltaMs !== null ? (cur.deltaMs <= 0 ? 'is-ahead' : 'is-behind') : '');
                return `<tr><td>${seg.label}</td><td>${cur ? this.fmt(cur.timeMs) : '—'}</td>` +
                    `<td class="${dCls}">${cur?.isGold ? '★ GOLD' : (cur && cur.deltaMs !== null ? this.fmtDelta(cur.deltaMs) : '—')}</td>` +
                    `<td>${pb ? this.fmt(pb) : '—'}</td><td>${best ? this.fmt(best) : '—'}</td></tr>`;
            }).join('');

            G.popShow('⏱️ Pro Speedrun LiveSplit Studio',
                `<section class="ss-modal">` +
                `<div class="ss-kpis">` +
                `<span><b>${this.fmt(this.nowMs())}</b>Current Run</span>` +
                `<span><b>${store.pbTotalMs ? this.fmt(store.pbTotalMs) : '—'}</b>Personal Best</span>` +
                `<span><b>${sob ? this.fmt(sob) : '—'}</b>Sum of Best ★</span>` +
                `<span><b>${this.visible ? 'ON' : 'OFF'}</b>Live Overlay</span>` +
                `</div>` +
                `<table class="ss-table"><thead><tr><th>Segment</th><th>Current</th><th>Delta</th><th>PB Split</th><th>Best Seg ★</th></tr></thead><tbody>${tableRows}</tbody></table>` +
                `<div class="ss-actions">` +
                `<button type="button" class="ss-btn is-gold" onclick="SpeedrunSplits.toggle();SpeedrunSplits.openModal()">${this.visible ? '👁️ Hide Live Overlay' : '⏱️ Show Live Overlay [Alt+T]'}</button>` +
                `<button type="button" class="ss-btn" onclick="SpeedrunSplits.startRun(true);SpeedrunSplits.openModal()">▶ Restart Timer</button>` +
                `<button type="button" class="ss-btn is-danger" onclick="SpeedrunSplits.clearPB()">🗑 Reset PB</button>` +
                `</div></section>`, null, 'Close Splits');
            SFX.play?.('click');
            return true;
        }
    };

    window.SpeedrunSplits = SpeedrunSplits;
})();
