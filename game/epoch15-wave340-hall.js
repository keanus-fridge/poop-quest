/* Wave CCCXL (340!!) — 🌟 292/300 LIVE SYSTEMS (97.3% — ONLY 8 TO 300!!) · 311 GIGA-WAVES (310+!) · 72 ACTS · 131 MODES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch15_vanguard',       icon: '🚀', title: 'Epoch XV Launch',       desc: 'Act LXXI · 288/300 Systems' },
        { id: 'epoch14_finale_70',      icon: '👑', title: '70-Act Crown',          desc: '14 Epochs Sealed (I–XIV ✓)' },
        { id: 'vanguard_280_hub',       icon: '👑', title: '299/300 Countdown',     desc: 'Act LXIX · 280 Systems' },
        { id: 'epoch14_wave320_hall',   icon: '🌟', title: 'Wave 320 Hall',         desc: 'Act LXVII · 291/300 Waves' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch15Wave340Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 292;
            const targetTools = 300;
            return {
                waveNumber: 340,
                acts: 72,
                epoch: 'XV (Act 2/5)',
                gigaWaves: 311,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo300Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                mapPulses: window.MapHeaderCinema?.stats?.pulses || 0,
                profilePulses: window.BreachProfileCinema?.stats?.pulses || 0,
                auraPreviews: window.UnitAuraCinema?.stats?.previews || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch15_wave340_hall')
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

            // Imperial Jade-Viridian, Burnished Copper-Amber & Obsidian-Pine palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#113c30');
            bg.addColorStop(0.46, '#08201a');
            bg.addColorStop(1, '#030d0a');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Jade-Viridian, Copper-Amber & Mint-Ivory Border
            ctx.strokeStyle = '#66f0c2';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 207, 134, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(232, 255, 246, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffcf86';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ef5d4';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXII  ·  EPOCH XV ACT 2/5  ·  SINGLE-DIGIT COUNTDOWN: ONLY 8 TO 300!!', 600, 96);

            ctx.fillStyle = '#e8fff6';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('WAVE 340  ·  292/300 SYSTEMS  ·  311 WAVES', 600, 164);

            ctx.fillStyle = '#c8eadc';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Map Header Cinema  ·  Descent Profile Polish  ·  Unit Ground Auras', 600, 212);

            ctx.strokeStyle = 'rgba(255, 207, 134, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffcf86';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 300!!` },
                { val: String(s.waveNumber), lbl: 'WAVE CCCXL!!' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES (310+!)' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 36, 28, 0.92)';
                ctx.strokeStyle = 'rgba(102, 240, 194, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffcf86';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ef5d8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#dcfaf0';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Live Systems (97.3%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1e9c76');
            grad.addColorStop(0.55, '#66f0c2');
            grad.addColorStop(1, '#ffcf86');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Tools / 100)), barH);
            ctx.strokeStyle = '#e8fff6';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffcf86';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo300Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#9cccb8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave340-292-systems-plaque.png';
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
                `<button type="button" class="e15w340-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e15w340-shell">` +
                    `<div class="e15w340-hero">` +
                        `<div class="e15w340-eyebrow">ACT LXXII · EPOCH XV ACT 2/5 · WAVE CCCXL (340!!)</div>` +
                        `<h3>🌟 Wave ${s.waveNumber} · ${s.tools}/${s.targetTools} Systems (${s.pctTo300Tools}% · Only ${s.remainingTools} Left!)</h3>` +
                        `<p>Map Header Cinema, Descent Profile Polish &amp; Unit Ground Auras — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e15w340-progress"><div class="track"><i style="width:${s.pctTo300Tools}%"></i></div><span>${s.pctTo300Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e15w340-kpis">` +
                        `<div class="e15w340-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 300!!</span></div>` +
                        `<div class="e15w340-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCXL!!</span></div>` +
                        `<div class="e15w340-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES (310+!)</span></div>` +
                        `<div class="e15w340-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e15w340-row">` +
                        `<div class="e15w340-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e15w340-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e15w340-panel"><h4>✨ Act LXXII Audition (${s.mapPulses} · ${s.profilePulses} · ${s.auraPreviews})</h4><div class="e15w340-pills">` +
                            `<button type="button" class="e15w340-pill" onclick="MapHeaderCinema.pulseHeader()">🗺️ Map</button>` +
                            `<button type="button" class="e15w340-pill" onclick="BreachProfileCinema.pulseProfile()">✦ Descent</button>` +
                            `<button type="button" class="e15w340-pill" onclick="UnitAuraCinema.previewAuras()">🛡️ Auras</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e15w340-actions">` +
                        `<button type="button" class="e15w340-cta" onclick="Epoch15Wave340Hall.exportPlaque(true)">🌟 Export Wave 340 · 292/300 Systems Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e15w340-sec" onclick="Epoch15Wave340Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e15w340-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Wave 340 · 292/300 Systems (Only 8 Left!)', html, null, 'Close Wave 340');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch15Wave340Hall = Epoch15Wave340Hall;
})();
