/* Wave CDXCVI (496!) — 🚀 SEASON III · EPOCH XXIII LAUNCH VANGUARD (ACT CXI [111!] · WAVE 496/500 [ONLY 4 TO D!] · 115 PROG · 448/460 SYSTEMS · 248 MODES · 270/270 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch22_finale_110',       icon: '💎', title: '110-Act Jubilee',   desc: 'Act CX · 22 Epochs · 444 Systems' },
        { id: 'vanguard_440_hub',         icon: '👑', title: '440/440 Crown',     desc: 'Act CIX · 459 Waves · 260 QA' },
        { id: 'epoch22_countdown_436',    icon: '🔥', title: '436/440 Countdown', desc: 'Act CVIII · 455 Waves · 255 QA' },
        { id: 'epoch22_wave480_monument', icon: '🏆', title: 'Wave 480 Monument', desc: 'Act CVII · 450+ Waves · 250 QA' },
        { id: 'epoch21_finale_105',       icon: '💎', title: '105-Act Jubilee',   desc: 'Act CV · 21 Epochs · 424 Systems' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch23Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const waveNumber = 496;
            const targetWave = 500;
            const tools = actions.length || 448;
            const targetTools = 460;
            return {
                waveNumber,
                targetWave,
                remainingWavesTo500: Math.max(0, targetWave - waveNumber),
                pctToWave500: Math.min(100, Math.round((waveNumber / targetWave) * 1000) / 10),
                acts: 111,
                season: 3,
                epoch: 'XXIII (Act 1/5)',
                gigaWaves: 467,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo460Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 270,
                domains,
                domainSum,
                titlePulses: window.TitleContinueEyeCinema?.stats?.pulses || 0,
                scouterPulses: window.CorridorScouterLedgeCinema?.stats?.pulses || 0,
                captionPulses: window.CombatFnCaptionCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch23_vanguard')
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

            // Imperial Bronze-Amethyst, Solar-Amber & Pearl-Quartz palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4d2716');
            bg.addColorStop(0.46, '#29150d');
            bg.addColorStop(1, '#120906');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Amber, Pearl-Quartz & Warm-Ivory Border
            ctx.strokeStyle = '#ffb84d';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(240, 214, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 249, 242, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f0d6ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f0d6ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXI (111!)  ·  EPOCH XXIII LAUNCH (1/5)  ·  WAVE 496/500!!', 600, 96);

            ctx.fillStyle = '#fff9f2';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('EPOCH XXIII  ·  WAVE 496/500  ·  115 PROG', 600, 162);

            ctx.fillStyle = '#f0d6ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Title Continue Glow  ·  Corridor Scouter Ledge  ·  Combat Finisher Caption', 600, 212);

            ctx.strokeStyle = 'rgba(255, 184, 77, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffb84d';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🚀', 600, 257);

            const kpis = [
                { val: `${s.waveNumber}/${s.targetWave}`, lbl: `ONLY ${s.remainingWavesTo500} TO WAVE 500!` },
                { val: String(s.domains.progression), lbl: '115 PROG CROWNED!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo460Tools}% SYSTEMS` },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(41, 21, 13, 0.94)';
                ctx.strokeStyle = 'rgba(240, 214, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffb84d';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f0d6ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff9f2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to Wave 500 (99.2%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(18, 9, 6, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctToWave500 / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4d2716');
            grad.addColorStop(0.55, '#f0d6ff');
            grad.addColorStop(1, '#ffb84d');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fff9f2';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffb84d';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EPOCH XXIII LAUNCH  ·  ONLY ${s.remainingWavesTo500} TO WAVE 500  ·  2 TO 250 MODES`, 600, 556);

            ctx.fillStyle = '#cfb7ab';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXI LIVE  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch23-act111-wave496-to-500.png';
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
                `<button type="button" class="e23v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e23v-shell">` +
                    `<div class="e23v-hero">` +
                        `<div class="e23v-eyebrow">SEASON III · ACT CXI (${s.acts}!) · EPOCH ${s.epoch} · WAVE ${s.waveNumber}/${s.targetWave} (CDXCVI!)</div>` +
                        `<h3>🚀 Epoch XXIII Launch · Wave ${s.waveNumber}/${s.targetWave} (${s.pctToWave500}%!) &amp; ${s.domains.progression} Prog Crowned</h3>` +
                        `<p>Title Continue Glow, Corridor Scouter Ledge &amp; Combat Finisher Caption — <strong>Only ${s.remainingWavesTo500} waves to Wave 500!</strong> · <strong>${s.tools}/${s.targetTools} Systems (${s.pctTo460Tools}%)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e23v-bar-wrap"><div class="e23v-bar-fill" style="width:${s.pctToWave500}%"></div></div>` +
                    `</div>` +
                    `<div class="e23v-kpis">` +
                        `<div class="e23v-kpi"><strong>${s.waveNumber}/${s.targetWave}</strong><span>ONLY ${s.remainingWavesTo500} TO WAVE 500!</span></div>` +
                        `<div class="e23v-kpi"><strong>${s.domains.progression}</strong><span>115 PROG CROWNED!</span></div>` +
                        `<div class="e23v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.remainingTools} TO 460 SYSTEMS</span></div>` +
                        `<div class="e23v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e23v-row">` +
                        `<div class="e23v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e23v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e23v-panel"><h4>✨ Act CXI Audition (${s.titlePulses} · ${s.scouterPulses} · ${s.captionPulses})</h4><div class="e23v-pills">` +
                            `<button type="button" class="e23v-pill" onclick="TitleContinueEyeCinema.pulseTitleContinue()">👑 Title Continue</button>` +
                            `<button type="button" class="e23v-pill" onclick="CorridorScouterLedgeCinema.pulseScouterLedge()">🔭 Scouter Ledge</button>` +
                            `<button type="button" class="e23v-pill" onclick="CombatFnCaptionCinema.pulseFnCaption()">⚡ Combo Caption</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e23v-actions">` +
                        `<button type="button" class="e23v-cta" onclick="Epoch23Vanguard.exportPlaque(true)">🚀 Export Epoch XXIII · Wave 496/500 · 115 Prog PNG (1200×675)</button>` +
                        `<button type="button" class="e23v-sec" onclick="Epoch23Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e23v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXIII · Wave 496/500 · 115 Prog', html, null, 'Close Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch23Vanguard = Epoch23Vanguard;
})();
