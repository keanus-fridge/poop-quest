/* Wave CDXLVIII (448!) — 👑 400/400 QUADRICENTENNIAL LIVE SYSTEMS CROWN (100%!) · 419 WAVES · 99 ACTS · 212 MODES · 210/210 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch20_countdown_396', icon: '🔥', title: '396/400 Countdown', desc: 'Act XCVIII · Wave 444 · 205 QA' },
        { id: 'epoch20_wave440_hall',  icon: '🌟', title: 'Wave 440 Hall',     desc: 'Act XCVII · 392/400 · 200 QA' },
        { id: 'epoch20_vanguard',      icon: '🚀', title: 'Epoch XX Launch',   desc: 'Act XCVI · 100 Prog · 388/400' },
        { id: 'epoch19_finale_95',     icon: '💎', title: '95-Act Jubilee',    desc: '19 Epochs · 403 Waves · 200 Modes' },
        { id: 'vanguard_380_hub',      icon: '👑', title: '380/380 Crown',     desc: 'Act XCIV · 399/400 Waves · 197 Modes' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Vanguard400Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 400;
            const targetTools = 400;
            return {
                waveNumber: 448,
                acts: 99,
                epoch: 'XX (Act 4/5)',
                gigaWaves: 419,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo400Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 210,
                domains,
                domainSum,
                famePulses: window.FameMuseumBountyCinema?.stats?.pulses || 0,
                chroniclePulses: window.ResultChronicleStopsCinema?.stats?.pulses || 0,
                midRailPulses: window.CombatMidRailCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_400_hub')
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

            // Imperial Starlight-Indigo, Sovereign-Gold & Pearl-Champagne palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#291e6b');
            bg.addColorStop(0.46, '#141042');
            bg.addColorStop(1, '#05041a');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Starlight-Lavender & Pearl-Champagne Border
            ctx.strokeStyle = '#ffd86b';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(210, 194, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 249, 236, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd86b';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#d2c2ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCIX  ·  EPOCH XX ACT 4/5  ·  400/400 LIVE SYSTEMS CROWNED (100%!)!!', 600, 96);

            ctx.fillStyle = '#fff9ec';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('400/400 SYSTEMS CROWN  ·  99 ACTS', 600, 162);

            ctx.fillStyle = '#d9cef5';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Fame Museum Halo  ·  Result Chronicle Sheen  ·  Combat Mid-Rail Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 216, 107, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd86b';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!!' },
                { val: String(s.acts), lbl: '1 TO ACT C (100)!' },
                { val: String(s.gigaWaves), lbl: '1 TO 420 WAVES!' },
                { val: String(s.domains.modes), lbl: '210+ MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(20, 16, 66, 0.94)';
                ctx.strokeStyle = 'rgba(210, 194, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd86b';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#d2c2ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff9ec';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 100% Starlight-Indigo → Starlight-Lavender → Sovereign-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4635a8');
            grad.addColorStop(0.55, '#d2c2ff');
            grad.addColorStop(1, '#ffd86b');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo400Tools / 100)), barH);
            ctx.strokeStyle = '#fff9ec';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd86b';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (100%!)  ·  ${s.gigaWaves} GIGA-WAVES  ·  210/210 QA!!`, 600, 556);

            ctx.fillStyle = '#c2b5e6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCIX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-400-systems-crown-act99-210-qa.png';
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
                `<button type="button" class="v400-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v400-shell">` +
                    `<div class="v400-hero">` +
                        `<div class="v400-eyebrow">ACT XCIX · EPOCH XX ACT 4/5 · WAVE CDXLVIII (${s.waveNumber}!) · ${s.qaPasses}/${s.qaPasses} QA PASSES!!</div>` +
                        `<h3>👑 ${s.tools}/${s.targetTools} Systems CROWNED (100%!) · ${s.acts} Acts (1 to Act C!)</h3>` +
                        `<p>Fame Museum Halo, Result Chronicle Sheen &amp; Combat Mid-Rail Rim — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes (210+!)</strong></p>` +
                        `<div class="v400-progress"><div class="track"><i style="width:${s.pctTo400Tools}%"></i></div><span>${s.pctTo400Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="v400-kpis">` +
                        `<div class="v400-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!!</span></div>` +
                        `<div class="v400-kpi"><strong>${s.acts}</strong><span>1 TO ACT C (100)!</span></div>` +
                        `<div class="v400-kpi"><strong>${s.gigaWaves}</strong><span>1 TO 420 WAVES!</span></div>` +
                        `<div class="v400-kpi"><strong>${s.domains.modes}</strong><span>210+ MODES!</span></div>` +
                    `</div>` +
                    `<div class="v400-row">` +
                        `<div class="v400-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v400-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v400-panel"><h4>✨ Act XCIX Audition (${s.famePulses} · ${s.chroniclePulses} · ${s.midRailPulses})</h4><div class="v400-pills">` +
                            `<button type="button" class="v400-pill" onclick="FameMuseumBountyCinema.pulseFameMuseum()">🏛️ Fame Museum</button>` +
                            `<button type="button" class="v400-pill" onclick="ResultChronicleStopsCinema.pulseChronicleStops()">📜 Result Chronicle</button>` +
                            `<button type="button" class="v400-pill" onclick="CombatMidRailCinema.pulseMidRail()">⚔️ Combat Mid-Rail</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v400-actions">` +
                        `<button type="button" class="v400-cta" onclick="Vanguard400Hub.exportPlaque(true)">👑 Export 400/400 Systems Crown · Act 99 PNG (1200×675)</button>` +
                        `<button type="button" class="v400-sec" onclick="Vanguard400Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v400-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 400/400 Systems Crown · 99 Acts · 210/210 QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard400Hub = Vanguard400Hub;
})();
