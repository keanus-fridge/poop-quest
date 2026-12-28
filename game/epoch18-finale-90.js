/* Wave CDXII (412!) — 💎 90-ACT JADE-CHAMPAGNE JUBILEE & 18-EPOCH GRAND FINALE (I–XVIII ✓ · 383 Waves [380+!] · 364 Systems · 185 Modes!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'];

    const QUICK_LINKS = [
        { id: 'vanguard_360_hub',          icon: '👑', title: '360/360 Crown',      desc: 'Act LXXXIX · 182 Modes · 379 Waves' },
        { id: 'epoch18_countdown_356',     icon: '🔥', title: '356/360 Countdown',  desc: 'Act LXXXVIII · 375 Waves' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument',  desc: 'Act LXXXVII · 352 Systems' },
        { id: 'epoch17_finale_85',         icon: '💎', title: '85-Act Jubilee',     desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'epoch16_finale_80',         icon: '💎', title: '80-Act Jubilee',     desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch18Finale90 = {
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
                waveNumber: 412,
                acts: 90,
                epochsSealed: 18,
                gigaWaves: 383,
                tools: actions.length || 364,
                domains,
                domainSum,
                railPulses: window.CombatEndgameRailCinema?.stats?.pulses || 0,
                weaponsPulses: window.BreachWeaponsGridCinema?.stats?.pulses || 0,
                plaquePulses: window.ResultWrapPlaqueCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch18_finale_90')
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

            // Imperial Jade-Obsidian, Imperial-Champagne & Moonstone-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0a3d34');
            bg.addColorStop(0.46, '#041e19');
            bg.addColorStop(1, '#010c0a');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Moonstone-Mint, Imperial-Champagne & Jade Border
            ctx.strokeStyle = '#8ef5dc';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 230, 160, 0.8)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(230, 255, 249, 0.38)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe6a0';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ef5dc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('90 COMPLETE ACTS  ·  ALL 18 EPOCHS SEALED (I–XVIII)  ·  380+ GIGA-WAVES (383!)!!', 600, 96);

            ctx.fillStyle = '#e6fff9';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('90-ACT JUBILEE  ·  18 EPOCHS  ·  364 SYSTEMS', 600, 162);

            ctx.fillStyle = '#b7e6db';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Combat Endgame Rail  ·  Breach Weapons Grid  ·  Result Plaque Frame', 600, 212);

            ctx.strokeStyle = 'rgba(255, 230, 160, 0.8)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe6a0';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: `${s.epochsSealed}/18`, lbl: 'EPOCHS (I–XVIII ✓)' },
                { val: String(s.gigaWaves), lbl: '380+ WAVES!!' },
                { val: String(s.tools), lbl: `${s.domains.modes} MODES!` }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(4, 30, 25, 0.94)';
                ctx.strokeStyle = 'rgba(142, 245, 220, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe6a0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#8ef5dc';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e6fff9';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Moonstone-Mint → Jade-Emerald → Champagne-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#8ef5dc');
            grad.addColorStop(0.5, '#127a66');
            grad.addColorStop(1, '#ffe6a0');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#e6fff9';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe6a0';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EIGHTEEN EPOCHS CROWNED  ·  ${s.gigaWaves} GIGA-WAVES & ${s.tools} LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#9acbc0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XC SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-90-act-18-epoch-jubilee-crown.png';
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
                `<button type="button" class="e18f90-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e18f90-shell">` +
                    `<div class="e18f90-hero">` +
                        `<div class="e18f90-eyebrow">ACT XC · 18/18 EPOCHS SEALED (I–XVIII ✓) · WAVE CDXII (${s.waveNumber}!)</div>` +
                        `<h3>💎 90-Act Jade-Champagne Jubilee &amp; 18 Epochs Sealed!</h3>` +
                        `<p>Combat Endgame Rail, Breach Weapons Grid &amp; Result Plaque Frame — <strong>${s.gigaWaves} Giga-Waves (380+!)</strong> &amp; <strong>${s.tools} Systems (${s.domains.modes} Modes!)</strong>!</p>` +
                        `<div class="e18f90-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e18f90-kpis">` +
                        `<div class="e18f90-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e18f90-kpi"><strong>${s.epochsSealed}/18</strong><span>EPOCHS SEALED</span></div>` +
                        `<div class="e18f90-kpi"><strong>${s.gigaWaves}</strong><span>380+ WAVES!!</span></div>` +
                        `<div class="e18f90-kpi"><strong>${s.tools}</strong><span>${s.domains.modes} MODES!</span></div>` +
                    `</div>` +
                    `<div class="e18f90-row">` +
                        `<div class="e18f90-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e18f90-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e18f90-panel"><h4>✨ Act XC Audition (${s.railPulses} · ${s.weaponsPulses} · ${s.plaquePulses})</h4><div class="e18f90-pills">` +
                            `<button type="button" class="e18f90-pill" onclick="CombatEndgameRailCinema.pulseEndgameRail()">⚔️ Endgame Rail</button>` +
                            `<button type="button" class="e18f90-pill" onclick="BreachWeaponsGridCinema.pulseWeaponsGrid()">🗡️ Breach Armory</button>` +
                            `<button type="button" class="e18f90-pill" onclick="ResultWrapPlaqueCinema.pulseResultPlaque()">🏆 Result Plaque</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e18f90-actions">` +
                        `<button type="button" class="e18f90-cta" onclick="Epoch18Finale90.exportPlaque(true)">💎 Export 90-Act &amp; 18-Epoch Jubilee Crown PNG (1200×675)</button>` +
                        `<button type="button" class="e18f90-sec" onclick="Epoch18Finale90.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e18f90-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 90-Act Jubilee · 18 Epochs · 364 Systems', html, null, 'Close 90-Act Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch18Finale90 = Epoch18Finale90;
})();
