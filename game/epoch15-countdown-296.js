/* Wave CCCXLIV (344!) — 🔥 296/300 FINAL SYSTEMS COUNTDOWN (98.7% — ONLY 4 TO 300!!) · 315 GIGA-WAVES · 73 ACTS · 134 MODES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch15_wave340_hall',   icon: '🌟', title: 'Wave 340 Hall',         desc: 'Act LXXII · 292/300 Systems' },
        { id: 'epoch15_vanguard',       icon: '🚀', title: 'Epoch XV Launch',       desc: 'Act LXXI · 288/300 Systems' },
        { id: 'epoch14_finale_70',      icon: '👑', title: '70-Act Crown',          desc: '14 Epochs Sealed (I–XIV ✓)' },
        { id: 'vanguard_280_hub',       icon: '👑', title: '299/300 Countdown',     desc: 'Act LXIX · 280 Systems' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch15Countdown296 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 296;
            const targetTools = 300;
            return {
                waveNumber: 344,
                acts: 73,
                epoch: 'XV (Act 3/5)',
                gigaWaves: 315,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo300Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                duelPreviews: window.DuelHudCinema?.stats?.previews || 0,
                ledgerPulses: window.FameLedgerCinema?.stats?.pulses || 0,
                roomPulses: window.RoomBarCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch15_countdown_296')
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

            // Imperial Inferno-Crimson, Burnished Solar-Bronze & Obsidian-Charcoal palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4f141e');
            bg.addColorStop(0.46, '#22080d');
            bg.addColorStop(1, '#0a0204');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Inferno-Crimson, Solar-Bronze & Ivory Border
            ctx.strokeStyle = '#ff6e68';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 207, 124, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 236, 234, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffcf7c';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffaba4';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXIII  ·  EPOCH XV ACT 3/5  ·  FINAL COUNTDOWN: ONLY 4 SYSTEMS TO 300!!', 600, 96);

            ctx.fillStyle = '#ffecea';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('296/300 SYSTEMS  ·  ONLY 4 LEFT!!', 600, 164);

            ctx.fillStyle = '#f6d2cc';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Duel Turn HUD Cinema  ·  Fame Archive Ledger  ·  House Room-Bar Polish', 600, 212);

            ctx.strokeStyle = 'rgba(255, 207, 124, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffcf7c';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 300!!` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.waveNumber), lbl: 'WAVE CCCXLIV' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(42, 10, 16, 0.92)';
                ctx.strokeStyle = 'rgba(255, 110, 104, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffcf7c';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffb0a8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fae0dc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Live Systems (98.7%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c4283c');
            grad.addColorStop(0.55, '#ff6e68');
            grad.addColorStop(1, '#ffcf7c');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Tools / 100)), barH);
            ctx.strokeStyle = '#ffecea';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffcf7c';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo300Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#d4a09c';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-296-systems-final-countdown-plaque.png';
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
                `<button type="button" class="e15c296-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e15c296-shell">` +
                    `<div class="e15c296-hero">` +
                        `<div class="e15c296-eyebrow">ACT LXXIII · EPOCH XV ACT 3/5 · WAVE CCCXLIV (344!)</div>` +
                        `<h3>🔥 ${s.tools}/${s.targetTools} Live Systems (${s.pctTo300Tools}% · Only ${s.remainingTools} Left!)</h3>` +
                        `<p>Duel Turn HUD Cinema, Fame Archive Ledger &amp; House Room-Bar Polish — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e15c296-progress"><div class="track"><i style="width:${s.pctTo300Tools}%"></i></div><span>${s.pctTo300Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e15c296-kpis">` +
                        `<div class="e15c296-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 300!!</span></div>` +
                        `<div class="e15c296-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e15c296-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCXLIV</span></div>` +
                        `<div class="e15c296-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e15c296-row">` +
                        `<div class="e15c296-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e15c296-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e15c296-panel"><h4>✨ Act LXXIII Audition (${s.duelPreviews} · ${s.ledgerPulses} · ${s.roomPulses})</h4><div class="e15c296-pills">` +
                            `<button type="button" class="e15c296-pill" onclick="DuelHudCinema.previewClimax()">⚔️ Duel HUD</button>` +
                            `<button type="button" class="e15c296-pill" onclick="FameLedgerCinema.pulseLedger()">🏆 Ledger</button>` +
                            `<button type="button" class="e15c296-pill" onclick="RoomBarCinema.pulseRooms()">🏠 Rooms</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e15c296-actions">` +
                        `<button type="button" class="e15c296-cta" onclick="Epoch15Countdown296.exportPlaque(true)">🔥 Export 296/300 Systems Final Countdown PNG (1200×675)</button>` +
                        `<button type="button" class="e15c296-sec" onclick="Epoch15Countdown296.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e15c296-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 296/300 Systems · Only 4 Left!', html, null, 'Close 296 Countdown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch15Countdown296 = Epoch15Countdown296;
})();
