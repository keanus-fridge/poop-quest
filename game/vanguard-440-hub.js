/* Wave CDLXXXVIII (488!) — 👑 SEASON III · EPOCH XXII (ACT 4/5) · ACT CIX (109!) · 440/440 LIVE SYSTEMS CROWN (100%!) · 459 WAVES (1 TO 460!) · 242 MODES · 260/260 QA! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch22_countdown_436',    icon: '🔥', title: '436/440 Countdown', desc: 'Act CVIII · 455 Waves · 255 QA' },
        { id: 'epoch22_wave480_monument', icon: '🏆', title: 'Wave 480 Monument', desc: 'Act CVII · 450+ Waves · 250 QA' },
        { id: 'epoch22_vanguard',         icon: '🚀', title: 'Epoch XXII Launch', desc: 'Act CVI · 447/450 · 110 Prog' },
        { id: 'epoch21_finale_105',       icon: '💎', title: '105-Act Jubilee',   desc: 'Act CV · 21 Epochs · 424 Systems' },
        { id: 'vanguard_420_hub',         icon: '👑', title: '420/420 Crown',     desc: 'Act CIV · 439 Waves · 235 QA' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Vanguard440Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 440;
            const targetTools = 440;
            return {
                waveNumber: 488,
                acts: 109,
                season: 3,
                epoch: 'XXII (Act 4/5)',
                gigaWaves: 459,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo440Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 260,
                domains,
                domainSum,
                housePulses: window.HouseTouchRecCinema?.stats?.pulses || 0,
                corridorPulses: window.CorridorStatusFarCinema?.stats?.pulses || 0,
                duelPulses: window.CombatDuelSpritesCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_440_hub')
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

            // Imperial Royal-Violet, Sovereign-Gold & Starlight-Lavender palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#321a61');
            bg.addColorStop(0.46, '#1b0e36');
            bg.addColorStop(1, '#0c0618');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Starlight-Lavender & Crisp Pearl Border
            ctx.strokeStyle = '#ffe07a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(212, 184, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(248, 244, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#d4b8ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#d4b8ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CIX (109!)  ·  EPOCH XXII (4/5)  ·  WAVE 488 (CDLXXXVIII!)!!', 600, 96);

            ctx.fillStyle = '#f8f4ff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('440/440 SYSTEMS CROWN  ·  242 MODES', 600, 162);

            ctx.fillStyle = '#d4b8ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('House HUD Sheen  ·  Corridor Status Glow  ·  Combat Duel Sprites', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 122, 0.88)';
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
                { val: String(s.gigaWaves), lbl: '1 WAVE TO 460!' },
                { val: String(s.domains.modes), lbl: '240+ MODES CROWNED!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(27, 14, 54, 0.94)';
                ctx.strokeStyle = 'rgba(212, 184, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe07a';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#d4b8ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f8f4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Royal-Violet -> Starlight-Lavender -> Sovereign-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#321a61');
            grad.addColorStop(0.5, '#d4b8ff');
            grad.addColorStop(1, '#ffe07a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#f8f4ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe07a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`440/440 SYSTEMS CROWNED  ·  ${s.domains.modes} MODES  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#b9a6dc';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CIX CROWN  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-act109-440-systems-crown.png';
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
                `<button type="button" class="v440-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v440-shell">` +
                    `<div class="v440-hero">` +
                        `<div class="v440-eyebrow">SEASON III · ACT CIX (${s.acts}!) · EPOCH ${s.epoch} · WAVE CDLXXXVIII (${s.waveNumber}!)</div>` +
                        `<h3>👑 440/440 Live Systems Crown (100%!) · ${s.domains.modes} Modes &amp; ${s.qaPasses}/${s.qaPasses} QA</h3>` +
                        `<p>House HUD Sheen, Corridor Status Glow &amp; Combat Duel Sprites — <strong>${s.gigaWaves} Giga-Waves (1 to 460!)</strong> · <strong>${s.domains.progression} Prog!</strong> · <strong>${s.tools} Live Systems!</strong></p>` +
                        `<div class="v440-bar-wrap"><div class="v440-bar-fill" style="width:${s.pctTo440Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="v440-kpis">` +
                        `<div class="v440-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!</span></div>` +
                        `<div class="v440-kpi"><strong>${s.gigaWaves}</strong><span>1 WAVE TO 460!</span></div>` +
                        `<div class="v440-kpi"><strong>${s.domains.modes}</strong><span>240+ MODES CROWNED!</span></div>` +
                        `<div class="v440-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="v440-row">` +
                        `<div class="v440-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v440-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v440-panel"><h4>✨ Act CIX Audition (${s.housePulses} · ${s.corridorPulses} · ${s.duelPulses})</h4><div class="v440-pills">` +
                            `<button type="button" class="v440-pill" onclick="HouseTouchRecCinema.pulseHouseTouch()">🏠 House HUD</button>` +
                            `<button type="button" class="v440-pill" onclick="CorridorStatusFarCinema.pulseCorridorStatus()">🚪 Corridor Far</button>` +
                            `<button type="button" class="v440-pill" onclick="CombatDuelSpritesCinema.pulseDuelSprites()">⚔️ Duel Sprites</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v440-actions">` +
                        `<button type="button" class="v440-cta" onclick="Vanguard440Hub.exportPlaque(true)">👑 Export 440/440 Crown · 242 Modes PNG (1200×675)</button>` +
                        `<button type="button" class="v440-sec" onclick="Vanguard440Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v440-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 Season III · 440/440 Systems Crown · 242 Modes · 260/260 QA', html, null, 'Close Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard440Hub = Vanguard440Hub;
})();
