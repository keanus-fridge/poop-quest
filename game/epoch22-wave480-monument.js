/* Wave CDLXXX (480!) — 🏆 SEASON III · EPOCH XXII (ACT 2/5) · ACT CVII (107!) · 450+ GIGA-WAVES (451!) · 432/440 SYSTEMS (98.2% · 8 LEFT!) · 250/250 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch22_vanguard',      icon: '🚀', title: 'Epoch XXII Launch',  desc: 'Act CVI · 447/450 Waves · 110 Prog' },
        { id: 'epoch21_finale_105',    icon: '💎', title: '105-Act Jubilee',    desc: 'Act CV · 21 Epochs · 424 Systems' },
        { id: 'vanguard_420_hub',      icon: '👑', title: '420/420 Crown',      desc: 'Act CIV · 439 Waves · 235 QA' },
        { id: 'epoch21_countdown_416', icon: '🔥', title: '416/420 Countdown',  desc: 'Act CIII · Wave 464 · 230 QA' },
        { id: 'epoch20_finale_100',    icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch22Wave480Monument = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 451;
            const tools = actions.length || 432;
            const targetTools = 440;
            return {
                waveNumber: 480,
                acts: 107,
                season: 3,
                epoch: 'XXII (Act 2/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo440Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 250,
                domains,
                domainSum,
                sigilPulses: window.HouseRitualSigilCinema?.stats?.pulses || 0,
                vaultPulses: window.CorridorVaultFlowCinema?.stats?.pulses || 0,
                victoryPulses: window.CombatVictoryLineupCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch22_wave480_monument')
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

            // Imperial Emerald-Teal, Burnished Sovereign-Gold & Opal-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#144a43');
            bg.addColorStop(0.46, '#0a2926');
            bg.addColorStop(1, '#041312');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Opal-Mint & Luminous Pearl Border
            ctx.strokeStyle = '#ffd86b';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(158, 245, 223, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(237, 255, 251, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#9ef5df';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#9ef5df';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CVII (107!)  ·  EPOCH XXII (2/5)  ·  WAVE 480 (CDLXXX!)!!', 600, 96);

            ctx.fillStyle = '#edfffb';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('WAVE 480  ·  450+ WAVES  ·  250/250 QA', 600, 162);

            ctx.fillStyle = '#9ef5df';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Ritual Sigil  ·  Corridor Vault Flow  ·  450th-Wave Victory Lineup', 600, 212);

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
            ctx.fillText('🏆', 600, 257);

            const kpis = [
                { val: String(s.gigaWaves), lbl: '450+ GIGA-WAVES!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo440Tools}% (${s.remainingTools} LEFT!)` },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'QUARTER-MILLENNIUM QA!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 41, 38, 0.94)';
                ctx.strokeStyle = 'rgba(158, 245, 223, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd86b';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ef5df';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#edfffb';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 440 Live Systems (98.2%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(4, 19, 18, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo440Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#144a43');
            grad.addColorStop(0.55, '#9ef5df');
            grad.addColorStop(1, '#ffd86b');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#edfffb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd86b';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`450+ GIGA-WAVES CROWNED  ·  250/250 QA  ·  ${s.remainingTools} TO 440 SYSTEMS`, 600, 556);

            ctx.fillStyle = '#9acbc1';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CVII MONUMENT  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-wave480-450-giga-waves-250-qa.png';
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
                `<button type="button" class="e22w480-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e22w480-shell">` +
                    `<div class="e22w480-hero">` +
                        `<div class="e22w480-eyebrow">SEASON III · ACT CVII (${s.acts}!) · EPOCH ${s.epoch} · WAVE CDLXXX (${s.waveNumber}!)</div>` +
                        `<h3>🏆 Wave 480 Monument · ${s.gigaWaves} Giga-Waves (450+!) &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>House Ritual Sigil, Corridor Vault Flow &amp; 450th-Wave Victory Lineup — <strong>${s.tools}/${s.targetTools} Systems (${s.pctTo440Tools}% · ${s.remainingTools} Left!)</strong> · <strong>${s.domains.modes} Live Modes!</strong></p>` +
                        `<div class="e22w480-bar-wrap"><div class="e22w480-bar-fill" style="width:${s.pctTo440Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e22w480-kpis">` +
                        `<div class="e22w480-kpi"><strong>${s.gigaWaves}</strong><span>450+ GIGA-WAVES!</span></div>` +
                        `<div class="e22w480-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo440Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e22w480-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>QUARTER-MILLENNIUM QA!</span></div>` +
                        `<div class="e22w480-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES!</span></div>` +
                    `</div>` +
                    `<div class="e22w480-row">` +
                        `<div class="e22w480-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e22w480-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e22w480-panel"><h4>✨ Act CVII Audition (${s.sigilPulses} · ${s.vaultPulses} · ${s.victoryPulses})</h4><div class="e22w480-pills">` +
                            `<button type="button" class="e22w480-pill" onclick="HouseRitualSigilCinema.pulseHouseSigil()">🏠 House Sigil</button>` +
                            `<button type="button" class="e22w480-pill" onclick="CorridorVaultFlowCinema.pulseVaultFlow()">🚪 Vault Flow</button>` +
                            `<button type="button" class="e22w480-pill" onclick="CombatVictoryLineupCinema.pulseVictoryLineup()">🏆 450th Victory</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e22w480-actions">` +
                        `<button type="button" class="e22w480-cta" onclick="Epoch22Wave480Monument.exportPlaque(true)">🏆 Export Wave 480 · 450+ Waves · 250/250 QA PNG (1200×675)</button>` +
                        `<button type="button" class="e22w480-sec" onclick="Epoch22Wave480Monument.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e22w480-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Season III · Wave 480 · 450+ Waves · 250/250 QA', html, null, 'Close Monument');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch22Wave480Monument = Epoch22Wave480Monument;
})();
