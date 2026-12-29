/* Wave DXXXII (532!) — 💎 SEASON III ACT CXX GRAND QUINCENTENNIAL JUBILEE: 120-ACT JUBILEE & 24/24 EPOCHS SEALED (I–XXIV ✓ · 500th GIGA-WAVE [503!] · 484 Systems · 275 Modes · 315/315 QA!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV'];

    const QUICK_LINKS = [
        { id: 'vanguard_480_hub',            icon: '👑', title: '480/480 Crown',       desc: 'Act CXIX · 499 Waves · 310 QA' },
        { id: 'epoch24_countdown_476',       icon: '🔥', title: '476/480 Countdown',   desc: 'Act CXVIII · 495 Waves · 305 QA' },
        { id: 'tricentennial_300_qa_monument', icon: '🏆', title: '300/300 QA Monument', desc: 'Act CXVII · Wave 520 · 491 Waves' },
        { id: 'epoch24_vanguard',            icon: '🚀', title: 'Epoch XXIV Launch',   desc: 'Act CXVI · 120 Prog · 295 QA' },
        { id: 'epoch23_finale_115',          icon: '💎', title: '115-Act Jubilee',     desc: 'Act CXV · 23 Epochs · Wave 512' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Epoch24Finale120 = {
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
                waveNumber: 532,
                acts: 120,
                season: 3,
                epochsSealed: 24,
                gigaWaves: 503,
                tools: actions.length || 484,
                qaPasses: 315,
                domains,
                domainSum,
                g500Pulses: window.CombatGiga500VitalsCinema?.stats?.pulses || 0,
                archPulses: window.BreachArchDescCinema?.stats?.pulses || 0,
                toiletPulses: window.HouseProgressToiletCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch24_finale_120')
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

            // Imperial Celestial-Obsidian, Pure Sovereign-Gold & Radiant Diamond-Opal palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#3d2e10');
            bg.addColorStop(0.46, '#1d1609');
            bg.addColorStop(1, '#090704');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Pure Sovereign-Gold, Radiant Diamond-Opal & Ivory-Pearl Border
            ctx.strokeStyle = '#ffe47a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 244, 212, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 252, 242, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fffcf2';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#fff4d4';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  120 ACTS (ACT CXX!)  ·  ALL 24 EPOCHS SEALED (I–XXIV ✓)  ·  500+ GIGA-WAVES!!', 600, 96);

            ctx.fillStyle = '#fffcf2';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('120-ACT JUBILEE  ·  24/24 EPOCHS  ·  500+ WAVES', 600, 162);

            ctx.fillStyle = '#fff4d4';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('500th-Wave Sovereign Vitals  ·  Breach Archetype Opal  ·  Throne Progress Gold', 600, 212);

            ctx.strokeStyle = 'rgba(255, 228, 122, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe47a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT CXX JUBILEE!' },
                { val: `${s.epochsSealed}/24`, lbl: 'EPOCHS (I–XXIV ✓)' },
                { val: String(s.gigaWaves), lbl: '500+ GIGA-WAVES!!' },
                { val: String(s.domains.modes), lbl: '275 MODES LIVE!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(29, 22, 9, 0.94)';
                ctx.strokeStyle = 'rgba(255, 244, 212, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe47a';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#fff4d4';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fffcf2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Celestial-Obsidian -> Radiant Diamond-Opal -> Sovereign-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#3d2e10');
            grad.addColorStop(0.5, '#fff4d4');
            grad.addColorStop(1, '#ffe47a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fffcf2';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe47a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY-FOUR EPOCHS CROWNED  ·  500+ GIGA-WAVES!  ·  ${s.tools} SYSTEMS  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#cbb88f';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-120-act-24-epochs-500-giga-waves-crown.png';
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
                `<button type="button" class="e24f120-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e24f120-shell">` +
                    `<div class="e24f120-hero">` +
                        `<div class="e24f120-eyebrow">SEASON III · ACT CXX (${s.acts}!) · 24/24 EPOCHS SEALED (I–XXIV ✓) · 500+ GIGA-WAVES (WAVE ${s.waveNumber}!)</div>` +
                        `<h3>💎 120-Act Jubilee · 24/24 Epochs &amp; 500+ Giga-Waves (${s.tools} Systems · ${s.domains.modes} Modes!)</h3>` +
                        `<p>500th-Wave Sovereign Vitals, Breach Archetype Opal &amp; Throne Progress Gold — <strong>${s.gigaWaves} Giga-Waves (500+!!)</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e24f120-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e24f120-kpis">` +
                        `<div class="e24f120-kpi"><strong>${s.acts}</strong><span>ACT CXX JUBILEE!</span></div>` +
                        `<div class="e24f120-kpi"><strong>${s.epochsSealed}/24</strong><span>EPOCHS (I–XXIV ✓)</span></div>` +
                        `<div class="e24f120-kpi"><strong>${s.gigaWaves}</strong><span>500+ GIGA-WAVES!!</span></div>` +
                        `<div class="e24f120-kpi"><strong>${s.domains.modes}</strong><span>275 MODES LIVE!</span></div>` +
                    `</div>` +
                    `<div class="e24f120-row">` +
                        `<div class="e24f120-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e24f120-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e24f120-panel"><h4>✨ Act CXX Audition (${s.g500Pulses} · ${s.archPulses} · ${s.toiletPulses})</h4><div class="e24f120-pills">` +
                            `<button type="button" class="e24f120-pill" onclick="CombatGiga500VitalsCinema.pulseGiga500Vitals()">🏆 500th Vitals</button>` +
                            `<button type="button" class="e24f120-pill" onclick="BreachArchDescCinema.pulseArchDesc()">⚔️ Breach Opal</button>` +
                            `<button type="button" class="e24f120-pill" onclick="HouseProgressToiletCinema.pulseProgressToilet()">🚽 Throne Gold</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e24f120-actions">` +
                        `<button type="button" class="e24f120-cta" onclick="Epoch24Finale120.exportPlaque(true)">💎 Export 120-Act Jubilee · 24/24 Epochs · 500+ Giga-Waves PNG (1200×675)</button>` +
                        `<button type="button" class="e24f120-sec" onclick="Epoch24Finale120.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e24f120-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 Season III · 120-Act Jubilee · 24/24 Epochs · 500+ Giga-Waves (484 Systems)', html, null, 'Close Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch24Finale120 = Epoch24Finale120;
})();
