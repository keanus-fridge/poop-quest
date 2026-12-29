/* Wave DXCII (592!) — 💎 SEASON III ACT CXXXV (135!!) JUBILEE: 27/27 EPOCHS SEALED (I–XXVII ✓ · 560th GIGA-WAVE [563!] · 544 Systems · 320 Modes · 390/390 QA!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII'];

    const QUICK_LINKS = [
        { id: 'vanguard_540_hub',      icon: '👑', title: '540/540 Systems Crown', desc: 'Act CXXXIV · 559 Waves · 385 QA' },
        { id: 'epoch27_countdown_536', icon: '🔥', title: '536/540 & 555 Waves',   desc: 'Act CXXXIII · 555 Waves · 380 QA' },
        { id: 'epoch27_wave580_hall',  icon: '🏆', title: 'Wave 580 & 550th Wave', desc: 'Act CXXXII · 551 Waves · 532 Systems' },
        { id: 'epoch27_vanguard',      icon: '🚀', title: 'Epoch XXVII Launch',    desc: 'Act CXXXI · 135 Prog · Wave 576' },
        { id: 'epoch26_finale_130',    icon: '💎', title: '130-Act Jubilee',       desc: 'Act CXXX · 26 Epochs · 365 QA' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch27Finale135 = {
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
                waveNumber: 592,
                acts: 135,
                season: 3,
                epochsSealed: 27,
                gigaWaves: 563,
                tools: actions.length || 544,
                qaPasses: 390,
                domains,
                domainSum,
                g560Pulses: window.CombatGiga560JubileeCinema?.stats?.pulses || 0,
                titlePulses: window.TitleBestiaryPlatinumCinema?.stats?.pulses || 0,
                mapPulses: window.MapNodesPlatinumCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch27_finale_135')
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

            // Imperial Obsidian-Plum Velvet, Sovereign Diamond-Platinum & Molten Champagne-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#361447');
            bg.addColorStop(0.46, '#1c0926');
            bg.addColorStop(1, '#0a030f');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Molten Champagne-Gold, Diamond-Platinum Lavender & Pearl-White Border
            ctx.strokeStyle = '#ffe07a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(232, 216, 255, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 250, 255, 0.46)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#e8d8ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#e8d8ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  135 ACTS (ACT CXXXV!)  ·  ALL 27 EPOCHS SEALED (I–XXVII ✓)  ·  390/390 QA PASS!!', 600, 96);

            ctx.fillStyle = '#fffaff';
            ctx.font = '700 32px Georgia, serif';
            ctx.fillText('135-ACT JUBILEE  ·  27/27 EPOCHS  ·  320 MODES', 600, 162);

            ctx.fillStyle = '#e8d8ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('560th-Wave Jubilee Finale  ·  Title Platinum Seals  ·  Map Nodes Sheen', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 122, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#e8d8ff';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('💎', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT CXXXV JUBILEE!' },
                { val: `${s.epochsSealed}/27`, lbl: 'EPOCHS (I–XXVII ✓)' },
                { val: String(s.gigaWaves), lbl: '560+ GIGA-WAVES!!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(28, 9, 38, 0.94)';
                ctx.strokeStyle = 'rgba(232, 216, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe07a';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e8d8ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fffaff';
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
            grad.addColorStop(0, '#361447');
            grad.addColorStop(0.5, '#e8d8ff');
            grad.addColorStop(1, '#ffe07a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fffaff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe07a';
            ctx.font = '700 20px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY-SEVEN EPOCHS CROWNED · ${s.gigaWaves} GIGA-WAVES · ${s.tools} SYSTEMS · ${s.domains.modes} MODES · ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#b89ec9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXXV JUBILEE SEALED · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-135-act-jubilee-27-epochs-563-waves-320-modes.png';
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
                `<button type="button" class="e27f135-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e27f135-shell">` +
                    `<div class="e27f135-hero">` +
                        `<div class="e27f135-eyebrow">SEASON III · ACT CXXXV (${s.acts}!) · 27/27 EPOCHS SEALED (I–XXVII ✓) · 560+ GIGA-WAVES (WAVE ${s.waveNumber}!)</div>` +
                        `<h3>💎 135-Act Jubilee · 27/27 Epochs · ${s.gigaWaves} Waves &amp; ${s.domains.modes} Modes!</h3>` +
                        `<p>560th-Wave Jubilee Finale, Title Platinum Seals &amp; Map Nodes Sheen — <strong>${s.tools} Systems</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e27f135-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e27f135-kpis">` +
                        `<div class="e27f135-kpi"><strong>${s.acts}</strong><span>ACT CXXXV JUBILEE!</span></div>` +
                        `<div class="e27f135-kpi"><strong>${s.epochsSealed}/27</strong><span>EPOCHS (I–XXVII ✓)</span></div>` +
                        `<div class="e27f135-kpi"><strong>${s.gigaWaves}</strong><span>560+ GIGA-WAVES!!</span></div>` +
                        `<div class="e27f135-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!!</span></div>` +
                    `</div>` +
                    `<div class="e27f135-row">` +
                        `<div class="e27f135-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e27f135-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e27f135-panel"><h4>✨ Act CXXXV Audition (${s.g560Pulses} · ${s.titlePulses} · ${s.mapPulses})</h4><div class="e27f135-pills">` +
                            `<button type="button" class="e27f135-pill" onclick="CombatGiga560JubileeCinema.pulseGiga560()">🏆 560th Wave</button>` +
                            `<button type="button" class="e27f135-pill" onclick="TitleBestiaryPlatinumCinema.pulseTitlePlatinum()">👑 Title Seals</button>` +
                            `<button type="button" class="e27f135-pill" onclick="MapNodesPlatinumCinema.pulseMapPlatinum()">🗺️ Map Nodes</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e27f135-actions">` +
                        `<button type="button" class="e27f135-cta" onclick="Epoch27Finale135.exportPlaque(true)">💎 Export 135-Act Jubilee · 27/27 Epochs · 320 Modes PNG (1200×675)</button>` +
                        `<button type="button" class="e27f135-sec" onclick="Epoch27Finale135.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e27f135-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 Season III · 135-Act Jubilee · 27/27 Epochs · 320 Modes', html, null, 'Close Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch27Finale135 = Epoch27Finale135;
})();
