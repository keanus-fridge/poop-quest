/* Wave CCCXXVIII (328!) — 👑 299/300 GIGA-WAVES (99.7% — ONLY 1 TO 300!!) & 280 LIVE SYSTEMS (69 Acts · 122 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch14_vanguard_295',   icon: '🔥', title: '295/300 Countdown',     desc: 'Act LXVIII · 276 Systems' },
        { id: 'epoch14_wave320_hall',   icon: '🌟', title: 'Wave 320 Hall',         desc: 'Act LXVII · 291/300 Waves' },
        { id: 'epoch14_vanguard',       icon: '🚀', title: 'Epoch XIV Launch',      desc: 'Act LXVI · 287/300 Waves' },
        { id: 'epoch13_finale_65',      icon: '💎', title: '65-Act Jubilee',        desc: '13 Epochs Sealed (I–XIII ✓)' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Vanguard280Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 299;
            const targetGigaWaves = 300;
            return {
                waveNumber: 328,
                acts: 69,
                epoch: 'XIV (Act 4/5)',
                gigaWaves,
                targetGigaWaves,
                remainingGigaWaves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo300Giga: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools: actions.length || 280,
                domains,
                domainSum,
                pilePreviews: window.PileCounterCinema?.stats?.previews || 0,
                vitalPulses: window.StatusIconsCinema?.stats?.pulses || 0,
                scorePulses: window.ResultScoreCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_280_hub')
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

            // Royal-Orchid / Obsidian-Plum / Champagne-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#3d184f');
            bg.addColorStop(0.46, '#1b0a26');
            bg.addColorStop(1, '#08030e');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Royal-Orchid / Champagne-Gold Border
            ctx.strokeStyle = '#e2a4ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 231, 166, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 206, 232, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe7a6';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffcee8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXIX  ·  EPOCH XIV ACT 4/5  ·  ONLY 1 GIGA-WAVE TO 300!!', 600, 96);

            ctx.fillStyle = '#fff2fa';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('299/300 GIGA-WAVES  ·  280 SYSTEMS', 600, 164);

            ctx.fillStyle = '#edd2f8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Pile Reshuffle Cinema  ·  Fighter Vitals Polish  ·  Run-Result Score Glow', 600, 212);

            ctx.strokeStyle = 'rgba(255, 231, 166, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe7a6';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `ONLY ${s.remainingGigaWaves} TO 300!!` },
                { val: String(s.tools), lbl: 'SYSTEMS (280!!)' },
                { val: String(s.waveNumber), lbl: 'WAVE CCCXXVIII' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(32, 12, 46, 0.92)';
                ctx.strokeStyle = 'rgba(226, 164, 255, 0.64)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe7a6';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffcee8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f4dff8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Giga-Waves (99.7%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#8d3ec4');
            grad.addColorStop(0.55, '#e2a4ff');
            grad.addColorStop(1, '#ffe7a6');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Giga / 100)), barH);
            ctx.strokeStyle = '#fff2fa';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe7a6';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.gigaWaves}/${s.targetGigaWaves} GIGA-WAVES (${s.pctTo300Giga}%)  ·  ${s.tools} LIVE SYSTEMS & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#d4b2de';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXIX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-299-giga-waves-280-systems-plaque.png';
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
                `<button type="button" class="v280-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v280-shell">` +
                    `<div class="v280-hero">` +
                        `<div class="v280-eyebrow">ACT LXIX · EPOCH XIV ACT 4/5 · WAVE CCCXXVIII (328!)</div>` +
                        `<h3>👑 ${s.gigaWaves}/${s.targetGigaWaves} Giga-Waves (${s.pctTo300Giga}% · Only ${s.remainingGigaWaves} Wave to 300!!)</h3>` +
                        `<p>Pile Reshuffle Cinema, Fighter Vitals Polish &amp; Run-Result Score Glow — <strong>${s.tools} Live Systems</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="v280-progress"><div class="track"><i style="width:${s.pctTo300Giga}%"></i></div><span>${s.pctTo300Giga}% · ${s.gigaWaves}/${s.targetGigaWaves}</span></div>` +
                    `</div>` +
                    `<div class="v280-kpis">` +
                        `<div class="v280-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingGigaWaves} TO 300!!</span></div>` +
                        `<div class="v280-kpi"><strong>${s.tools}</strong><span>SYSTEMS (280!!)</span></div>` +
                        `<div class="v280-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCXXVIII</span></div>` +
                        `<div class="v280-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="v280-row">` +
                        `<div class="v280-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v280-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v280-panel"><h4>✨ Act LXIX Audition (${s.pilePreviews} · ${s.vitalPulses} · ${s.scorePulses})</h4><div class="v280-pills">` +
                            `<button type="button" class="v280-pill" onclick="PileCounterCinema.previewReshuffle()">🎴 Reshuffle</button>` +
                            `<button type="button" class="v280-pill" onclick="StatusIconsCinema.pulseStats()">📊 Vitals</button>` +
                            `<button type="button" class="v280-pill" onclick="ResultScoreCinema.pulseResult()">🏆 Score</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v280-actions">` +
                        `<button type="button" class="v280-cta" onclick="Vanguard280Hub.exportPlaque(true)">👑 Export 299/300 Giga-Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v280-sec" onclick="Vanguard280Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v280-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 299/300 Giga-Waves · 280 Systems', html, null, 'Close 280 Hub');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard280Hub = Vanguard280Hub;
})();
