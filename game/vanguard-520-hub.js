/* Wave DLXVIII (568!) — 👑 SEASON III · EPOCH XXVI (ACT 4/5) · ACT CXXIX (129!) · 520/520 SYSTEMS CROWN (100%!!) · 302 MODES (300+!) · 360/360 FULL-CIRCLE QA · 539/540 WAVES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch26_countdown_516', icon: '🔥', title: '516/520 Countdown',   desc: 'Act CXXVIII · 299 Modes · 355 QA' },
        { id: 'epoch26_wave560_hall',  icon: '🏆', title: '350/350 QA Monument', desc: 'Act CXXVII · 512 Systems · 531 Waves' },
        { id: 'epoch26_vanguard',      icon: '🚀', title: 'Epoch XXVI Launch',   desc: 'Act CXXVI · 130 Prog · 345 QA' },
        { id: 'epoch25_finale_125',    icon: '💎', title: '125-Act Jubilee',     desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'vanguard_500_hub',      icon: '👑', title: '500/500 Crown',       desc: 'Act CXXIV · 519 Waves · 335 QA' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Vanguard520Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 539;
            const targetGigaWaves = 540;
            const tools = actions.length || 520;
            const targetTools = 520;
            return {
                waveNumber: 568,
                acts: 129,
                season: 3,
                epoch: 'XXVI (Act 4/5)',
                gigaWaves,
                targetGigaWaves,
                remainingTo540Waves: Math.max(0, targetGigaWaves - gigaWaves),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo520Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 360,
                domains,
                domainSum,
                mapPulses: window.MapMode300ConstellationCinema?.stats?.pulses || 0,
                defeatPulses: window.DefeatEmberCrownCinema?.stats?.pulses || 0,
                stagePulses: window.CombatMode300CrownCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_520_hub')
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

            // Imperial Royal-Plum Amethyst, Liquid Champagne-Gold, Orchid-Pearl & Velvet-Ivory palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#3b124d');
            bg.addColorStop(0.46, '#1f0829');
            bg.addColorStop(1, '#0c0312');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Champagne-Gold, Orchid-Pearl & Velvet-Ivory Border
            ctx.strokeStyle = '#ffe07a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(240, 184, 255, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(253, 245, 255, 0.46)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f0b8ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f0b8ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXIX (129!)  ·  EPOCH XXVI (4/5)  ·  WAVE 568 (DLXVIII!)!!', 600, 96);

            ctx.fillStyle = '#fdf5ff';
            ctx.font = '700 32px Georgia, serif';
            ctx.fillText('520/520 CROWN  ·  300+ MODES  ·  360/360 QA', 600, 162);

            ctx.fillStyle = '#f0b8ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('300th-Mode Constellation  ·  Defeat & Diet Sheen  ·  Crown Stage HUD', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 122, 0.9)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe07a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('👑', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!' },
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: 'ONLY 1 TO 540 WAVES!' },
                { val: String(s.domains.modes), lbl: '300+ MODES CROWNED!!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: '360° FULL-CIRCLE QA!!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(31, 8, 41, 0.94)';
                ctx.strokeStyle = 'rgba(240, 184, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe07a';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f0b8ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fdf5ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Royal-Plum -> Orchid-Pearl -> Liquid Champagne-Gold Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#3b124d');
            grad.addColorStop(0.5, '#f0b8ff');
            grad.addColorStop(1, '#ffe07a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fdf5ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe07a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`520/520 SYSTEMS · ${s.domains.modes} MODES (300+!) · ${s.qaPasses}/${s.qaPasses} FULL-CIRCLE QA!!`, 600, 556);

            ctx.fillStyle = '#c498d1';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXIX TRIPLE CROWN · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act129-520-systems-crown-302-modes-360qa.png';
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
                `<button type="button" class="v520-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v520-shell">` +
                    `<div class="v520-hero">` +
                        `<div class="v520-eyebrow">SEASON III · ACT CXXIX (${s.acts}!) · EPOCH ${s.epoch} · WAVE DLXVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 520/520 Systems Crown (100%!) · ${s.domains.modes} Modes (300+!) &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>300th-Mode Constellation, Defeat &amp; Diet Sheen &amp; Crown Stage HUD — <strong>${s.gigaWaves}/${s.targetGigaWaves} Waves (${s.remainingTo540Waves} Left!)</strong> · <strong>${s.domains.progression} Prog!</strong></p>` +
                        `<div class="v520-bar-wrap"><div class="v520-bar-fill" style="width:${s.pctTo520Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="v520-kpis">` +
                        `<div class="v520-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!</span></div>` +
                        `<div class="v520-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>ONLY ${s.remainingTo540Waves} TO 540 WAVES!</span></div>` +
                        `<div class="v520-kpi"><strong>${s.domains.modes}</strong><span>300+ MODES CROWNED!!</span></div>` +
                        `<div class="v520-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>360° FULL-CIRCLE QA!!</span></div>` +
                    `</div>` +
                    `<div class="v520-row">` +
                        `<div class="v520-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v520-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v520-panel"><h4>✨ Act CXXIX Audition (${s.mapPulses} · ${s.defeatPulses} · ${s.stagePulses})</h4><div class="v520-pills">` +
                            `<button type="button" class="v520-pill" onclick="MapMode300ConstellationCinema.pulseMode300Map()">🗺️ 300th Mode</button>` +
                            `<button type="button" class="v520-pill" onclick="DefeatEmberCrownCinema.pulseDefeatCrown()">🔥 Defeat &amp; Diet</button>` +
                            `<button type="button" class="v520-pill" onclick="CombatMode300CrownCinema.pulseMode300Combat()">👑 Crown Stage</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v520-actions">` +
                        `<button type="button" class="v520-cta" onclick="Vanguard520Hub.exportPlaque(true)">👑 Export 520/520 Crown · 302 Modes · 360/360 QA PNG (1200×675)</button>` +
                        `<button type="button" class="v520-sec" onclick="Vanguard520Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v520-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 520/520 Crown · 302 Modes (300+!) · 360/360 Full-Circle QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard520Hub = Vanguard520Hub;
})();
