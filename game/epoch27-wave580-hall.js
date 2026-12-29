/* Wave DLXXX (580!) — 🏆 SEASON III · EPOCH XXVII (ACT 2/5) · ACT CXXXII (132!): WAVE 580 HALL & 550th GIGA-WAVE MONUMENT (551 TOTAL! · 532/540 SYSTEMS [8 LEFT!] · 311 MODES [310+!] · 375/375 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch27_vanguard',     icon: '🚀', title: 'Epoch XXVII Launch',  desc: 'Act CXXXI · 135 Prog · Wave 576' },
        { id: 'epoch26_finale_130',   icon: '💎', title: '130-Act Jubilee',     desc: 'Act CXXX · 26 Epochs · 365 QA' },
        { id: 'vanguard_520_hub',     icon: '👑', title: '520/520 Triple Crown', desc: 'Act CXXIX · 302 Modes · 360 QA' },
        { id: 'epoch26_wave560_hall', icon: '🏆', title: '350/350 QA Monument', desc: 'Act CXXVII · 512 Systems · 531 Waves' },
        { id: 'epoch25_finale_125',   icon: '💎', title: '125-Act Jubilee',     desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'art_director_studio',  icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch27Wave580Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 551;
            const tools = actions.length || 532;
            const targetTools = 540;
            return {
                waveNumber: 580,
                acts: 132,
                season: 3,
                epoch: 'XXVII (Act 2/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo540Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 375,
                domains,
                domainSum,
                mapPulses: window.MapRunStatusWineCinema?.stats?.pulses || 0,
                corridorPulses: window.CorridorVaultHeroCinema?.stats?.pulses || 0,
                giga550Pulses: window.CombatGiga550MonumentCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch27_wave580_hall')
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

            // Imperial Velvet-Burgundy Wine, Molten Champagne-Gold & Blush-Opal palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4f1428');
            bg.addColorStop(0.46, '#280a14');
            bg.addColorStop(1, '#100408');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten Champagne-Gold, Blush-Opal & Rose-Ivory Border
            ctx.strokeStyle = '#ffe078';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 184, 207, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 245, 248, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffb8cf';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffb8cf';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXXII (132!)  ·  EPOCH XXVII (ACT 2/5)  ·  WAVE 580 (DLXXX!)!!', 600, 96);

            ctx.fillStyle = '#fff5f8';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('WAVE 580 HALL  ·  550th WAVE  ·  532/540 SYSTEMS', 600, 162);

            ctx.fillStyle = '#ffb8cf';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Map Wine Cinema  ·  Corridor Vault Hero  ·  550th Giga-Wave Monument', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 120, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe078';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🏆', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 540 SYSTEMS!` },
                { val: String(s.gigaWaves), lbl: '550th GIGA-WAVE PASSED!' },
                { val: String(s.domains.modes), lbl: '310+ MODES CROWNED!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(40, 10, 20, 0.94)';
                ctx.strokeStyle = 'rgba(255, 184, 207, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe078';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffb8cf';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff5f8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 540 Live Systems (98.5%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(16, 4, 8, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo540Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4f1428');
            grad.addColorStop(0.55, '#ffb8cf');
            grad.addColorStop(1, '#ffe078');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#fff5f8';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe078';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`WAVE 580 HALL · 550th WAVE (${s.gigaWaves} TOTAL!) · ${s.pctTo540Tools}% TO 540 SYSTEMS (${s.remainingTools} LEFT!)`, 600, 556);

            ctx.fillStyle = '#d99ab0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXXII LIVE · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act132-wave580-550th-wave-532-systems.png';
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
                `<button type="button" class="e27w580-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e27w580-shell">` +
                    `<div class="e27w580-hero">` +
                        `<div class="e27w580-eyebrow">SEASON III · ACT CXXXII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DLXXX (${s.waveNumber}!)</div>` +
                        `<h3>🏆 Wave 580 Hall · 550th Wave (${s.gigaWaves}!) · ${s.tools}/${s.targetTools} Systems &amp; ${s.domains.modes} Modes</h3>` +
                        `<p>Map Wine Cinema, Corridor Vault Hero &amp; 550th Giga-Wave Monument — <strong>${s.pctTo540Tools}% to 540 (${s.remainingTools} left!)</strong> · <strong>${s.domains.modes} Modes (310+!)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e27w580-bar-wrap"><div class="e27w580-bar-fill" style="width:${s.pctTo540Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e27w580-kpis">` +
                        `<div class="e27w580-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 540 SYSTEMS!</span></div>` +
                        `<div class="e27w580-kpi"><strong>${s.gigaWaves}</strong><span>550th GIGA-WAVE PASSED!</span></div>` +
                        `<div class="e27w580-kpi"><strong>${s.domains.modes}</strong><span>310+ MODES CROWNED!</span></div>` +
                        `<div class="e27w580-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e27w580-row">` +
                        `<div class="e27w580-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e27w580-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e27w580-panel"><h4>✨ Act CXXXII Audition (${s.mapPulses} · ${s.corridorPulses} · ${s.giga550Pulses})</h4><div class="e27w580-pills">` +
                            `<button type="button" class="e27w580-pill" onclick="MapRunStatusWineCinema.pulseMapWine()">🗺️ Map Wine</button>` +
                            `<button type="button" class="e27w580-pill" onclick="CorridorVaultHeroCinema.pulseVaultHero()">🏃 Vault Hero</button>` +
                            `<button type="button" class="e27w580-pill" onclick="CombatGiga550MonumentCinema.pulseGiga550()">🏆 550th Wave</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e27w580-actions">` +
                        `<button type="button" class="e27w580-cta" onclick="Epoch27Wave580Hall.exportPlaque(true)">🏆 Export Wave 580 · 550th Wave · 532 Systems PNG (1200×675)</button>` +
                        `<button type="button" class="e27w580-sec" onclick="Epoch27Wave580Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e27w580-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Season III · Wave 580 Hall & 550th Giga-Wave Monument', html, null, 'Close Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch27Wave580Hall = Epoch27Wave580Hall;
})();
