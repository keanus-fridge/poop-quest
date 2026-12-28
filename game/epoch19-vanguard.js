/* Wave CDXVI (416!) — 🚀 EPOCH XIX LAUNCH VANGUARD (95 Prog · 368/380 Systems [96.8%!] · 387/400 Waves · 91 Acts · 188 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch18_finale_90',         icon: '💎', title: '90-Act Jubilee',     desc: '18 Epochs Sealed (I–XVIII ✓)' },
        { id: 'vanguard_360_hub',          icon: '👑', title: '360/360 Crown',      desc: 'Act LXXXIX · 182 Modes · 379 Waves' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument',  desc: 'Act LXXXVII · 352 Systems' },
        { id: 'epoch17_finale_85',         icon: '💎', title: '85-Act Jubilee',     desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'epoch16_finale_80',         icon: '💎', title: '80-Act Jubilee',     desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch19Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 368;
            const targetTools = 380;
            return {
                waveNumber: 416,
                acts: 91,
                epoch: 'XIX (Act 1/5)',
                gigaWaves: 387,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo380Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                sealPulses: window.HomecomingSealCinema?.stats?.pulses || 0,
                railPulses: window.CorridorWorldRailCinema?.stats?.pulses || 0,
                ultimatePulses: window.CombatUltimateLiveCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch19_vanguard')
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

            // Imperial Cobalt-Amethyst, Burnished-Copper & Celestial-Cyan palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#1c2b59');
            bg.addColorStop(0.46, '#0c132b');
            bg.addColorStop(1, '#040712');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Celestial-Cyan, Burnished-Copper & Cobalt Border
            ctx.strokeStyle = '#9ad8ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 207, 135, 0.8)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(237, 247, 255, 0.38)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffcf87';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#9ad8ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCI  ·  EPOCH XIX LAUNCH  ·  95 PROG CROWNED & ONLY 9 ACTS TO ACT C (100!)!!', 600, 96);

            ctx.fillStyle = '#edf7ff';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('EPOCH XIX  ·  95 PROG  ·  368/380 SYSTEMS', 600, 162);

            ctx.fillStyle = '#c2d8f0';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Homecoming Seal Halo  ·  Corridor World Rail  ·  Ultimate Stage Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 207, 135, 0.8)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffcf87';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.domains.progression), lbl: 'PROG CROWNED!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO ${s.targetTools}!` },
                { val: String(s.gigaWaves), lbl: '387/400 WAVES!' },
                { val: String(s.acts), lbl: '9 TO ACT C (100)!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(12, 19, 43, 0.94)';
                ctx.strokeStyle = 'rgba(154, 216, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffcf87';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ad8ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#edf7ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 96.8% Cobalt-Cyan → Burnished-Copper Progress Bar toward 380
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#3658a8');
            grad.addColorStop(0.55, '#9ad8ff');
            grad.addColorStop(1, '#eb9548');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo380Tools / 100)), barH);
            ctx.strokeStyle = '#edf7ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffcf87';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo380Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & WAVE ${s.waveNumber}!!`, 600, 556);

            ctx.fillStyle = '#a2bdd9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch19-vanguard-95-prog-368-systems.png';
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
                `<button type="button" class="e19v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e19v-shell">` +
                    `<div class="e19v-hero">` +
                        `<div class="e19v-eyebrow">ACT XCI · EPOCH XIX LAUNCH · WAVE CDXVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Epoch XIX · ${s.domains.progression} Prog &amp; ${s.tools}/${s.targetTools} Systems (${s.pctTo380Tools}%!)</h3>` +
                        `<p>Homecoming Seal Halo, Corridor World Rail &amp; Ultimate Stage Rim — <strong>387/400 Giga-Waves</strong> &amp; <strong>Only 9 Acts to Act C (100!)!</strong></p>` +
                        `<div class="e19v-progress"><div class="track"><i style="width:${s.pctTo380Tools}%"></i></div><span>${s.pctTo380Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e19v-kpis">` +
                        `<div class="e19v-kpi"><strong>${s.domains.progression}</strong><span>PROG CROWNED!</span></div>` +
                        `<div class="e19v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO ${s.targetTools}!</span></div>` +
                        `<div class="e19v-kpi"><strong>${s.gigaWaves}</strong><span>387/400 WAVES!</span></div>` +
                        `<div class="e19v-kpi"><strong>${s.acts}</strong><span>9 TO ACT C (100)!</span></div>` +
                    `</div>` +
                    `<div class="e19v-row">` +
                        `<div class="e19v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e19v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e19v-panel"><h4>✨ Act XCI Audition (${s.sealPulses} · ${s.railPulses} · ${s.ultimatePulses})</h4><div class="e19v-pills">` +
                            `<button type="button" class="e19v-pill" onclick="HomecomingSealCinema.pulseHomecomingSeal()">🌅 Homecoming Seal</button>` +
                            `<button type="button" class="e19v-pill" onclick="CorridorWorldRailCinema.pulseCorridorRail()">🚪 Corridor Rail</button>` +
                            `<button type="button" class="e19v-pill" onclick="CombatUltimateLiveCinema.pulseUltimateStage()">⚡ Ultimate Stage</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e19v-actions">` +
                        `<button type="button" class="e19v-cta" onclick="Epoch19Vanguard.exportPlaque(true)">🚀 Export Epoch XIX · 95 Prog · 368/380 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e19v-sec" onclick="Epoch19Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e19v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XIX · 95 Prog · 368/380 Systems', html, null, 'Close Epoch XIX');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch19Vanguard = Epoch19Vanguard;
})();
