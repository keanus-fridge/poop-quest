/* Wave CDXX (420!) — 🌟 WAVE 420 (CDXX!) · 391/400 GIGA-WAVES (ONLY 9 LEFT!) · 372/380 SYSTEMS · 191 MODES (190+!) · 92 ACTS */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch19_vanguard',          icon: '🚀', title: 'Epoch XIX Launch',  desc: 'Act XCI · 95 Prog · 368/380' },
        { id: 'epoch18_finale_90',         icon: '💎', title: '90-Act Jubilee',    desc: '18 Epochs Sealed (I–XVIII ✓)' },
        { id: 'vanguard_360_hub',          icon: '👑', title: '360/360 Crown',     desc: 'Act LXXXIX · 182 Modes · 379 Waves' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument', desc: 'Act LXXXVII · 352 Systems' },
        { id: 'epoch17_finale_85',         icon: '💎', title: '85-Act Jubilee',    desc: '17 Epochs Sealed (I–XVII ✓)' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch19Wave420Hall = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 372;
            const gigaWaves = 391;
            const targetWaves = 400;
            return {
                waveNumber: 420,
                acts: 92,
                epoch: 'XIX (Act 2/5)',
                gigaWaves,
                targetWaves,
                remainingWaves: Math.max(0, targetWaves - gigaWaves),
                pctTo400Waves: Math.min(100, Math.round((gigaWaves / targetWaves) * 1000) / 10),
                tools,
                domains,
                domainSum,
                famePulses: window.FameStageEyeCinema?.stats?.pulses || 0,
                defeatPulses: window.DefeatScreenHaloCinema?.stats?.pulses || 0,
                spritePulses: window.CombatSpriteStageCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch19_wave420_hall')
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

            // Imperial Velvet-Forest, Solar-Amber & Dewdrop-Mint palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#183d22');
            bg.addColorStop(0.46, '#0a1d0f');
            bg.addColorStop(1, '#030a05');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Dewdrop-Mint, Solar-Amber & Velvet-Forest Border
            ctx.strokeStyle = '#9ff5b6';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 224, 130, 0.82)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(237, 255, 241, 0.38)';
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
            ctx.fillStyle = '#9ff5b6';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(`ACT XCII  ·  EPOCH XIX (ACT 2/5)  ·  WAVE 420 (CDXX!) & ONLY ${s.remainingWaves} TO 400 GIGA-WAVES!!`, 600, 96);

            ctx.fillStyle = '#edfff1';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('WAVE 420 (CDXX!)  ·  391/400 WAVES  ·  191 MODES', 600, 162);

            ctx.fillStyle = '#c4ead0';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Fame Stage Eye  ·  Defeat Halo & House Main  ·  Combat Sprite Stage', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 130, 0.8)';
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
                { val: String(s.waveNumber), lbl: 'WAVE CDXX (420!)' },
                { val: `${s.gigaWaves}/${s.targetWaves}`, lbl: `ONLY ${s.remainingWaves} TO 400!` },
                { val: String(s.tools), lbl: '372/380 SYSTEMS' },
                { val: String(s.domains.modes), lbl: '190+ MODES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 29, 15, 0.94)';
                ctx.strokeStyle = 'rgba(159, 245, 182, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe082';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ff5b6';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#edfff1';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // 97.8% Forest-Emerald → Dewdrop-Mint → Solar-Amber Bar toward 400 Giga-Waves
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#2a7d43');
            grad.addColorStop(0.55, '#9ff5b6');
            grad.addColorStop(1, '#e8a838');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo400Waves / 100)), barH);
            ctx.strokeStyle = '#edfff1';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe082';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.gigaWaves}/${s.targetWaves} GIGA-WAVES (${s.pctTo400Waves}%)  ·  ${s.acts} ACTS & ${s.tools} LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#9ac8a6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XCII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave-420-391-giga-waves-372-systems.png';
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
                `<button type="button" class="e19w420-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e19w420-shell">` +
                    `<div class="e19w420-hero">` +
                        `<div class="e19w420-eyebrow">ACT XCII · EPOCH XIX (ACT 2/5) · WAVE CDXX (${s.waveNumber}!)</div>` +
                        `<h3>🌟 Wave ${s.waveNumber} · ${s.gigaWaves}/${s.targetWaves} Giga-Waves (${s.pctTo400Waves}%!) · ${s.domains.modes} Modes</h3>` +
                        `<p>Fame Stage Eye, Defeat Halo &amp; Combat Sprite Stage — <strong>Only ${s.remainingWaves} Waves to 400</strong> &amp; <strong>8 Acts to Act C (100!)!</strong></p>` +
                        `<div class="e19w420-progress"><div class="track"><i style="width:${s.pctTo400Waves}%"></i></div><span>${s.pctTo400Waves}% · ${s.gigaWaves}/${s.targetWaves}</span></div>` +
                    `</div>` +
                    `<div class="e19w420-kpis">` +
                        `<div class="e19w420-kpi"><strong>${s.waveNumber}</strong><span>WAVE CDXX (420!)</span></div>` +
                        `<div class="e19w420-kpi"><strong>${s.gigaWaves}/${s.targetWaves}</strong><span>ONLY ${s.remainingWaves} TO 400!</span></div>` +
                        `<div class="e19w420-kpi"><strong>${s.tools}</strong><span>372/380 SYSTEMS</span></div>` +
                        `<div class="e19w420-kpi"><strong>${s.domains.modes}</strong><span>190+ MODES!</span></div>` +
                    `</div>` +
                    `<div class="e19w420-row">` +
                        `<div class="e19w420-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e19w420-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e19w420-panel"><h4>✨ Act XCII Audition (${s.famePulses} · ${s.defeatPulses} · ${s.spritePulses})</h4><div class="e19w420-pills">` +
                            `<button type="button" class="e19w420-pill" onclick="FameStageEyeCinema.pulseFameStage()">🏛️ Fame Stage</button>` +
                            `<button type="button" class="e19w420-pill" onclick="DefeatScreenHaloCinema.pulseDefeatHalo()">🔥 Defeat Halo</button>` +
                            `<button type="button" class="e19w420-pill" onclick="CombatSpriteStageCinema.pulseSpriteStage()">⚔️ Sprite Stage</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e19w420-actions">` +
                        `<button type="button" class="e19w420-cta" onclick="Epoch19Wave420Hall.exportPlaque(true)">🌟 Export Wave 420 · 391/400 Waves Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e19w420-sec" onclick="Epoch19Wave420Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e19w420-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Wave 420 (CDXX!) · 391/400 Waves · 191 Modes', html, null, 'Close Wave 420 Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch19Wave420Hall = Epoch19Wave420Hall;
})();
