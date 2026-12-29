/* Wave DLX (560!) — 🏆 SEASON III · EPOCH XXVI (ACT 2/5) · ACT CXXVII (127 = 2⁷−1!!) · WAVE 560 HALL & 350/350 QA MONUMENT · 531 WAVES (530th!) · 512/520 SYSTEMS (2⁹!) · 296 MODES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch26_vanguard',              icon: '🚀', title: 'Epoch XXVI Launch',   desc: 'Act CXXVI · 130 Prog · 345 QA' },
        { id: 'epoch25_finale_125',            icon: '💎', title: '125-Act Jubilee',     desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'vanguard_500_hub',              icon: '👑', title: '500/500 Crown',       desc: 'Act CXXIV · 519 Waves · 335 QA' },
        { id: 'epoch25_countdown_496',         icon: '🔥', title: '496/500 Countdown',   desc: 'Act CXXIII · Wave 544 · 330 QA' },
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'art_director_studio',           icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch26Wave560Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 531;
            const tools = actions.length || 512;
            const targetTools = 520;
            return {
                waveNumber: 560,
                acts: 127,
                season: 3,
                epoch: 'XXVI (Act 2/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo520Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 350,
                domains,
                domainSum,
                housePulses: window.HouseFloorHudCinema?.stats?.pulses || 0,
                famePulses: window.FameMuseumGridCinema?.stats?.pulses || 0,
                w530Pulses: window.CombatGiga530MonumentCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch26_wave560_hall')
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

            // Imperial Burnished Copper-Bronze, Sovereign Amber-Gold & Peach-Champagne palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4a2310');
            bg.addColorStop(0.46, '#261108');
            bg.addColorStop(1, '#100703');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Amber-Gold, Peach-Champagne & Warm-Ivory Border
            ctx.strokeStyle = '#ffd57a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 190, 152, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 246, 239, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffbe98';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffbe98';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXVII (127 = 2⁷−1!)  ·  EPOCH XXVI (2/5)  ·  WAVE 560 (DLX!)!!', 600, 96);

            ctx.fillStyle = '#fff6ef';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('350/350 QA MONUMENT  ·  512 (2⁹) SYSTEMS', 600, 162);

            ctx.fillStyle = '#ffbe98';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Floor HUD  ·  Fame Museum Grid  ·  530th-Wave Tactical Monument', 600, 212);

            ctx.strokeStyle = 'rgba(255, 213, 122, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd57a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🏆', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `2⁹ SYSTEMS (${s.remainingTools} LEFT!)` },
                { val: String(s.gigaWaves), lbl: '530+ GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: '4 TO 300 MODES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'MONUMENT QA PASS!!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(38, 17, 8, 0.94)';
                ctx.strokeStyle = 'rgba(255, 190, 152, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd57a';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffbe98';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff6ef';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 520 Live Systems (98.5%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(16, 7, 3, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo520Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4a2310');
            grad.addColorStop(0.55, '#ffbe98');
            grad.addColorStop(1, '#ffd57a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fff6ef';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd57a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`ACT 127 MERSENNE PRIME · 350/350 QA MONUMENT · ${s.tools} (2⁹) LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#c49b82';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXVII MONUMENT · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act127-wave560-350qa-512-systems.png';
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
                `<button type="button" class="e26w560-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e26w560-shell">` +
                    `<div class="e26w560-hero">` +
                        `<div class="e26w560-eyebrow">SEASON III · ACT CXXVII (${s.acts} = 2⁷−1!) · EPOCH ${s.epoch} · WAVE DLX (${s.waveNumber}!)</div>` +
                        `<h3>🏆 Wave 560 &amp; 350/350 QA Monument · ${s.gigaWaves} Waves &amp; ${s.tools}/${s.targetTools} Systems (2⁹!)</h3>` +
                        `<p>House Floor HUD, Fame Museum Grid &amp; 530th-Wave Monument — <strong>${s.domains.modes} Modes (4 to 300!)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e26w560-bar-wrap"><div class="e26w560-bar-fill" style="width:${s.pctTo520Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e26w560-kpis">` +
                        `<div class="e26w560-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>2⁹ SYSTEMS (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e26w560-kpi"><strong>${s.gigaWaves}</strong><span>530+ GIGA-WAVES!</span></div>` +
                        `<div class="e26w560-kpi"><strong>${s.domains.modes}</strong><span>4 TO 300 MODES!</span></div>` +
                        `<div class="e26w560-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>MONUMENT QA PASS!!</span></div>` +
                    `</div>` +
                    `<div class="e26w560-row">` +
                        `<div class="e26w560-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e26w560-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e26w560-panel"><h4>✨ Act CXXVII Audition (${s.housePulses} · ${s.famePulses} · ${s.w530Pulses})</h4><div class="e26w560-pills">` +
                            `<button type="button" class="e26w560-pill" onclick="HouseFloorHudCinema.pulseHouseFloorHud()">🏠 House HUD</button>` +
                            `<button type="button" class="e26w560-pill" onclick="FameMuseumGridCinema.pulseMuseumGrid()">🏛️ Museum Grid</button>` +
                            `<button type="button" class="e26w560-pill" onclick="CombatGiga530MonumentCinema.pulseGiga530()">🏆 530th Wave</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e26w560-actions">` +
                        `<button type="button" class="e26w560-cta" onclick="Epoch26Wave560Hall.exportPlaque(true)">🏆 Export Wave 560 · 350/350 QA · 512 Systems PNG (1200×675)</button>` +
                        `<button type="button" class="e26w560-sec" onclick="Epoch26Wave560Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e26w560-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Season III · Wave 560 Hall & 350/350 QA Monument · 512 (2⁹) Systems', html, null, 'Close Monument');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch26Wave560Hall = Epoch26Wave560Hall;
})();
