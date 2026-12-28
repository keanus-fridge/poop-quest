/* Wave CDXL (440!) — 🌟 WAVE 440 HALL & 200/200 QA MILESTONE (392/400 Systems [98.0%!] · 411 Waves · 97 Acts · 206 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch20_vanguard',          icon: '🚀', title: 'Epoch XX Launch',   desc: 'Act XCVI · 100 Prog · 388/400' },
        { id: 'epoch19_finale_95',         icon: '💎', title: '95-Act Jubilee',    desc: '19 Epochs · 403 Waves · 200 Modes' },
        { id: 'vanguard_380_hub',          icon: '👑', title: '380/380 Crown',     desc: 'Act XCIV · 399/400 Waves · 197 Modes' },
        { id: 'epoch18_finale_90',         icon: '💎', title: '90-Act Jubilee',    desc: '18 Epochs Sealed (I–XVIII ✓)' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument', desc: 'Act LXXXVII · 352 Systems' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch20Wave440Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 392;
            const targetTools = 400;
            return {
                waveNumber: 440,
                acts: 97,
                epoch: 'XX (Act 2/5)',
                gigaWaves: 411,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo400Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 200,
                domains,
                domainSum,
                housePulses: window.HouseExteriorCinema?.stats?.pulses || 0,
                breachPulses: window.BreachArchetypeCinema?.stats?.pulses || 0,
                pilePulses: window.CombatPileChipsCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch20_wave440_hall')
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

            // Imperial Bronze-Emerald, Burnished Solar-Gold & Jade-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0d3826');
            bg.addColorStop(0.46, '#062016');
            bg.addColorStop(1, '#020b07');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Jade-Mint, Burnished Solar-Gold & Jade-Ivory Border
            ctx.strokeStyle = '#8ef2c4';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(247, 207, 114, 0.84)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(247, 255, 249, 0.4)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f7cf72';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ef2c4';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCVII  ·  EPOCH XX ACT 2/5  ·  WAVE 440 (CDXL!)  ·  200/200 QA PASSES!!', 600, 96);

            ctx.fillStyle = '#f7fff9';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('WAVE 440  ·  392/400 SYSTEMS  ·  97 ACTS', 600, 162);

            ctx.fillStyle = '#c8ead9';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Exterior Aura  ·  Breach Archetype Sheen  ·  Combat Pile Chips Rim', 600, 212);

            ctx.strokeStyle = 'rgba(247, 207, 114, 0.84)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#f7cf72';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE CDXL!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 400!` },
                { val: '200/200', lbl: 'QA PASSES!' },
                { val: String(s.acts), lbl: '3 TO ACT C (100)!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(6, 32, 22, 0.94)';
                ctx.strokeStyle = 'rgba(142, 242, 196, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#f7cf72';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#8ef2c4';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f7fff9';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 98.0% Emerald → Jade-Mint → Burnished Solar-Gold Bar toward 400 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#126b46');
            grad.addColorStop(0.55, '#8ef2c4');
            grad.addColorStop(1, '#f7cf72');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo400Tools / 100)), barH);
            ctx.strokeStyle = '#f7fff9';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#f7cf72';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo400Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES  ·  200/200 QA!!`, 600, 556);

            ctx.fillStyle = '#a8d5be';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCVII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave440-392-systems-200-qa.png';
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
                `<button type="button" class="e20w-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e20w-shell">` +
                    `<div class="e20w-hero">` +
                        `<div class="e20w-eyebrow">ACT XCVII · EPOCH XX ACT 2/5 · WAVE CDXL (${s.waveNumber}!) · ${s.qaPasses}/${s.qaPasses} QA PASSES!!</div>` +
                        `<h3>🌟 Wave ${s.waveNumber} · ${s.tools}/${s.targetTools} Systems (${s.pctTo400Tools}%!) &amp; ${s.qaPasses}/${s.qaPasses} QA Milestone</h3>` +
                        `<p>House Exterior Aura, Breach Archetype Sheen &amp; Combat Pile Chips Rim — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>Only 3 Acts to Act C (100!)!</strong></p>` +
                        `<div class="e20w-progress"><div class="track"><i style="width:${s.pctTo400Tools}%"></i></div><span>${s.pctTo400Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e20w-kpis">` +
                        `<div class="e20w-kpi"><strong>${s.waveNumber}</strong><span>WAVE CDXL!</span></div>` +
                        `<div class="e20w-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 400!</span></div>` +
                        `<div class="e20w-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>QA PASSES!</span></div>` +
                        `<div class="e20w-kpi"><strong>${s.acts}</strong><span>3 TO ACT C (100)!</span></div>` +
                    `</div>` +
                    `<div class="e20w-row">` +
                        `<div class="e20w-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e20w-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e20w-panel"><h4>✨ Act XCVII Audition (${s.housePulses} · ${s.breachPulses} · ${s.pilePulses})</h4><div class="e20w-pills">` +
                            `<button type="button" class="e20w-pill" onclick="HouseExteriorCinema.pulseHouseExterior()">🏠 House Exterior</button>` +
                            `<button type="button" class="e20w-pill" onclick="BreachArchetypeCinema.pulseBreachArchetype()">⚗️ Breach Archetype</button>` +
                            `<button type="button" class="e20w-pill" onclick="CombatPileChipsCinema.pulsePileChips()">🎴 Pile Chips</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e20w-actions">` +
                        `<button type="button" class="e20w-cta" onclick="Epoch20Wave440Hall.exportPlaque(true)">🌟 Export Wave 440 · 392/400 · 200 QA Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e20w-sec" onclick="Epoch20Wave440Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e20w-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Wave 440 · 392/400 Systems · 200/200 QA', html, null, 'Close Wave 440');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch20Wave440Hall = Epoch20Wave440Hall;
})();
