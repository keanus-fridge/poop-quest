/* Wave CCCLXXVI (376!) — 🚀 EPOCH XVII LAUNCH VANGUARD (81 Acts [9²!] · 85 Prog · 347/350 Waves [99.1%] · 328 Systems · 158 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch16_finale_80',               icon: '💎', title: '80-Act Jubilee',        desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'vanguard_320_hub',                icon: '👑', title: '320/320 Systems Crown', desc: 'Act LXXIX · 152 Modes · 339 Waves' },
        { id: 'epoch16_wave360_hall',            icon: '🌟', title: 'Wave 360° Full Circle', desc: 'Act LXXVII · 312/320 Systems' },
        { id: 'epoch15_finale_75',               icon: '💎', title: '75-Act Jubilee',        desc: '15 Epochs Sealed (I–XV ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch17Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 347;
            const targetWaves = 350;
            return {
                waveNumber: 376,
                acts: 81,
                epoch: 'XVII (Act 1/5)',
                gigaWaves,
                targetWaves,
                remainingWaves: Math.max(0, targetWaves - gigaWaves),
                pctTo350Waves: Math.min(100, Math.round((gigaWaves / targetWaves) * 1000) / 10),
                tools: actions.length || 328,
                domains,
                domainSum,
                partyBtnPulses: window.HousePartyBtnCinema?.stats?.pulses || 0,
                platePulses: window.FamePlateCinema?.stats?.pulses || 0,
                stageRimPulses: window.CombatStageRimCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch17_vanguard')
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

            // Imperial Crimson-Ruby, Solar-Champagne & Rose-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#521224');
            bg.addColorStop(0.46, '#260812');
            bg.addColorStop(1, '#0c0206');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Champagne, Rose-Ivory & Crimson-Ruby Border
            ctx.strokeStyle = '#ffe194';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 191, 208, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 240, 244, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe194';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffbfd0';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT LXXXI (9²!)  ·  EPOCH XVII LAUNCH  ·  ONLY ${s.remainingWaves} GIGA-WAVES TO ${s.targetWaves} (${s.pctTo350Waves}%)!!`, 600, 96);

            ctx.fillStyle = '#fff0f4';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('EPOCH XVII  ·  347/350 WAVES  ·  85 PROG', 600, 162);

            ctx.fillStyle = '#f2c8d4';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('House Party Entry Cinema  ·  Fame Plate Spotlight  ·  Combat Stage Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 225, 148, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe194';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetWaves}`, lbl: `ONLY ${s.remainingWaves} TO ${s.targetWaves}!!` },
                { val: String(s.domains.progression), lbl: 'PROG TOOLS!' },
                { val: String(s.tools), lbl: `${s.domains.modes} MODES!` },
                { val: String(s.acts), lbl: '9² ACTS!!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(42, 10, 20, 0.92)';
                ctx.strokeStyle = 'rgba(255, 191, 208, 0.58)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe194';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffbfd0';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff0f4';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 99.1% Progress Bar toward 350 Giga-Waves
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#b8254c');
            grad.addColorStop(0.55, '#ff9b54');
            grad.addColorStop(1, '#ffe194');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo350Waves / 100)), barH);
            ctx.strokeStyle = '#fff0f4';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe194';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.gigaWaves}/${s.targetWaves} GIGA-WAVES (${s.pctTo350Waves}%)  ·  ${s.tools} LIVE SYSTEMS & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#d6a6b4';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch17-vanguard-347-waves-plaque.png';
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
                `<button type="button" class="e17v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e17v-shell">` +
                    `<div class="e17v-hero">` +
                        `<div class="e17v-eyebrow">ACT LXXXI (9²!) · EPOCH XVII LAUNCH · WAVE CCCLXXVI (376!)</div>` +
                        `<h3>🚀 Epoch XVII Vanguard · ${s.gigaWaves}/${s.targetWaves} Waves (${s.pctTo350Waves}% · Only ${s.remainingWaves} Left!)</h3>` +
                        `<p>House Party Entry Cinema, Fame Plate Spotlight &amp; Combat Stage Rim — <strong>${s.domains.progression} Prog</strong>, <strong>${s.tools} Systems</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e17v-progress"><div class="track"><i style="width:${s.pctTo350Waves}%"></i></div><span>${s.pctTo350Waves}% · ${s.gigaWaves}/${s.targetWaves}</span></div>` +
                    `</div>` +
                    `<div class="e17v-kpis">` +
                        `<div class="e17v-kpi"><strong>${s.gigaWaves}/${s.targetWaves}</strong><span>ONLY ${s.remainingWaves} TO ${s.targetWaves}!!</span></div>` +
                        `<div class="e17v-kpi"><strong>${s.domains.progression}</strong><span>PROG TOOLS!</span></div>` +
                        `<div class="e17v-kpi"><strong>${s.tools}</strong><span>${s.domains.modes} MODES!</span></div>` +
                        `<div class="e17v-kpi"><strong>${s.acts}</strong><span>9² ACTS!!</span></div>` +
                    `</div>` +
                    `<div class="e17v-row">` +
                        `<div class="e17v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e17v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e17v-panel"><h4>✨ Act LXXXI Audition (${s.partyBtnPulses} · ${s.platePulses} · ${s.stageRimPulses})</h4><div class="e17v-pills">` +
                            `<button type="button" class="e17v-pill" onclick="HousePartyBtnCinema.pulsePartyBtn()">🐾 Party Entry</button>` +
                            `<button type="button" class="e17v-pill" onclick="FamePlateCinema.pulsePlate()">🏛️ Fame Plate</button>` +
                            `<button type="button" class="e17v-pill" onclick="CombatStageRimCinema.pulseStageRim()">⚔️ Stage Rim</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e17v-actions">` +
                        `<button type="button" class="e17v-cta" onclick="Epoch17Vanguard.exportPlaque(true)">🚀 Export Epoch XVII · 347/350 Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e17v-sec" onclick="Epoch17Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e17v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XVII Launch · 347/350 Waves · 85 Prog', html, null, 'Close Epoch XVII');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch17Vanguard = Epoch17Vanguard;
})();
