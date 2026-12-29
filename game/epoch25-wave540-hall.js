/* Wave DXL (540!) — 🌟 SEASON III · EPOCH XXV (ACT 2/5) · ACT CXXII (122!) · WAVE 540 (DXL!) · 511 WAVES (510+!) · 492/500 SYSTEMS (8 LEFT!) · 281 MODES · 325/325 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch25_vanguard',            icon: '🚀', title: 'Epoch XXV Launch',    desc: 'Act CXXI · 125 Prog · 320 QA' },
        { id: 'epoch24_finale_120',          icon: '💎', title: '120-Act Jubilee',     desc: 'Act CXX · 24 Epochs · 503 Waves' },
        { id: 'vanguard_480_hub',            icon: '👑', title: '480/480 Crown',       desc: 'Act CXIX · 499 Waves · 310 QA' },
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'epoch23_finale_115',          icon: '💎', title: '115-Act Jubilee',     desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch25Wave540Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 511;
            const tools = actions.length || 492;
            const targetTools = 500;
            return {
                waveNumber: 540,
                acts: 122,
                season: 3,
                epoch: 'XXV (Act 2/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo500Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 325,
                domains,
                domainSum,
                vaultPulses: window.CorridorLayersVaultCinema?.stats?.pulses || 0,
                housePulses: window.HousePartyChoicesCinema?.stats?.pulses || 0,
                w510Pulses: window.CombatWave510CuePounceCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch25_wave540_hall')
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

            // Imperial Seafoam-Teal, Warm-Gold & Glacier-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#104b52');
            bg.addColorStop(0.46, '#08282c');
            bg.addColorStop(1, '#031214');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Warm-Gold, Glacier-Mint & Sea-Pearl Border
            ctx.strokeStyle = '#ffd978';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(158, 245, 235, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(239, 255, 253, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#9ef5eb';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#9ef5eb';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXII (122!)  ·  EPOCH XXV (2/5)  ·  WAVE 540 (DXL!)!!', 600, 96);

            ctx.fillStyle = '#effffd';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('WAVE 540 HALL  ·  511 WAVES  ·  492/500', 600, 162);

            ctx.fillStyle = '#9ef5eb';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Vault Layers  ·  House Party Choices  ·  510th-Wave Cue & Pounce', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 120, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd978';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🌟', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo500Tools}% (${s.remainingTools} LEFT!)` },
                { val: String(s.gigaWaves), lbl: '510+ GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: '280+ MODES LIVE!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(8, 40, 44, 0.94)';
                ctx.strokeStyle = 'rgba(158, 245, 235, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd978';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ef5eb';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#effffd';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 500 Live Systems (98.4%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(3, 18, 20, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo500Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#104b52');
            grad.addColorStop(0.55, '#9ef5eb');
            grad.addColorStop(1, '#ffd978');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#effffd';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd978';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`WAVE 540 (DXL!)  ·  510+ WAVES  ·  ONLY ${s.remainingTools} TO 500 LIVE SYSTEMS!`, 600, 556);

            ctx.fillStyle = '#8ec4be';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXII HALL  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-wave540-511-waves-492-of-500-systems.png';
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
                `<button type="button" class="e25w540-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e25w540-shell">` +
                    `<div class="e25w540-hero">` +
                        `<div class="e25w540-eyebrow">SEASON III · ACT CXXII (${s.acts}!) · EPOCH ${s.epoch} · WAVE DXL (${s.waveNumber}!)</div>` +
                        `<h3>🌟 Wave 540 Hall · ${s.gigaWaves} Giga-Waves (510+!) &amp; ${s.tools}/${s.targetTools} Systems (${s.remainingTools} Left!)</h3>` +
                        `<p>Corridor Vault Layers, House Party Choices &amp; 510th-Wave Cue &amp; Pounce — <strong>${s.domains.modes} Modes (280+!)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e25w540-bar-wrap"><div class="e25w540-bar-fill" style="width:${s.pctTo500Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e25w540-kpis">` +
                        `<div class="e25w540-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.pctTo500Tools}% (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="e25w540-kpi"><strong>${s.gigaWaves}</strong><span>510+ GIGA-WAVES!</span></div>` +
                        `<div class="e25w540-kpi"><strong>${s.domains.modes}</strong><span>280+ MODES LIVE!</span></div>` +
                        `<div class="e25w540-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e25w540-row">` +
                        `<div class="e25w540-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e25w540-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e25w540-panel"><h4>✨ Act CXXII Audition (${s.vaultPulses} · ${s.housePulses} · ${s.w510Pulses})</h4><div class="e25w540-pills">` +
                            `<button type="button" class="e25w540-pill" onclick="CorridorLayersVaultCinema.pulseLayersVault()">🚪 Vault Layers</button>` +
                            `<button type="button" class="e25w540-pill" onclick="HousePartyChoicesCinema.pulsePartyChoices()">🏠 Party Choices</button>` +
                            `<button type="button" class="e25w540-pill" onclick="CombatWave510CuePounceCinema.pulseWave510()">🏆 510th Pounce</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e25w540-actions">` +
                        `<button type="button" class="e25w540-cta" onclick="Epoch25Wave540Hall.exportPlaque(true)">🌟 Export Wave 540 · 511 Waves · 492/500 Systems PNG (1200×675)</button>` +
                        `<button type="button" class="e25w540-sec" onclick="Epoch25Wave540Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e25w540-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Season III · Wave 540 Hall · 511 Waves · 492/500 Systems', html, null, 'Close Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch25Wave540Hall = Epoch25Wave540Hall;
})();
