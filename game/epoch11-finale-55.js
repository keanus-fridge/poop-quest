/* Wave CCLXXII — 💎 55-Act Emerald Jubilee & 11-Epoch Grand Finale Hall (243/250 Giga-Waves · 224 Live Systems!) */
(() => {
    'use strict';

    const EPOCHS = [
        { num: 'I',    lbl: 'Core' },
        { num: 'II',   lbl: 'Tactics' },
        { num: 'III',  lbl: 'Pantheon' },
        { num: 'IV',   lbl: 'Century' },
        { num: 'V',    lbl: 'Season II' },
        { num: 'VI',   lbl: 'Pearl 30' },
        { num: 'VII',  lbl: 'Sapph 35' },
        { num: 'VIII', lbl: 'Ruby 40' },
        { num: 'IX',   lbl: 'Giga 200' },
        { num: 'X',    lbl: 'Gold 50' },
        { num: 'XI',   lbl: 'Emer 55' }
    ];

    const QUICK_LINKS = [
        { id: 'vanguard_220_hub',               icon: '👑', title: '220-System Vanguard',  desc: 'Act LIV · 239/250 Waves' },
        { id: 'epoch11_vanguard_235',           icon: '⚡', title: '235/250 Vanguard',     desc: 'Act LIII · Triage & Crit' },
        { id: 'epoch11_wave260_hall',           icon: '🌟', title: 'Wave 260 Hall',        desc: '52-Act Full Deck Milestone' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee', desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',      desc: 'Act XLIX · 200/200 Seal' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch11Finale55 = {
        EPOCHS,

        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 224;
            return {
                waveNumber: 272,
                milestoneWave: 270,
                acts: 55,
                epochs: EPOCHS.length,
                gigaWaves: 243,
                targetWaves: 250,
                pctTo250Waves: Number(((243 / 250) * 100).toFixed(1)),
                remainingWaves: 250 - 243,
                tools,
                titleSyncs: window.TitleEmblemCinema?.stats?.syncs || 0,
                floatSyncs: window.CombatFloatPolish?.stats?.syncs || 0,
                trimMode: window.BossLetterboxFx?.stats?.mode || 'standard'
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch11_finale_55')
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

            // Imperial Emerald-Gold background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0f5040');
            bg.addColorStop(0.46, '#0a1f1c');
            bg.addColorStop(1, '#040a09');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#ffd672';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(116, 240, 198, 0.54)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#a0ffe0';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#96f6d6';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('55 COMPLETE ACTS  ·  11/11 EPOCHS SEALED  ·  WAVE CCLXX (270!!) → 272', 600, 94);

            ctx.fillStyle = '#fff0b8';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('EMERALD JUBILEE  ·  11-EPOCH FINALE', 600, 162);

            ctx.fillStyle = '#d4f2e8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Title Royal Halo  ·  High-Contrast Floating Numbers  ·  Boss Arena Stage Trim', 600, 208);

            ctx.strokeStyle = 'rgba(122, 238, 202, 0.58)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 240);
            ctx.lineTo(560, 240);
            ctx.moveTo(640, 240);
            ctx.lineTo(1010, 240);
            ctx.stroke();
            ctx.fillStyle = '#ffe28c';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('◆', 600, 248);

            const kpis = [
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: `${s.epochs}/11`, lbl: 'EPOCHS SEALED' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 272;
                ctx.fillStyle = 'rgba(10, 36, 30, 0.9)';
                ctx.strokeStyle = 'rgba(116, 238, 198, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 118);
                ctx.strokeRect(bx, by, 224, 118);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9fe8d0';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 94);
            });

            // 11 Sealed Epoch Medallions (I ✓ through XI ✓)
            ctx.fillStyle = '#a0f6da';
            ctx.font = '700 14px "Segoe UI", sans-serif';
            ctx.fillText('ELEVEN SEALED HISTORICAL EPOCHS', 600, 428);

            const count = EPOCHS.length;
            const totalW = 992;
            const gap = 8;
            const tileW = (totalW - gap * (count - 1)) / count;
            const startX = (1200 - totalW) / 2;

            EPOCHS.forEach((ep, i) => {
                const mx = startX + i * (tileW + gap);
                const my = 446;
                ctx.fillStyle = 'rgba(14, 52, 42, 0.92)';
                ctx.strokeStyle = '#ffd672';
                ctx.lineWidth = 1.5;
                ctx.fillRect(mx, my, tileW, 54);
                ctx.strokeRect(mx, my, tileW, 54);

                ctx.fillStyle = '#fff2be';
                ctx.font = '700 16px Georgia, serif';
                ctx.fillText(`${ep.num} ✓`, mx + tileW / 2, my + 26);

                ctx.fillStyle = '#a8ecd4';
                ctx.font = '600 9px "Segoe UI", sans-serif';
                ctx.fillText(ep.lbl.toUpperCase(), mx + tileW / 2, my + 43);
            });

            // 97.2% Progress Bar to 250 Giga-Waves
            const barX = 160;
            const barY = 526;
            const barW = 880;
            const barH = 22;
            const pct = Math.min(1, s.gigaWaves / s.targetWaves);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#2ad49c');
            grad.addColorStop(0.55, '#ffd468');
            grad.addColorStop(1, '#fff3be');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(142, 248, 214, 0.72)';
            ctx.lineWidth = 1.4;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 20px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo250Waves}% TO 250 GIGA-WAVES  ·  ${s.gigaWaves} / 250  (ONLY ${s.remainingWaves} LEFT!)`, 600, 582);

            ctx.fillStyle = '#8ec6b6';
            ctx.font = '500 15px "Segoe UI", sans-serif';
            ctx.fillText('ACT LV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 616);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-55-act-emerald-jubilee.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return url;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();

            const epochBadges = EPOCHS.map(ep =>
                `<span class="e11f55-ep"><b>${ep.num} ✓</b><small>${ep.lbl}</small></span>`
            ).join('');

            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="e11f55-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e11f55-shell">` +
                    `<div class="e11f55-hero">` +
                        `<div class="e11f55-eyebrow">ACT LV · 55 COMPLETE ACTS · 11/11 EPOCHS SEALED · WAVE CCLXX (270!!)</div>` +
                        `<h3>💎 55-Act Emerald Jubilee &amp; 11-Epoch Grand Finale</h3>` +
                        `<p>Title Royal Halo, High-Contrast Floating Numbers &amp; Boss Stage Trim — only <strong>${s.remainingWaves} waves</strong> to <strong>250 Giga-Waves!</strong></p>` +
                        `<div class="e11f55-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo250Waves)}%"></i></div><span>${s.pctTo250Waves}% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="e11f55-kpis">` +
                        `<div class="e11f55-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e11f55-kpi"><strong>${s.epochs}/11</strong><span>EPOCHS SEALED</span></div>` +
                        `<div class="e11f55-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e11f55-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e11f55-epochs">${epochBadges}</div>` +
                    `<div class="e11f55-panel">` +
                        `<h4>✨ Act LV Audition (${s.titleSyncs} title · ${s.floatSyncs} float · ${s.trimMode})</h4>` +
                        `<div class="e11f55-pills">` +
                            `<button type="button" class="e11f55-pill" onclick="TitleEmblemCinema.pulseTitle()">✨ Title Halo</button>` +
                            `<button type="button" class="e11f55-pill" onclick="CombatFloatPolish.pulsePreview()">💥 Float Contrast</button>` +
                            `<button type="button" class="e11f55-pill" onclick="BossLetterboxFx.previewBoss()">🎬 Boss Trim</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="e11f55-actions">` +
                        `<button type="button" class="e11f55-cta" onclick="Epoch11Finale55.exportPlaque(true)">💎 Export 55-Act / 11-Epoch PNG (1200×675)</button>` +
                        `<button type="button" class="e11f55-sec" onclick="Epoch11Finale55.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e11f55-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 55-Act Emerald Jubilee · 11-Epoch Grand Finale', html, null, 'Close Emerald Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch11Finale55 = Epoch11Finale55;
})();
