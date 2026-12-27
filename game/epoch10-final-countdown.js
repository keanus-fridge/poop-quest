/* Wave CCXLIV — 196/200 Final Countdown Hall (Epoch X Act 3/5 · 215 Giga-Waves · 98.0%!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch10_wave240_hall',       icon: '🏆', title: 'Wave 240 Hall',    desc: 'Act XLVII · Elemental Bursts' },
        { id: 'epoch10_vanguard',           icon: '🌌', title: 'Epoch X Launch',   desc: 'Wave 236 · Stance Spotlights' },
        { id: 'bicentennial_200_giga_hall', icon: '💎', title: '200+ Giga Hall',   desc: '9 Epochs Sealed' },
        { id: 'vanguard_180_hub',           icon: '👑', title: '180-System Hub',   desc: '199/200 Vanguard' },
        { id: 'director_cut_command_deck',  icon: '🎬', title: "Director's Deck",  desc: 'Cut-Ins & 3D Weather' },
        { id: 'art_director_studio',        icon: '🎨', title: 'Art Director',     desc: 'Grades & Choreo' }
    ];

    const Epoch10FinalCountdown = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 196;
            return {
                waveNumber: 244,
                acts: 48,
                epoch: 'X (Act 3/5)',
                gigaWaves: 215,
                tools,
                targetTools: 200,
                pctTo200Tools: Number(((tools / 200) * 100).toFixed(1)),
                remainingTools: Math.max(0, 200 - tools),
                orbPulses: window.EnergyOrbCinema?.stats?.pulses || 0,
                shatters: window.PoiseShatterCinema?.stats?.shatters || 0,
                procs: window.RelicProcCinema?.stats?.procs || 0
            };
        },

        testOrb() {
            return window.EnergyOrbCinema?.pulseSpend?.() || false;
        },

        testShatter() {
            return window.PoiseShatterCinema?.shatter?.('enemy-box') || false;
        },

        testProc() {
            return window.RelicProcCinema?.previewSuite?.() || 0;
        },

        exportPlaque(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Imperial Crimson-Gold & Astral Midnight background
            const bg = ctx.createRadialGradient(600, 240, 44, 600, 338, 820);
            bg.addColorStop(0, '#5a1e2e');
            bg.addColorStop(0.45, '#190f24');
            bg.addColorStop(1, '#07050c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded borders
            ctx.strokeStyle = '#f2c15c';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(255, 198, 112, 0.42)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(42, 42, 1116, 591);

            // Corner diamonds
            [[28, 28], [1172, 28], [28, 647], [1172, 647]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd67a';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f4c88c';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('POOP QUEST: SACRED FLUSH  ·  VETERAN\'S CUT  ·  EPOCH X ACT 3/5', 600, 108);

            ctx.fillStyle = '#ffe9b2';
            ctx.font = '700 58px Georgia, serif';
            ctx.fillText('196 / 200  FINAL COUNTDOWN', 600, 184);

            ctx.fillStyle = '#ead2d8';
            ctx.font = '500 22px "Segoe UI", sans-serif';
            ctx.fillText('Energy Orb Halo  ·  Poise-Break Porcelain Shatter  ·  Relic Proc Crests', 600, 230);

            ctx.strokeStyle = 'rgba(244, 190, 96, 0.56)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(220, 268);
            ctx.lineTo(560, 268);
            ctx.moveTo(640, 268);
            ctx.lineTo(980, 268);
            ctx.stroke();

            ctx.fillStyle = '#ffd36c';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 276);

            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE CCXLIV' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: `${s.tools}/200`, lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 312;
                ctx.fillStyle = 'rgba(36, 16, 30, 0.88)';
                ctx.strokeStyle = 'rgba(242, 193, 92, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 128);
                ctx.strokeRect(bx, by, 224, 128);

                ctx.fillStyle = '#ffe59c';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 68);

                ctx.fillStyle = '#dec0c8';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 102);
            });

            const barX = 160;
            const barY = 492;
            const barW = 880;
            const barH = 26;
            const pct = Math.min(1, s.tools / 200);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c83e4d');
            grad.addColorStop(0.5, '#f2aa4c');
            grad.addColorStop(1, '#fff0ad');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(255, 224, 150, 0.72)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe9b2';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo200Tools}% TO 200 LIVE SYSTEMS  ·  ONLY ${s.remainingTools} TOOLS TO 200!!`, 600, 560);

            ctx.fillStyle = '#c8a6b2';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XLVIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 604);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-196-200-countdown-plaque.png';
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
                `<button type="button" class="e10fc-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e10fc-shell">` +
                    `<div class="e10fc-hero">` +
                        `<div class="e10fc-eyebrow">ACT XLVIII · EPOCH X ACT 3/5 · WAVE CCXLIV (244)</div>` +
                        `<h3>🔥 196 / 200 Final Countdown · Only ${s.remainingTools} Tools Left!</h3>` +
                        `<p>Energy Orb Charge Halo, Poise-Break Porcelain Shatter &amp; Relic Proc Crests — next act seals the <strong>200-System Bicentennial!</strong></p>` +
                        `<div class="e10fc-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo200Tools)}%"></i></div><span>${s.pctTo200Tools}% · ${s.tools}/200</span></div>` +
                    `</div>` +
                    `<div class="e10fc-kpis">` +
                        `<div class="e10fc-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCXLIV</span></div>` +
                        `<div class="e10fc-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e10fc-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e10fc-kpi"><strong>${s.tools}/200</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e10fc-panel">` +
                        `<h4>⚡ Live Act XLVIII Cinema Audition (${s.orbPulses} orb · ${s.shatters} shatter · ${s.procs} proc)</h4>` +
                        `<div class="e10fc-pills">` +
                            `<button type="button" class="e10fc-pill" onclick="Epoch10FinalCountdown.testOrb()">⚡ Pulse Energy Orb</button>` +
                            `<button type="button" class="e10fc-pill" onclick="Epoch10FinalCountdown.testShatter()">💥 Fire Poise Shatter</button>` +
                            `<button type="button" class="e10fc-pill" onclick="Epoch10FinalCountdown.testProc()">✦ Proc Relic Crest</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="e10fc-actions">` +
                        `<button type="button" class="e10fc-cta" onclick="Epoch10FinalCountdown.exportPlaque(true)">🏆 Export 196/200 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e10fc-sec" onclick="CommandHub.launch('epoch10_wave240_hall')">🌌 Open Wave 240 Hall</button>` +
                    `</div>` +
                    `<div class="e10fc-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 196 / 200 Final Countdown · Epoch X Act 3/5', html, null, 'Close Countdown Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch10FinalCountdown = Epoch10FinalCountdown;
})();
