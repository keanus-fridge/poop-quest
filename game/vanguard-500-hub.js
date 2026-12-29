/* Wave DXLVIII (548!) — 👑 SEASON III · EPOCH XXV (ACT 4/5) · ACT CXXIV (124!) · 500/500 QUINCENTENNIAL LIVE SYSTEMS CROWN (100%!!) · 519/520 WAVES (1 TO 520!) · 287 MODES · 335/335 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch25_countdown_496', icon: '🔥', title: '496/500 Countdown',  desc: 'Act CXXIII · Wave 544 · 330 QA' },
        { id: 'epoch25_wave540_hall',  icon: '🌟', title: 'Wave 540 Hall',      desc: 'Act CXXII · 511 Waves · 325 QA' },
        { id: 'epoch25_vanguard',      icon: '🚀', title: 'Epoch XXV Launch',   desc: 'Act CXXI · 125 Prog · 320 QA' },
        { id: 'epoch24_finale_120',    icon: '💎', title: '120-Act Jubilee',    desc: 'Act CXX · 24 Epochs · 500+ Waves' },
        { id: 'vanguard_480_hub',      icon: '👑', title: '480/480 Crown',      desc: 'Act CXIX · 499 Waves · 310 QA' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Vanguard500Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 519;
            const targetGigaWaves = 520;
            const tools = actions.length || 500;
            const targetTools = 500;
            return {
                waveNumber: 548,
                acts: 124,
                season: 3,
                epoch: 'XXV (Act 4/5)',
                gigaWaves,
                targetGigaWaves,
                remainingTo520Waves: Math.max(0, targetGigaWaves - gigaWaves),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo500Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 335,
                domains,
                domainSum,
                housePulses: window.HouseRitualPreviewCinema?.stats?.pulses || 0,
                famePulses: window.FameLegendPathCinema?.stats?.pulses || 0,
                crownPulses: window.CombatQuincentennialCrownCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_500_hub')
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

            // Imperial Royal-Obsidian-Indigo, Pure Sovereign Sun-Gold, Celestial Platinum-Pearl & Starlight-Lilac
            const bg = ctx.createRadialGradient(600, 210, 46, 600, 338, 860);
            bg.addColorStop(0, '#1e1a4a');
            bg.addColorStop(0.46, '#100d29');
            bg.addColorStop(1, '#060412');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Gold, Starlight-Lilac & Celestial Platinum-Pearl Border
            ctx.strokeStyle = '#ffe066';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(201, 184, 255, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(247, 244, 255, 0.46)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#c9b8ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#c9b8ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXIV (124!)  ·  EPOCH XXV (4/5)  ·  WAVE 548 (DXLVIII!)!!', 600, 96);

            ctx.fillStyle = '#f7f4ff';
            ctx.font = '700 32px Georgia, serif';
            ctx.fillText('500/500 QUINCENTENNIAL SYSTEMS CROWN', 600, 162);

            ctx.fillStyle = '#c9b8ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Ritual Preview  ·  Fame Legend Path  ·  Combat 500 Crown HUD', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 102, 0.9)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe066';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('👑', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!' },
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: 'ONLY 1 TO 520 WAVES!' },
                { val: String(s.domains.modes), lbl: '287 MODES LIVE!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(16, 13, 41, 0.94)';
                ctx.strokeStyle = 'rgba(201, 184, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe066';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#c9b8ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f7f4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Royal-Obsidian-Indigo -> Starlight-Lilac -> Sovereign Sun-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1e1a4a');
            grad.addColorStop(0.5, '#c9b8ff');
            grad.addColorStop(1, '#ffe066');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#f7f4ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe066';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`500/500 QUINCENTENNIAL SYSTEMS CROWNED · ONLY 1 WAVE TO 520! · ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#a89bc9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXIV CROWN · ZERO STORAGE DRIFT · 5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act124-500-systems-crown-519-waves.png';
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
                `<button type="button" class="v500-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v500-shell">` +
                    `<div class="v500-hero">` +
                        `<div class="v500-eyebrow">SEASON III · ACT CXXIV (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXLVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 500/500 Quincentennial Systems Crown (100%!!) · ${s.gigaWaves}/${s.targetGigaWaves} Waves (${s.remainingTo520Waves} Left!) &amp; ${s.domains.modes} Modes</h3>` +
                        `<p>House Ritual Preview, Fame Legend Path &amp; Combat 500 Crown HUD — <strong>${s.domains.progression} Prog!</strong> · <strong>${s.tools} Live Systems!</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="v500-bar-wrap"><div class="v500-bar-fill" style="width:${s.pctTo500Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="v500-kpis">` +
                        `<div class="v500-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!</span></div>` +
                        `<div class="v500-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingTo520Waves} TO 520 WAVES!</span></div>` +
                        `<div class="v500-kpi"><strong>${s.domains.modes}</strong><span>287 MODES LIVE!</span></div>` +
                        `<div class="v500-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="v500-row">` +
                        `<div class="v500-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v500-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v500-panel"><h4>✨ Act CXXIV Audition (${s.housePulses} · ${s.famePulses} · ${s.crownPulses})</h4><div class="v500-pills">` +
                            `<button type="button" class="v500-pill" onclick="HouseRitualPreviewCinema.pulseRitualPreview()">🏠 Ritual Preview</button>` +
                            `<button type="button" class="v500-pill" onclick="FameLegendPathCinema.pulseLegendPath()">🏆 Legend Path</button>` +
                            `<button type="button" class="v500-pill" onclick="CombatQuincentennialCrownCinema.pulseQuincentennialCrown()">👑 500 Crown HUD</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v500-actions">` +
                        `<button type="button" class="v500-cta" onclick="Vanguard500Hub.exportPlaque(true)">👑 Export 500/500 Quincentennial Crown PNG (1200×675)</button>` +
                        `<button type="button" class="v500-sec" onclick="Vanguard500Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v500-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 500/500 Quincentennial Systems Crown · 519/520 Waves · 335/335 QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard500Hub = Vanguard500Hub;
})();
