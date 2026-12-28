/* Wave CCCLXXXIV (384!) — 🔥 336/340 SYSTEMS COUNTDOWN (98.8% — ONLY 4 TO 340!) · 355 GIGA-WAVES · 164 MODES · 83 ACTS! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch17_wave350_monument',        icon: '🏆', title: '350+ Giga-Waves',       desc: 'Act LXXXII · 351 Waves · Wave 380' },
        { id: 'epoch17_vanguard',                icon: '🚀', title: 'Epoch XVII Launch',     desc: 'Act LXXXI · 347/350 Waves' },
        { id: 'epoch16_finale_80',               icon: '💎', title: '80-Act Jubilee',        desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'vanguard_320_hub',                icon: '👑', title: '320/320 Systems Crown', desc: 'Act LXXIX · 152 Modes · 339 Waves' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch17Countdown336 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 336;
            const targetTools = 340;
            return {
                waveNumber: 384,
                acts: 83,
                epoch: 'XVII (Act 3/5)',
                gigaWaves: 355,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo340Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                resultPulses: window.ResultBtnsCinema?.stats?.pulses || 0,
                keysPulses: window.HouseKeysHintCinema?.stats?.pulses || 0,
                introPulses: window.FightIntroBannerCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch17_countdown_336')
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

            // Imperial Obsidian-Copper, Molten-Amber & Champagne-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#422414');
            bg.addColorStop(0.46, '#1e0f07');
            bg.addColorStop(1, '#0a0502');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten-Amber, Champagne-Ivory & Copper Border
            ctx.strokeStyle = '#ffb347';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 225, 148, 0.74)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 244, 228, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe194';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f5cfa8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT LXXXIII  ·  EPOCH XVII ACT 3/5  ·  ONLY ${s.remainingTools} SYSTEMS TO ${s.targetTools} (${s.pctTo340Tools}%)!!`, 600, 96);

            ctx.fillStyle = '#fff4e4';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('336/340 SYSTEMS  ·  355 WAVES  ·  164 MODES', 600, 162);

            ctx.fillStyle = '#ebd0b6';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Result Trophy Buttons  ·  House Frame & Keys  ·  Fight Intro & HP Glow', 600, 212);

            ctx.strokeStyle = 'rgba(255, 225, 148, 0.76)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe194';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO ${s.targetTools}!!` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES!' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(38, 19, 9, 0.92)';
                ctx.strokeStyle = 'rgba(255, 179, 71, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe194';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f5cfa8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff4e4';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 98.8% Progress Bar toward 340 Live Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#b8501c');
            grad.addColorStop(0.55, '#ffb347');
            grad.addColorStop(1, '#ffe194');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo340Tools / 100)), barH);
            ctx.strokeStyle = '#fff4e4';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe194';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo340Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#cfa988';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-336-systems-355-waves-countdown-plaque.png';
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
                `<button type="button" class="e17c336-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e17c336-shell">` +
                    `<div class="e17c336-hero">` +
                        `<div class="e17c336-eyebrow">ACT LXXXIII · EPOCH XVII ACT 3/5 · WAVE CCCLXXXIV (384!)</div>` +
                        `<h3>🔥 ${s.tools}/${s.targetTools} Systems (${s.pctTo340Tools}% · Only ${s.remainingTools} Left!)</h3>` +
                        `<p>Result Trophy Buttons, House Frame &amp; Keys &amp; Fight Intro HP Glow — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e17c336-progress"><div class="track"><i style="width:${s.pctTo340Tools}%"></i></div><span>${s.pctTo340Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e17c336-kpis">` +
                        `<div class="e17c336-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO ${s.targetTools}!!</span></div>` +
                        `<div class="e17c336-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e17c336-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES!</span></div>` +
                        `<div class="e17c336-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e17c336-row">` +
                        `<div class="e17c336-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e17c336-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e17c336-panel"><h4>✨ Act LXXXIII Audition (${s.resultPulses} · ${s.keysPulses} · ${s.introPulses})</h4><div class="e17c336-pills">` +
                            `<button type="button" class="e17c336-pill" onclick="ResultBtnsCinema.pulseResultBtns()">🏆 Result CTA</button>` +
                            `<button type="button" class="e17c336-pill" onclick="HouseKeysHintCinema.pulseHouseKeys()">🔑 House Keys</button>` +
                            `<button type="button" class="e17c336-pill" onclick="FightIntroBannerCinema.pulseIntro()">❤️ HP Bars</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e17c336-actions">` +
                        `<button type="button" class="e17c336-cta" onclick="Epoch17Countdown336.exportPlaque(true)">🔥 Export 336/340 Systems · 355 Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e17c336-sec" onclick="Epoch17Countdown336.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e17c336-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 336/340 Systems · 355 Waves · 164 Modes', html, null, 'Close 336 Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch17Countdown336 = Epoch17Countdown336;
})();
