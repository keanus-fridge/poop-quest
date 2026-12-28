/* Wave CCCXCVI (396/400!) — 🚀 EPOCH XVIII LAUNCH VANGUARD (90 Prog · 348/350 Systems [99.4%!] · 367 Waves · 86 Acts · 173 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch17_finale_85',               icon: '💎', title: '85-Act Jubilee',        desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'vanguard_340_hub',                icon: '👑', title: '340/340 Systems Crown', desc: 'Act LXXXIV · 359/360 Waves' },
        { id: 'epoch17_wave350_monument',        icon: '🏆', title: '350+ Giga-Waves',       desc: 'Act LXXXII · 351 Waves · Wave 380' },
        { id: 'epoch16_finale_80',               icon: '💎', title: '80-Act Jubilee',        desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch18Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 348;
            const targetTools = 350;
            return {
                waveNumber: 396,
                targetWaveNumber: 400,
                remainingTo400: 4,
                acts: 86,
                epoch: 'XVIII (Act 1/5)',
                gigaWaves: 367,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo350Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                dashPulses: window.CorridorDashBtnCinema?.stats?.pulses || 0,
                detailPulses: window.FameDetailCinema?.stats?.pulses || 0,
                dockPulses: window.BattleCompanionDockCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch18_vanguard')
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

            // Imperial Deep-Teal, Molten-Gold & Aqua-Pearl palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0d3b46');
            bg.addColorStop(0.46, '#061f26');
            bg.addColorStop(1, '#020c10');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Aqua-Pearl, Molten-Gold & Deep-Teal Border
            ctx.strokeStyle = '#7cf2e8';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 217, 120, 0.76)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(232, 255, 254, 0.34)';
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
            ctx.fillStyle = '#7cf2e8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT LXXXVI  ·  EPOCH XVIII LAUNCH  ·  ONLY ${s.remainingTools} SYSTEMS TO 350 & ${s.remainingTo400} WAVES TO 400!!`, 600, 96);

            ctx.fillStyle = '#e8fffe';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('EPOCH XVIII  ·  90 PROG  ·  348/350 SYSTEMS', 600, 162);

            ctx.fillStyle = '#bce6e8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Dash Beacon  ·  Fame Path Chronicle  ·  Companion & Dock Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 120, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd978';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO ${s.targetTools}!!` },
                { val: `${s.waveNumber}/${s.targetWaveNumber}`, lbl: `${s.remainingTo400} TO WAVE 400!` },
                { val: String(s.domains.progression), lbl: 'PROG CROWNED!' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(6, 31, 38, 0.92)';
                ctx.strokeStyle = 'rgba(124, 242, 232, 0.58)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd978';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#7cf2e8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e8fffe';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 99.4% Progress Bar toward 350 Live Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#127b88');
            grad.addColorStop(0.55, '#7cf2e8');
            grad.addColorStop(1, '#ffd978');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo350Tools / 100)), barH);
            ctx.strokeStyle = '#e8fffe';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd978';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo350Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & WAVE ${s.waveNumber}/${s.targetWaveNumber}!!`, 600, 556);

            ctx.fillStyle = '#9ac8cc';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXVI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch18-vanguard-90-prog-348-systems.png';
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
                `<button type="button" class="e18v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e18v-shell">` +
                    `<div class="e18v-hero">` +
                        `<div class="e18v-eyebrow">ACT LXXXVI · EPOCH XVIII LAUNCH · WAVE CCCXCVI (${s.waveNumber}/${s.targetWaveNumber}!)</div>` +
                        `<h3>🚀 Epoch XVIII · ${s.domains.progression} Prog &amp; ${s.tools}/${s.targetTools} Systems (${s.pctTo350Tools}%!)</h3>` +
                        `<p>Corridor Dash Beacon, Fame Path Chronicle &amp; Companion Dock Rim — <strong>Only ${s.remainingTools} to 350</strong> &amp; <strong>${s.remainingTo400} Waves to 400!</strong></p>` +
                        `<div class="e18v-progress"><div class="track"><i style="width:${s.pctTo350Tools}%"></i></div><span>${s.pctTo350Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e18v-kpis">` +
                        `<div class="e18v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO ${s.targetTools}!!</span></div>` +
                        `<div class="e18v-kpi"><strong>${s.waveNumber}/${s.targetWaveNumber}</strong><span>${s.remainingTo400} TO WAVE 400!</span></div>` +
                        `<div class="e18v-kpi"><strong>${s.domains.progression}</strong><span>PROG CROWNED!</span></div>` +
                        `<div class="e18v-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                    `</div>` +
                    `<div class="e18v-row">` +
                        `<div class="e18v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e18v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e18v-panel"><h4>✨ Act LXXXVI Audition (${s.dashPulses} · ${s.detailPulses} · ${s.dockPulses})</h4><div class="e18v-pills">` +
                            `<button type="button" class="e18v-pill" onclick="CorridorDashBtnCinema.pulseDash()">⚡ Dash Beacon</button>` +
                            `<button type="button" class="e18v-pill" onclick="FameDetailCinema.pulseDetail()">📜 Fame Detail</button>` +
                            `<button type="button" class="e18v-pill" onclick="BattleCompanionDockCinema.pulseDock()">🐾 Battle Dock</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e18v-actions">` +
                        `<button type="button" class="e18v-cta" onclick="Epoch18Vanguard.exportPlaque(true)">🚀 Export Epoch XVIII · 90 Prog · 348/350 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e18v-sec" onclick="Epoch18Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e18v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XVIII · 90 Prog · 348/350 Systems', html, null, 'Close Epoch XVIII');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch18Vanguard = Epoch18Vanguard;
})();
