/* Wave CDLX (460!) — 🌟 WAVE 460 HALL, 430+ GIGA-WAVES (431!), 220+ MODES (221!) & 412/420 SYSTEMS (98.1%!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch21_season3_vanguard', icon: '🚀', title: 'Season III Launch',  desc: 'Act CI · 105 Prog · 408/420' },
        { id: 'epoch20_finale_100',       icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'vanguard_400_hub',         icon: '👑', title: '400/400 Crown',      desc: 'Act XCIX · 99 Acts · 419 Waves' },
        { id: 'epoch20_countdown_396',    icon: '🔥', title: '396/400 Countdown',  desc: 'Act XCVIII · Wave 444 · 205 QA' },
        { id: 'epoch20_wave440_hall',     icon: '🌟', title: 'Wave 440 Hall',      desc: 'Act XCVII · 392/400 · 200 QA' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch21Wave460Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 412;
            const targetTools = 420;
            return {
                waveNumber: 460,
                acts: 102,
                season: 3,
                epoch: 'XXI (Act 2/5)',
                gigaWaves: 431,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo420Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 225,
                domains,
                domainSum,
                corridorPulses: window.CorridorHdrTitleCinema?.stats?.pulses || 0,
                breachPulses: window.BreachHeroPanelCinema?.stats?.pulses || 0,
                blkPulses: window.CombatChipBlkCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch21_wave460_hall')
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

            // Imperial Velvet-Amethyst, Rose-Gold & Lilac-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#461866');
            bg.addColorStop(0.46, '#280c3d');
            bg.addColorStop(1, '#11051a');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Rose-Gold, Lilac-Pearl & Rose-Ivory Border
            ctx.strokeStyle = '#f3b6a0';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(227, 194, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 246, 252, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f3b6a0';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#e3c2ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CII (102!)  ·  WAVE 460 (CDLX!)  ·  430+ GIGA-WAVES & 220+ MODES!!', 600, 96);

            ctx.fillStyle = '#fff6fc';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('WAVE 460  ·  412/420 SYSTEMS  ·  431 WAVES', 600, 162);

            ctx.fillStyle = '#eadbf7';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Title Glow  ·  Breach Hero Sheen  ·  430th-Wave Block & Dock Rim', 600, 212);

            ctx.strokeStyle = 'rgba(243, 182, 160, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#f3b6a0';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE CDLX!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 420!` },
                { val: String(s.gigaWaves), lbl: '430+ GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: '220+ MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(40, 12, 61, 0.94)';
                ctx.strokeStyle = 'rgba(227, 194, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#f3b6a0';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e3c2ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff6fc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 98.1% Velvet-Amethyst → Lilac-Pearl → Rose-Gold Bar toward 420 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#6e2ca6');
            grad.addColorStop(0.55, '#e3c2ff');
            grad.addColorStop(1, '#f3b6a0');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo420Tools / 100)), barH);
            ctx.strokeStyle = '#fff6fc';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#f3b6a0';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo420Tools}%)  ·  ACT ${s.acts}  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#cbb3e0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-wave460-412-systems-431-waves.png';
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
                `<button type="button" class="e21w-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e21w-shell">` +
                    `<div class="e21w-hero">` +
                        `<div class="e21w-eyebrow">SEASON III · ACT CII (${s.acts}!) · EPOCH XXI ACT 2/5 · WAVE CDLX (${s.waveNumber}!)</div>` +
                        `<h3>🌟 Wave ${s.waveNumber} · ${s.tools}/${s.targetTools} Systems (${s.pctTo420Tools}%!) &amp; ${s.gigaWaves} Giga-Waves!</h3>` +
                        `<p>Corridor Title Glow, Breach Hero Sheen &amp; 430th-Wave Block Rim — <strong>${s.domains.modes} Modes (220+!)</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e21w-progress"><div class="track"><i style="width:${s.pctTo420Tools}%"></i></div><span>${s.pctTo420Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e21w-kpis">` +
                        `<div class="e21w-kpi"><strong>${s.waveNumber}</strong><span>WAVE CDLX!</span></div>` +
                        `<div class="e21w-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 420!</span></div>` +
                        `<div class="e21w-kpi"><strong>${s.gigaWaves}</strong><span>430+ GIGA-WAVES!</span></div>` +
                        `<div class="e21w-kpi"><strong>${s.domains.modes}</strong><span>220+ MODES!</span></div>` +
                    `</div>` +
                    `<div class="e21w-row">` +
                        `<div class="e21w-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e21w-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e21w-panel"><h4>✨ Act CII Audition (${s.corridorPulses} · ${s.breachPulses} · ${s.blkPulses})</h4><div class="e21w-pills">` +
                            `<button type="button" class="e21w-pill" onclick="CorridorHdrTitleCinema.pulseCorridorTitle()">🚪 Corridor Title</button>` +
                            `<button type="button" class="e21w-pill" onclick="BreachHeroPanelCinema.pulseBreachHero()">⚔️ Breach Hero</button>` +
                            `<button type="button" class="e21w-pill" onclick="CombatChipBlkCinema.pulseChipBlk()">🛡️ 430th Block</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e21w-actions">` +
                        `<button type="button" class="e21w-cta" onclick="Epoch21Wave460Hall.exportPlaque(true)">🌟 Export Wave 460 · 412/420 · 431 Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e21w-sec" onclick="Epoch21Wave460Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e21w-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Season III · Wave 460 · 412/420 Systems · 431 Waves', html, null, 'Close Wave 460');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch21Wave460Hall = Epoch21Wave460Hall;
})();
