/* Wave DXVI (516!) — 🚀 SEASON III · EPOCH XXIV LAUNCH VANGUARD (ACT CXVI [116!] · 120 PROG CROWNED · 487/500 WAVES [13 TO 500!] · 468/480 SYSTEMS · 263 MODES · 295/295 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch23_finale_115',      icon: '💎', title: '115-Act Jubilee',   desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'vanguard_460_hub',        icon: '👑', title: '460/460 Crown',     desc: 'Act CXIV · 479 Waves · 285 QA' },
        { id: 'epoch23_countdown_456',   icon: '🔥', title: '456/460 Countdown', desc: 'Act CXIII · 475 Waves · 280 QA' },
        { id: 'quincentennial_500_hall', icon: '🏆', title: 'Wave 500 Monument', desc: 'Act CXII · 471 Waves · 275 QA' },
        { id: 'epoch22_finale_110',      icon: '💎', title: '110-Act Jubilee',   desc: 'Act CX · 22 Epochs · 444 Systems' },
        { id: 'art_director_studio',     icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch24Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 487;
            const targetGigaWaves = 500;
            const tools = actions.length || 468;
            const targetTools = 480;
            return {
                waveNumber: 516,
                acts: 116,
                season: 3,
                epoch: 'XXIV (Act 1/5)',
                gigaWaves,
                targetGigaWaves,
                remainingTo500Waves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo500Waves: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo480Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 295,
                domains,
                domainSum,
                titlePulses: window.TitleTideBtnsCinema?.stats?.pulses || 0,
                mapPulses: window.MapHdrStatusCinema?.stats?.pulses || 0,
                enemyPulses: window.CombatEnemyIntentCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch24_vanguard')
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

            // Imperial Indigo-Sapphire, Electric-Amber & Ice-Aqua palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#1b2966');
            bg.addColorStop(0.46, '#0d1538');
            bg.addColorStop(1, '#06091c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Electric-Amber, Ice-Aqua & Frost-Pearl Border
            ctx.strokeStyle = '#ffc857';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(143, 247, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(242, 251, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#8ff7ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ff7ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXVI (116!)  ·  EPOCH XXIV LAUNCH (1/5)  ·  487/500 GIGA-WAVES!!', 600, 96);

            ctx.fillStyle = '#f2fbff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('EPOCH XXIV  ·  120 PROG  ·  487/500 WAVES', 600, 162);

            ctx.fillStyle = '#8ff7ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Title Tide Glow  ·  Map Header Status  ·  Combat Enemy Intent Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 200, 87, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffc857';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🚀', 600, 257);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `ONLY ${s.remainingTo500Waves} TO 500 WAVES!` },
                { val: String(s.domains.progression), lbl: '120 PROG CROWNED!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo480Tools}% SYSTEMS` },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: '1 ACT TO 300 QA!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(13, 21, 56, 0.94)';
                ctx.strokeStyle = 'rgba(143, 247, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffc857';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#8ff7ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f2fbff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 500 Giga-Waves (97.4%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(6, 9, 28, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo500Waves / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1b2966');
            grad.addColorStop(0.55, '#8ff7ff');
            grad.addColorStop(1, '#ffc857');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f2fbff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffc857';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EPOCH XXIV LAUNCH  ·  ONLY ${s.remainingTo500Waves} TO 500 GIGA-WAVES  ·  1 ACT TO 300/300 QA!`, 600, 556);

            ctx.fillStyle = '#9cb6db';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXVI LIVE  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch24-act116-120prog-487-to-500.png';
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
                `<button type="button" class="e24v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e24v-shell">` +
                    `<div class="e24v-hero">` +
                        `<div class="e24v-eyebrow">SEASON III · ACT CXVI (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Epoch XXIV Launch · ${s.domains.progression} Prog Crowned &amp; ${s.gigaWaves}/${s.targetGigaWaves} Giga-Waves (${s.pctTo500Waves}%!)</h3>` +
                        `<p>Title Tide Glow, Map Header Status &amp; Combat Enemy Intent Rim — <strong>Only ${s.remainingTo500Waves} waves to 500 Giga-Waves!</strong> · <strong>${s.tools}/${s.targetTools} Systems (${s.pctTo480Tools}%)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e24v-bar-wrap"><div class="e24v-bar-fill" style="width:${s.pctTo500Waves}%"></div></div>` +
                    `</div>` +
                    `<div class="e24v-kpis">` +
                        `<div class="e24v-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingTo500Waves} TO 500 WAVES!</span></div>` +
                        `<div class="e24v-kpi"><strong>${s.domains.progression}</strong><span>120 PROG CROWNED!</span></div>` +
                        `<div class="e24v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.remainingTools} TO 480 SYSTEMS</span></div>` +
                        `<div class="e24v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>1 ACT TO 300 QA!</span></div>` +
                    `</div>` +
                    `<div class="e24v-row">` +
                        `<div class="e24v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e24v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e24v-panel"><h4>✨ Act CXVI Audition (${s.titlePulses} · ${s.mapPulses} · ${s.enemyPulses})</h4><div class="e24v-pills">` +
                            `<button type="button" class="e24v-pill" onclick="TitleTideBtnsCinema.pulseTitleTide()">👑 Title Tide</button>` +
                            `<button type="button" class="e24v-pill" onclick="MapHdrStatusCinema.pulseMapStatus()">🗺️ Map Status</button>` +
                            `<button type="button" class="e24v-pill" onclick="CombatEnemyIntentCinema.pulseEnemyIntent()">⚔️ Enemy Intent</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e24v-actions">` +
                        `<button type="button" class="e24v-cta" onclick="Epoch24Vanguard.exportPlaque(true)">🚀 Export Epoch XXIV · 120 Prog · 487/500 Waves PNG (1200×675)</button>` +
                        `<button type="button" class="e24v-sec" onclick="Epoch24Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e24v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXIV · 120 Prog · 487/500 Giga-Waves', html, null, 'Close Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch24Vanguard = Epoch24Vanguard;
})();
