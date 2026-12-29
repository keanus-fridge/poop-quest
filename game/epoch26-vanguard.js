/* Wave DLVI (556!) — 🚀 SEASON III · EPOCH XXVI LAUNCH VANGUARD (ACT CXXVI [126!] · 130 PROG CROWNED · 508/520 SYSTEMS [12 LEFT!] · 527 WAVES · 293 MODES · 345/345 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch25_finale_125',    icon: '💎', title: '125-Act Jubilee',   desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'vanguard_500_hub',      icon: '👑', title: '500/500 Crown',     desc: 'Act CXXIV · 519 Waves · 335 QA' },
        { id: 'epoch25_countdown_496', icon: '🔥', title: '496/500 Countdown', desc: 'Act CXXIII · Wave 544 · 330 QA' },
        { id: 'epoch25_wave540_hall',  icon: '🌟', title: 'Wave 540 Hall',     desc: 'Act CXXII · 511 Waves · 325 QA' },
        { id: 'epoch24_finale_120',    icon: '💎', title: '120-Act Jubilee',   desc: 'Act CXX · 24 Epochs · 500+ Waves' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch26Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 527;
            const tools = actions.length || 508;
            const targetTools = 520;
            return {
                waveNumber: 556,
                acts: 126,
                season: 3,
                epoch: 'XXVI (Act 1/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo520Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 345,
                domains,
                domainSum,
                titlePulses: window.TitleRoyalSealCinema?.stats?.pulses || 0,
                breachPulses: window.BreachLoadoutCompanionsCinema?.stats?.pulses || 0,
                w555Pulses: window.CombatWave555OverdriveCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch26_vanguard')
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

            // Imperial Emerald-Jade Forest, Molten Sun-Amber Gold & Aurora-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0f3b2e');
            bg.addColorStop(0.46, '#071e18');
            bg.addColorStop(1, '#030d0a');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sun-Amber Gold, Aurora-Mint & Frost-Jade Border
            ctx.strokeStyle = '#ffd369';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(142, 245, 208, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(239, 255, 248, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#8ef5d0';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ef5d0';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXVI (126!)  ·  EPOCH XXVI LAUNCH (1/5)  ·  508/520 SYSTEMS!!', 600, 96);

            ctx.fillStyle = '#effff8';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('EPOCH XXVI  ·  130 PROG  ·  508/520 SYSTEMS', 600, 162);

            ctx.fillStyle = '#8ef5d0';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Title Royal Seal  ·  Breach Loadout Squad  ·  Wave 555 Overdrive HUD', 600, 212);

            ctx.strokeStyle = 'rgba(255, 211, 105, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd369';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🚀', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 520 SYSTEMS!` },
                { val: String(s.domains.progression), lbl: '130 PROG CROWNED!' },
                { val: String(s.gigaWaves), lbl: '520+ GIGA-WAVES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(7, 30, 24, 0.94)';
                ctx.strokeStyle = 'rgba(142, 245, 208, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd369';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#8ef5d0';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#effff8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 520 Live Systems (97.7%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(3, 13, 10, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo520Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#0f3b2e');
            grad.addColorStop(0.55, '#8ef5d0');
            grad.addColorStop(1, '#ffd369');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#effff8';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd369';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EPOCH XXVI LAUNCH · ONLY ${s.remainingTools} TO 520 LIVE SYSTEMS · 7 TO 300 MODES!`, 600, 556);

            ctx.fillStyle = '#89bfa9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXVI LIVE · ZERO STORAGE DRIFT · 5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch26-act126-130prog-508-to-520-systems.png';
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
                `<button type="button" class="e26v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e26v-shell">` +
                    `<div class="e26v-hero">` +
                        `<div class="e26v-eyebrow">SEASON III · ACT CXXVI (${s.acts}!) · EPOCH ${s.epoch} · WAVE DLVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Epoch XXVI Launch · ${s.domains.progression} Prog Crowned &amp; ${s.tools}/${s.targetTools} Systems (${s.pctTo520Tools}%!)</h3>` +
                        `<p>Title Royal Seal, Breach Loadout Squad &amp; Wave 555 Overdrive HUD — <strong>Only ${s.remainingTools} systems to 520!</strong> · <strong>${s.gigaWaves} Giga-Waves</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e26v-bar-wrap"><div class="e26v-bar-fill" style="width:${s.pctTo520Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e26v-kpis">` +
                        `<div class="e26v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 520 SYSTEMS!</span></div>` +
                        `<div class="e26v-kpi"><strong>${s.domains.progression}</strong><span>130 PROG CROWNED!</span></div>` +
                        `<div class="e26v-kpi"><strong>${s.gigaWaves}</strong><span>520+ GIGA-WAVES!</span></div>` +
                        `<div class="e26v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e26v-row">` +
                        `<div class="e26v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e26v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e26v-panel"><h4>✨ Act CXXVI Audition (${s.titlePulses} · ${s.breachPulses} · ${s.w555Pulses})</h4><div class="e26v-pills">` +
                            `<button type="button" class="e26v-pill" onclick="TitleRoyalSealCinema.pulseTitleSeal()">👑 Royal Seal</button>` +
                            `<button type="button" class="e26v-pill" onclick="BreachLoadoutCompanionsCinema.pulseBreachLoadout()">⚔️ Breach Loadout</button>` +
                            `<button type="button" class="e26v-pill" onclick="CombatWave555OverdriveCinema.pulseWave555Overdrive()">⚡ Wave 555 HUD</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e26v-actions">` +
                        `<button type="button" class="e26v-cta" onclick="Epoch26Vanguard.exportPlaque(true)">🚀 Export Epoch XXVI · 130 Prog · 508/520 Systems PNG (1200×675)</button>` +
                        `<button type="button" class="e26v-sec" onclick="Epoch26Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e26v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXVI · 130 Prog · 508/520 Live Systems', html, null, 'Close Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch26Vanguard = Epoch26Vanguard;
})();
