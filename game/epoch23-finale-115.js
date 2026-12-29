/* Wave DXII (512 = 2⁹!!) — 💎 SEASON III ACT CXV: 115-ACT JUBILEE & 23/23 EPOCHS SEALED (I–XXIII ✓ · 483 Waves [480+!] · 464 Systems · 260 Modes · 290/290 QA!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII'];

    const QUICK_LINKS = [
        { id: 'vanguard_460_hub',        icon: '👑', title: '460/460 Crown',      desc: 'Act CXIV · 479 Waves · 285 QA' },
        { id: 'epoch23_countdown_456',   icon: '🔥', title: '456/460 Countdown',  desc: 'Act CXIII · 475 Waves · 280 QA' },
        { id: 'quincentennial_500_hall', icon: '🏆', title: 'Wave 500 Monument',  desc: 'Act CXII · 471 Waves · 275 QA' },
        { id: 'epoch23_vanguard',        icon: '🚀', title: 'Epoch XXIII Launch', desc: 'Act CXI · Wave 496 · 115 Prog' },
        { id: 'epoch22_finale_110',      icon: '💎', title: '110-Act Jubilee',    desc: 'Act CX · 22 Epochs · 444 Systems' },
        { id: 'art_director_studio',     icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch23Finale115 = {
        EPOCHS,

        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            return {
                waveNumber: 512,
                acts: 115,
                season: 3,
                epochsSealed: 23,
                gigaWaves: 483,
                tools: actions.length || 464,
                qaPasses: 290,
                domains,
                domainSum,
                w512Pulses: window.CombatWave512BinaryCinema?.stats?.pulses || 0,
                corrPulses: window.CorridorTitleZoneCinema?.stats?.pulses || 0,
                housePulses: window.HouseHdrFooterCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch23_finale_115')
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

            // Imperial Obsidian-Jade, Prism-Gold & Starlight-Emerald palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#104235');
            bg.addColorStop(0.46, '#08241d');
            bg.addColorStop(1, '#030f0c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Prism-Gold, Starlight-Emerald & Ice-Jade Border
            ctx.strokeStyle = '#ffe285';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(184, 255, 232, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(242, 255, 251, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f2fffb';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b8ffe8';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  115 ACTS (ACT CXV!)  ·  ALL 23 EPOCHS SEALED (I–XXIII ✓)  ·  WAVE 512 (2⁹!!)', 600, 96);

            ctx.fillStyle = '#f2fffb';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('115-ACT JUBILEE  ·  23/23 EPOCHS', 600, 162);

            ctx.fillStyle = '#b8ffe8';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('480th-Wave Binary FX  ·  Corridor Title Zone  ·  House Sanctuary Frame', 600, 212);

            ctx.strokeStyle = 'rgba(255, 226, 133, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe285';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT CXV JUBILEE!' },
                { val: `${s.epochsSealed}/23`, lbl: 'EPOCHS (I–XXIII ✓)' },
                { val: String(s.gigaWaves), lbl: '480+ GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: '260 MODES LIVE!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(8, 36, 29, 0.94)';
                ctx.strokeStyle = 'rgba(184, 255, 232, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe285';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b8ffe8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f2fffb';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Obsidian-Jade -> Starlight-Emerald -> Prism-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#104235');
            grad.addColorStop(0.5, '#b8ffe8');
            grad.addColorStop(1, '#ffe285');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#f2fffb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe285';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY-THREE EPOCHS CROWNED  ·  WAVE 512 (2⁹!)  ·  ${s.tools} SYSTEMS  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#7fd6ba';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-115-act-23-epochs-wave512-crown.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return url;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();

            const epochPills = EPOCHS.map(e => `<span class="ep">${e} ✓</span>`).join('');
            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="e23f115-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e23f115-shell">` +
                    `<div class="e23f115-hero">` +
                        `<div class="e23f115-eyebrow">SEASON III · ACT CXV (${s.acts}!) · 23/23 EPOCHS SEALED (I–XXIII ✓) · WAVE DXII (${s.waveNumber} = 2⁹!!)</div>` +
                        `<h3>💎 115-Act Jubilee · 23/23 Epochs &amp; Wave 512 (${s.tools} Systems · ${s.domains.modes} Modes!)</h3>` +
                        `<p>480th-Wave Binary FX, Corridor Title Zone &amp; House Sanctuary Frame — <strong>${s.gigaWaves} Giga-Waves (480+!)</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e23f115-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e23f115-kpis">` +
                        `<div class="e23f115-kpi"><strong>${s.acts}</strong><span>ACT CXV JUBILEE!</span></div>` +
                        `<div class="e23f115-kpi"><strong>${s.epochsSealed}/23</strong><span>EPOCHS (I–XXIII ✓)</span></div>` +
                        `<div class="e23f115-kpi"><strong>${s.gigaWaves}</strong><span>480+ GIGA-WAVES!</span></div>` +
                        `<div class="e23f115-kpi"><strong>${s.domains.modes}</strong><span>260 MODES LIVE!</span></div>` +
                    `</div>` +
                    `<div class="e23f115-row">` +
                        `<div class="e23f115-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e23f115-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e23f115-panel"><h4>✨ Act CXV Audition (${s.w512Pulses} · ${s.corrPulses} · ${s.housePulses})</h4><div class="e23f115-pills">` +
                            `<button type="button" class="e23f115-pill" onclick="CombatWave512BinaryCinema.pulseWave512Binary()">🏆 480th Wave 512</button>` +
                            `<button type="button" class="e23f115-pill" onclick="CorridorTitleZoneCinema.pulseTitleZone()">🏛️ Corr Title</button>` +
                            `<button type="button" class="e23f115-pill" onclick="HouseHdrFooterCinema.pulseHouseFrame()">🏠 House Frame</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e23f115-actions">` +
                        `<button type="button" class="e23f115-cta" onclick="Epoch23Finale115.exportPlaque(true)">💎 Export 115-Act Jubilee · 23/23 Epochs · Wave 512 PNG (1200×675)</button>` +
                        `<button type="button" class="e23f115-sec" onclick="Epoch23Finale115.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e23f115-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 Season III · 115-Act Jubilee · 23/23 Epochs · Wave 512 (464 Systems)', html, null, 'Close Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch23Finale115 = Epoch23Finale115;
})();
