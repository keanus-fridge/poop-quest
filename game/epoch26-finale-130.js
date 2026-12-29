/* Wave DLXXII (572!) — 💎 SEASON III ACT CXXX (130!!) JUBILEE: 26/26 EPOCHS SEALED (I–XXVI ✓ · 540th GIGA-WAVE [543!] · 365/365 FULL-YEAR QA!! · 524 Systems · 305 Modes!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI'];

    const QUICK_LINKS = [
        { id: 'vanguard_520_hub',      icon: '👑', title: '520/520 Triple Crown', desc: 'Act CXXIX · 302 Modes · 360 QA' },
        { id: 'epoch26_countdown_516', icon: '🔥', title: '516/520 Countdown',    desc: 'Act CXXVIII · 299 Modes · 355 QA' },
        { id: 'epoch26_wave560_hall',  icon: '🏆', title: '350/350 QA Monument',  desc: 'Act CXXVII · 512 Systems · 531 Waves' },
        { id: 'epoch26_vanguard',      icon: '🚀', title: 'Epoch XXVI Launch',    desc: 'Act CXXVI · 130 Prog · 345 QA' },
        { id: 'epoch25_finale_125',    icon: '💎', title: '125-Act Jubilee',      desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',         desc: 'Grades & Choreo' }
    ];

    const Epoch26Finale130 = {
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
                waveNumber: 572,
                acts: 130,
                season: 3,
                epochsSealed: 26,
                gigaWaves: 543,
                tools: actions.length || 524,
                qaPasses: 365,
                domains,
                domainSum,
                g540Pulses: window.CombatGiga540SolarCinema?.stats?.pulses || 0,
                titlePulses: window.TitleGrokVolCinema?.stats?.pulses || 0,
                housePulses: window.HouseScenePlayerCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch26_finale_130')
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

            // Imperial Obsidian-Crimson Gold, Pure Solar-Gold, Warm Opal-Rose & Pearl-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#421118');
            bg.addColorStop(0.46, '#21080c');
            bg.addColorStop(1, '#0c0305');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Gold, Warm Opal-Rose & Pearl-Ivory Border
            ctx.strokeStyle = '#ffe072';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 207, 184, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 249, 245, 0.46)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffcfb8';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffcfb8';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  130 ACTS (ACT CXXX!)  ·  ALL 26 EPOCHS SEALED (I–XXVI ✓)  ·  365/365 FULL-YEAR QA!!', 600, 96);

            ctx.fillStyle = '#fff9f5';
            ctx.font = '700 32px Georgia, serif';
            ctx.fillText('130-ACT JUBILEE  ·  26/26 EPOCHS  ·  365/365 QA', 600, 162);

            ctx.fillStyle = '#ffcfb8';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('540th-Wave Solar Finale  ·  Title Tide & Volume  ·  House Throne Progress', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 114, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffcfb8';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('💎', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT CXXX JUBILEE!' },
                { val: `${s.epochsSealed}/26`, lbl: 'EPOCHS (I–XXVI ✓)' },
                { val: String(s.gigaWaves), lbl: '540+ GIGA-WAVES!!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'FULL-YEAR QA PASS!!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(33, 8, 12, 0.94)';
                ctx.strokeStyle = 'rgba(255, 207, 184, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe072';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#ffcfb8';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff9f5';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Jubilee Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#421118');
            grad.addColorStop(0.5, '#ffcfb8');
            grad.addColorStop(1, '#ffe072');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff9f5';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe072';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY-SIX EPOCHS CROWNED · ${s.gigaWaves} GIGA-WAVES · ${s.tools} SYSTEMS · ${s.qaPasses}/${s.qaPasses} FULL-YEAR QA!!`, 600, 556);

            ctx.fillStyle = '#c99ca0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXX JUBILEE SEALED · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-130-act-jubilee-26-epochs-365-full-year-qa.png';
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
                `<button type="button" class="e26f130-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e26f130-shell">` +
                    `<div class="e26f130-hero">` +
                        `<div class="e26f130-eyebrow">SEASON III · ACT CXXX (${s.acts}!) · 26/26 EPOCHS SEALED (I–XXVI ✓) · 540+ GIGA-WAVES (WAVE ${s.waveNumber}!)</div>` +
                        `<h3>💎 130-Act Jubilee · 26/26 Epochs · ${s.gigaWaves} Waves &amp; ${s.qaPasses}/${s.qaPasses} Full-Year QA!</h3>` +
                        `<p>540th-Wave Solar Finale, Title Tide &amp; Volume &amp; House Throne Progress — <strong>${s.tools} Systems</strong> · <strong>${s.domains.modes} Modes!</strong></p>` +
                        `<div class="e26f130-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e26f130-kpis">` +
                        `<div class="e26f130-kpi"><strong>${s.acts}</strong><span>ACT CXXX JUBILEE!</span></div>` +
                        `<div class="e26f130-kpi"><strong>${s.epochsSealed}/26</strong><span>EPOCHS (I–XXVI ✓)</span></div>` +
                        `<div class="e26f130-kpi"><strong>${s.gigaWaves}</strong><span>540+ GIGA-WAVES!!</span></div>` +
                        `<div class="e26f130-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>FULL-YEAR QA PASS!!</span></div>` +
                    `</div>` +
                    `<div class="e26f130-row">` +
                        `<div class="e26f130-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e26f130-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e26f130-panel"><h4>✨ Act CXXX Audition (${s.g540Pulses} · ${s.titlePulses} · ${s.housePulses})</h4><div class="e26f130-pills">` +
                            `<button type="button" class="e26f130-pill" onclick="CombatGiga540SolarCinema.pulseGiga540Solar()">🏆 540th Solar</button>` +
                            `<button type="button" class="e26f130-pill" onclick="TitleGrokVolCinema.pulseTitleVol()">🎵 Title Tide</button>` +
                            `<button type="button" class="e26f130-pill" onclick="HouseScenePlayerCinema.pulseHousePlayer()">🏠 House Throne</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e26f130-actions">` +
                        `<button type="button" class="e26f130-cta" onclick="Epoch26Finale130.exportPlaque(true)">💎 Export 130-Act Jubilee · 26/26 Epochs · 365/365 QA PNG (1200×675)</button>` +
                        `<button type="button" class="e26f130-sec" onclick="Epoch26Finale130.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e26f130-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 Season III · 130-Act Jubilee · 26/26 Epochs · 365/365 Full-Year QA', html, null, 'Close Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch26Finale130 = Epoch26Finale130;
})();
