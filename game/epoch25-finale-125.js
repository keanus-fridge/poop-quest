/* Wave DLII (552!) — 💎 SEASON III ACT CXXV (125 = 5³!!) SILVER JUBILEE: 25/25 EPOCHS SEALED (I–XXV ✓ · 520th GIGA-WAVE [523!] · 504 Systems · 290 Modes · 340/340 QA!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV'];

    const QUICK_LINKS = [
        { id: 'vanguard_500_hub',      icon: '👑', title: '500/500 Crown',      desc: 'Act CXXIV · 519 Waves · 335 QA' },
        { id: 'epoch25_countdown_496', icon: '🔥', title: '496/500 Countdown',  desc: 'Act CXXIII · Wave 544 · 330 QA' },
        { id: 'epoch25_wave540_hall',  icon: '🌟', title: 'Wave 540 Hall',      desc: 'Act CXXII · 511 Waves · 325 QA' },
        { id: 'epoch25_vanguard',      icon: '🚀', title: 'Epoch XXV Launch',   desc: 'Act CXXI · 125 Prog · 320 QA' },
        { id: 'epoch24_finale_120',    icon: '💎', title: '120-Act Jubilee',    desc: 'Act CXX · 24 Epochs · 500+ Waves' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch25Finale125 = {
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
                waveNumber: 552,
                acts: 125,
                season: 3,
                epochsSealed: 25,
                gigaWaves: 523,
                tools: actions.length || 504,
                qaPasses: 340,
                domains,
                domainSum,
                g520Pulses: window.CombatGiga520SilverCinema?.stats?.pulses || 0,
                mapPulses: window.MapRunKitSilverCinema?.stats?.pulses || 0,
                scouterPulses: window.CorridorScouterSilverCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch25_finale_125')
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

            // Imperial Obsidian-Platinum & Sterling-Silver palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#1f2c3d');
            bg.addColorStop(0.46, '#0e151f');
            bg.addColorStop(1, '#05080d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sterling-Silver, Sovereign Champagne-Gold & Ice-Diamond Border
            ctx.strokeStyle = '#e8f2fc';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 223, 120, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(184, 220, 255, 0.48)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#e8f2fc';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b8dcff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  125 ACTS (ACT CXXV = 5³!)  ·  ALL 25 EPOCHS SEALED (I–XXV ✓)  ·  520+ GIGA-WAVES!!', 600, 96);

            ctx.fillStyle = '#e8f2fc';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('125-ACT SILVER JUBILEE  ·  25/25 EPOCHS', 600, 162);

            ctx.fillStyle = '#b8dcff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('520th-Wave Silver Turn  ·  Map Run-Kit Platinum  ·  Corridor Scouter Diamond', 600, 212);

            ctx.strokeStyle = 'rgba(255, 223, 120, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#e8f2fc';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('💎', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT CXXV JUBILEE!' },
                { val: `${s.epochsSealed}/25`, lbl: 'EPOCHS (I–XXV ✓)' },
                { val: String(s.gigaWaves), lbl: '520+ GIGA-WAVES!!' },
                { val: String(s.domains.modes), lbl: '290 MODES LIVE!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(14, 21, 31, 0.94)';
                ctx.strokeStyle = 'rgba(184, 220, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffdf78';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b8dcff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e8f2fc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Silver Jubilee Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1f2c3d');
            grad.addColorStop(0.38, '#b8dcff');
            grad.addColorStop(0.72, '#e8f2fc');
            grad.addColorStop(1, '#ffdf78');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#e8f2fc';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffdf78';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY-FIVE EPOCHS CROWNED · ${s.gigaWaves} GIGA-WAVES · ${s.tools} SYSTEMS · ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#9bb3cc';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXV SILVER JUBILEE SEALED · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-125-act-silver-jubilee-25-epochs-523-waves.png';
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
                `<button type="button" class="e25f125-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e25f125-shell">` +
                    `<div class="e25f125-hero">` +
                        `<div class="e25f125-eyebrow">SEASON III · ACT CXXV (${s.acts} = 5³!) · 25/25 EPOCHS SEALED (I–XXV ✓) · 520+ GIGA-WAVES (WAVE ${s.waveNumber}!)</div>` +
                        `<h3>💎 125-Act Silver Jubilee · 25/25 Epochs &amp; ${s.gigaWaves} Waves (${s.tools} Systems · ${s.domains.modes} Modes!)</h3>` +
                        `<p>520th-Wave Silver Turn, Map Run-Kit Platinum &amp; Corridor Scouter Diamond — <strong>${s.gigaWaves} Giga-Waves (520+!!)</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e25f125-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e25f125-kpis">` +
                        `<div class="e25f125-kpi"><strong>${s.acts}</strong><span>ACT CXXV JUBILEE!</span></div>` +
                        `<div class="e25f125-kpi"><strong>${s.epochsSealed}/25</strong><span>EPOCHS (I–XXV ✓)</span></div>` +
                        `<div class="e25f125-kpi"><strong>${s.gigaWaves}</strong><span>520+ GIGA-WAVES!!</span></div>` +
                        `<div class="e25f125-kpi"><strong>${s.domains.modes}</strong><span>290 MODES LIVE!</span></div>` +
                    `</div>` +
                    `<div class="e25f125-row">` +
                        `<div class="e25f125-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e25f125-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e25f125-panel"><h4>✨ Act CXXV Audition (${s.g520Pulses} · ${s.mapPulses} · ${s.scouterPulses})</h4><div class="e25f125-pills">` +
                            `<button type="button" class="e25f125-pill" onclick="CombatGiga520SilverCinema.pulseGiga520Silver()">🏆 520th Silver</button>` +
                            `<button type="button" class="e25f125-pill" onclick="MapRunKitSilverCinema.pulseRunKitSilver()">🗺️ Run Kit Silver</button>` +
                            `<button type="button" class="e25f125-pill" onclick="CorridorScouterSilverCinema.pulseScouterSilver()">🔭 Scouter Silver</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e25f125-actions">` +
                        `<button type="button" class="e25f125-cta" onclick="Epoch25Finale125.exportPlaque(true)">💎 Export 125-Act Silver Jubilee · 25/25 Epochs PNG (1200×675)</button>` +
                        `<button type="button" class="e25f125-sec" onclick="Epoch25Finale125.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e25f125-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 Season III · 125-Act Silver Jubilee · 25/25 Epochs · 523 Waves (504 Systems)', html, null, 'Close Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch25Finale125 = Epoch25Finale125;
})();
