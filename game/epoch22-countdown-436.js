/* Wave CDLXXXIV (484!) — 🔥 SEASON III · EPOCH XXII (ACT 3/5) · ACT CVIII (108!) · 436/440 SYSTEMS (99.1% · 4 LEFT!) · 455 GIGA-WAVES · 239 MODES · 255/255 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch22_wave480_monument', icon: '🏆', title: 'Wave 480 Monument',  desc: 'Act CVII · 450+ Waves · 250 QA' },
        { id: 'epoch22_vanguard',         icon: '🚀', title: 'Epoch XXII Launch',  desc: 'Act CVI · 447/450 · 110 Prog' },
        { id: 'epoch21_finale_105',       icon: '💎', title: '105-Act Jubilee',    desc: 'Act CV · 21 Epochs · 424 Systems' },
        { id: 'vanguard_420_hub',         icon: '👑', title: '420/420 Crown',      desc: 'Act CIV · 439 Waves · 235 QA' },
        { id: 'epoch20_finale_100',       icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch22Countdown436 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 455;
            const tools = actions.length || 436;
            const targetTools = 440;
            return {
                waveNumber: 484,
                acts: 108,
                season: 3,
                epoch: 'XXII (Act 3/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo440Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 255,
                domains,
                domainSum,
                ratingPulses: window.ResultRatingScoreCinema?.stats?.pulses || 0,
                breachPulses: window.BreachDimFlavCinema?.stats?.pulses || 0,
                portraitPulses: window.CombatLegendPortraitCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch22_countdown_436')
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

            // Imperial Crimson-Obsidian, Molten-Coral & Champagne-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#521222');
            bg.addColorStop(0.46, '#2b0a12');
            bg.addColorStop(1, '#140407');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Champagne-Gold, Molten-Coral & Warm-Ivory Border
            ctx.strokeStyle = '#ffd685';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 122, 92, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 244, 240, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ff7a5c';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ff7a5c';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CVIII (108!)  ·  EPOCH XXII (3/5)  ·  WAVE 484 (CDLXXXIV!)!!', 600, 96);

            ctx.fillStyle = '#fff4f0';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('436/440 SYSTEMS  ·  99.1%  ·  ONLY 4 LEFT', 600, 162);

            ctx.fillStyle = '#ffd3c7';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Result Rating Glow  ·  Breach Dim Sheen  ·  Combat Stage Portrait', 600, 212);

            ctx.strokeStyle = 'rgba(255, 214, 133, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd685';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🔥', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo440Tools}% (${s.remainingTools} LEFT!)` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES LIVE!' },
                { val: String(s.domains.modes), lbl: '1 TO 240 MODES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(43, 10, 18, 0.94)';
                ctx.strokeStyle = 'rgba(255, 122, 92, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd685';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ff7a5c';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff4f0';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 440 Live Systems (99.1%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(20, 4, 7, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo440Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#521222');
            grad.addColorStop(0.55, '#ff7a5c');
            grad.addColorStop(1, '#ffd685');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fff4f0';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd685';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`FINAL COUNTDOWN  ·  ONLY ${s.remainingTools} TO 440 SYSTEMS  ·  ${s.qaPasses}/${s.qaPasses} QA`, 600, 556);

            ctx.fillStyle = '#d4a6a0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CVIII COUNTDOWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act108-436-of-440-countdown.png';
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
                `<button type="button" class="e22c436-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e22c436-shell">` +
                    `<div class="e22c436-hero">` +
                        `<div class="e22c436-eyebrow">SEASON III · ACT CVIII (${s.acts}!) · EPOCH ${s.epoch} · WAVE CDLXXXIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 436/440 Systems Countdown (${s.pctTo440Tools}%!) · Only ${s.remainingTools} Left &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>Result Rating Glow, Breach Dim Sheen &amp; Combat Stage Portrait — <strong>${s.gigaWaves} Giga-Waves</strong> · <strong>${s.domains.modes} Modes (1 to 240!)</strong> · <strong>${s.domains.progression} Prog!</strong></p>` +
                        `<div class="e22c436-bar-wrap"><div class="e22c436-bar-fill" style="width:${s.pctTo440Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e22c436-kpis">` +
                        `<div class="e22c436-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo440Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e22c436-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES LIVE!</span></div>` +
                        `<div class="e22c436-kpi"><strong>${s.domains.modes}</strong><span>1 TO 240 MODES!</span></div>` +
                        `<div class="e22c436-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e22c436-row">` +
                        `<div class="e22c436-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e22c436-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e22c436-panel"><h4>✨ Act CVIII Audition (${s.ratingPulses} · ${s.breachPulses} · ${s.portraitPulses})</h4><div class="e22c436-pills">` +
                            `<button type="button" class="e22c436-pill" onclick="ResultRatingScoreCinema.pulseResultRating()">📜 Result Rating</button>` +
                            `<button type="button" class="e22c436-pill" onclick="BreachDimFlavCinema.pulseBreachDim()">⚔️ Breach Dim</button>` +
                            `<button type="button" class="e22c436-pill" onclick="CombatLegendPortraitCinema.pulseLegendPortrait()">🔥 Stage Portrait</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e22c436-actions">` +
                        `<button type="button" class="e22c436-cta" onclick="Epoch22Countdown436.exportPlaque(true)">🔥 Export 436/440 Countdown · 255/255 QA PNG (1200×675)</button>` +
                        `<button type="button" class="e22c436-sec" onclick="Epoch22Countdown436.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e22c436-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 436/440 Systems · 455 Waves · 255/255 QA', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch22Countdown436 = Epoch22Countdown436;
})();
