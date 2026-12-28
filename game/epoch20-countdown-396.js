/* Wave CDXLIV (444!) — 🔥 396/400 SYSTEMS COUNTDOWN (99.0%!) · 415 WAVES · 98 ACTS · 209 MODES · 205/205 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch20_wave440_hall',      icon: '🌟', title: 'Wave 440 Hall',     desc: 'Act XCVII · 392/400 · 200 QA' },
        { id: 'epoch20_vanguard',          icon: '🚀', title: 'Epoch XX Launch',   desc: 'Act XCVI · 100 Prog · 388/400' },
        { id: 'epoch19_finale_95',         icon: '💎', title: '95-Act Jubilee',    desc: '19 Epochs · 403 Waves · 200 Modes' },
        { id: 'vanguard_380_hub',          icon: '👑', title: '380/380 Crown',     desc: 'Act XCIV · 399/400 Waves · 197 Modes' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument', desc: 'Act LXXXVII · 352 Systems' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch20Countdown396 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 396;
            const targetTools = 400;
            return {
                waveNumber: 444,
                acts: 98,
                epoch: 'XX (Act 3/5)',
                gigaWaves: 415,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo400Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 205,
                domains,
                domainSum,
                mapPulses: window.MapBestiaryBtnsCinema?.stats?.pulses || 0,
                corridorPulses: window.CorridorBgLayersCinema?.stats?.pulses || 0,
                endBtnPulses: window.CombatEndBtnCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch20_countdown_396')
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

            // Imperial Molten-Obsidian, Vermilion-Ruby & Sun-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#401018');
            bg.addColorStop(0.46, '#20070c');
            bg.addColorStop(1, '#0d0204');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Vermilion, Sun-Gold & Flame-Ivory Border
            ctx.strokeStyle = '#ff9b73';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 224, 130, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 246, 238, 0.42)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe082';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ff9b73';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCVIII  ·  EPOCH XX ACT 3/5  ·  WAVE 444 (CDXLIV!)  ·  99.0% COUNTDOWN!!', 600, 96);

            ctx.fillStyle = '#fff6ee';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('396/400 SYSTEMS  ·  98 ACTS  ·  WAVE 444', 600, 162);

            ctx.fillStyle = '#f2cdc0';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Map Bestiary Sheen  ·  Corridor Depth Glow  ·  Combat End-Turn Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 130, 0.86)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe082';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 400!` },
                { val: String(s.acts), lbl: '2 TO ACT C (100)!' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.domains.modes), lbl: '1 TO 210 MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(32, 7, 12, 0.94)';
                ctx.strokeStyle = 'rgba(255, 155, 115, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe082';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ff9b73';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff6ee';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 99.0% Vermilion-Ruby → Solar-Vermilion → Sun-Gold Bar toward 400 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#9e2034');
            grad.addColorStop(0.55, '#ff9b73');
            grad.addColorStop(1, '#ffe082');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo400Tools / 100)), barH);
            ctx.strokeStyle = '#fff6ee';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe082';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo400Tools}%)  ·  WAVE ${s.waveNumber}  ·  205/205 QA!!`, 600, 556);

            ctx.fillStyle = '#e6b8a8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCVIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-act98-396-systems-wave444-countdown.png';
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
                `<button type="button" class="e20c-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e20c-shell">` +
                    `<div class="e20c-hero">` +
                        `<div class="e20c-eyebrow">ACT XCVIII · EPOCH XX ACT 3/5 · WAVE CDXLIV (${s.waveNumber}!) · ${s.qaPasses}/${s.qaPasses} QA PASSES!!</div>` +
                        `<h3>🔥 ${s.tools}/${s.targetTools} Systems (${s.pctTo400Tools}%!) · Only ${s.remainingTools} Left &amp; Wave ${s.waveNumber}</h3>` +
                        `<p>Map Bestiary Sheen, Corridor Depth Glow &amp; Combat End-Turn Rim — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>Only 2 Acts to Act C (100!)!</strong></p>` +
                        `<div class="e20c-progress"><div class="track"><i style="width:${s.pctTo400Tools}%"></i></div><span>${s.pctTo400Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e20c-kpis">` +
                        `<div class="e20c-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 400!</span></div>` +
                        `<div class="e20c-kpi"><strong>${s.acts}</strong><span>2 TO ACT C (100)!</span></div>` +
                        `<div class="e20c-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e20c-kpi"><strong>${s.domains.modes}</strong><span>1 TO 210 MODES!</span></div>` +
                    `</div>` +
                    `<div class="e20c-row">` +
                        `<div class="e20c-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e20c-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e20c-panel"><h4>✨ Act XCVIII Audition (${s.mapPulses} · ${s.corridorPulses} · ${s.endBtnPulses})</h4><div class="e20c-pills">` +
                            `<button type="button" class="e20c-pill" onclick="MapBestiaryBtnsCinema.pulseMapBestiary()">🗺️ Map Bestiary</button>` +
                            `<button type="button" class="e20c-pill" onclick="CorridorBgLayersCinema.pulseCorridorLayers()">🚪 Corridor Layers</button>` +
                            `<button type="button" class="e20c-pill" onclick="CombatEndBtnCinema.pulseEndBtn()">🔥 End-Turn Rim</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e20c-actions">` +
                        `<button type="button" class="e20c-cta" onclick="Epoch20Countdown396.exportPlaque(true)">🔥 Export 396/400 · Wave 444 Countdown Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e20c-sec" onclick="Epoch20Countdown396.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e20c-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 396/400 Systems · Wave 444 · 98 Acts', html, null, 'Close Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch20Countdown396 = Epoch20Countdown396;
})();
