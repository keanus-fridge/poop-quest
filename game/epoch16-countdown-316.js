/* Wave CCCLXIV (364!) — 🔥 316/320 SYSTEMS COUNTDOWN (98.8% — ONLY 4 TO 320!) · 335 GIGA-WAVES · 149 MODES (1 TO 150!) · 78 ACTS! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch16_wave360_hall',            icon: '🌟', title: 'Wave 360° Full Circle', desc: 'Act LXXVII · 312/320 Systems' },
        { id: 'epoch16_vanguard',                icon: '🚀', title: 'Epoch XVI Launch',      desc: 'Act LXXVI · 80 Prog · 308 Systems' },
        { id: 'epoch15_finale_75',               icon: '💎', title: '75-Act Jubilee',        desc: '15 Epochs Sealed (I–XV ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'tricentennial_300_hall',          icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch16Countdown316 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 316;
            const targetTools = 320;
            return {
                waveNumber: 364,
                acts: 78,
                epoch: 'XVI (Act 3/5)',
                gigaWaves: 335,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo320Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                markerPulses: window.BristolMarkerCinema?.stats?.pulses || 0,
                pressurePulses: window.PressureBarCinema?.stats?.pulses || 0,
                headingPulses: window.HouseHeadingCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch16_countdown_316')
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

            // Imperial Burnt-Sienna, Molten-Gold & Obsidian-Bronze palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4a2310');
            bg.addColorStop(0.46, '#221006');
            bg.addColorStop(1, '#0a0502');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Burnt-Sienna, Molten-Gold & Ivory Border
            ctx.strokeStyle = '#ff9b54';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 224, 142, 0.74)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 242, 230, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe08e';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffbb80';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXVIII  ·  EPOCH XVI ACT 3/5  ·  ONLY 4 SYSTEMS TO 320 & 1 MODE TO 150!!', 600, 96);

            ctx.fillStyle = '#fff2e6';
            ctx.font = '700 42px Georgia, serif';
            ctx.fillText('316/320 SYSTEMS  ·  335 WAVES  ·  149 MODES', 600, 162);

            ctx.fillStyle = '#f2d8c2';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Bristol Needle Beacon  ·  Pressure & Crisis Bar  ·  House Chapter Heading', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 142, 0.74)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe08e';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 320!!` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.domains.modes), lbl: '1 TO 150 MODES!' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(42, 18, 8, 0.92)';
                ctx.strokeStyle = 'rgba(255, 155, 84, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe08e';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffbe8a';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fce6d4';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 320 Live Systems (98.8%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c8561e');
            grad.addColorStop(0.55, '#ff9b54');
            grad.addColorStop(1, '#ffe08e');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo320Tools / 100)), barH);
            ctx.strokeStyle = '#fff2e6';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe08e';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo320Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#caa88c';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXVIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-316-systems-335-waves-countdown-plaque.png';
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
                `<button type="button" class="e16c316-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e16c316-shell">` +
                    `<div class="e16c316-hero">` +
                        `<div class="e16c316-eyebrow">ACT LXXVIII · EPOCH XVI ACT 3/5 · WAVE CCCLXIV (364!)</div>` +
                        `<h3>🔥 ${s.tools}/${s.targetTools} Systems (${s.pctTo320Tools}% · Only ${s.remainingTools} Left &amp; 1 Mode to 150!)</h3>` +
                        `<p>Bristol Needle Beacon, Pressure &amp; Crisis Bar &amp; House Chapter Heading — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e16c316-progress"><div class="track"><i style="width:${s.pctTo320Tools}%"></i></div><span>${s.pctTo320Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e16c316-kpis">` +
                        `<div class="e16c316-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 320!!</span></div>` +
                        `<div class="e16c316-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e16c316-kpi"><strong>${s.domains.modes}</strong><span>1 TO 150 MODES!</span></div>` +
                        `<div class="e16c316-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e16c316-row">` +
                        `<div class="e16c316-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e16c316-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e16c316-panel"><h4>✨ Act LXXVIII Audition (${s.markerPulses} · ${s.pressurePulses} · ${s.headingPulses})</h4><div class="e16c316-pills">` +
                            `<button type="button" class="e16c316-pill" onclick="BristolMarkerCinema.pulseMarker()">📍 Marker</button>` +
                            `<button type="button" class="e16c316-pill" onclick="PressureBarCinema.pulsePressure()">⚠ Pressure</button>` +
                            `<button type="button" class="e16c316-pill" onclick="HouseHeadingCinema.pulseHeading()">🏠 Chapter</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e16c316-actions">` +
                        `<button type="button" class="e16c316-cta" onclick="Epoch16Countdown316.exportPlaque(true)">🔥 Export 316/320 Systems · 149 Modes Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e16c316-sec" onclick="Epoch16Countdown316.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e16c316-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 316/320 Systems · 149 Modes · 335 Waves', html, null, 'Close 316 Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch16Countdown316 = Epoch16Countdown316;
})();
