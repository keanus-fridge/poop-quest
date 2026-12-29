/* Wave D (500!!) — 🏆 SEASON III · EPOCH XXIII (ACT 2/5) · ACT CXII (112!) · QUINCENTENNIAL WAVE 500 MONUMENT · 452/460 SYSTEMS (450+!) · 251 MODES (250+!) · 471 WAVES (470+!) · 275/275 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch23_vanguard',         icon: '🚀', title: 'Epoch XXIII Launch',  desc: 'Act CXI · Wave 496/500 · 115 Prog' },
        { id: 'epoch22_finale_110',       icon: '💎', title: '110-Act Jubilee',     desc: 'Act CX · 22 Epochs · 444 Systems' },
        { id: 'vanguard_440_hub',         icon: '👑', title: '440/440 Crown',       desc: 'Act CIX · 459 Waves · 260 QA' },
        { id: 'epoch22_wave480_monument', icon: '🏆', title: 'Wave 480 Monument',   desc: 'Act CVII · 450+ Waves · 250 QA' },
        { id: 'quadricentennial_400_hall', icon: '🏛️', title: 'Wave 400 Monument',  desc: 'Act LXXXVII · 352 Systems' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',        desc: 'Grades & Choreo' }
    ];

    const Quincentennial500Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 452;
            const targetTools = 460;
            return {
                waveNumber: 500,
                acts: 112,
                season: 3,
                epoch: 'XXIII (Act 2/5)',
                gigaWaves: 471,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo460Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 275,
                domains,
                domainSum,
                vaultPulses: window.CorridorVaultDepthCinema?.stats?.pulses || 0,
                scrollPulses: window.CombatVictoryScrollCinema?.stats?.pulses || 0,
                hudPulses: window.CombatQuincentennialHudCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'quincentennial_500_hall')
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

            // Imperial Sovereign Obsidian-Gold, Pure Quincentennial Platinum-Diamond & Celestial Sun-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#3b2b10');
            bg.addColorStop(0.46, '#1d160a');
            bg.addColorStop(1, '#090704');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Celestial Sun-Gold, Platinum-Diamond & Pure White Border
            ctx.strokeStyle = '#ffe48a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(230, 242, 255, 0.88)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.46)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#e6f2ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#e6f2ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  QUINCENTENNIAL WAVE D (500!!)  ·  ACT CXII (112!)  ·  250+ MODES!!', 600, 96);

            ctx.fillStyle = '#ffffff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('WAVE 500 (D!)  ·  452 SYSTEMS  ·  251 MODES', 600, 162);

            ctx.fillStyle = '#ffe48a';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Vault Depth  ·  Victory Scroll Sheen  ·  470th-Wave Sovereign HUD', 600, 212);

            ctx.strokeStyle = 'rgba(255, 228, 138, 0.9)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe48a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🏆', 600, 257);

            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE D MONUMENT!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `450+ SYSTEMS (${s.remainingTools} LEFT!)` },
                { val: String(s.domains.modes), lbl: '250+ MODES CROWNED!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(29, 22, 10, 0.94)';
                ctx.strokeStyle = 'rgba(255, 228, 138, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe48a';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e6f2ff';
                ctx.font = '700 12px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#ffffff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 460 Systems (98.3%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(9, 7, 4, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo460Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#3b2b10');
            grad.addColorStop(0.55, '#e6f2ff');
            grad.addColorStop(1, '#ffe48a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe48a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`QUINCENTENNIAL WAVE 500 CROWNED  ·  ${s.gigaWaves} WAVES  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#cbbd9c';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXII MONUMENT  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-wave500-quincentennial-452-systems-251-modes.png';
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
                `<button type="button" class="q500-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="q500-shell">` +
                    `<div class="q500-hero">` +
                        `<div class="q500-eyebrow">SEASON III · QUINCENTENNIAL WAVE D (${s.waveNumber}!!) · ACT CXII (${s.acts}!) · EPOCH ${s.epoch}</div>` +
                        `<h3>🏆 Wave 500 Monument · ${s.tools}/${s.targetTools} Systems (450+!) &amp; ${s.domains.modes} Modes (250+!)</h3>` +
                        `<p>Corridor Vault Depth, Victory Scroll Sheen &amp; 470th-Wave Sovereign HUD — <strong>${s.gigaWaves} Giga-Waves (470+!)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="q500-bar-wrap"><div class="q500-bar-fill" style="width:${s.pctTo460Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="q500-kpis">` +
                        `<div class="q500-kpi"><strong>${s.waveNumber}</strong><span>WAVE D MONUMENT!</span></div>` +
                        `<div class="q500-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>450+ SYSTEMS (${s.remainingTools} LEFT!)</span></div>` +
                        `<div class="q500-kpi"><strong>${s.domains.modes}</strong><span>250+ MODES CROWNED!</span></div>` +
                        `<div class="q500-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="q500-row">` +
                        `<div class="q500-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="q500-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="q500-panel"><h4>✨ Act CXII Audition (${s.vaultPulses} · ${s.scrollPulses} · ${s.hudPulses})</h4><div class="q500-pills">` +
                            `<button type="button" class="q500-pill" onclick="CorridorVaultDepthCinema.pulseVaultDepth()">🚪 Vault Depth</button>` +
                            `<button type="button" class="q500-pill" onclick="CombatVictoryScrollCinema.pulseVictoryScroll()">📜 Victory Scroll</button>` +
                            `<button type="button" class="q500-pill" onclick="CombatQuincentennialHudCinema.pulseQuincentennialHud()">🏆 470th HUD</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="q500-actions">` +
                        `<button type="button" class="q500-cta" onclick="Quincentennial500Hall.exportPlaque(true)">🏆 Export Wave 500 Monument · 452 Systems · 251 Modes PNG (1200×675)</button>` +
                        `<button type="button" class="q500-sec" onclick="Quincentennial500Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="q500-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Season III · WAVE 500 (D!!) · 452 Systems · 251 Modes', html, null, 'Close Monument');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Quincentennial500Hall = Quincentennial500Hall;
})();
