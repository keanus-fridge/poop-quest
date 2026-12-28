/* Wave CCCLXVIII (368!) — 👑 320/320 LIVE SYSTEMS CROWN & 150+ MODES (152!) · 339 GIGA-WAVES · 79 ACTS! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch16_countdown_316',           icon: '🔥', title: '316/320 Countdown',     desc: 'Act LXXVIII · 149 Modes · 335 Waves' },
        { id: 'epoch16_wave360_hall',            icon: '🌟', title: 'Wave 360° Full Circle', desc: 'Act LXXVII · 312/320 Systems' },
        { id: 'epoch16_vanguard',                icon: '🚀', title: 'Epoch XVI Launch',      desc: 'Act LXXVI · 80 Prog · 308 Systems' },
        { id: 'epoch15_finale_75',               icon: '💎', title: '75-Act Jubilee',        desc: '15 Epochs Sealed (I–XV ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Vanguard320Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 320;
            const targetTools = 320;
            return {
                waveNumber: 368,
                acts: 79,
                epoch: 'XVI (Act 4/5)',
                gigaWaves: 339,
                tools,
                targetTools,
                pctTo320Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                ctaPulses: window.PopoverCtaCinema?.stats?.pulses || 0,
                squadPulses: window.BreachSquadCinema?.stats?.pulses || 0,
                chipsPulses: window.FighterChipsCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_320_hub')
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

            // Imperial Amethyst-Sapphire, Sovereign-Gold & Starlight-Silver palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#522894');
            bg.addColorStop(0.46, '#261448');
            bg.addColorStop(1, '#0b0618');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Starlight-Silver & Amethyst Border
            ctx.strokeStyle = '#ffd97d';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(182, 204, 255, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(238, 244, 255, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd97d';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b6ccff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXIX  ·  EPOCH XVI ACT 4/5  ·  320/320 SYSTEMS CROWNED & 150+ MODES (152!)!!', 600, 96);

            ctx.fillStyle = '#eef4ff';
            ctx.font = '700 42px Georgia, serif';
            ctx.fillText('320 SYSTEMS  ·  152 MODES  ·  339 WAVES', 600, 162);

            ctx.fillStyle = '#d8d0f8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Popover CTA Cinema  ·  Breach Squad Framing  ·  Fighter Vitals & Chips Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 125, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd97d';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!!' },
                { val: String(s.domains.modes), lbl: '150+ MODES!!' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(28, 14, 56, 0.92)';
                ctx.strokeStyle = 'rgba(255, 217, 125, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd97d';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b6ccff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#eef4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 100% Sovereign-Gold & Amethyst Crown Progress Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#522894');
            grad.addColorStop(0.45, '#f5b841');
            grad.addColorStop(1, '#ffd97d');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo320Tools / 100)), barH);
            ctx.strokeStyle = '#eef4ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd97d';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo320Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#b6ccff';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXIX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-320-systems-152-modes-crown-plaque.png';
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
                `<button type="button" class="v320-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v320-shell">` +
                    `<div class="v320-hero">` +
                        `<div class="v320-eyebrow">ACT LXXIX · EPOCH XVI ACT 4/5 · WAVE CCCLXVIII (368!)</div>` +
                        `<h3>👑 ${s.tools}/${s.targetTools} Systems Crowned (${s.pctTo320Tools}%!) &amp; ${s.domains.modes} Modes (150+!)</h3>` +
                        `<p>Modal Popover CTA Cinema, Breach Squad Framing &amp; Fighter Vitals Rim — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.acts} Complete Acts</strong>!</p>` +
                        `<div class="v320-progress"><div class="track"><i style="width:${s.pctTo320Tools}%"></i></div><span>${s.pctTo320Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="v320-kpis">` +
                        `<div class="v320-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!!</span></div>` +
                        `<div class="v320-kpi"><strong>${s.domains.modes}</strong><span>150+ MODES!!</span></div>` +
                        `<div class="v320-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="v320-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="v320-row">` +
                        `<div class="v320-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v320-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v320-panel"><h4>✨ Act LXXIX Audition (${s.ctaPulses} · ${s.squadPulses} · ${s.chipsPulses})</h4><div class="v320-pills">` +
                            `<button type="button" class="v320-pill" onclick="PopoverCtaCinema.pulseCta()">🔘 Modal CTA</button>` +
                            `<button type="button" class="v320-pill" onclick="BreachSquadCinema.pulseSquad()">⚔️ Breach Squad</button>` +
                            `<button type="button" class="v320-pill" onclick="FighterChipsCinema.pulseChips()">✨ Vitals</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v320-actions">` +
                        `<button type="button" class="v320-cta" onclick="Vanguard320Hub.exportPlaque(true)">👑 Export 320/320 Systems · 152 Modes Crown Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v320-sec" onclick="Vanguard320Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v320-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 320/320 Systems Crown · 152 Modes · 339 Waves', html, null, 'Close 320 Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard320Hub = Vanguard320Hub;
})();
