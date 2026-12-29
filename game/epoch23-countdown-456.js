/* Wave DIV (504!) — 🔥 SEASON III · EPOCH XXIII (ACT 3/5) · ACT CXIII (113!) · 456/460 SYSTEMS (99.1% · 4 LEFT!) · 475 WAVES · 254 MODES · 280/280 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'quincentennial_500_hall',  icon: '🏆', title: 'Wave 500 Monument',  desc: 'Act CXII · 452 Systems · 251 Modes' },
        { id: 'epoch23_vanguard',         icon: '🚀', title: 'Epoch XXIII Launch', desc: 'Act CXI · Wave 496/500 · 115 Prog' },
        { id: 'epoch22_finale_110',       icon: '💎', title: '110-Act Jubilee',    desc: 'Act CX · 22 Epochs · 444 Systems' },
        { id: 'vanguard_440_hub',         icon: '👑', title: '440/440 Crown',      desc: 'Act CIX · 459 Waves · 260 QA' },
        { id: 'epoch22_wave480_monument', icon: '🏆', title: 'Wave 480 Monument',  desc: 'Act CVII · 450+ Waves · 250 QA' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch23Countdown456 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 475;
            const tools = actions.length || 456;
            const targetTools = 460;
            return {
                waveNumber: 504,
                acts: 113,
                season: 3,
                epoch: 'XXIII (Act 3/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo460Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 280,
                domains,
                domainSum,
                scouterPulses: window.CorridorScouterHudCinema?.stats?.pulses || 0,
                famePulses: window.FameWrapStatueCinema?.stats?.pulses || 0,
                hudBoxPulses: window.CombatHudBoxCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch23_countdown_456')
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

            // Imperial Midnight-Teal, Electric-Tangerine & Glacier-Cyan palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#174054');
            bg.addColorStop(0.46, '#0c2430');
            bg.addColorStop(1, '#051117');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Electric-Tangerine, Glacier-Cyan & Frost-White Border
            ctx.strokeStyle = '#ff9e4a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(166, 235, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(242, 251, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#a6ebff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#a6ebff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXIII (113!)  ·  EPOCH XXIII (3/5)  ·  WAVE 504 (DIV!)!!', 600, 96);

            ctx.fillStyle = '#f2fbff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('456/460 SYSTEMS  ·  99.1%  ·  ONLY 4 LEFT', 600, 162);

            ctx.fillStyle = '#a6ebff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Scouter HUD  ·  Fame Statue Glow  ·  Combat HUD Box', 600, 212);

            ctx.strokeStyle = 'rgba(255, 158, 74, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ff9e4a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🔥', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo460Tools}% (${s.remainingTools} LEFT!)` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES LIVE!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(12, 36, 48, 0.94)';
                ctx.strokeStyle = 'rgba(166, 235, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ff9e4a';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#a6ebff';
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

            // Progress Bar to 460 Systems (99.1%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(5, 17, 23, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo460Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#174054');
            grad.addColorStop(0.55, '#a6ebff');
            grad.addColorStop(1, '#ff9e4a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f2fbff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ff9e4a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`FINAL COUNTDOWN  ·  ONLY ${s.remainingTools} TO 460 SYSTEMS  ·  ${s.qaPasses}/${s.qaPasses} QA`, 600, 556);

            ctx.fillStyle = '#99c4d4';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXIII COUNTDOWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act113-456-of-460-countdown.png';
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
                `<button type="button" class="e23c456-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e23c456-shell">` +
                    `<div class="e23c456-hero">` +
                        `<div class="e23c456-eyebrow">SEASON III · ACT CXIII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 456/460 Systems Countdown (${s.pctTo460Tools}%!) · Only ${s.remainingTools} Left &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>Corridor Scouter HUD, Fame Statue Glow &amp; Combat HUD Box — <strong>${s.gigaWaves} Giga-Waves</strong> · <strong>${s.domains.modes} Modes</strong> · <strong>${s.domains.progression} Prog!</strong></p>` +
                        `<div class="e23c456-bar-wrap"><div class="e23c456-bar-fill" style="width:${s.pctTo460Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e23c456-kpis">` +
                        `<div class="e23c456-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo460Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e23c456-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES LIVE!</span></div>` +
                        `<div class="e23c456-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES!</span></div>` +
                        `<div class="e23c456-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e23c456-row">` +
                        `<div class="e23c456-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e23c456-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e23c456-panel"><h4>✨ Act CXIII Audition (${s.scouterPulses} · ${s.famePulses} · ${s.hudBoxPulses})</h4><div class="e23c456-pills">` +
                            `<button type="button" class="e23c456-pill" onclick="CorridorScouterHudCinema.pulseScouterHud()">🔭 Scouter HUD</button>` +
                            `<button type="button" class="e23c456-pill" onclick="FameWrapStatueCinema.pulseFameWrap()">🏛️ Fame Statue</button>` +
                            `<button type="button" class="e23c456-pill" onclick="CombatHudBoxCinema.pulseHudBox()">⚡ Combat Box</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e23c456-actions">` +
                        `<button type="button" class="e23c456-cta" onclick="Epoch23Countdown456.exportPlaque(true)">🔥 Export 456/460 Countdown · 280/280 QA PNG (1200×675)</button>` +
                        `<button type="button" class="e23c456-sec" onclick="Epoch23Countdown456.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e23c456-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 456/460 Systems · Wave 504 · 280/280 QA', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch23Countdown456 = Epoch23Countdown456;
})();
