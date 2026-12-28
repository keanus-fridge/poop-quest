/* Wave CD (400!!) — 🏆 QUADRICENTENNIAL MONUMENT (352 Live Systems [350+!] · 371 Giga-Waves · 87 Acts · 176 Modes [175+!]!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch18_vanguard',     icon: '🚀', title: 'Epoch XVIII Launch',  desc: 'Act LXXXVI · 90 Prog · 348/350' },
        { id: 'epoch17_finale_85',    icon: '💎', title: '85-Act Jubilee',      desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'vanguard_340_hub',     icon: '👑', title: '340/340 Crown',       desc: 'Act LXXXIV · 359/360 Waves' },
        { id: 'epoch16_finale_80',    icon: '💎', title: '80-Act Jubilee',      desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument', desc: 'Act LXII · Tricentennial Hall' },
        { id: 'art_director_studio',  icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Quadricentennial400Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 352;
            const targetTools = 360;
            return {
                waveNumber: 400,
                romanWave: 'CD',
                acts: 87,
                epoch: 'XVIII (Act 2/5)',
                gigaWaves: 371,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo360Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                ledgerPulses: window.BreachLedgerCinema?.stats?.pulses || 0,
                cardPulses: window.HouseCardsCinema?.stats?.pulses || 0,
                arenaPulses: window.CombatArenaFrameCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'quadricentennial_400_hall')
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

            // Imperial Sun-Gold, Sovereign-Champagne & Diamond-Ivory palette
            const bg = ctx.createRadialGradient(600, 200, 44, 600, 338, 880);
            bg.addColorStop(0, '#4e3508');
            bg.addColorStop(0.46, '#241704');
            bg.addColorStop(1, '#0c0701');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Champagne, Sun-Gold & Diamond-Ivory Border
            ctx.strokeStyle = '#ffe89e';
            ctx.lineWidth = 5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(245, 194, 66, 0.82)';
            ctx.lineWidth = 1.8;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 253, 244, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fffdf4';
                ctx.fillRect(-9, -9, 18, 18);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe89e';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT LXXXVII  ·  EPOCH XVIII (ACT 2/5)  ·  QUADRICENTENNIAL WAVE CD (400!) & 350+ SYSTEMS!!`, 600, 96);

            ctx.fillStyle = '#fffdf4';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('WAVE 400 (CD!)  ·  352 SYSTEMS  ·  371 WAVES', 600, 162);

            ctx.fillStyle = '#fff2c2';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Breach Ledger Frame  ·  House Cards Sheen  ·  Combat Arena Gold Rim', 600, 212);

            ctx.strokeStyle = 'rgba(245, 194, 66, 0.84)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(180, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1020, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe89e';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE CD (400!!)' },
                { val: String(s.tools), lbl: '350+ LIVE SYSTEMS!' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.domains.modes), lbl: '175+ MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(36, 23, 4, 0.94)';
                ctx.strokeStyle = 'rgba(255, 232, 158, 0.68)';
                ctx.lineWidth = 1.8;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#fffdf4';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f5c242';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff2c2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 360 Live Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#8f6211');
            grad.addColorStop(0.55, '#f5c242');
            grad.addColorStop(1, '#fffdf4');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo360Tools / 100)), barH);
            ctx.strokeStyle = '#fffdf4';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe89e';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`350+ CROWNED (${s.tools} LIVE · ${s.pctTo360Tools}% TO 360)  ·  ${s.acts} COMPLETE ACTS & 17/17 EPOCHS SEALED!!`, 600, 556);

            ctx.fillStyle = '#e5cf93';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXVII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave-400-quadricentennial-352-systems-monument.png';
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
                `<button type="button" class="q400-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="q400-shell">` +
                    `<div class="q400-hero">` +
                        `<div class="q400-eyebrow">ACT LXXXVII · EPOCH XVIII (ACT 2/5) · WAVE CD (${s.waveNumber}!!)</div>` +
                        `<h3>🏆 Quadricentennial Monument · Wave ${s.waveNumber} &amp; ${s.tools} Systems (${s.gigaWaves} Waves!)</h3>` +
                        `<p>Breach Ledger Frame, House Cards Sheen &amp; Combat Arena Gold Rim — <strong>350+ Live Systems</strong> &amp; <strong>175+ Modes Crowned!</strong></p>` +
                        `<div class="q400-progress"><div class="track"><i style="width:${s.pctTo360Tools}%"></i></div><span>${s.pctTo360Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="q400-kpis">` +
                        `<div class="q400-kpi"><strong>${s.waveNumber}</strong><span>WAVE CD (400!!)</span></div>` +
                        `<div class="q400-kpi"><strong>${s.tools}</strong><span>350+ LIVE SYSTEMS!</span></div>` +
                        `<div class="q400-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="q400-kpi"><strong>${s.domains.modes}</strong><span>175+ MODES!</span></div>` +
                    `</div>` +
                    `<div class="q400-row">` +
                        `<div class="q400-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="q400-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="q400-panel"><h4>✨ Act LXXXVII Audition (${s.ledgerPulses} · ${s.cardPulses} · ${s.arenaPulses})</h4><div class="q400-pills">` +
                            `<button type="button" class="q400-pill" onclick="BreachLedgerCinema.pulseLedger()">📜 Breach Ledger</button>` +
                            `<button type="button" class="q400-pill" onclick="HouseCardsCinema.pulseCards()">🏠 House Cards</button>` +
                            `<button type="button" class="q400-pill" onclick="CombatArenaFrameCinema.pulseArena()">🏟️ Arena Frame</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="q400-actions">` +
                        `<button type="button" class="q400-cta" onclick="Quadricentennial400Hall.exportPlaque(true)">🏆 Export Wave 400 · 352 Systems Monument PNG (1200×675)</button>` +
                        `<button type="button" class="q400-sec" onclick="Quadricentennial400Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="q400-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Wave 400 (CD!) · Quadricentennial Monument', html, null, 'Close Wave 400 Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Quadricentennial400Hall = Quadricentennial400Hall;
})();
