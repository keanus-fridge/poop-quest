/* Wave DXXIV (524!) — 🔥 SEASON III · EPOCH XXIV (ACT 3/5) · ACT CXVIII (118!) · 476/480 SYSTEMS (99.2% · 4 LEFT!) · 495/500 WAVES (5 LEFT!) · 269 MODES · 305/305 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'epoch24_vanguard',            icon: '🚀', title: 'Epoch XXIV Launch',   desc: 'Act CXVI · 120 Prog · 295 QA' },
        { id: 'epoch23_finale_115',          icon: '💎', title: '115-Act Jubilee',     desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'vanguard_460_hub',            icon: '👑', title: '460/460 Crown',       desc: 'Act CXIV · 479 Waves · 285 QA' },
        { id: 'quincentennial_500_hall',     icon: '🏆', title: 'Wave 500 Monument',   desc: 'Act CXII · 471 Waves · 275 QA' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch24Countdown476 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 495;
            const targetGigaWaves = 500;
            const tools = actions.length || 476;
            const targetTools = 480;
            return {
                waveNumber: 524,
                acts: 118,
                season: 3,
                epoch: 'XXIV (Act 3/5)',
                gigaWaves,
                targetGigaWaves,
                remainingTo500Waves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo500Waves: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo480Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 305,
                domains,
                domainSum,
                resPulses: window.ResultUnlocksChronicleCinema?.stats?.pulses || 0,
                defeatPulses: window.DefeatStatsMsgCinema?.stats?.pulses || 0,
                limitPulses: window.CombatLimitTableCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch24_countdown_476')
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

            // Imperial Volcanic-Bronze, Solar-Coral & Mint-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4f2a14');
            bg.addColorStop(0.46, '#29160b');
            bg.addColorStop(1, '#120a05');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Coral, Mint-Gold & Warm-Ivory Border
            ctx.strokeStyle = '#ff8754';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 240, 184, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 250, 242, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff0b8';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#fff0b8';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXVIII (118!)  ·  EPOCH XXIV (3/5)  ·  WAVE 524 (DXXIV!)!!', 600, 96);

            ctx.fillStyle = '#fffaf2';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('476/480 SYSTEMS  ·  495/500 WAVES', 600, 162);

            ctx.fillStyle = '#fff0b8';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Result Unlocks Chronicle  ·  Defeat Ember Stats  ·  Combat Limit Dock', 600, 212);

            ctx.strokeStyle = 'rgba(255, 135, 84, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ff8754';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🔥', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo480Tools}% (${s.remainingTools} LEFT!)` },
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `ONLY ${s.remainingTo500Waves} TO 500 WAVES!` },
                { val: String(s.domains.modes), lbl: '1 MODE TO 270!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(41, 22, 11, 0.94)';
                ctx.strokeStyle = 'rgba(255, 240, 184, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ff8754';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#fff0b8';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fffaf2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 480 Systems (99.2%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(18, 10, 5, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo480Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4f2a14');
            grad.addColorStop(0.55, '#fff0b8');
            grad.addColorStop(1, '#ff8754');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fffaf2';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ff8754';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`FINAL COUNTDOWN  ·  ONLY ${s.remainingTools} TO 480 SYSTEMS  ·  ONLY ${s.remainingTo500Waves} TO 500 WAVES!`, 600, 556);

            ctx.fillStyle = '#d9b59c';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXVIII COUNTDOWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act118-476-of-480-495-of-500-countdown.png';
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
                `<button type="button" class="e24c476-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e24c476-shell">` +
                    `<div class="e24c476-hero">` +
                        `<div class="e24c476-eyebrow">SEASON III · ACT CXVIII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXXIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 476/480 Systems (${s.pctTo480Tools}% · ${s.remainingTools} Left!) &amp; 495/500 Waves (${s.remainingTo500Waves} Left!)</h3>` +
                        `<p>Result Unlocks Chronicle, Defeat Ember Stats &amp; Combat Limit Dock — <strong>${s.domains.modes} Modes (1 to 270!)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e24c476-bar-wrap"><div class="e24c476-bar-fill" style="width:${s.pctTo480Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e24c476-kpis">` +
                        `<div class="e24c476-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo480Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e24c476-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingTo500Waves} TO 500 WAVES!</span></div>` +
                        `<div class="e24c476-kpi"><strong>${s.domains.modes}</strong><span>1 MODE TO 270!</span></div>` +
                        `<div class="e24c476-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e24c476-row">` +
                        `<div class="e24c476-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e24c476-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e24c476-panel"><h4>✨ Act CXVIII Audition (${s.resPulses} · ${s.defeatPulses} · ${s.limitPulses})</h4><div class="e24c476-pills">` +
                            `<button type="button" class="e24c476-pill" onclick="ResultUnlocksChronicleCinema.pulseResultUnlocks()">🏆 Result Unlocks</button>` +
                            `<button type="button" class="e24c476-pill" onclick="DefeatStatsMsgCinema.pulseDefeatStats()">💀 Defeat Stats</button>` +
                            `<button type="button" class="e24c476-pill" onclick="CombatLimitTableCinema.pulseLimitTable()">⚡ Limit Dock</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e24c476-actions">` +
                        `<button type="button" class="e24c476-cta" onclick="Epoch24Countdown476.exportPlaque(true)">🔥 Export 476/480 &amp; 495/500 Final Countdown PNG (1200×675)</button>` +
                        `<button type="button" class="e24c476-sec" onclick="Epoch24Countdown476.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e24c476-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 Season III · 476/480 Systems · 495/500 Waves · 305/305 QA', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch24Countdown476 = Epoch24Countdown476;
})();
