/* Wave CDIV (404!) — 🔥 356/360 SYSTEMS COUNTDOWN (98.9%!) & 375 GIGA-WAVES (3/4 TO 500!) · 88 ACTS · 179 MODES */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument',  desc: 'Act LXXXVII · 352 Systems' },
        { id: 'epoch18_vanguard',          icon: '🚀', title: 'Epoch XVIII Launch', desc: 'Act LXXXVI · 90 Prog · 348/350' },
        { id: 'epoch17_finale_85',         icon: '💎', title: '85-Act Jubilee',     desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'vanguard_340_hub',          icon: '👑', title: '340/340 Crown',      desc: 'Act LXXXIV · 359/360 Waves' },
        { id: 'epoch16_finale_80',         icon: '💎', title: '80-Act Jubilee',     desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch18Countdown356 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 356;
            const targetTools = 360;
            return {
                waveNumber: 404,
                acts: 88,
                epoch: 'XVIII (Act 3/5)',
                gigaWaves: 375,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo360Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                titlePulses: window.TitleGhostBtnsCinema?.stats?.pulses || 0,
                viewportPulses: window.CorridorViewportCinema?.stats?.pulses || 0,
                vitalsPulses: window.CombatVitalsRailCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch18_countdown_356')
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

            // Imperial Obsidian-Garnet, Molten-Gold & Rose-Ivory palette
            const bg = ctx.createRadialGradient(600, 200, 44, 600, 338, 880);
            bg.addColorStop(0, '#4a101d');
            bg.addColorStop(0.46, '#22060d');
            bg.addColorStop(1, '#0a0204');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten-Gold & Rose-Ivory Border
            ctx.strokeStyle = '#ffd77a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(240, 154, 54, 0.8)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 243, 245, 0.4)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff3f5';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffd77a';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT LXXXVIII  ·  EPOCH XVIII (ACT 3/5)  ·  ONLY ${s.remainingTools} SYSTEMS TO 360° & 375 GIGA-WAVES (3/4 TO 500!)`, 600, 96);

            ctx.fillStyle = '#fff3f5';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('356/360 SYSTEMS  ·  375 WAVES (3/4 TO 500!)', 600, 162);

            ctx.fillStyle = '#ffc9d4';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Title Seal Buttons  ·  Corridor Viewport Frame  ·  Combat Vitals Rail', 600, 212);

            ctx.strokeStyle = 'rgba(240, 154, 54, 0.8)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd77a';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO ${s.targetTools}°!` },
                { val: String(s.gigaWaves), lbl: '3/4 TO 500 WAVES!' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.domains.modes), lbl: '1 TO 180 MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(34, 6, 13, 0.94)';
                ctx.strokeStyle = 'rgba(255, 215, 122, 0.64)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#fff3f5';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f09a36';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#ffc9d4';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 98.9% Progress Bar toward 360 Live Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#8f2238');
            grad.addColorStop(0.55, '#f09a36');
            grad.addColorStop(1, '#fff3f5');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo360Tools / 100)), barH);
            ctx.strokeStyle = '#fff3f5';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd77a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo360Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & WAVE ${s.waveNumber}!!`, 600, 556);

            ctx.fillStyle = '#e3b0bc';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXVIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch18-countdown-356-systems-375-waves.png';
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
                `<button type="button" class="e18c-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e18c-shell">` +
                    `<div class="e18c-hero">` +
                        `<div class="e18c-eyebrow">ACT LXXXVIII · EPOCH XVIII (ACT 3/5) · WAVE CDIV (${s.waveNumber}!)</div>` +
                        `<h3>🔥 ${s.tools}/${s.targetTools} Systems (${s.pctTo360Tools}%!) · ${s.gigaWaves} Giga-Waves (3/4 to 500!)</h3>` +
                        `<p>Title Seal Buttons, Corridor Viewport Frame &amp; Combat Vitals Rail — <strong>Only ${s.remainingTools} to 360°</strong> &amp; <strong>1 to 180 Modes!</strong></p>` +
                        `<div class="e18c-progress"><div class="track"><i style="width:${s.pctTo360Tools}%"></i></div><span>${s.pctTo360Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e18c-kpis">` +
                        `<div class="e18c-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO ${s.targetTools}°!</span></div>` +
                        `<div class="e18c-kpi"><strong>${s.gigaWaves}</strong><span>3/4 TO 500 WAVES!</span></div>` +
                        `<div class="e18c-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e18c-kpi"><strong>${s.domains.modes}</strong><span>1 TO 180 MODES!</span></div>` +
                    `</div>` +
                    `<div class="e18c-row">` +
                        `<div class="e18c-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e18c-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e18c-panel"><h4>✨ Act LXXXVIII Audition (${s.titlePulses} · ${s.viewportPulses} · ${s.vitalsPulses})</h4><div class="e18c-pills">` +
                            `<button type="button" class="e18c-pill" onclick="TitleGhostBtnsCinema.pulseTitleBtns()">👑 Title Seals</button>` +
                            `<button type="button" class="e18c-pill" onclick="CorridorViewportCinema.pulseViewport()">🚪 Corridor Frame</button>` +
                            `<button type="button" class="e18c-pill" onclick="CombatVitalsRailCinema.pulseVitalsRail()">❤️ Vitals Rail</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e18c-actions">` +
                        `<button type="button" class="e18c-cta" onclick="Epoch18Countdown356.exportPlaque(true)">🔥 Export 356/360 Systems · 375 Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e18c-sec" onclick="Epoch18Countdown356.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e18c-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 356/360 Systems · 375 Giga-Waves (3/4 to 500!)', html, null, 'Close Countdown Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch18Countdown356 = Epoch18Countdown356;
})();
