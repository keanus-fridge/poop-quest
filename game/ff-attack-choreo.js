/* Final Fantasy × Bathroom Attack Choreography — Dark-Anime Hero Dash Afterimages,
 * Floating Skill Callout Banners, Heavy-Attack Arena Micro-Shake & Enemy Danger Reticle! */
(() => {
    'use strict';

    const CALLOUT_QUIPS = {
        'Plunger Comet':       '“Suction of a Thousand Suns!”',
        'Porcelain Bastion':   '“Two-Ply Fortress Protocol!”',
        'Venom Rupture':       '“Toxic Plumbing Detonation!”',
        'Throne Breaker':      '“Crack the Ceramic Crown!”',
        'Colonic Slam':        '“Tectonic Flush Impact!”',
        'Double Flush':        '“Twice the Vortex. Zero Mercy.”',
        'Toxic Miasma':        '“Open the Drain. Clear the Room.”',
        'Stance Waltz':        '“Zen Flow of the Sacred Porcelain.”',
        'Zero-Cost Spark':     '“Static from the Bidet Coil!”',
        'Tag-Team Barrage':    '“Synchronized Bathroom Assault!”',
        'Basic Punch':         '“Raw Veteran Plunger Jab!”',
        'Hot Sauce':           '“Scoville Overdrive Engaged!”'
    };

    const FFAttackChoreo = {
        _hooked: false,
        _enabled: true,
        _calloutTimer: 0,
        stats: { attacks: 0, guards: 0, callouts: 0, afterimages: 0 },

        isEnabled() { return !!this._enabled; },
        setEnabled(flag) {
            this._enabled = !!flag;
            if (!this._enabled) this.clear();
            return this._enabled;
        },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        summary() {
            return {
                enabled: this._enabled,
                calloutLive: !!document.querySelector('#s-fight .ffac-callout'),
                afterimageCount: document.querySelectorAll('#s-fight .ffac-afterimage').length,
                stats: { ...this.stats }
            };
        },

        clear() {
            clearTimeout(this._calloutTimer);
            document.querySelectorAll('#s-fight .ffac-callout, #s-fight .ffac-afterimage').forEach(n => n.remove());
        },

        captionFor(card) {
            if (!card) return '“Sacred Flush Technique!”';
            if (CALLOUT_QUIPS[card.name]) return CALLOUT_QUIPS[card.name];
            if (card.type === 'block') return '“Reinforced Porcelain Guard!”';
            if (card.type === 'skill') return '“Arcane Bathroom Discipline!”';
            if (card.type === 'power') return '“Limit Valve Unlocked!”';
            return '“Strike with Ridiculous Dignity!”';
        },

        spawnAfterimages(color = '#ffd874') {
            if (this.reducedMotion()) return;
            const arena = document.querySelector('#s-fight .f-arena');
            const hs = document.getElementById('hero-fight-sprite');
            if (!arena || !hs) return;
            const ar = arena.getBoundingClientRect();
            const hr = hs.getBoundingClientRect();
            if (hr.width < 10) return;
            const cs = getComputedStyle(hs);
            for (let i = 0; i < 3; i++) {
                const g = document.createElement('i');
                g.className = 'ffac-afterimage';
                g.setAttribute('aria-hidden', 'true');
                g.style.left = `${(hr.left - ar.left) + (i + 1) * 42}px`;
                g.style.top = `${hr.top - ar.top}px`;
                g.style.width = `${hr.width}px`;
                g.style.height = `${hr.height}px`;
                g.style.backgroundImage = cs.backgroundImage;
                g.style.backgroundSize = cs.backgroundSize;
                g.style.backgroundPosition = cs.backgroundPosition;
                g.style.setProperty('--ffac-ink', color);
                g.style.animationDelay = `${i * 45}ms`;
                arena.appendChild(g);
                this.stats.afterimages++;
                setTimeout(() => g.remove(), 460 + i * 50);
            }
        },

        triggerCardFx(card) {
            if (!this._enabled || !card) return false;
            const fight = document.getElementById('s-fight');
            const arena = document.querySelector('#s-fight .f-arena');
            if (!fight || !arena) return false;

            const isAtk = card.type === 'attack';
            const color = isAtk ? '#ff9c54' : card.type === 'block' ? '#7ce8ff' : '#c6a2ff';
            if (isAtk) {
                this.stats.attacks++;
                this.spawnAfterimages(color);
                if ((card.val || 0) >= 8 && !this.reducedMotion()) {
                    arena.classList.remove('ffac-shake');
                    void arena.offsetWidth;
                    arena.classList.add('ffac-shake');
                    setTimeout(() => arena.classList.remove('ffac-shake'), 220);
                }
            } else {
                this.stats.guards++;
            }

            // Floating FF × Bathroom Skill Callout Banner
            arena.querySelectorAll('.ffac-callout').forEach(n => n.remove());
            const call = document.createElement('div');
            call.className = 'ffac-callout';
            call.style.setProperty('--ffac-ink', color);
            call.innerHTML = `<strong>${String(card.name || 'BATTLE ART').toUpperCase()}</strong><small>${this.captionFor(card)}</small>`;
            arena.appendChild(call);
            this.stats.callouts++;
            clearTimeout(this._calloutTimer);
            this._calloutTimer = setTimeout(() => call.remove(), 1150);
            return true;
        },

        syncDangerReticle() {
            const ew = document.getElementById('enemy-sprite-wrap');
            if (!ew) return;
            const txt = document.getElementById('en-intent')?.textContent || '';
            const heavy = /1[2-9]|[2-9]\d|×\s*[234]|FURY|THRONEFALL|BURST/i.test(txt);
            ew.classList.toggle('ffac-danger', heavy);
        },

        installHooks() {
            if (this._hooked || typeof window.G !== 'object' || !window.G) return;
            this._hooked = true;
            const origPlay = window.G.playCard;
            if (typeof origPlay === 'function') {
                window.G.playCard = function (instId) {
                    const inst = (window.S?.hand || []).find(c => c.id === instId);
                    const card = inst && typeof cardDataForInstance === 'function' ? cardDataForInstance(inst) : null;
                    const res = origPlay.apply(this, arguments);
                    try {
                        if (card) FFAttackChoreo.triggerCardFx(card);
                        FFAttackChoreo.syncDangerReticle();
                    } catch (_) {}
                    return res;
                };
            }
            ['startFight', 'startPlayerTurn'].forEach(fn => {
                const orig = window.G[fn];
                if (typeof orig !== 'function') return;
                window.G[fn] = function (...args) {
                    const res = orig.apply(this, args);
                    try { FFAttackChoreo.syncDangerReticle(); } catch (_) {}
                    return res;
                };
            });
        },

        openOverview() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();
            G.popShow(
                '💥 FF × Bathroom Attack Choreography',
                `<div style="color:#f5f0e6;line-height:1.45;font-size:13px">` +
                `<p><strong>Dark-Anime Afterimage Trails:</strong> Attacks spawn glowing translucent hero dash silhouettes rushing toward the enemy!</p>` +
                `<p><strong>Skill Callout Banners &amp; Quips:</strong> Every card triggers an epic FF skill banner with a silly bathroom caption.</p>` +
                `<p><strong>Heavy Micro-Shake &amp; Danger Reticle:</strong> Big strikes shake the arena briefly, while lethal enemy intents glow crimson.</p>` +
                `<p style="opacity:.8">Attacks: ${s.stats.attacks} · Guards: ${s.stats.guards} · Callouts: ${s.stats.callouts} · Afterimages: ${s.stats.afterimages}</p>` +
                `</div>`,
                null,
                'Sweet'
            );
            return true;
        },

        boot() {
            const tryHook = () => {
                if (window.G && typeof G.playCard === 'function') {
                    this.installHooks();
                } else {
                    setTimeout(tryHook, 120);
                }
            };
            tryHook();
        }
    };

    window.FFAttackChoreo = FFAttackChoreo;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => FFAttackChoreo.boot(), { once: true });
    } else {
        FFAttackChoreo.boot();
    }
})();
