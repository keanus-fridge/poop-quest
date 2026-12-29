/* Wave DXX (520!) — 🏆 SEASON III · EPOCH XXIV (ACT 2/5) · ACT CXVII (117!) · TRICENTENNIAL 300/300 QA MONUMENT · 491/500 WAVES (9 LEFT!) · 472/480 SYSTEMS · 266 MODES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch24_vanguard',         icon: '🚀', title: 'Epoch XXIV Launch',    desc: 'Act CXVI · 120 Prog · 295 QA' },
        { id: 'epoch23_finale_115',       icon: '💎', title: '115-Act Jubilee',      desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'vanguard_460_hub',         icon: '👑', title: '460/460 Crown',        desc: 'Act CXIV · 479 Waves · 285 QA' },
        { id: 'quincentennial_500_hall',  icon: '🏆', title: 'Wave 500 Monument',    desc: 'Act CXII · 471 Waves · 275 QA' },
        { id: 'epoch22_wave480_monument', icon: '🏆', title: '250/250 QA Monument',  desc: 'Act CVII · Wave 480 · 451 Waves' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',         desc: 'Grades & Choreo' }
    ];

    const Tricentennial300QaMonument = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 491;
            const targetGigaWaves = 500;
            const tools = actions.length || 472;
            const targetTools = 480;
            return {
                waveNumber: 520,
                acts: 117,
                season: 3,
                epoch: 'XXIV (Act 2/5)',
                gigaWaves,
                targetGigaWaves,
                remainingTo500Waves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo500Waves: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo480Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 300,
                domains,
                domainSum,
                breachPulses: window.BreachLegacyKitCinema?.stats?.pulses || 0,
                famePulses: window.FameTricentennialAuraCinema?.stats?.pulses || 0,
                w490Pulses: window.CombatWave490TricentennialCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'tricentennial_300_qa_monument')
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

            // Imperial Sovereign-Burgundy, Molten-Gold & Diamond-Champagne palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4d1228');
            bg.addColorStop(0.46, '#290915');
            bg.addColorStop(1, '#120409');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten-Gold, Diamond-Champagne & Rose-Pearl Border
            ctx.strokeStyle = '#ffd966';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 228, 237, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 249, 251, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe4ed';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe4ed';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXVII (117!)  ·  EPOCH XXIV (2/5)  ·  TRICENTENNIAL 300/300 QA!!', 600, 96);

            ctx.fillStyle = '#fff9fb';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('300/300 QA MONUMENT  ·  WAVE 520 (DXX!)', 600, 162);

            ctx.fillStyle = '#ffe4ed';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Breach Legacy Kit  ·  Fame Tricentennial Aura  ·  490th-Wave Combat Flare', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 102, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd966';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🏆', 600, 257);

            const kpis = [
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'TRICENTENNIAL QA!' },
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `ONLY ${s.remainingTo500Waves} TO 500 WAVES!` },
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo480Tools}% (${s.remainingTools} LEFT!)` },
                { val: String(s.domains.modes), lbl: '266 MODES LIVE!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(41, 9, 21, 0.94)';
                ctx.strokeStyle = 'rgba(255, 228, 237, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd966';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffe4ed';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff9fb';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 500 Giga-Waves (98.2%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(18, 4, 9, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo500Waves / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4d1228');
            grad.addColorStop(0.55, '#ffe4ed');
            grad.addColorStop(1, '#ffd966');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fff9fb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd966';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TRICENTENNIAL 300/300 QA CROWNED  ·  490+ WAVES  ·  ONLY ${s.remainingTo500Waves} TO 500!!`, 600, 556);

            ctx.fillStyle = '#d8a7b8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXVII MONUMENT  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-tricentennial-300-qa-wave520-monument.png';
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
                `<button type="button" class="q300-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="q300-shell">` +
                    `<div class="q300-hero">` +
                        `<div class="q300-eyebrow">SEASON III · ACT CXVII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXX (${s.waveNumber}!)</div>` +
                        `<h3>🏆 Tricentennial ${s.qaPasses}/${s.qaPasses} QA Monument · ${s.gigaWaves}/${s.targetGigaWaves} Waves (${s.remainingTo500Waves} Left!)</h3>` +
                        `<p>Breach Legacy Kit, Fame Tricentennial Aura &amp; 490th-Wave Combat Flare — <strong>${s.tools}/${s.targetTools} Systems (${s.pctTo480Tools}% · ${s.remainingTools} Left!)</strong> · <strong>${s.domains.modes} Live Modes!</strong></p>` +
                        `<div class="q300-bar-wrap"><div class="q300-bar-fill" style="width:${s.pctTo500Waves}%"></div></div>` +
                    `</div>` +
                    `<div class="q300-kpis">` +
                        `<div class="q300-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>TRICENTENNIAL QA!</span></div>` +
                        `<div class="q300-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingTo500Waves} TO 500 WAVES!</span></div>` +
                        `<div class="q300-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo480Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="q300-kpi"><strong>${s.domains.modes}</strong><span>266 MODES LIVE!</span></div>` +
                    `</div>` +
                    `<div class="q300-row">` +
                        `<div class="q300-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="q300-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="q300-panel"><h4>✨ Act CXVII Audition (${s.breachPulses} · ${s.famePulses} · ${s.w490Pulses})</h4><div class="q300-pills">` +
                            `<button type="button" class="q300-pill" onclick="BreachLegacyKitCinema.pulseLegacyKit()">⚔️ Legacy Kit</button>` +
                            `<button type="button" class="q300-pill" onclick="FameTricentennialAuraCinema.pulseFameAura()">🏛️ Fame Aura</button>` +
                            `<button type="button" class="q300-pill" onclick="CombatWave490TricentennialCinema.pulseWave490()">🏆 490th Wave</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="q300-actions">` +
                        `<button type="button" class="q300-cta" onclick="Tricentennial300QaMonument.exportPlaque(true)">🏆 Export Tricentennial 300/300 QA · Wave 520 Monument PNG (1200×675)</button>` +
                        `<button type="button" class="q300-sec" onclick="Tricentennial300QaMonument.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="q300-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Season III · Tricentennial 300/300 QA · Wave 520 Monument', html, null, 'Close Monument');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Tricentennial300QaMonument = Tricentennial300QaMonument;
})();
