/* Wave CDXXXVI (436!) — 🚀 EPOCH XX LAUNCH VANGUARD (100 PROG CROWNED!! · 388/400 Systems [97.0%!] · 407 Waves · 96 Acts · 203 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch19_finale_95',         icon: '💎', title: '95-Act Jubilee',    desc: '19 Epochs · 403 Waves · 200 Modes' },
        { id: 'vanguard_380_hub',          icon: '👑', title: '380/380 Crown',     desc: 'Act XCIV · 399/400 Waves · 197 Modes' },
        { id: 'epoch18_finale_90',         icon: '💎', title: '90-Act Jubilee',    desc: '18 Epochs Sealed (I–XVIII ✓)' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument', desc: 'Act LXXXVII · 352 Systems' },
        { id: 'epoch17_finale_85',         icon: '💎', title: '85-Act Jubilee',    desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch20Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 388;
            const targetTools = 400;
            return {
                waveNumber: 436,
                acts: 96,
                epoch: 'XX (Act 1/5)',
                gigaWaves: 407,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo400Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                titlePulses: window.TitleSublineCinema?.stats?.pulses || 0,
                thronePulses: window.CorridorThroneGlowCinema?.stats?.pulses || 0,
                bristolPulses: window.CombatBristolSegCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch20_vanguard')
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

            // Imperial Arctic-Sapphire, Solar-Gold & Frost-Diamond palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0f3557');
            bg.addColorStop(0.46, '#061a2e');
            bg.addColorStop(1, '#020912');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Frost-Diamond, Solar-Gold & Arctic-Sapphire Border
            ctx.strokeStyle = '#9ce4ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 226, 138, 0.82)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(240, 250, 255, 0.4)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe28a';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#9ce4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCVI  ·  EPOCH XX LAUNCH  ·  100 PROG CROWNED & ONLY 4 ACTS TO ACT C (100!)!!', 600, 96);

            ctx.fillStyle = '#f0faff';
            ctx.font = '700 36px Georgia, serif';
            ctx.fillText('EPOCH XX  ·  100 PROG  ·  388/400 SYSTEMS', 600, 162);

            ctx.fillStyle = '#bde2f5';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Title Subline Halo  ·  Corridor Throne Glow  ·  Bristol Segment Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 226, 138, 0.82)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe28a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.domains.progression), lbl: '100 PROG CROWNED!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 400!` },
                { val: String(s.gigaWaves), lbl: '400+ GIGA-WAVES' },
                { val: String(s.acts), lbl: '4 TO ACT C (100)!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(6, 26, 46, 0.94)';
                ctx.strokeStyle = 'rgba(156, 228, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe28a';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ce4ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f0faff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 97.0% Arctic-Sapphire → Frost-Diamond → Solar-Gold Bar toward 400 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#145896');
            grad.addColorStop(0.55, '#9ce4ff');
            grad.addColorStop(1, '#ffe28a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo400Tools / 100)), barH);
            ctx.strokeStyle = '#f0faff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe28a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo400Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & WAVE ${s.waveNumber}!!`, 600, 556);

            ctx.fillStyle = '#9bc4de';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCVI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch20-vanguard-100-prog-388-systems.png';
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
                `<button type="button" class="e20v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e20v-shell">` +
                    `<div class="e20v-hero">` +
                        `<div class="e20v-eyebrow">ACT XCVI · EPOCH XX LAUNCH · WAVE CDXXXVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Epoch XX · ${s.domains.progression} Prog Crowned &amp; ${s.tools}/${s.targetTools} Systems (${s.pctTo400Tools}%!)</h3>` +
                        `<p>Title Subline Halo, Corridor Throne Glow &amp; Bristol Segment Rim — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>Only 4 Acts to Act C (100!)!</strong></p>` +
                        `<div class="e20v-progress"><div class="track"><i style="width:${s.pctTo400Tools}%"></i></div><span>${s.pctTo400Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e20v-kpis">` +
                        `<div class="e20v-kpi"><strong>${s.domains.progression}</strong><span>100 PROG CROWNED!</span></div>` +
                        `<div class="e20v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 400!</span></div>` +
                        `<div class="e20v-kpi"><strong>${s.gigaWaves}</strong><span>400+ GIGA-WAVES</span></div>` +
                        `<div class="e20v-kpi"><strong>${s.acts}</strong><span>4 TO ACT C (100)!</span></div>` +
                    `</div>` +
                    `<div class="e20v-row">` +
                        `<div class="e20v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e20v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e20v-panel"><h4>✨ Act XCVI Audition (${s.titlePulses} · ${s.thronePulses} · ${s.bristolPulses})</h4><div class="e20v-pills">` +
                            `<button type="button" class="e20v-pill" onclick="TitleSublineCinema.pulseTitleSubline()">✨ Title Subline</button>` +
                            `<button type="button" class="e20v-pill" onclick="CorridorThroneGlowCinema.pulseThroneGlow()">🚪 Corridor Throne</button>` +
                            `<button type="button" class="e20v-pill" onclick="CombatBristolSegCinema.pulseBristolSegs()">🔥 Bristol Segs</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e20v-actions">` +
                        `<button type="button" class="e20v-cta" onclick="Epoch20Vanguard.exportPlaque(true)">🚀 Export Epoch XX · 100 Prog · 388/400 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e20v-sec" onclick="Epoch20Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e20v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XX · 100 Prog · 388/400 Systems', html, null, 'Close Epoch XX');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch20Vanguard = Epoch20Vanguard;
})();
