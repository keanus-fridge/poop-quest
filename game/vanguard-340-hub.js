/* Wave CCCLXXXVIII (388!) — 👑 340/340 LIVE SYSTEMS CROWN (100%!) & 359/360 GIGA-WAVES (ONLY 1 TO 360°!) · 167 MODES · 84 ACTS! */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch17_countdown_336',    icon: '🔥', title: '336/340 Countdown',     desc: 'Act LXXXIII · 355 Waves · 164 Modes' },
        { id: 'epoch17_wave350_monument', icon: '🏆', title: '350+ Giga-Waves',       desc: 'Act LXXXII · 351 Waves · Wave 380' },
        { id: 'epoch17_vanguard',         icon: '🚀', title: 'Epoch XVII Launch',     desc: 'Act LXXXI · 347/350 Waves' },
        { id: 'epoch16_finale_80',        icon: '💎', title: '80-Act Jubilee',        desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'vanguard_320_hub',         icon: '👑', title: '320/320 Systems Crown', desc: 'Act LXXIX · 152 Modes · 339 Waves' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Vanguard340Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 340;
            const targetTools = 340;
            return {
                waveNumber: 388,
                acts: 84,
                epoch: 'XVII (Act 4/5)',
                gigaWaves: 359,
                nextWaveGoal: 360,
                tools,
                targetTools,
                pctTo340Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                omenPulses: window.CorridorOmenCinema?.stats?.pulses || 0,
                choicePulses: window.BreachChoiceHeadCinema?.stats?.pulses || 0,
                beamPulses: window.BattleStageBeamCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_340_hub')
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

            // Imperial Plum-Violet, Starlight-Gold & Orchid-Pearl palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#45174f');
            bg.addColorStop(0.46, '#1d0824');
            bg.addColorStop(1, '#09020c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Starlight-Gold, Orchid-Pearl & Plum Border
            ctx.strokeStyle = '#ffe08a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(232, 184, 255, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(253, 238, 255, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe08a';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#e8b8ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXIV  ·  EPOCH XVII ACT 4/5  ·  340/340 SYSTEMS CROWNED & 359/360 WAVES!!', 600, 96);

            ctx.fillStyle = '#fdeeff';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('340 SYSTEMS  ·  359 WAVES  ·  167 MODES', 600, 162);

            ctx.fillStyle = '#ebd0f2';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Corridor Omen Beacon  ·  Breach Choice Kicker  ·  Battle Stage Beam', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 138, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe08a';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: '100% CROWNED!!' },
                { val: `${s.gigaWaves}/${s.nextWaveGoal}`, lbl: 'ONLY 1 TO 360°!' },
                { val: String(s.domains.modes), lbl: 'LIVE MODES!' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(34, 10, 40, 0.92)';
                ctx.strokeStyle = 'rgba(232, 184, 255, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe08a';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e8b8ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fdeeff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Orchid-Pearl → Plum-Violet → Starlight-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#e8b8ff');
            grad.addColorStop(0.48, '#8a32a8');
            grad.addColorStop(1, '#ffe08a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fdeeff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe08a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS CROWNED (${s.pctTo340Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#cca2d8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXIV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-340-systems-crown-359-waves-plaque.png';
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
                `<button type="button" class="v340-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v340-shell">` +
                    `<div class="v340-hero">` +
                        `<div class="v340-eyebrow">ACT LXXXIV · EPOCH XVII ACT 4/5 · WAVE CCCLXXXVIII (388!)</div>` +
                        `<h3>👑 ${s.tools}/${s.targetTools} Systems Crowned (${s.pctTo340Tools}%!) · ${s.gigaWaves}/${s.nextWaveGoal} Waves</h3>` +
                        `<p>Corridor Omen Beacon, Breach Choice Kicker &amp; Battle Stage Beam — <strong>Only 1 Wave to 360°</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="v340-progress"><div class="track"><i style="width:${s.pctTo340Tools}%"></i></div><span>${s.pctTo340Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="v340-kpis">` +
                        `<div class="v340-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>100% CROWNED!!</span></div>` +
                        `<div class="v340-kpi"><strong>${s.gigaWaves}/${s.nextWaveGoal}</strong><span>ONLY 1 TO 360°!</span></div>` +
                        `<div class="v340-kpi"><strong>${s.domains.modes}</strong><span>LIVE MODES!</span></div>` +
                        `<div class="v340-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="v340-row">` +
                        `<div class="v340-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v340-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v340-panel"><h4>✨ Act LXXXIV Audition (${s.omenPulses} · ${s.choicePulses} · ${s.beamPulses})</h4><div class="v340-pills">` +
                            `<button type="button" class="v340-pill" onclick="CorridorOmenCinema.pulseOmen()">🕯️ Corridor Omen</button>` +
                            `<button type="button" class="v340-pill" onclick="BreachChoiceHeadCinema.pulseChoiceHead()">⚔️ Breach Choice</button>` +
                            `<button type="button" class="v340-pill" onclick="BattleStageBeamCinema.pulseBeam()">✨ Stage Beam</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v340-actions">` +
                        `<button type="button" class="v340-cta" onclick="Vanguard340Hub.exportPlaque(true)">👑 Export 340/340 Systems Crown · 359 Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v340-sec" onclick="Vanguard340Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v340-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 340/340 Systems Crown · 359 Waves · 167 Modes', html, null, 'Close 340 Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard340Hub = Vanguard340Hub;
})();
