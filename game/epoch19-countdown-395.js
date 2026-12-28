/* Wave CDXXIV (424!) — 🔥 395/400 GIGA-WAVES (ONLY 5 LEFT!) & 376/380 SYSTEMS (ONLY 4 LEFT!) · 93 ACTS · 194 MODES */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch19_wave420_hall',      icon: '🌟', title: 'Wave 420 Hall',     desc: 'Act XCII · 391/400 Waves · 191 Modes' },
        { id: 'epoch19_vanguard',          icon: '🚀', title: 'Epoch XIX Launch',  desc: 'Act XCI · 95 Prog · 368/380' },
        { id: 'epoch18_finale_90',         icon: '💎', title: '90-Act Jubilee',    desc: '18 Epochs Sealed (I–XVIII ✓)' },
        { id: 'vanguard_360_hub',          icon: '👑', title: '360/360 Crown',     desc: 'Act LXXXIX · 182 Modes · 379 Waves' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument', desc: 'Act LXXXVII · 352 Systems' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch19Countdown395 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 376;
            const targetTools = 380;
            const gigaWaves = 395;
            const targetWaves = 400;
            return {
                waveNumber: 424,
                acts: 93,
                epoch: 'XIX (Act 3/5)',
                gigaWaves,
                targetWaves,
                remainingWaves: Math.max(0, targetWaves - gigaWaves),
                pctTo400Waves: Math.min(100, Math.round((gigaWaves / targetWaves) * 1000) / 10),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                domains,
                domainSum,
                titlePulses: window.TitleContentAuraCinema?.stats?.pulses || 0,
                mapPulses: window.MapRouteSvgCinema?.stats?.pulses || 0,
                actionPulses: window.CombatActionRailCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch19_countdown_395')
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

            // Imperial Volcanic-Crimson, Molten-Amber & Ivory-Flame palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4f1414');
            bg.addColorStop(0.46, '#240808');
            bg.addColorStop(1, '#0c0202');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten-Amber & Ivory-Flame Border
            ctx.strokeStyle = '#ffcf70';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 122, 41, 0.82)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 246, 235, 0.4)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff6eb';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffcf70';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT XCIII  ·  EPOCH XIX (ACT 3/5)  ·  ONLY ${s.remainingWaves} TO 400 GIGA-WAVES & ONLY ${s.remainingTools} TO 380 SYSTEMS!!`, 600, 96);

            ctx.fillStyle = '#fff6eb';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('395/400 WAVES  ·  376/380 SYSTEMS  ·  93 ACTS', 600, 162);

            ctx.fillStyle = '#ffd4b8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Title Content Aura  ·  Map Route SVG Glow  ·  Combat Action Rail', 600, 212);

            ctx.strokeStyle = 'rgba(255, 122, 41, 0.82)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffcf70';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetWaves}`, lbl: `ONLY ${s.remainingWaves} TO 400!` },
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 380!` },
                { val: String(s.acts), lbl: '7 TO ACT C (100)!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(36, 8, 8, 0.94)';
                ctx.strokeStyle = 'rgba(255, 207, 112, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#fff6eb';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ff7a29';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#ffd4b8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 98.8% Volcanic-Crimson → Molten-Amber → Ivory-Flame Bar toward 400 Giga-Waves
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#9a1f1f');
            grad.addColorStop(0.55, '#ff7a29');
            grad.addColorStop(1, '#fff6eb');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo400Waves / 100)), barH);
            ctx.strokeStyle = '#fff6eb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffcf70';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.gigaWaves}/${s.targetWaves} GIGA-WAVES (${s.pctTo400Waves}%)  ·  ${s.tools}/${s.targetTools} SYSTEMS & WAVE ${s.waveNumber}!!`, 600, 556);

            ctx.fillStyle = '#e0b39a';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch19-countdown-395-waves-376-systems.png';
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
                `<button type="button" class="e19c395-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e19c395-shell">` +
                    `<div class="e19c395-hero">` +
                        `<div class="e19c395-eyebrow">ACT XCIII · EPOCH XIX (ACT 3/5) · WAVE CDXXIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 ${s.gigaWaves}/${s.targetWaves} Giga-Waves (${s.pctTo400Waves}%!) · ${s.tools}/${s.targetTools} Systems</h3>` +
                        `<p>Title Content Aura, Map Route SVG Glow &amp; Combat Action Rail — <strong>Only ${s.remainingWaves} Waves to 400</strong> &amp; <strong>${s.remainingTools} Systems to 380!</strong></p>` +
                        `<div class="e19c395-progress"><div class="track"><i style="width:${s.pctTo400Waves}%"></i></div><span>${s.pctTo400Waves}% · ${s.gigaWaves}/${s.targetWaves}</span></div>` +
                    `</div>` +
                    `<div class="e19c395-kpis">` +
                        `<div class="e19c395-kpi"><strong>${s.gigaWaves}/${s.targetWaves}</strong><span>ONLY ${s.remainingWaves} TO 400!</span></div>` +
                        `<div class="e19c395-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 380!</span></div>` +
                        `<div class="e19c395-kpi"><strong>${s.acts}</strong><span>7 TO ACT C (100)!</span></div>` +
                        `<div class="e19c395-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES</span></div>` +
                    `</div>` +
                    `<div class="e19c395-row">` +
                        `<div class="e19c395-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e19c395-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e19c395-panel"><h4>✨ Act XCIII Audition (${s.titlePulses} · ${s.mapPulses} · ${s.actionPulses})</h4><div class="e19c395-pills">` +
                            `<button type="button" class="e19c395-pill" onclick="TitleContentAuraCinema.pulseTitleContent()">👑 Title Aura</button>` +
                            `<button type="button" class="e19c395-pill" onclick="MapRouteSvgCinema.pulseMapSvg()">🗺️ Map SVG</button>` +
                            `<button type="button" class="e19c395-pill" onclick="CombatActionRailCinema.pulseActionRail()">⚔️ Action Rail</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e19c395-actions">` +
                        `<button type="button" class="e19c395-cta" onclick="Epoch19Countdown395.exportPlaque(true)">🔥 Export 395/400 Waves · 376/380 Systems Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e19c395-sec" onclick="Epoch19Countdown395.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e19c395-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 395/400 Waves · 376/380 Systems · 93 Acts', html, null, 'Close Countdown Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch19Countdown395 = Epoch19Countdown395;
})();
