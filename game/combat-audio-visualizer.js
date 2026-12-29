/* Wave CCXXV — Live FF9 Dark-Fantasy Acoustic Pulse Visualizer */
(() => {
    'use strict';

    const BAR_COUNT = 24;

    const CombatAudioVisualizer = {
        _enabled: true,
        _hookedSfx: false,
        _clickBound: false,
        _lastSpike: 0,
        _lastDraw: 0,
        _raf: 0,
        _observer: null,
        _energy: 0.25,
        _tint: 'gold',
        _bars: [],
        stats: {
            spikes: 0
        },

        isEnabled() {
            return !!this._enabled;
        },

        setEnabled(flag) {
            this._enabled = !!flag;
            const strip = document.getElementById('cav-bar-strip');
            if (strip) strip.classList.toggle('is-off', !this._enabled);
            if (!this._enabled) this._stopLoop();
            else this._syncLoop();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        _isFightVisible() {
            const el = document.getElementById('s-fight');
            return !!(el && el.classList.contains('active'));
        },

        ensureStrip() {
            const arena = document.querySelector('#s-fight .f-arena');
            if (!arena) return null;

            let strip = document.getElementById('cav-bar-strip');
            if (!strip) {
                strip = document.createElement('div');
                strip.id = 'cav-bar-strip';
                strip.className = 'cav-bar-strip';
                strip.setAttribute('aria-hidden', 'true');
                let html = '';
                for (let i = 0; i < BAR_COUNT; i++) {
                    html += '<i class="cav-bar"></i>';
                }
                strip.innerHTML = html;
                arena.appendChild(strip);
            }
            strip.classList.toggle('is-off', !this._enabled);
            strip.dataset.tint = this._tint;
            this._bars = Array.from(strip.querySelectorAll('.cav-bar'));
            this._render(900);
            this._syncLoop();
            return strip;
        },

        spike(intensity = 1, tint = 'gold') {
            this.stats.spikes++;
            this._energy = Math.min(1.5, Math.max(this._energy, 0.55 + intensity * 0.65));
            if (tint === 'gold' || tint === 'crimson' || tint === 'cyan') {
                this._tint = tint;
            }
            const strip = this.ensureStrip();
            if (strip) strip.dataset.tint = this._tint;
            this._render(Date.now());
            return true;
        },

        _render(ts) {
            if (!this._bars.length) return;
            const t = (ts || 0) * 0.004;
            const phase2 = typeof BossPhases !== 'undefined' && !!BossPhases._activeProfile;
            const base = phase2 ? 0.42 : 0.22;
            const amp = Math.max(base, this._energy);

            for (let i = 0; i < this._bars.length; i++) {
                const centerBias = 1 - Math.abs((i / (BAR_COUNT - 1)) * 2 - 1) * 0.55;
                const wave = 0.45 + 0.55 * Math.abs(Math.sin(t + i * 0.58) * Math.cos(t * 0.7 - i * 0.27));
                const s = Math.max(0.14, Math.min(1, (2 + wave * amp * centerBias * 12) / 14));
                this._bars[i].style.transform = `scaleY(${s.toFixed(3)})`;
            }
        },

        _tick(ts) {
            this._raf = 0;
            if (!this._enabled || this.reducedMotion() || !this._isFightVisible()) return;
            const now = ts || performance.now();
            if (now - this._lastDraw >= 33) {
                const dt = Math.min(0.08, this._lastDraw ? (now - this._lastDraw) / 1000 : 0.033);
                this._lastDraw = now;
                this._energy = Math.max(0.24, this._energy * Math.pow(0.94, dt * 60));
                this._render(now);
            }
            this._raf = requestAnimationFrame((next) => this._tick(next));
        },

        _syncLoop() {
            if (this._enabled && !this.reducedMotion() && this._isFightVisible()) {
                if (!this._raf) this._raf = requestAnimationFrame((ts) => this._tick(ts));
            } else {
                this._stopLoop();
            }
        },

        _stopLoop() {
            if (this._raf) {
                cancelAnimationFrame(this._raf);
                this._raf = 0;
            }
        },

        installHooks() {
            if (!this._hookedSfx && typeof SFX !== 'undefined' && typeof SFX.play === 'function') {
                const origPlay = SFX.play.bind(SFX);
                SFX.play = function (name, vol) {
                    const res = origPlay(name, vol);
                    try {
                        const now = Date.now();
                        if (now - CombatAudioVisualizer._lastSpike > 120) {
                            CombatAudioVisualizer._lastSpike = now;
                            const s = String(name || '').toLowerCase();
                            const tint = /boss|roar|crit|dmg|hit|slash/.test(s) ? 'crimson' : (/block|heal|chime|coin/.test(s) ? 'cyan' : 'gold');
                            CombatAudioVisualizer.spike(/boss|roar|crit/.test(s) ? 1.2 : 0.75, tint);
                        }
                    } catch (_) {}
                    return res;
                };
                this._hookedSfx = true;
            }
            if (!this._clickBound) {
                this._clickBound = true;
                document.getElementById('hand-area')?.addEventListener('click', () => {
                    if (this._enabled) this.spike(0.9, 'gold');
                }, true);
            }
            return this._hookedSfx;
        },

        boot() {
            this.ensureStrip();
            const fight = document.getElementById('s-fight');
            if (fight && !this._observer) {
                this._observer = new MutationObserver(() => this.ensureStrip());
                this._observer.observe(fight, { attributes: true, attributeFilter: ['class'] });
            }
            let tries = 0;
            const retry = () => {
                tries++;
                if (!this.installHooks() && tries < 18) setTimeout(retry, 200);
            };
            retry();
        }
    };

    window.CombatAudioVisualizer = CombatAudioVisualizer;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CombatAudioVisualizer.boot(), { once: true });
    } else {
        CombatAudioVisualizer.boot();
    }
})();
