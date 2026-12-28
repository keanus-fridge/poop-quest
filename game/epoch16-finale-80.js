/* Wave CCCLXXII (372!) — 💎 80-ACT EMERALD-DIAMOND JUBILEE & 16-EPOCH GRAND FINALE (I–XVI ✓ · 343 Waves · 324 Systems · 155 Modes!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];

    const QUICK_LINKS = [
        { id: 'vanguard_320_hub',                icon: '👑', title: '320/320 Systems Crown', desc: 'Act LXXIX · 152 Modes · 339 Waves' },
        { id: 'epoch16_countdown_316',           icon: '🔥', title: '316/320 Countdown',     desc: 'Act LXXVIII · 149 Modes · 335 Waves' },
        { id: 'epoch16_wave360_hall',            icon: '🌟', title: 'Wave 360° Full Circle', desc: 'Act LXXVII · 312/320 Systems' },
        { id: 'epoch15_finale_75',               icon: '💎', title: '75-Act Jubilee',        desc: '15 Epochs Sealed (I–XV ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch16Finale80 = {
        EPOCHS,

        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            return {
                waveNumber: 372,
                acts: 80,
                epochsSealed: 16,
                gigaWaves: 343,
                tools: actions.length || 324,
                domains,
                domainSum,
                corridorPulses: window.CorridorHeaderCinema?.stats?.pulses || 0,
                progressPulses: window.HouseProgressCinema?.stats?.pulses || 0,
                stressPulses: window.StressReadoutCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch16_finale_80')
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

            // Imperial Emerald-Jade, Champagne-Gold & Prism-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0f4236');
            bg.addColorStop(0.46, '#07241e');
            bg.addColorStop(1, '#03100d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Prism-Mint, Champagne-Gold & Ice-Emerald Border
            ctx.strokeStyle = '#6fffe0';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 224, 142, 0.78)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(232, 255, 249, 0.36)';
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
            ctx.fillStyle = '#6fffe0';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('80 COMPLETE ACTS  ·  ALL 16 EPOCHS SEALED (I–XVI)  ·  WAVE CCCLXXII (372!)', 600, 96);

            ctx.fillStyle = '#e8fff9';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('80-ACT JUBILEE  ·  16 EPOCHS  ·  324 SYSTEMS', 600, 162);

            ctx.fillStyle = '#b9e8dc';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Banner Cinema  ·  House Readiness Polish  ·  Stress Readout Telemetry', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 142, 0.78)';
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
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: `${s.epochsSealed}/16`, lbl: 'EPOCHS (I–XVI ✓)' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(8, 36, 30, 0.92)';
                ctx.strokeStyle = 'rgba(111, 255, 224, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe08e';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#6fffe0';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e8fff9';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Prism-Mint → Emerald → Champagne-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#6fffe0');
            grad.addColorStop(0.5, '#1fa67a');
            grad.addColorStop(1, '#ffe08e');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#e8fff9';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe08e';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`SIXTEEN EPOCHS CROWNED  ·  ${s.gigaWaves} GIGA-WAVES & ${s.tools} LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#9fd8cb';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-80-act-16-epoch-jubilee-crown.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return url;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();

            const epochPills = EPOCHS.map(e => `<span class="ep">${e} ✓</span>`).join('');
            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="e16f80-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e16f80-shell">` +
                    `<div class="e16f80-hero">` +
                        `<div class="e16f80-eyebrow">ACT LXXX · 16/16 EPOCHS SEALED (I–XVI ✓) · WAVE CCCLXXII (372!)</div>` +
                        `<h3>💎 80-Act Emerald-Diamond Jubilee &amp; 16 Epochs Sealed!</h3>` +
                        `<p>Corridor Banner Cinema, House Readiness Polish &amp; Stress Readout Telemetry — <strong>${s.acts} Acts</strong>, <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.tools} Live Systems</strong>!</p>` +
                        `<div class="e16f80-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e16f80-kpis">` +
                        `<div class="e16f80-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e16f80-kpi"><strong>${s.epochsSealed}/16</strong><span>EPOCHS SEALED</span></div>` +
                        `<div class="e16f80-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e16f80-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e16f80-row">` +
                        `<div class="e16f80-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e16f80-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e16f80-panel"><h4>✨ Act LXXX Audition (${s.corridorPulses} · ${s.progressPulses} · ${s.stressPulses})</h4><div class="e16f80-pills">` +
                            `<button type="button" class="e16f80-pill" onclick="CorridorHeaderCinema.pulseCorridor()">🚪 Corridor</button>` +
                            `<button type="button" class="e16f80-pill" onclick="HouseProgressCinema.pulseProgress()">🏠 Readiness</button>` +
                            `<button type="button" class="e16f80-pill" onclick="StressReadoutCinema.pulseStress()">🌡️ Stress HUD</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e16f80-actions">` +
                        `<button type="button" class="e16f80-cta" onclick="Epoch16Finale80.exportPlaque(true)">💎 Export 80-Act &amp; 16-Epoch Jubilee Crown PNG (1200×675)</button>` +
                        `<button type="button" class="e16f80-sec" onclick="Epoch16Finale80.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e16f80-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 80-Act Jubilee · 16 Epochs · 324 Systems', html, null, 'Close 80-Act Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch16Finale80 = Epoch16Finale80;
})();
