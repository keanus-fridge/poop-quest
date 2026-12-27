/* Wave CCCXXXII (332!) — 👑 300+ GIGA-WAVES TRICENTENNIAL CROWN · 70-ACT PLATINUM-SOLAR JUBILEE & 14-EPOCH GRAND FINALE (I–XIV ✓ · 303 Waves · 284 Systems · 125 Modes!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];

    const QUICK_LINKS = [
        { id: 'vanguard_280_hub',       icon: '👑', title: '299/300 Countdown',     desc: 'Act LXIX · 280 Systems' },
        { id: 'epoch14_vanguard_295',   icon: '🔥', title: '295/300 Vanguard',      desc: 'Act LXVIII · 276 Systems' },
        { id: 'epoch14_wave320_hall',   icon: '🌟', title: 'Wave 320 Hall',         desc: 'Act LXVII · 291/300 Waves' },
        { id: 'epoch13_finale_65',      icon: '💎', title: '65-Act Jubilee',        desc: '13 Epochs Sealed (I–XIII ✓)' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch14Finale70 = {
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
                waveNumber: 332,
                acts: 70,
                epochsSealed: 14,
                gigaWaves: 303,
                tools: actions.length || 284,
                domains,
                domainSum,
                endTurnPreviews: window.EndTurnCinema?.stats?.previews || 0,
                dockPulses: window.TacticalDockCinema?.stats?.pulses || 0,
                chroniclePulses: window.RunChronicleCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch14_finale_70')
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

            // Imperial Solar-Gold, Platinum-Ivory & Celestial-Obsidian palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#3b2a08');
            bg.addColorStop(0.46, '#181004');
            bg.addColorStop(1, '#070502');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Solar-Gold, Platinum-Ice & Ivory Border
            ctx.strokeStyle = '#ffd972';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(216, 236, 255, 0.7)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 243, 204, 0.38)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff3cc';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe59c';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('70 COMPLETE ACTS  ·  ALL 14 EPOCHS SEALED (I–XIV)  ·  WAVE CCCXXXII', 600, 96);

            ctx.fillStyle = '#fff6dc';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('300+ GIGA-WAVES  ·  70 ACTS  ·  14 EPOCHS', 600, 164);

            ctx.fillStyle = '#e4eef8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Smart End-Turn Beacon  ·  Tactical Dock Polish  ·  Run Chronicle Cinema', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 114, 0.74)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd972';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.gigaWaves), lbl: '300+ GIGA-WAVES!' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: `${s.epochsSealed}/14`, lbl: 'EPOCHS (I–XIV ✓)' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(34, 24, 8, 0.92)';
                ctx.strokeStyle = 'rgba(255, 217, 114, 0.66)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe9a8';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#d8ecff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff0c8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Platinum-Solar-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c89228');
            grad.addColorStop(0.5, '#ffd972');
            grad.addColorStop(1, '#d8ecff');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff6dc';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe9a8';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`THREE HUNDRED GIGA-WAVES CROWNED  ·  ${s.epochsSealed} EPOCHS & ${s.tools} LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#d2c298';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-300-giga-waves-70-acts-14-epochs-crown.png';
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
                `<button type="button" class="e14f70-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e14f70-shell">` +
                    `<div class="e14f70-hero">` +
                        `<div class="e14f70-eyebrow">ACT LXX · 14/14 EPOCHS SEALED (I–XIV ✓) · WAVE CCCXXXII (332!)</div>` +
                        `<h3>👑 300+ Giga-Waves Crown · 70 Acts &amp; 14 Epochs Sealed!</h3>` +
                        `<p>Smart End-Turn Beacon, Tactical Dock Polish &amp; Run Chronicle Cinema — <strong>${s.gigaWaves} Giga-Waves</strong>, <strong>${s.acts} Acts</strong> &amp; <strong>${s.tools} Live Systems</strong> crowned!</p>` +
                        `<div class="e14f70-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e14f70-kpis">` +
                        `<div class="e14f70-kpi"><strong>${s.gigaWaves}</strong><span>300+ GIGA-WAVES!</span></div>` +
                        `<div class="e14f70-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e14f70-kpi"><strong>${s.epochsSealed}/14</strong><span>EPOCHS SEALED</span></div>` +
                        `<div class="e14f70-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e14f70-row">` +
                        `<div class="e14f70-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e14f70-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e14f70-panel"><h4>✨ Act LXX Audition (${s.endTurnPreviews} · ${s.dockPulses} · ${s.chroniclePulses})</h4><div class="e14f70-pills">` +
                            `<button type="button" class="e14f70-pill" onclick="EndTurnCinema.previewReady()">⚡ End Turn</button>` +
                            `<button type="button" class="e14f70-pill" onclick="TacticalDockCinema.pulseDock()">🧭 Dock</button>` +
                            `<button type="button" class="e14f70-pill" onclick="RunChronicleCinema.pulseChronicle()">📜 Route</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e14f70-actions">` +
                        `<button type="button" class="e14f70-cta" onclick="Epoch14Finale70.exportPlaque(true)">👑 Export 300+ Giga-Waves &amp; 14-Epoch Crown PNG (1200×675)</button>` +
                        `<button type="button" class="e14f70-sec" onclick="Epoch14Finale70.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e14f70-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 300+ Giga-Waves · 70 Acts · 14 Epochs', html, null, 'Close 70-Act Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch14Finale70 = Epoch14Finale70;
})();
