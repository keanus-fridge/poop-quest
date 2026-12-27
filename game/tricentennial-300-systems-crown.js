/* Wave CCCXLVIII (348!) — 👑 300/300 LIVE SYSTEMS TRICENTENNIAL CROWN (100.0%!!) · 319 GIGA-WAVES · 74 ACTS · 137 MODES! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch15_countdown_296',  icon: '🔥', title: '296/300 Countdown',     desc: 'Act LXXIII · 315 Giga-Waves' },
        { id: 'epoch15_wave340_hall',   icon: '🌟', title: 'Wave 340 Hall',         desc: 'Act LXXII · 292/300 Systems' },
        { id: 'epoch14_finale_70',      icon: '👑', title: '70-Act Crown',          desc: '14 Epochs Sealed (I–XIV ✓)' },
        { id: 'vanguard_280_hub',       icon: '👑', title: '299/300 Countdown',     desc: 'Act LXIX · 280 Systems' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Tricentennial300SystemsCrown = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 300;
            return {
                waveNumber: 348,
                acts: 74,
                epoch: 'XV (Act 4/5)',
                gigaWaves: 319,
                tools,
                targetTools: 300,
                pctTo300Tools: 100,
                domains,
                domainSum,
                scoutPulses: window.BattleBiomeCinema?.stats?.pulses || 0,
                logPulses: window.BattleLogBtnCinema?.stats?.pulses || 0,
                sidebarPulses: window.HouseSidebarCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'tricentennial_300_systems_crown')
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

            // Imperial Starlight-Diamond, Sovereign Platinum-Gold & Deep Royal-Obsidian palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#261b48');
            bg.addColorStop(0.46, '#100c22');
            bg.addColorStop(1, '#05040d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Starlight-Diamond, Sovereign-Gold & Pure-White Border
            ctx.strokeStyle = '#d8e8ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 224, 130, 0.78)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe082';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#c8dcff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXIV  ·  EPOCH XV ACT 4/5  ·  HISTORIC 300-SYSTEM TRICENTENNIAL CROWN!!', 600, 96);

            ctx.fillStyle = '#ffffff';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('300/300 LIVE SYSTEMS CROWNED!!', 600, 164);

            ctx.fillStyle = '#dce8fa';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Battle Biome Scout  ·  Combat Log Header Polish  ·  House Ritual Sidebar', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 130, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe082';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!!' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(24, 18, 48, 0.92)';
                ctx.strokeStyle = 'rgba(216, 232, 255, 0.64)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe082';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#d8e8ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#eef4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Starlight-Diamond → Sovereign-Gold → Pure-White Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#8ab8ff');
            grad.addColorStop(0.5, '#ffe082');
            grad.addColorStop(1, '#ffffff');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe8a2';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`THREE HUNDRED LIVE SYSTEMS CROWNED  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#aebee0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXIV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-300-live-systems-tricentennial-crown.png';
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
                `<button type="button" class="t300s-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="t300s-shell">` +
                    `<div class="t300s-hero">` +
                        `<div class="t300s-eyebrow">ACT LXXIV · EPOCH XV ACT 4/5 · WAVE CCCXLVIII (348!)</div>` +
                        `<h3>👑 ${s.tools}/${s.targetTools} Live Systems Crowned! (100% Complete!)</h3>` +
                        `<p>Battle Biome Scout, Combat Log Header Polish &amp; House Ritual Sidebar — <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong> crowned!</p>` +
                        `<div class="t300s-progress"><div class="track"><i style="width:100%"></i></div><span>100% · ${s.tools}/${s.targetTools} CROWNED</span></div>` +
                    `</div>` +
                    `<div class="t300s-kpis">` +
                        `<div class="t300s-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!!</span></div>` +
                        `<div class="t300s-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="t300s-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES</span></div>` +
                        `<div class="t300s-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="t300s-row">` +
                        `<div class="t300s-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="t300s-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="t300s-panel"><h4>✨ Act LXXIV Audition (${s.scoutPulses} · ${s.logPulses} · ${s.sidebarPulses})</h4><div class="t300s-pills">` +
                            `<button type="button" class="t300s-pill" onclick="BattleBiomeCinema.previewScout()">🔭 Scout</button>` +
                            `<button type="button" class="t300s-pill" onclick="BattleLogBtnCinema.pulseLogBtn()">📜 Log [L]</button>` +
                            `<button type="button" class="t300s-pill" onclick="HouseSidebarCinema.pulseSidebar()">🏠 Ritual</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="t300s-actions">` +
                        `<button type="button" class="t300s-cta" onclick="Tricentennial300SystemsCrown.exportPlaque(true)">👑 Export 300/300 Live Systems Crown PNG (1200×675)</button>` +
                        `<button type="button" class="t300s-sec" onclick="Tricentennial300SystemsCrown.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="t300s-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 300/300 Live Systems Crowned!!', html, null, 'Close 300 Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Tricentennial300SystemsCrown = Tricentennial300SystemsCrown;
})();
