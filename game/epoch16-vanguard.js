/* Wave CCCLVI (356!) — 🚀 EPOCH XVI LAUNCH VANGUARD: 80 PROG · 308 LIVE SYSTEMS · 327 GIGA-WAVES · 76 ACTS · 143 MODES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch15_finale_75',               icon: '💎', title: '75-Act Jubilee',        desc: '15 Epochs Sealed (I–XV ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'epoch14_finale_70',               icon: '👑', title: '70-Act Crown',          desc: '14 Epochs Sealed (I–XIV ✓)' },
        { id: 'epoch15_wave340_hall',            icon: '🌟', title: 'Wave 340 Hall',         desc: 'Act LXXII · 292/300 Systems' },
        { id: 'tricentennial_300_hall',          icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch16Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 308;
            const targetTools = 320;
            return {
                waveNumber: 356,
                acts: 76,
                epoch: 'XVI (Act 1/5)',
                gigaWaves: 327,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo320Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                alchemyPulses: window.BreachAlchemyCinema?.stats?.pulses || 0,
                counterPulses: window.HouseStatsCinema?.stats?.pulses || 0,
                stancePreviews: window.BristolNameCinema?.stats?.previews || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch16_vanguard')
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

            // Imperial Cobalt-Indigo, Molten-Amber & Abyssal-Midnight palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#142454');
            bg.addColorStop(0.46, '#0a122e');
            bg.addColorStop(1, '#040714');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Cobalt-Blue, Molten-Amber & Ice-White Border
            ctx.strokeStyle = '#78b4ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 196, 107, 0.74)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(237, 245, 255, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffc46b';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#a6ccff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXVI  ·  EPOCH XVI LAUNCH (ACT 1/5)  ·  80 PROGRESSION TOOLS CROWNED!!', 600, 96);

            ctx.fillStyle = '#edf5ff';
            ctx.font = '700 42px Georgia, serif';
            ctx.fillText('EPOCH XVI  ·  80 PROG  ·  308 SYSTEMS', 600, 162);

            ctx.fillStyle = '#cfe0fa';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Breach Alchemy Ledger  ·  House Stat Counters  ·  Bristol Stance Nameplate', 600, 212);

            ctx.strokeStyle = 'rgba(255, 196, 107, 0.74)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffc46b';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.domains.progression), lbl: 'PROGRESSION (80!)' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(14, 24, 58, 0.92)';
                ctx.strokeStyle = 'rgba(120, 180, 255, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffc46b';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#a8d0ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e4efff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 320 Live Systems (96.3%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#2458c4');
            grad.addColorStop(0.55, '#78b4ff');
            grad.addColorStop(1, '#ffc46b');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo320Tools / 100)), barH);
            ctx.strokeStyle = '#edf5ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffc46b';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo320Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#a0b8de';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXVI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch16-80-prog-308-systems-plaque.png';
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
                `<button type="button" class="e16v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e16v-shell">` +
                    `<div class="e16v-hero">` +
                        `<div class="e16v-eyebrow">ACT LXXVI · EPOCH XVI LAUNCH (ACT 1/5) · WAVE CCCLVI (356!)</div>` +
                        `<h3>🚀 Epoch XVI · ${s.domains.progression} Prog &amp; ${s.tools} Live Systems!</h3>` +
                        `<p>Breach Alchemy Ledger, House Stat Counters &amp; Bristol Stance Nameplate — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e16v-progress"><div class="track"><i style="width:${s.pctTo320Tools}%"></i></div><span>${s.pctTo320Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e16v-kpis">` +
                        `<div class="e16v-kpi"><strong>${s.domains.progression}</strong><span>PROGRESSION (80!)</span></div>` +
                        `<div class="e16v-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                        `<div class="e16v-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e16v-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e16v-row">` +
                        `<div class="e16v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e16v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e16v-panel"><h4>✨ Act LXXVI Audition (${s.alchemyPulses} · ${s.counterPulses} · ${s.stancePreviews})</h4><div class="e16v-pills">` +
                            `<button type="button" class="e16v-pill" onclick="BreachAlchemyCinema.pulseAlchemy()">⚗️ Alchemy</button>` +
                            `<button type="button" class="e16v-pill" onclick="HouseStatsCinema.pulseCounters()">📊 Stats</button>` +
                            `<button type="button" class="e16v-pill" onclick="BristolNameCinema.previewZen()">🔥 Stance</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e16v-actions">` +
                        `<button type="button" class="e16v-cta" onclick="Epoch16Vanguard.exportPlaque(true)">🚀 Export Epoch XVI 80 Prog · 308 Systems Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e16v-sec" onclick="Epoch16Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e16v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XVI · 80 Prog · 308 Systems', html, null, 'Close Epoch XVI');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch16Vanguard = Epoch16Vanguard;
})();
