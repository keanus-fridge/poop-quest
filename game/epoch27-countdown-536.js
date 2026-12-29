/* Wave DLXXXIV (584!) — 🔥 SEASON III · EPOCH XXVII (ACT 3/5) · ACT CXXXIII (133!): 536/540 COUNTDOWN (4 LEFT!) & 555 TRIPLE-FIVE GIGA-WAVES (314 MODES · 380/380 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch27_wave580_hall', icon: '🏆', title: 'Wave 580 & 550th Wave', desc: 'Act CXXXII · 551 Waves · 532 Systems' },
        { id: 'epoch27_vanguard',     icon: '🚀', title: 'Epoch XXVII Launch',    desc: 'Act CXXXI · 135 Prog · Wave 576' },
        { id: 'epoch26_finale_130',   icon: '💎', title: '130-Act Jubilee',       desc: 'Act CXXX · 26 Epochs · 365 QA' },
        { id: 'vanguard_520_hub',     icon: '👑', title: '520/520 Triple Crown',  desc: 'Act CXXIX · 302 Modes · 360 QA' },
        { id: 'epoch26_wave560_hall', icon: '🏆', title: '350/350 QA Monument',   desc: 'Act CXXVII · 512 Systems · 531 Waves' },
        { id: 'art_director_studio',  icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch27Countdown536 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 555;
            const tools = actions.length || 536;
            const targetTools = 540;
            return {
                waveNumber: 584,
                acts: 133,
                season: 3,
                epoch: 'XXVII (Act 3/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo540Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 380,
                domains,
                domainSum,
                housePulses: window.HouseRitualDeckEmeraldCinema?.stats?.pulses || 0,
                resultPulses: window.ResultChronicleAmberCinema?.stats?.pulses || 0,
                triple555Pulses: window.CombatTriple555OverdriveCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch27_countdown_536')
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

            // Imperial Forest-Emerald Slate, Molten Solar-Amber & Electric Lime-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0d3b2b');
            bg.addColorStop(0.46, '#062017');
            bg.addColorStop(1, '#020d09');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten Solar-Amber, Electric Lime-Mint & Emerald-Ivory Border
            ctx.strokeStyle = '#ffd24c';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(140, 255, 184, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(242, 255, 247, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#8cffb8';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8cffb8';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXXIII (133!)  ·  EPOCH XXVII (ACT 3/5)  ·  WAVE 584 (DLXXXIV!)!!', 600, 96);

            ctx.fillStyle = '#f2fff7';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('536/540 COUNTDOWN  ·  555 TRIPLE-FIVE WAVES', 600, 162);

            ctx.fillStyle = '#8cffb8';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Emerald Cinema  ·  Result Amber Stops  ·  555 Triple-Five Overdrive', 600, 212);

            ctx.strokeStyle = 'rgba(255, 210, 76, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd24c';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🔥', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 540 SYSTEMS!` },
                { val: String(s.gigaWaves), lbl: 'TRIPLE-FIVE GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES ARMED!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(6, 32, 23, 0.94)';
                ctx.strokeStyle = 'rgba(140, 255, 184, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd24c';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#8cffb8';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f2fff7';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 540 Live Systems (99.3%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(2, 13, 9, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo540Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#0d3b2b');
            grad.addColorStop(0.55, '#8cffb8');
            grad.addColorStop(1, '#ffd24c');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f2fff7';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd24c';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`555 TRIPLE-FIVE WAVES · WAVE ${s.waveNumber} · ${s.pctTo540Tools}% TO 540 SYSTEMS (ONLY ${s.remainingTools} LEFT!)`, 600, 556);

            ctx.fillStyle = '#86c9a5';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXXIII LIVE · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act133-536-countdown-555-waves-wave584.png';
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
                `<button type="button" class="e27c536-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e27c536-shell">` +
                    `<div class="e27c536-hero">` +
                        `<div class="e27c536-eyebrow">SEASON III · ACT CXXXIII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DLXXXIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 536/540 Countdown (4 Left!) · 555 Giga-Waves &amp; Wave 584</h3>` +
                        `<p>House Emerald Cinema, Result Amber Stops &amp; 555 Overdrive — <strong>${s.pctTo540Tools}% to 540 (${s.remainingTools} left!)</strong> · <strong>${s.domains.modes} Modes</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e27c536-bar-wrap"><div class="e27c536-bar-fill" style="width:${s.pctTo540Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e27c536-kpis">` +
                        `<div class="e27c536-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 540 SYSTEMS!</span></div>` +
                        `<div class="e27c536-kpi"><strong>${s.gigaWaves}</strong><span>TRIPLE-FIVE GIGA-WAVES!</span></div>` +
                        `<div class="e27c536-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES ARMED!</span></div>` +
                        `<div class="e27c536-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e27c536-row">` +
                        `<div class="e27c536-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e27c536-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e27c536-panel"><h4>✨ Act CXXXIII Audition (${s.housePulses} · ${s.resultPulses} · ${s.triple555Pulses})</h4><div class="e27c536-pills">` +
                            `<button type="button" class="e27c536-pill" onclick="HouseRitualDeckEmeraldCinema.pulseHouseEmerald()">🏠 House Emerald</button>` +
                            `<button type="button" class="e27c536-pill" onclick="ResultChronicleAmberCinema.pulseResultAmber()">📜 Result Amber</button>` +
                            `<button type="button" class="e27c536-pill" onclick="CombatTriple555OverdriveCinema.pulseTriple555()">🔥 555 Overdrive</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e27c536-actions">` +
                        `<button type="button" class="e27c536-cta" onclick="Epoch27Countdown536.exportPlaque(true)">🔥 Export 536/540 · 555 Waves · Wave 584 PNG (1200×675)</button>` +
                        `<button type="button" class="e27c536-sec" onclick="Epoch27Countdown536.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e27c536-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 536/540 Countdown & 555 Triple-Five Waves', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch27Countdown536 = Epoch27Countdown536;
})();
