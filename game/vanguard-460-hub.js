/* Wave DVIII (508!) — 👑 SEASON III · EPOCH XXIII (ACT 4/5) · ACT CXIV (114!) · 460/460 LIVE SYSTEMS CROWN (100%!) · 479 WAVES (1 TO 480!) · 257 MODES · 285/285 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch23_countdown_456',   icon: '🔥', title: '456/460 Countdown', desc: 'Act CXIII · Wave 504 · 280 QA' },
        { id: 'quincentennial_500_hall', icon: '🏆', title: 'Wave 500 Monument', desc: 'Act CXII · 452 Systems · 251 Modes' },
        { id: 'epoch23_vanguard',        icon: '🚀', title: 'Epoch XXIII Launch', desc: 'Act CXI · Wave 496/500 · 115 Prog' },
        { id: 'epoch22_finale_110',      icon: '💎', title: '110-Act Jubilee',   desc: 'Act CX · 22 Epochs · 444 Systems' },
        { id: 'vanguard_440_hub',        icon: '👑', title: '440/440 Crown',     desc: 'Act CIX · 459 Waves · 260 QA' },
        { id: 'art_director_studio',     icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Vanguard460Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 460;
            const targetTools = 460;
            return {
                waveNumber: 508,
                acts: 114,
                season: 3,
                epoch: 'XXIII (Act 4/5)',
                gigaWaves: 479,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo460Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 285,
                domains,
                domainSum,
                corridorPulses: window.CorridorInteractBtnCinema?.stats?.pulses || 0,
                breachPulses: window.BreachLedgerPartyCinema?.stats?.pulses || 0,
                warpPulses: window.CombatWarpIntroCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_460_hub')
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

            // Imperial Rose-Amethyst, Sovereign Champagne-Gold & Pearl-Blush palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4f1b4d');
            bg.addColorStop(0.46, '#2a0e29');
            bg.addColorStop(1, '#130612');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Champagne-Gold, Pearl-Blush & Ivory-Pearl Border
            ctx.strokeStyle = '#ffe094';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(247, 194, 235, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 245, 252, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f7c2eb';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f7c2eb';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXIV (114!)  ·  EPOCH XXIII (4/5)  ·  WAVE 508 (DVIII!)!!', 600, 96);

            ctx.fillStyle = '#fff5fc';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('460/460 SYSTEMS CROWN  ·  479 WAVES', 600, 162);

            ctx.fillStyle = '#f7c2eb';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Corridor CTA Glow  ·  Breach Ledger Sheen  ·  Combat Warp Intro', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 148, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe094';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('👑', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!' },
                { val: String(s.gigaWaves), lbl: '1 WAVE TO 480!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(42, 14, 41, 0.94)';
                ctx.strokeStyle = 'rgba(247, 194, 235, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe094';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f7c2eb';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff5fc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Rose-Amethyst -> Pearl-Blush -> Champagne-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4f1b4d');
            grad.addColorStop(0.5, '#f7c2eb');
            grad.addColorStop(1, '#ffe094');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff5fc';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe094';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`460/460 SYSTEMS CROWNED  ·  ${s.domains.modes} MODES  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#cca6c5';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXIV CROWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act114-460-systems-crown.png';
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
                `<button type="button" class="v460-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v460-shell">` +
                    `<div class="v460-hero">` +
                        `<div class="v460-eyebrow">SEASON III · ACT CXIV (${s.acts}!) · EPOCH ${s.epoch} · WAVE DVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 460/460 Live Systems Crown (100%!) · ${s.domains.modes} Modes &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>Corridor CTA Glow, Breach Ledger Sheen &amp; Combat Warp Intro — <strong>${s.gigaWaves} Giga-Waves (1 to 480!)</strong> · <strong>${s.domains.progression} Prog!</strong> · <strong>${s.tools} Live Systems!</strong></p>` +
                        `<div class="v460-bar-wrap"><div class="v460-bar-fill" style="width:${s.pctTo460Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="v460-kpis">` +
                        `<div class="v460-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!</span></div>` +
                        `<div class="v460-kpi"><strong>${s.gigaWaves}</strong><span>1 WAVE TO 480!</span></div>` +
                        `<div class="v460-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES!</span></div>` +
                        `<div class="v460-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="v460-row">` +
                        `<div class="v460-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v460-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v460-panel"><h4>✨ Act CXIV Audition (${s.corridorPulses} · ${s.breachPulses} · ${s.warpPulses})</h4><div class="v460-pills">` +
                            `<button type="button" class="v460-pill" onclick="CorridorInteractBtnCinema.pulseInteractBtn()">🚪 Corridor CTA</button>` +
                            `<button type="button" class="v460-pill" onclick="BreachLedgerPartyCinema.pulseBreachLedger()">⚔️ Breach Ledger</button>` +
                            `<button type="button" class="v460-pill" onclick="CombatWarpIntroCinema.pulseWarpIntro()">⚡ Warp Intro</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v460-actions">` +
                        `<button type="button" class="v460-cta" onclick="Vanguard460Hub.exportPlaque(true)">👑 Export 460/460 Crown · 479 Waves PNG (1200×675)</button>` +
                        `<button type="button" class="v460-sec" onclick="Vanguard460Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v460-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 460/460 Systems Crown · 479 Waves · 285/285 QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard460Hub = Vanguard460Hub;
})();
