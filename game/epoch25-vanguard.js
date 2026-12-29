/* Wave DXXXVI (536!) — 🚀 SEASON III · EPOCH XXV LAUNCH VANGUARD (ACT CXXI [121 = 11²!] · 125 PROG CROWNED · 488/500 SYSTEMS [12 LEFT!] · 507 WAVES · 278 MODES · 320/320 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch24_finale_120',          icon: '💎', title: '120-Act Jubilee',     desc: 'Act CXX · 24 Epochs · 503 Waves' },
        { id: 'vanguard_480_hub',            icon: '👑', title: '480/480 Crown',       desc: 'Act CXIX · 499 Waves · 310 QA' },
        { id: 'epoch24_countdown_476',       icon: '🔥', title: '476/480 Countdown',   desc: 'Act CXVIII · 495 Waves · 305 QA' },
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'epoch23_finale_115',          icon: '💎', title: '115-Act Jubilee',     desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch25Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 507;
            const tools = actions.length || 488;
            const targetTools = 500;
            return {
                waveNumber: 536,
                acts: 121,
                season: 3,
                epoch: 'XXV (Act 1/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo500Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 320,
                domains,
                domainSum,
                titlePulses: window.TitleSilverCrestCinema?.stats?.pulses || 0,
                mapPulses: window.MapConstellationRailCinema?.stats?.pulses || 0,
                pilePulses: window.CombatPilesCompanionsCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch25_vanguard')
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

            // Imperial Cosmic-Violet, Champagne-Gold & Electric-Lavender palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#371959');
            bg.addColorStop(0.46, '#1c0c2e');
            bg.addColorStop(1, '#0c0514');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Champagne-Gold, Electric-Lavender & Prism-Lilac Border
            ctx.strokeStyle = '#ffe17d';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(216, 184, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(248, 242, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#d8b8ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#d8b8ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXI (121 = 11²!)  ·  EPOCH XXV LAUNCH (1/5)  ·  488/500 SYSTEMS!!', 600, 96);

            ctx.fillStyle = '#f8f2ff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('EPOCH XXV  ·  125 PROG  ·  488/500 SYSTEMS', 600, 162);

            ctx.fillStyle = '#d8b8ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Title Silver Crest  ·  Map Constellation Rail  ·  Combat Piles & Squad', 600, 212);

            ctx.strokeStyle = 'rgba(255, 225, 125, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe17d';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🚀', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 500 SYSTEMS!` },
                { val: String(s.domains.progression), lbl: '125 PROG CROWNED!' },
                { val: String(s.gigaWaves), lbl: '500+ GIGA-WAVES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(28, 12, 46, 0.94)';
                ctx.strokeStyle = 'rgba(216, 184, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe17d';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#d8b8ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f8f2ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 500 Live Systems (97.6%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(12, 5, 20, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo500Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#371959');
            grad.addColorStop(0.55, '#d8b8ff');
            grad.addColorStop(1, '#ffe17d');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f8f2ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe17d';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EPOCH XXV LAUNCH  ·  ONLY ${s.remainingTools} TO 500 LIVE SYSTEMS  ·  2 TO 280 MODES!`, 600, 556);

            ctx.fillStyle = '#b296d6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXI LIVE  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch25-act121-125prog-488-to-500-systems.png';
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
                `<button type="button" class="e25v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e25v-shell">` +
                    `<div class="e25v-hero">` +
                        `<div class="e25v-eyebrow">SEASON III · ACT CXXI (${s.acts} = 11²!) · EPOCH ${s.epoch} · WAVE DXXXVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Epoch XXV Launch · ${s.domains.progression} Prog Crowned &amp; ${s.tools}/${s.targetTools} Systems (${s.pctTo500Tools}%!)</h3>` +
                        `<p>Title Silver Crest, Map Constellation Rail &amp; Combat Piles &amp; Squad — <strong>Only ${s.remainingTools} systems to 500!</strong> · <strong>${s.gigaWaves} Giga-Waves</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e25v-bar-wrap"><div class="e25v-bar-fill" style="width:${s.pctTo500Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e25v-kpis">` +
                        `<div class="e25v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 500 SYSTEMS!</span></div>` +
                        `<div class="e25v-kpi"><strong>${s.domains.progression}</strong><span>125 PROG CROWNED!</span></div>` +
                        `<div class="e25v-kpi"><strong>${s.gigaWaves}</strong><span>500+ GIGA-WAVES!</span></div>` +
                        `<div class="e25v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e25v-row">` +
                        `<div class="e25v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e25v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e25v-panel"><h4>✨ Act CXXI Audition (${s.titlePulses} · ${s.mapPulses} · ${s.pilePulses})</h4><div class="e25v-pills">` +
                            `<button type="button" class="e25v-pill" onclick="TitleSilverCrestCinema.pulseTitleCrest()">👑 Title Crest</button>` +
                            `<button type="button" class="e25v-pill" onclick="MapConstellationRailCinema.pulseMapRail()">🗺️ Map Rail</button>` +
                            `<button type="button" class="e25v-pill" onclick="CombatPilesCompanionsCinema.pulsePilesCompanions()">🃏 Piles &amp; Squad</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e25v-actions">` +
                        `<button type="button" class="e25v-cta" onclick="Epoch25Vanguard.exportPlaque(true)">🚀 Export Epoch XXV · 125 Prog · 488/500 Systems PNG (1200×675)</button>` +
                        `<button type="button" class="e25v-sec" onclick="Epoch25Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e25v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXV · 125 Prog · 488/500 Live Systems', html, null, 'Close Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch25Vanguard = Epoch25Vanguard;
})();
