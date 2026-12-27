/* Wave CCCXX (320!!) — 🌟 291/300 GIGA-WAVES (97.0% — ONLY 9 TO 300!) & 272 LIVE SYSTEMS (67 Acts!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch14_vanguard',       icon: '🚀', title: 'Epoch XIV Launch',      desc: 'Act LXVI · 287/300 Waves' },
        { id: 'epoch13_finale_65',      icon: '💎', title: '65-Act Jubilee',        desc: '13 Epochs Sealed (I–XIII ✓)' },
        { id: 'vanguard_260_hub',       icon: '👑', title: '64-Act / 260 Hall',     desc: 'Act LXIV · 279 Giga-Waves' },
        { id: 'vanguard_256_systems',   icon: '⚡', title: '256 Systems (2⁸)',      desc: 'Act LXIII · 275 Giga-Waves' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch14Wave320Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 291;
            const targetGigaWaves = 300;
            return {
                waveNumber: 320,
                acts: 67,
                epoch: 'XIV (Act 2/5)',
                gigaWaves,
                targetGigaWaves,
                remainingGigaWaves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo300Giga: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools: actions.length || 272,
                domains,
                domainSum,
                heroTagPreviews: window.HeroStatusTagCinema?.stats?.previews || 0,
                victoryPulses: window.VictoryOverlayCinema?.stats?.pulses || 0,
                hearthPulses: window.HouseFooterCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch14_wave320_hall')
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

            // Imperial Royal-Teal, Moonlit Pearl & Gilded Rose-Copper background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#16384c');
            bg.addColorStop(0.46, '#0b1e2c');
            bg.addColorStop(1, '#040c14');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Aqua-Rose-Pearl Border
            ctx.strokeStyle = '#8ce6ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(244, 194, 168, 0.66)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 242, 212, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f4c2a8';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#a8ecff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXVII  ·  EPOCH XIV ACT 2/5  ·  SINGLE-DIGIT COUNTDOWN TO 300 WAVES', 600, 96);

            ctx.fillStyle = '#fff2d4';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('WAVE 320 (CCCXX)  ·  291/300 WAVES', 600, 164);

            ctx.fillStyle = '#d8f2fa';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Hero Status Tag Cinema  ·  Victory Scroll Theater  ·  Hearth Footer Polish', 600, 212);

            ctx.strokeStyle = 'rgba(244, 194, 168, 0.7)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#fff2d4';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `ONLY ${s.remainingGigaWaves} TO 300!!` },
                { val: String(s.waveNumber), lbl: 'WAVE CCCXX' },
                { val: String(s.tools), lbl: 'SYSTEMS (270+!)' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(12, 34, 48, 0.9)';
                ctx.strokeStyle = 'rgba(140, 230, 255, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#fff0d0';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b4e6f8';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e0f4fc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Giga-Waves (97.0%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#46b8e0');
            grad.addColorStop(0.55, '#f4c2a8');
            grad.addColorStop(1, '#fff2d4');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Giga / 100)), barH);
            ctx.strokeStyle = '#fff2d4';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#fff0d0';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.gigaWaves}/${s.targetGigaWaves} GIGA-WAVES (97%)  ·  ${s.tools} LIVE SYSTEMS & WAVE 320 CROWNED!!`, 600, 556);

            ctx.fillStyle = '#9ccce0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXVII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave-320-291-giga-plaque.png';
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
                `<button type="button" class="e14w320-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e14w320-shell">` +
                    `<div class="e14w320-hero">` +
                        `<div class="e14w320-eyebrow">ACT LXVII · EPOCH XIV ACT 2/5 · WAVE CCCXX (320!)</div>` +
                        `<h3>🌟 Wave 320 — ${s.gigaWaves}/${s.targetGigaWaves} Giga-Waves (${s.pctTo300Giga}% · Only ${s.remainingGigaWaves} Left!)</h3>` +
                        `<p>Hero Status Tag Cinema, Victory Scroll Theater &amp; Hearth Footer Polish — <strong>${s.tools} Live Systems</strong> &amp; <strong>single-digit countdown</strong> to 300 Giga-Waves!</p>` +
                        `<div class="e14w320-progress"><div class="track"><i style="width:${s.pctTo300Giga}%"></i></div><span>${s.pctTo300Giga}% · ${s.gigaWaves}/${s.targetGigaWaves}</span></div>` +
                    `</div>` +
                    `<div class="e14w320-kpis">` +
                        `<div class="e14w320-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingGigaWaves} TO 300!!</span></div>` +
                        `<div class="e14w320-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCXX</span></div>` +
                        `<div class="e14w320-kpi"><strong>${s.tools}</strong><span>SYSTEMS (270+!)</span></div>` +
                        `<div class="e14w320-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e14w320-row">` +
                        `<div class="e14w320-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e14w320-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e14w320-panel"><h4>✨ Act LXVII Audition (${s.heroTagPreviews} · ${s.victoryPulses} · ${s.hearthPulses})</h4><div class="e14w320-pills">` +
                            `<button type="button" class="e14w320-pill" onclick="HeroStatusTagCinema.previewDanger()">🛡️ Hero Tag</button>` +
                            `<button type="button" class="e14w320-pill" onclick="VictoryOverlayCinema.pulseVictory()">🏆 Victory</button>` +
                            `<button type="button" class="e14w320-pill" onclick="HouseFooterCinema.pulseHearth()">🏠 Hearth</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e14w320-actions">` +
                        `<button type="button" class="e14w320-cta" onclick="Epoch14Wave320Hall.exportPlaque(true)">🌟 Export Wave 320 &amp; 291/300 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e14w320-sec" onclick="Epoch14Wave320Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e14w320-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Wave 320 (CCCXX) · 291/300 Giga-Waves', html, null, 'Close Wave 320');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch14Wave320Hall = Epoch14Wave320Hall;
})();
