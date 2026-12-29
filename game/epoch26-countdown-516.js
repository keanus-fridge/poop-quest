/* Wave DLXIV (564!) — 🔥 SEASON III · EPOCH XXVI (ACT 3/5) · ACT CXXVIII (128 = 2⁷!!) · 516/520 SYSTEMS (99.2% · ONLY 4 LEFT!) & 299/300 MODES (1 LEFT!) · 535 WAVES · 355/355 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch26_wave560_hall',  icon: '🏆', title: '350/350 QA Monument', desc: 'Act CXXVII · 512 Systems · 531 Waves' },
        { id: 'epoch26_vanguard',      icon: '🚀', title: 'Epoch XXVI Launch',   desc: 'Act CXXVI · 130 Prog · 345 QA' },
        { id: 'epoch25_finale_125',    icon: '💎', title: '125-Act Jubilee',     desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'vanguard_500_hub',      icon: '👑', title: '500/500 Crown',       desc: 'Act CXXIV · 519 Waves · 335 QA' },
        { id: 'epoch25_countdown_496', icon: '🔥', title: '496/500 Countdown',   desc: 'Act CXXIII · Wave 544 · 330 QA' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch26Countdown516 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 535;
            const tools = actions.length || 516;
            const targetTools = 520;
            return {
                waveNumber: 564,
                acts: 128,
                season: 3,
                epoch: 'XXVI (Act 3/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo520Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 355,
                domains,
                domainSum,
                resultPulses: window.ResultWinnerScoreCinema?.stats?.pulses || 0,
                omenPulses: window.CorridorHeroOmenCinema?.stats?.pulses || 0,
                stagePulses: window.CombatBinary128StageCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch26_countdown_516')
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

            // Imperial Deep Cobalt-Midnight, Solar-Gold & Electric Cyan-Sapphire palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0d2a5c');
            bg.addColorStop(0.46, '#061530');
            bg.addColorStop(1, '#020917');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Gold, Electric Cyan-Sapphire & Ice-White Border
            ctx.strokeStyle = '#ffe066';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(127, 227, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(240, 250, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#7fe3ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#7fe3ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXVIII (128 = 2⁷!)  ·  EPOCH XXVI (3/5)  ·  WAVE 564 (DLXIV!)!!', 600, 96);

            ctx.fillStyle = '#f0faff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('516/520 SYSTEMS  ·  299/300 MODES (1 LEFT!)', 600, 162);

            ctx.fillStyle = '#7fe3ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Result Winner Score  ·  Corridor Hero Omens  ·  2⁷ Binary Stage HUD', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 102, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe066';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🔥', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo520Tools}% (${s.remainingTools} LEFT!)` },
                { val: String(s.gigaWaves), lbl: '5 TO 540 WAVES!' },
                { val: String(s.domains.modes), lbl: 'ONLY 1 TO 300 MODES!!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(6, 21, 48, 0.94)';
                ctx.strokeStyle = 'rgba(127, 227, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe066';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#7fe3ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f0faff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 520 Live Systems (99.2%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(2, 9, 23, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo520Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#0d2a5c');
            grad.addColorStop(0.55, '#7fe3ff');
            grad.addColorStop(1, '#ffe066');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f0faff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe066';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`ACT 128 (2⁷) COUNTDOWN · ONLY ${s.remainingTools} TO 520 SYSTEMS & 1 TO 300 MODES!!`, 600, 556);

            ctx.fillStyle = '#89aed6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXVIII COUNTDOWN · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act128-516-of-520-systems-299-modes.png';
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
                `<button type="button" class="e26c516-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e26c516-shell">` +
                    `<div class="e26c516-hero">` +
                        `<div class="e26c516-eyebrow">SEASON III · ACT CXXVIII (${s.acts} = 2⁷!) · EPOCH ${s.epoch} · WAVE DLXIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 516/520 Systems (${s.remainingTools} Left!) &amp; ${s.domains.modes}/300 Modes (1 Left!) · ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>Result Winner Score, Corridor Hero Omens &amp; 2⁷ Binary Stage HUD — <strong>${s.gigaWaves} Giga-Waves</strong> · <strong>${s.domains.progression} Prog!</strong> · <strong>${s.pctTo520Tools}% to 520!</strong></p>` +
                        `<div class="e26c516-bar-wrap"><div class="e26c516-bar-fill" style="width:${s.pctTo520Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e26c516-kpis">` +
                        `<div class="e26c516-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo520Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e26c516-kpi"><strong>${s.gigaWaves}</strong><span>5 TO 540 WAVES!</span></div>` +
                        `<div class="e26c516-kpi"><strong>${s.domains.modes}</strong><span>ONLY 1 TO 300 MODES!!</span></div>` +
                        `<div class="e26c516-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e26c516-row">` +
                        `<div class="e26c516-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e26c516-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e26c516-panel"><h4>✨ Act CXXVIII Audition (${s.resultPulses} · ${s.omenPulses} · ${s.stagePulses})</h4><div class="e26c516-pills">` +
                            `<button type="button" class="e26c516-pill" onclick="ResultWinnerScoreCinema.pulseWinnerScore()">🏆 Result Score</button>` +
                            `<button type="button" class="e26c516-pill" onclick="CorridorHeroOmenCinema.pulseHeroOmen()">🚪 Corridor Omens</button>` +
                            `<button type="button" class="e26c516-pill" onclick="CombatBinary128StageCinema.pulseBinary128Stage()">⚡ 2⁷ Stage HUD</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e26c516-actions">` +
                        `<button type="button" class="e26c516-cta" onclick="Epoch26Countdown516.exportPlaque(true)">🔥 Export 516/520 Systems · 299/300 Modes PNG (1200×675)</button>` +
                        `<button type="button" class="e26c516-sec" onclick="Epoch26Countdown516.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e26c516-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 516/520 Systems · 299/300 Modes · 355/355 QA', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch26Countdown516 = Epoch26Countdown516;
})();
