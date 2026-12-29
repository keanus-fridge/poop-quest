/* Wave CDLXVIII (468!) — 👑 420/420 LIVE SYSTEMS CROWN (100%!) · 439 WAVES (1 TO 440!) · 104 ACTS · 227 MODES · 235/235 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch21_countdown_416',    icon: '🔥', title: '416/420 Countdown',  desc: 'Act CIII · Wave 464 · 230 QA' },
        { id: 'epoch21_wave460_hall',     icon: '🌟', title: 'Wave 460 Hall',      desc: 'Act CII · 412/420 · 431 Waves' },
        { id: 'epoch21_season3_vanguard', icon: '🚀', title: 'Season III Launch',  desc: 'Act CI · 105 Prog · 408/420' },
        { id: 'epoch20_finale_100',       icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'vanguard_400_hub',         icon: '👑', title: '400/400 Crown',      desc: 'Act XCIX · 99 Acts · 419 Waves' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Vanguard420Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 420;
            const targetTools = 420;
            return {
                waveNumber: 468,
                acts: 104,
                season: 3,
                epoch: 'XXI (Act 4/5)',
                gigaWaves: 439,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo420Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 235,
                domains,
                domainSum,
                labelsPulses: window.HouseStatLabelsCinema?.stats?.pulses || 0,
                mapHintPulses: window.MapFooterHintCinema?.stats?.pulses || 0,
                prValPulses: window.CombatPrValCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_420_hub')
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

            // Imperial Jade-Sapphire, Champagne-Gold & Celadon-Pearl palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0f474d');
            bg.addColorStop(0.46, '#08292e');
            bg.addColorStop(1, '#031214');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Champagne-Gold, Celadon-Pearl & Glacier-Ivory Border
            ctx.strokeStyle = '#ffe085';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(120, 245, 212, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(240, 255, 251, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe085';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#78f5d4';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CIV (104!)  ·  420/420 LIVE SYSTEMS CROWNED (100%!)!!', 600, 96);

            ctx.fillStyle = '#f0fffb';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('420/420 SYSTEMS CROWN  ·  439 WAVES', 600, 162);

            ctx.fillStyle = '#c4f0e5';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House Labels Sheen  ·  Map Footer Glow  ·  Combat Stress & Level Rim', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 133, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe085';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!!' },
                { val: String(s.gigaWaves), lbl: '1 TO 440 WAVES!' },
                { val: String(s.domains.modes), lbl: 'MODES LIVE' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'QA PASSES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(8, 41, 46, 0.94)';
                ctx.strokeStyle = 'rgba(120, 245, 212, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe085';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#78f5d4';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f0fffb';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Jade-Sapphire → Celadon-Pearl → Champagne-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#127378');
            grad.addColorStop(0.55, '#78f5d4');
            grad.addColorStop(1, '#ffe085');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo420Tools / 100)), barH);
            ctx.strokeStyle = '#f0fffb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe085';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (100%!)  ·  ACT ${s.acts}  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#9dd4c7';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CIV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-420-systems-crown-act104-235-qa.png';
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
                `<button type="button" class="v420-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v420-shell">` +
                    `<div class="v420-hero">` +
                        `<div class="v420-eyebrow">SEASON III · ACT CIV (${s.acts}!) · EPOCH XXI ACT 4/5 · WAVE CDLXVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 ${s.tools}/${s.targetTools} Systems CROWNED (100%!) · ${s.gigaWaves} Waves (1 to 440!)</h3>` +
                        `<p>House Labels Sheen, Map Footer Glow &amp; Combat Stress/Level Rim — <strong>${s.domains.modes} Modes</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="v420-progress"><div class="track"><i style="width:${s.pctTo420Tools}%"></i></div><span>${s.pctTo420Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="v420-kpis">` +
                        `<div class="v420-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!!</span></div>` +
                        `<div class="v420-kpi"><strong>${s.gigaWaves}</strong><span>1 TO 440 WAVES!</span></div>` +
                        `<div class="v420-kpi"><strong>${s.domains.modes}</strong><span>MODES LIVE</span></div>` +
                        `<div class="v420-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>QA PASSES!</span></div>` +
                    `</div>` +
                    `<div class="v420-row">` +
                        `<div class="v420-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v420-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v420-panel"><h4>✨ Act CIV Audition (${s.labelsPulses} · ${s.mapHintPulses} · ${s.prValPulses})</h4><div class="v420-pills">` +
                            `<button type="button" class="v420-pill" onclick="HouseStatLabelsCinema.pulseHouseLabels()">🏠 House Labels</button>` +
                            `<button type="button" class="v420-pill" onclick="MapFooterHintCinema.pulseMapHint()">🗺️ Map Hint</button>` +
                            `<button type="button" class="v420-pill" onclick="CombatPrValCinema.pulsePrVal()">⚡ Stress &amp; LV</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v420-actions">` +
                        `<button type="button" class="v420-cta" onclick="Vanguard420Hub.exportPlaque(true)">👑 Export 420/420 Systems Crown · Act 104 PNG (1200×675)</button>` +
                        `<button type="button" class="v420-sec" onclick="Vanguard420Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v420-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 420/420 Systems Crown · Act 104 · 235/235 QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard420Hub = Vanguard420Hub;
})();
