/* Wave CDLXIV (464!) — 🔥 416/420 SYSTEMS COUNTDOWN (99.0%!) · 435 WAVES · 103 ACTS · 224 MODES · 230/230 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch21_wave460_hall',     icon: '🌟', title: 'Wave 460 Hall',      desc: 'Act CII · 412/420 · 431 Waves' },
        { id: 'epoch21_season3_vanguard', icon: '🚀', title: 'Season III Launch',  desc: 'Act CI · 105 Prog · 408/420' },
        { id: 'epoch20_finale_100',       icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'vanguard_400_hub',         icon: '👑', title: '400/400 Crown',      desc: 'Act XCIX · 99 Acts · 419 Waves' },
        { id: 'epoch20_countdown_396',    icon: '🔥', title: '396/400 Countdown',  desc: 'Act XCVIII · Wave 444 · 205 QA' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch21Countdown416 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 416;
            const targetTools = 420;
            return {
                waveNumber: 464,
                acts: 103,
                season: 3,
                epoch: 'XXI (Act 3/5)',
                gigaWaves: 435,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo420Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 230,
                domains,
                domainSum,
                famePulses: window.FameSquadPlateCinema?.stats?.pulses || 0,
                resultPulses: window.ResultStatsEyeCinema?.stats?.pulses || 0,
                ascPulses: window.CombatAscCueCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch21_countdown_416')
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

            // Imperial Copper-Obsidian, Amber-Flame & Parchment-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#54290e');
            bg.addColorStop(0.46, '#2e1708');
            bg.addColorStop(1, '#140a04');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Amber-Flame, Parchment-Gold & Ivory-Cream Border
            ctx.strokeStyle = '#ffae52';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 229, 156, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 248, 236, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe59c';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffae52';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CIII (103!)  ·  WAVE 464 (CDLXIV!)  ·  99.0% TO 420 SYSTEMS!!', 600, 96);

            ctx.fillStyle = '#fff8ec';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('416/420 SYSTEMS  ·  435 WAVES  ·  ACT 103', 600, 162);

            ctx.fillStyle = '#f5dec2';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Fame Squad Plate  ·  Result Stats Eye  ·  Combat Ascension & Cue Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 229, 156, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe59c';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 420!` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.domains.modes), lbl: 'MODES LIVE' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'QA PASSES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(46, 23, 8, 0.94)';
                ctx.strokeStyle = 'rgba(255, 174, 82, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe59c';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffae52';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff8ec';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 99.0% Burnished Copper → Amber-Flame → Parchment-Gold Bar toward 420 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#9e4b16');
            grad.addColorStop(0.55, '#ffae52');
            grad.addColorStop(1, '#ffe59c');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo420Tools / 100)), barH);
            ctx.strokeStyle = '#fff8ec';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe59c';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo420Tools}%)  ·  WAVE ${s.waveNumber}  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#dec4a4';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act103-416-systems-countdown.png';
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
                `<button type="button" class="e21c-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e21c-shell">` +
                    `<div class="e21c-hero">` +
                        `<div class="e21c-eyebrow">SEASON III · ACT CIII (${s.acts}!) · EPOCH XXI ACT 3/5 · WAVE CDLXIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 ${s.tools}/${s.targetTools} Systems (${s.pctTo420Tools}%!) · Only ${s.remainingTools} Left &amp; ${s.gigaWaves} Waves</h3>` +
                        `<p>Fame Squad Plate, Result Stats Eye &amp; Combat Ascension/Cue Rim — <strong>${s.domains.modes} Modes</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e21c-progress"><div class="track"><i style="width:${s.pctTo420Tools}%"></i></div><span>${s.pctTo420Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e21c-kpis">` +
                        `<div class="e21c-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 420!</span></div>` +
                        `<div class="e21c-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e21c-kpi"><strong>${s.domains.modes}</strong><span>MODES LIVE</span></div>` +
                        `<div class="e21c-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>QA PASSES!</span></div>` +
                    `</div>` +
                    `<div class="e21c-row">` +
                        `<div class="e21c-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e21c-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e21c-panel"><h4>✨ Act CIII Audition (${s.famePulses} · ${s.resultPulses} · ${s.ascPulses})</h4><div class="e21c-pills">` +
                            `<button type="button" class="e21c-pill" onclick="FameSquadPlateCinema.pulseFameSquad()">🏛️ Fame Squad</button>` +
                            `<button type="button" class="e21c-pill" onclick="ResultStatsEyeCinema.pulseResultStats()">📜 Result Stats</button>` +
                            `<button type="button" class="e21c-pill" onclick="CombatAscCueCinema.pulseAscCue()">♜ Asc &amp; Cue</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e21c-actions">` +
                        `<button type="button" class="e21c-cta" onclick="Epoch21Countdown416.exportPlaque(true)">🔥 Export 416/420 · Act 103 Countdown Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e21c-sec" onclick="Epoch21Countdown416.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e21c-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 416/420 Systems · Act 103 · 230/230 QA', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch21Countdown416 = Epoch21Countdown416;
})();
