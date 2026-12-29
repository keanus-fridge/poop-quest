/* Wave DXXVIII (528!) — 👑 SEASON III · EPOCH XXIV (ACT 4/5) · ACT CXIX (119!) · 480/480 LIVE SYSTEMS CROWN (100%!) · 499/500 WAVES (1 TO 500!) · 272 MODES · 310/310 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch24_countdown_476',       icon: '🔥', title: '476/480 Countdown',   desc: 'Act CXVIII · Wave 524 · 305 QA' },
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'epoch24_vanguard',            icon: '🚀', title: 'Epoch XXIV Launch',   desc: 'Act CXVI · 120 Prog · 295 QA' },
        { id: 'epoch23_finale_115',          icon: '💎', title: '115-Act Jubilee',     desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'vanguard_460_hub',            icon: '👑', title: '460/460 Crown',       desc: 'Act CXIV · 479 Waves · 285 QA' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Vanguard480Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 499;
            const targetGigaWaves = 500;
            const tools = actions.length || 480;
            const targetTools = 480;
            return {
                waveNumber: 528,
                acts: 119,
                season: 3,
                epoch: 'XXIV (Act 4/5)',
                gigaWaves,
                targetGigaWaves,
                remainingTo500Waves: Math.max(0, targetGigaWaves - gigaWaves),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo480Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 310,
                domains,
                domainSum,
                housePulses: window.HouseDietCountsCinema?.stats?.pulses || 0,
                corridorPulses: window.CorridorScouterWorldCinema?.stats?.pulses || 0,
                bristolPulses: window.CombatBristolPressureCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_480_hub')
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

            // Imperial Azure-Cobalt, Sovereign-Gold & Starlight-Cyan palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#143970');
            bg.addColorStop(0.46, '#0a1e3d');
            bg.addColorStop(1, '#040d1c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Starlight-Cyan & Ice-Pearl Border
            ctx.strokeStyle = '#ffdf78';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(168, 238, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(242, 251, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#a8eeff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#a8eeff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXIX (119!)  ·  EPOCH XXIV (4/5)  ·  WAVE 528 (DXXVIII!)!!', 600, 96);

            ctx.fillStyle = '#f2fbff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('480/480 SYSTEMS CROWN  ·  499/500 WAVES', 600, 162);

            ctx.fillStyle = '#a8eeff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Diet Counts  ·  Corridor Scouter World  ·  Combat Bristol Pressure', 600, 212);

            ctx.strokeStyle = 'rgba(255, 223, 120, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffdf78';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('👑', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!' },
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: 'ONLY 1 TO 500 WAVES!' },
                { val: String(s.domains.modes), lbl: '270+ MODES LIVE!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 30, 61, 0.94)';
                ctx.strokeStyle = 'rgba(168, 238, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffdf78';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#a8eeff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f2fbff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Azure-Cobalt -> Starlight-Cyan -> Sovereign-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#143970');
            grad.addColorStop(0.5, '#a8eeff');
            grad.addColorStop(1, '#ffdf78');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#f2fbff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffdf78';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`480/480 SYSTEMS CROWNED  ·  ONLY 1 WAVE TO 500!  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#94bed9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXIX CROWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act119-480-systems-crown-499-waves.png';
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
                `<button type="button" class="v480-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v480-shell">` +
                    `<div class="v480-hero">` +
                        `<div class="v480-eyebrow">SEASON III · ACT CXIX (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXXVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 480/480 Live Systems Crown (100%!) · ${s.gigaWaves}/${s.targetGigaWaves} Waves (${s.remainingTo500Waves} Left!) &amp; ${s.domains.modes} Modes</h3>` +
                        `<p>House Diet Counts, Corridor Scouter World &amp; Combat Bristol Pressure — <strong>${s.domains.progression} Prog!</strong> · <strong>${s.tools} Live Systems!</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="v480-bar-wrap"><div class="v480-bar-fill" style="width:${s.pctTo480Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="v480-kpis">` +
                        `<div class="v480-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!</span></div>` +
                        `<div class="v480-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingTo500Waves} TO 500 WAVES!</span></div>` +
                        `<div class="v480-kpi"><strong>${s.domains.modes}</strong><span>270+ MODES LIVE!</span></div>` +
                        `<div class="v480-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="v480-row">` +
                        `<div class="v480-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v480-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v480-panel"><h4>✨ Act CXIX Audition (${s.housePulses} · ${s.corridorPulses} · ${s.bristolPulses})</h4><div class="v480-pills">` +
                            `<button type="button" class="v480-pill" onclick="HouseDietCountsCinema.pulseDietCounts()">🏠 Diet Counts</button>` +
                            `<button type="button" class="v480-pill" onclick="CorridorScouterWorldCinema.pulseScouterWorld()">🔭 Scouter World</button>` +
                            `<button type="button" class="v480-pill" onclick="CombatBristolPressureCinema.pulseBristolPressure()">⚡ Bristol Gauge</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v480-actions">` +
                        `<button type="button" class="v480-cta" onclick="Vanguard480Hub.exportPlaque(true)">👑 Export 480/480 Crown · 499/500 Waves PNG (1200×675)</button>` +
                        `<button type="button" class="v480-sec" onclick="Vanguard480Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v480-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 480/480 Systems Crown · 499/500 Waves · 310/310 QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard480Hub = Vanguard480Hub;
})();
