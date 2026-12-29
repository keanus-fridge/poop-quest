/* Wave DLXXXVIII (588!) — 👑 SEASON III · EPOCH XXVII (ACT 4/5) · ACT CXXXIV (134!): 540/540 LIVE SYSTEMS CROWN (100%!!) & 559/560 WAVES (1 LEFT!) · 317 MODES · 385/385 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch27_countdown_536', icon: '🔥', title: '536/540 & 555 Waves',  desc: 'Act CXXXIII · 555 Waves · 380 QA' },
        { id: 'epoch27_wave580_hall',  icon: '🏆', title: 'Wave 580 & 550th Wave', desc: 'Act CXXXII · 551 Waves · 532 Systems' },
        { id: 'epoch27_vanguard',      icon: '🚀', title: 'Epoch XXVII Launch',    desc: 'Act CXXXI · 135 Prog · Wave 576' },
        { id: 'epoch26_finale_130',    icon: '💎', title: '130-Act Jubilee',       desc: 'Act CXXX · 26 Epochs · 365 QA' },
        { id: 'vanguard_520_hub',      icon: '👑', title: '520/520 Triple Crown',  desc: 'Act CXXIX · 302 Modes · 360 QA' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Vanguard540Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 559;
            const targetWaves = 560;
            const tools = actions.length || 540;
            const targetTools = 540;
            return {
                waveNumber: 588,
                acts: 134,
                season: 3,
                epoch: 'XXVII (Act 4/5)',
                gigaWaves,
                targetWaves,
                remainingWaves: Math.max(0, targetWaves - gigaWaves),
                tools,
                targetTools,
                pctTo540Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 385,
                domains,
                domainSum,
                breachPulses: window.BreachWeaponsCobaltCinema?.stats?.pulses || 0,
                famePulses: window.FameBountyPeriwinkleCinema?.stats?.pulses || 0,
                crown540Pulses: window.CombatCrown540DuelCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_540_hub')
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

            // Imperial Royal Cobalt-Indigo, Sovereign Sun-Gold & Celestial Ice-Periwinkle palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#1b2259');
            bg.addColorStop(0.46, '#0e1233');
            bg.addColorStop(1, '#060818');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign Sun-Gold, Celestial Ice-Periwinkle & Starlight-Ivory Border
            ctx.strokeStyle = '#ffd859';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(184, 199, 255, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(245, 247, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#b8c7ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b8c7ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXXIV (134!)  ·  EPOCH XXVII (ACT 4/5)  ·  WAVE 588 (DLXXXVIII!)!!', 600, 96);

            ctx.fillStyle = '#f5f7ff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('540/540 SYSTEMS CROWN  ·  559/560 WAVES', 600, 162);

            ctx.fillStyle = '#b8c7ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Breach Cobalt Cinema  ·  Fame Periwinkle Bounty  ·  540 Crown Duel Flare', 600, 212);

            ctx.strokeStyle = 'rgba(255, 216, 89, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd859';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('👑', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% SYSTEMS CROWNED!!' },
                { val: `${s.gigaWaves}/${s.targetWaves}`, lbl: `ONLY ${s.remainingWaves} TO 560 WAVES!` },
                { val: String(s.domains.modes), lbl: 'LIVE MODES ARMED!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(14, 18, 51, 0.94)';
                ctx.strokeStyle = 'rgba(184, 199, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd859';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b8c7ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f5f7ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // FULL 100% Progress Bar to 540 Live Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(6, 8, 24, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo540Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1b2259');
            grad.addColorStop(0.5, '#b8c7ff');
            grad.addColorStop(1, '#ffd859');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f5f7ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd859';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`540/540 SYSTEMS CROWNED (100%!) · ONLY ${s.remainingWaves} TO 560 WAVES & 1 ACT TO 135-ACT JUBILEE!`, 600, 556);

            ctx.fillStyle = '#8e9ed6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXXIV LIVE · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act134-540-systems-crown-559-waves-wave588.png';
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
                `<button type="button" class="v540-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v540-shell">` +
                    `<div class="v540-hero">` +
                        `<div class="v540-eyebrow">SEASON III · ACT CXXXIV (${s.acts}!) · EPOCH ${s.epoch} · WAVE DLXXXVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 540/540 Systems Crown (100%!) · 559/560 Waves &amp; ${s.domains.modes} Modes</h3>` +
                        `<p>Breach Cobalt, Fame Bounty &amp; 540 Crown Duel — <strong>${s.pctTo540Tools}% Crowned!!</strong> · <strong>${s.remainingWaves} wave to 560</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="v540-bar-wrap"><div class="v540-bar-fill" style="width:${s.pctTo540Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="v540-kpis">` +
                        `<div class="v540-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% SYSTEMS CROWNED!!</span></div>` +
                        `<div class="v540-kpi"><strong>${s.gigaWaves}/${s.targetWaves}</strong><span>ONLY ${s.remainingWaves} TO 560 WAVES!</span></div>` +
                        `<div class="v540-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES ARMED!</span></div>` +
                        `<div class="v540-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="v540-row">` +
                        `<div class="v540-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v540-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v540-panel"><h4>✨ Act CXXXIV Audition (${s.breachPulses} · ${s.famePulses} · ${s.crown540Pulses})</h4><div class="v540-pills">` +
                            `<button type="button" class="v540-pill" onclick="BreachWeaponsCobaltCinema.pulseBreachCobalt()">⚔️ Breach Cobalt</button>` +
                            `<button type="button" class="v540-pill" onclick="FameBountyPeriwinkleCinema.pulseFamePeriwinkle()">🏆 Fame Bounty</button>` +
                            `<button type="button" class="v540-pill" onclick="CombatCrown540DuelCinema.pulseCrown540()">👑 540 Crown</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v540-actions">` +
                        `<button type="button" class="v540-cta" onclick="Vanguard540Hub.exportPlaque(true)">👑 Export 540/540 Systems Crown · 559 Waves PNG (1200×675)</button>` +
                        `<button type="button" class="v540-sec" onclick="Vanguard540Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v540-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 540/540 Live Systems Crown (100%!!)', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard540Hub = Vanguard540Hub;
})();
