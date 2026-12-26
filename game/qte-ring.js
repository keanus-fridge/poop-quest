// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XLIII)
// OPTIONAL FF8/FF9 QUICK-TIME OVERDRIVE TIMING RING ([SPACE] / CLICK)
// Non-Blocking · Zero Penalty on Miss · Auto-Skipped in Reduced Motion
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const QTERing = {
        _active: null,
        stats: { prompts: 0, perfects: 0 },

        _reduced() {
            try {
                if (typeof Director !== 'undefined' && typeof Director.reduced === 'function' && Director.reduced()) return true;
            } catch (_) {}
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        // Launch a crisp 750ms contracting golden timing ring during Limit Breaks / Summons!
        // Never blocks execution; if the player hits [SPACE] or clicks during the sweet spot (45%–88%), grants PERFECT OVERDRIVE (+25% bonus dmg & +1⚡)!
        prompt(host, onPerfect, durationMs = 760) {
            this.clear();
            if (this._reduced() || !host) return false;
            this.stats.prompts++;
            const start = performance.now();
            const el = document.createElement('button');
            el.type = 'button';
            el.id = 'qte-ring-btn';
            el.className = 'qte-ring-wrap';
            el.innerHTML = `<i class="qte-target-ring"></i><i class="qte-shrink-ring"></i><span class="qte-lbl">⚡ SPACE · PERFECT BOOST!</span>`;
            host.append(el);

            const finish = (hitPerfect) => {
                if (!this._active || this._active.el !== el) return;
                clearTimeout(this._active.timer);
                window.removeEventListener('keydown', this._active.onKey, true);
                this._active = null;
                if (hitPerfect) {
                    this.stats.perfects++;
                    el.classList.add('is-perfect');
                    el.querySelector('.qte-lbl').textContent = '⚡ PERFECT OVERDRIVE! (+25% · +1⚡)';
                    if (typeof Director !== 'undefined') {
                        [523, 784, 1046].forEach((f, i) => Director.tone(f, f * 1.02, 0.35, 0.08, i * 0.04, 'triangle'));
                    }
                    try { onPerfect?.(); } catch (_) {}
                    setTimeout(() => el.remove(), 520);
                } else {
                    el.remove();
                }
            };

            const evaluateHit = () => {
                const pct = (performance.now() - start) / durationMs;
                finish(pct >= 0.35 && pct <= 0.94);
            };

            const onKey = (e) => {
                if (e.code === 'Space' && !e.repeat) {
                    e.preventDefault();
                    e.stopPropagation();
                    evaluateHit();
                }
            };
            el.onclick = () => evaluateHit();
            window.addEventListener('keydown', onKey, true);
            const timer = setTimeout(() => finish(false), durationMs + 40);
            this._active = { el, timer, onKey, evaluateHit, finish };
            return true;
        },

        // Programmatic trigger helper (for gamepad A or QA testing!)
        triggerNow() {
            if (!this._active) return false;
            this._active.finish(true);
            return true;
        },

        clear() {
            if (!this._active) return;
            clearTimeout(this._active.timer);
            window.removeEventListener('keydown', this._active.onKey, true);
            this._active.el?.remove();
            this._active = null;
        }
    };

    window.QTERing = QTERing;
})();
