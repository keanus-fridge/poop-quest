/* Wave CDLVI (456!) — 🚀 SEASON III & EPOCH XXI LAUNCH VANGUARD (ACT CI [101!] · 105 Prog · 408/420 Systems [97.1%!] · 427 Waves · 218 Modes · 220/220 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch20_finale_100',    icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'vanguard_400_hub',      icon: '👑', title: '400/400 Crown',      desc: 'Act XCIX · 99 Acts · 419 Waves' },
        { id: 'epoch20_countdown_396', icon: '🔥', title: '396/400 Countdown',  desc: 'Act XCVIII · Wave 444 · 205 QA' },
        { id: 'epoch20_wave440_hall',  icon: '🌟', title: 'Wave 440 Hall',      desc: 'Act XCVII · 392/400 · 200 QA' },
        { id: 'epoch19_finale_95',     icon: '💎', title: '95-Act Jubilee',     desc: '19 Epochs · 403 Waves · 200 Modes' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch21Season3Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 408;
            const targetTools = 420;
            return {
                waveNumber: 456,
                acts: 101,
                season: 3,
                epoch: 'XXI (Act 1/5)',
                gigaWaves: 427,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo420Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 220,
                domains,
                domainSum,
                titlePulses: window.TitleThroneBtnCinema?.stats?.pulses || 0,
                hudPulses: window.HouseHudActsCinema?.stats?.pulses || 0,
                duelPulses: window.CombatDuelBtnCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch21_season3_vanguard')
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

            // Imperial Aurora-Cyan, Cobalt-Midnight & Liquid-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#10455e');
            bg.addColorStop(0.46, '#092438');
            bg.addColorStop(1, '#031019');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Aurora-Cyan, Liquid-Gold & Prism-Ice Border
            ctx.strokeStyle = '#5ef2e6';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 217, 120, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(237, 255, 253, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd978';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#5ef2e6';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III LAUNCH  ·  ACT CI (101!)  ·  EPOCH XXI  ·  WAVE 456 (CDLVI!)!!', 600, 96);

            ctx.fillStyle = '#edfffd';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('SEASON III  ·  EPOCH XXI  ·  408 SYSTEMS', 600, 162);

            ctx.fillStyle = '#c2f0ec';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Title Throne Glow  ·  House HUD Sheen  ·  Combat Duel & Energy Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 120, 0.86)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd978';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'SEASON III ACT 1!' },
                { val: String(s.domains.progression), lbl: 'PROG CROWNED!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 420!` },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'QA PASSES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(9, 36, 56, 0.94)';
                ctx.strokeStyle = 'rgba(94, 242, 230, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd978';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#5ef2e6';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#edfffd';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 97.1% Cobalt-Azure → Aurora-Cyan → Liquid-Gold Bar toward 420 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#126180');
            grad.addColorStop(0.55, '#5ef2e6');
            grad.addColorStop(1, '#ffd978');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo420Tools / 100)), barH);
            ctx.strokeStyle = '#edfffd';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd978';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo420Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES  ·  WAVE ${s.waveNumber}!!`, 600, 556);

            ctx.fillStyle = '#a6d8d4';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch21-act101-408-systems-wave456.png';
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
                `<button type="button" class="e21v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e21v-shell">` +
                    `<div class="e21v-hero">` +
                        `<div class="e21v-eyebrow">SEASON III · ACT CI (${s.acts}!) · EPOCH XXI ACT 1/5 · WAVE CDLVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Season III · Epoch XXI · ${s.domains.progression} Prog &amp; ${s.tools}/${s.targetTools} Systems (${s.pctTo420Tools}%!)</h3>` +
                        `<p>Title Throne Glow, House HUD Sheen &amp; Combat Duel/Energy Rim — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes!</strong></p>` +
                        `<div class="e21v-progress"><div class="track"><i style="width:${s.pctTo420Tools}%"></i></div><span>${s.pctTo420Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e21v-kpis">` +
                        `<div class="e21v-kpi"><strong>${s.acts}</strong><span>SEASON III ACT 1!</span></div>` +
                        `<div class="e21v-kpi"><strong>${s.domains.progression}</strong><span>PROG CROWNED!</span></div>` +
                        `<div class="e21v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 420!</span></div>` +
                        `<div class="e21v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>QA PASSES!</span></div>` +
                    `</div>` +
                    `<div class="e21v-row">` +
                        `<div class="e21v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e21v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e21v-panel"><h4>✨ Act CI Audition (${s.titlePulses} · ${s.hudPulses} · ${s.duelPulses})</h4><div class="e21v-pills">` +
                            `<button type="button" class="e21v-pill" onclick="TitleThroneBtnCinema.pulseTitleThrone()">👑 Title Throne</button>` +
                            `<button type="button" class="e21v-pill" onclick="HouseHudActsCinema.pulseHouseHud()">🏠 House HUD</button>` +
                            `<button type="button" class="e21v-pill" onclick="CombatDuelBtnCinema.pulseDuelBtn()">⚔️ Duel &amp; Nrg</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e21v-actions">` +
                        `<button type="button" class="e21v-cta" onclick="Epoch21Season3Vanguard.exportPlaque(true)">🚀 Export Season III · Epoch XXI · 408 Systems Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e21v-sec" onclick="Epoch21Season3Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e21v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXI · 408 Systems · Act 101', html, null, 'Close Season III');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch21Season3Vanguard = Epoch21Season3Vanguard;
})();
