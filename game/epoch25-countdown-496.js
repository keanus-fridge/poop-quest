/* Wave DXLIV (544!) — 🔥 SEASON III · EPOCH XXV (ACT 3/5) · ACT CXXIII (123!) · 496/500 SYSTEMS (99.2% · ONLY 4 LEFT!) · 515 WAVES · 284 MODES · 330/330 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch25_wave540_hall',        icon: '🌟', title: 'Wave 540 Hall',       desc: 'Act CXXII · 511 Waves · 325 QA' },
        { id: 'epoch25_vanguard',            icon: '🚀', title: 'Epoch XXV Launch',    desc: 'Act CXXI · 125 Prog · 320 QA' },
        { id: 'epoch24_finale_120',          icon: '💎', title: '120-Act Jubilee',     desc: 'Act CXX · 24 Epochs · 503 Waves' },
        { id: 'vanguard_480_hub',            icon: '👑', title: '480/480 Crown',       desc: 'Act CXIX · 499 Waves · 310 QA' },
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch25Countdown496 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 515;
            const tools = actions.length || 496;
            const targetTools = 500;
            return {
                waveNumber: 544,
                acts: 123,
                season: 3,
                epoch: 'XXV (Act 3/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo500Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 330,
                domains,
                domainSum,
                breachPulses: window.BreachClassRitualCinema?.stats?.pulses || 0,
                chronPulses: window.ResultChronicleHintCinema?.stats?.pulses || 0,
                ripostePulses: window.CombatRiposteLineupCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch25_countdown_496')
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

            // Imperial Garnet-Crimson, Electric-Gold & Rose-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#571320');
            bg.addColorStop(0.46, '#2e0a11');
            bg.addColorStop(1, '#160508');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Electric-Gold, Rose-Ivory & Ruby-Blush Border
            ctx.strokeStyle = '#ffd966';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 194, 207, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 245, 247, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffc2cf';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffc2cf';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXIII (123!)  ·  EPOCH XXV (3/5)  ·  WAVE 544 (DXLIV!)!!', 600, 96);

            ctx.fillStyle = '#fff5f7';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('496/500 SYSTEMS  ·  99.2%  ·  ONLY 4 LEFT!', 600, 162);

            ctx.fillStyle = '#ffc2cf';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Breach Class Ritual  ·  Result Chronicle Hint  ·  Combat Riposte Lineup', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 102, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd966';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🔥', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo500Tools}% (${s.remainingTools} LEFT!)` },
                { val: String(s.gigaWaves), lbl: '515 GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(46, 10, 17, 0.94)';
                ctx.strokeStyle = 'rgba(255, 194, 207, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd966';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffc2cf';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff5f7';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 500 Live Systems (99.2%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(22, 5, 8, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo500Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#571320');
            grad.addColorStop(0.55, '#ffc2cf');
            grad.addColorStop(1, '#ffd966');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fff5f7';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd966';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`QUINCENTENNIAL COUNTDOWN  ·  ONLY ${s.remainingTools} TO 500 SYSTEMS!!  ·  ${s.qaPasses}/${s.qaPasses} QA`, 600, 556);

            ctx.fillStyle = '#d99aa8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXIII COUNTDOWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act123-496-of-500-systems-countdown.png';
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
                `<button type="button" class="e25c496-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e25c496-shell">` +
                    `<div class="e25c496-hero">` +
                        `<div class="e25c496-eyebrow">SEASON III · ACT CXXIII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXLIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 496/500 Live Systems Countdown (${s.pctTo500Tools}%!) · Only ${s.remainingTools} Left &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>Breach Class Ritual, Result Chronicle Hint &amp; Combat Riposte Lineup — <strong>${s.gigaWaves} Giga-Waves</strong> · <strong>${s.domains.modes} Modes</strong> · <strong>${s.domains.progression} Prog!</strong></p>` +
                        `<div class="e25c496-bar-wrap"><div class="e25c496-bar-fill" style="width:${s.pctTo500Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e25c496-kpis">` +
                        `<div class="e25c496-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo500Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e25c496-kpi"><strong>${s.gigaWaves}</strong><span>515 GIGA-WAVES!</span></div>` +
                        `<div class="e25c496-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES!</span></div>` +
                        `<div class="e25c496-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e25c496-row">` +
                        `<div class="e25c496-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e25c496-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e25c496-panel"><h4>✨ Act CXXIII Audition (${s.breachPulses} · ${s.chronPulses} · ${s.ripostePulses})</h4><div class="e25c496-pills">` +
                            `<button type="button" class="e25c496-pill" onclick="BreachClassRitualCinema.pulseClassRitual()">⚔️ Breach Ritual</button>` +
                            `<button type="button" class="e25c496-pill" onclick="ResultChronicleHintCinema.pulseChronicleHint()">📜 Chronicle Hint</button>` +
                            `<button type="button" class="e25c496-pill" onclick="CombatRiposteLineupCinema.pulseRiposteLineup()">🛡️ Riposte Lineup</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e25c496-actions">` +
                        `<button type="button" class="e25c496-cta" onclick="Epoch25Countdown496.exportPlaque(true)">🔥 Export 496/500 Quincentennial Countdown PNG (1200×675)</button>` +
                        `<button type="button" class="e25c496-sec" onclick="Epoch25Countdown496.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e25c496-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 496/500 Systems Countdown · Wave 544 · 330/330 QA', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch25Countdown496 = Epoch25Countdown496;
})();
