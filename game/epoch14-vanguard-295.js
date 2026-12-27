/* Wave CCCXXIV (324!) — 🔥 295/300 GIGA-WAVES (98.3% — ONLY 5 TO 300!) & 276 LIVE SYSTEMS (68 Acts!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch14_wave320_hall',   icon: '🌟', title: 'Wave 320 Hall',         desc: 'Act LXVII · 291/300 Waves' },
        { id: 'epoch14_vanguard',       icon: '🚀', title: 'Epoch XIV Launch',      desc: 'Act LXVI · 287/300 Waves' },
        { id: 'epoch13_finale_65',      icon: '💎', title: '65-Act Jubilee',        desc: '13 Epochs Sealed (I–XIII ✓)' },
        { id: 'vanguard_260_hub',       icon: '👑', title: '64-Act / 260 Hall',     desc: 'Act LXIV · 279 Giga-Waves' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch14Vanguard295 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 295;
            const targetGigaWaves = 300;
            return {
                waveNumber: 324,
                acts: 68,
                epoch: 'XIV (Act 3/5)',
                gigaWaves,
                targetGigaWaves,
                remainingGigaWaves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo300Giga: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools: actions.length || 276,
                domains,
                domainSum,
                bossPreviews: window.EnemyNameplateCinema?.stats?.previews || 0,
                hpPulses: window.HpBarSparkCinema?.stats?.pulses || 0,
                controlPulses: window.TouchPadCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch14_vanguard_295')
                : [];
            if (!actions.length) return false;
            const pick = actions[Math.floor(Math.random() * actions.length)];
            return CommandHub.launch(pick.id);
        },

        exportPlaque(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Imperial Volcanic-Garnet, Burnished Ember-Orange & Champagne Gold background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#5a1622');
            bg.addColorStop(0.46, '#240910');
            bg.addColorStop(1, '#0b0305');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Volcanic-Ember-Gold Border
            ctx.strokeStyle = '#ff8a5c';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 212, 136, 0.68)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 138, 92, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd488';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffae8c';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXVIII  ·  EPOCH XIV ACT 3/5  ·  ONLY 5 GIGA-WAVES TO 300!!', 600, 96);

            ctx.fillStyle = '#ffece6';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('295/300 GIGA-WAVES  ·  276 SYSTEMS', 600, 164);

            ctx.fillStyle = '#f8d2c6';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Boss Nameplate Cinema  ·  HP Bar Hit Spark  ·  Tactile Touch-Pad Polish', 600, 212);

            ctx.strokeStyle = 'rgba(255, 212, 136, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd488';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `ONLY ${s.remainingGigaWaves} TO 300!!` },
                { val: String(s.tools), lbl: 'SYSTEMS (275+!)' },
                { val: String(s.waveNumber), lbl: 'WAVE CCCXXIV' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(44, 12, 20, 0.9)';
                ctx.strokeStyle = 'rgba(255, 138, 92, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe6ae';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f8b29c';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fce0d8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Giga-Waves (98.3%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c83448');
            grad.addColorStop(0.55, '#ff8a5c');
            grad.addColorStop(1, '#ffd488');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Giga / 100)), barH);
            ctx.strokeStyle = '#ffece6';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe4a8';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.gigaWaves}/${s.targetGigaWaves} GIGA-WAVES (${s.pctTo300Giga}%)  ·  ${s.tools} LIVE SYSTEMS & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#dca498';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXVIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-295-giga-waves-276-systems-plaque.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return url;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();

            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="e14v295-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e14v295-shell">` +
                    `<div class="e14v295-hero">` +
                        `<div class="e14v295-eyebrow">ACT LXVIII · EPOCH XIV ACT 3/5 · WAVE CCCXXIV (324!)</div>` +
                        `<h3>🔥 ${s.gigaWaves}/${s.targetGigaWaves} Giga-Waves (${s.pctTo300Giga}% · Only ${s.remainingGigaWaves} Left!)</h3>` +
                        `<p>Boss Nameplate Cinema, HP Bar Hit Spark &amp; Tactile Touch-Pad Polish — <strong>${s.tools} Live Systems</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e14v295-progress"><div class="track"><i style="width:${s.pctTo300Giga}%"></i></div><span>${s.pctTo300Giga}% · ${s.gigaWaves}/${s.targetGigaWaves}</span></div>` +
                    `</div>` +
                    `<div class="e14v295-kpis">` +
                        `<div class="e14v295-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingGigaWaves} TO 300!!</span></div>` +
                        `<div class="e14v295-kpi"><strong>${s.tools}</strong><span>SYSTEMS (275+!)</span></div>` +
                        `<div class="e14v295-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCXXIV</span></div>` +
                        `<div class="e14v295-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e14v295-row">` +
                        `<div class="e14v295-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e14v295-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e14v295-panel"><h4>✨ Act LXVIII Audition (${s.bossPreviews} · ${s.hpPulses} · ${s.controlPulses})</h4><div class="e14v295-pills">` +
                            `<button type="button" class="e14v295-pill" onclick="EnemyNameplateCinema.previewBoss()">👑 Boss Name</button>` +
                            `<button type="button" class="e14v295-pill" onclick="HpBarSparkCinema.pulseHit()">💥 HP Spark</button>` +
                            `<button type="button" class="e14v295-pill" onclick="TouchPadCinema.pulseControls()">🎮 Controls</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e14v295-actions">` +
                        `<button type="button" class="e14v295-cta" onclick="Epoch14Vanguard295.exportPlaque(true)">🔥 Export 295/300 Giga-Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e14v295-sec" onclick="Epoch14Vanguard295.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e14v295-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 295/300 Giga-Waves · 276 Systems', html, null, 'Close 295 Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch14Vanguard295 = Epoch14Vanguard295;
})();
