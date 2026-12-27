/* Wave CCLII — 🏆 50-ACT GOLDEN JUBILEE & 10-EPOCH GRAND FINALE HALL (50 Acts · 10 Epochs · 223 Giga-Waves · 204 Systems!) */
(() => {
    'use strict';

    const EPOCHS = [
        { num: 'I',    lbl: 'Core Cut' },
        { num: 'II',   lbl: 'Tactics' },
        { num: 'III',  lbl: 'Pantheon' },
        { num: 'IV',   lbl: 'Century' },
        { num: 'V',    lbl: 'Season II' },
        { num: 'VI',   lbl: 'Pearl 30' },
        { num: 'VII',  lbl: 'Sapphire 35' },
        { num: 'VIII', lbl: 'Ruby 40' },
        { num: 'IX',   lbl: 'Giga 200+' },
        { num: 'X',    lbl: 'Golden 50' }
    ];

    const QUICK_LINKS = [
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown', desc: 'Act XLIX · 200/200 Seal' },
        { id: 'bicentennial_200_giga_hall',     icon: '💎', title: '200+ Giga Hall',   desc: '9 Epochs Sealed' },
        { id: 'ruby_40_finale',                 icon: '❤️', title: 'Ruby 40 Finale',   desc: '8 Epochs Sealed' },
        { id: 'epoch10_wave240_hall',           icon: '🏆', title: 'Wave 240 Hall',    desc: 'Elemental Bursts' },
        { id: 'bicentennial_200_hall',          icon: '🏛️', title: 'Wave 200 Hall',    desc: 'Bicentennial Wave' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',     desc: 'Grades & Choreo' }
    ];

    const Golden50Finale = {
        EPOCHS,

        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 204;
            return {
                waveNumber: 252,
                milestoneWave: 250,
                acts: 50,
                epochs: EPOCHS.length,
                gigaWaves: 223,
                tools,
                stance: window.BristolGaugeCinema?.stats?.stance || 'log',
                aftermathMounts: window.AftermathScreenCinema?.stats?.mounts || 0,
                deals: window.DeckPileCinema?.stats?.deals || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'golden_50_finale')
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

            // Imperial Gold-Obsidian background
            const bg = ctx.createRadialGradient(600, 210, 42, 600, 338, 860);
            bg.addColorStop(0, '#4c3614');
            bg.addColorStop(0.45, '#191310');
            bg.addColorStop(1, '#070606');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple gilded platinum-gold frame
            ctx.strokeStyle = '#ffd978';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 240, 198, 0.56)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(244, 190, 84, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            // Corner rosettes
            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff0b8';
                ctx.fillRect(-9, -9, 18, 18);
                ctx.strokeStyle = '#8a5d16';
                ctx.lineWidth = 2;
                ctx.strokeRect(-9, -9, 18, 18);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f2d088';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('50 COMPLETE ACTS  ·  10 EPOCHS SEALED  ·  ALL 9/9 SCREENS LIVING', 600, 96);

            ctx.fillStyle = '#fff0b8';
            ctx.font = '700 54px Georgia, serif';
            ctx.fillText('GOLDEN JUBILEE GRAND FINALE', 600, 166);

            ctx.fillStyle = '#e8d4a2';
            ctx.font = '600 22px "Segoe UI", sans-serif';
            ctx.fillText('WAVE CCL (250!!)  →  CCLII (252)  ·  POOP QUEST: SACRED FLUSH', 600, 208);

            // Divider
            ctx.strokeStyle = 'rgba(255, 214, 108, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 240);
            ctx.lineTo(560, 240);
            ctx.moveTo(640, 240);
            ctx.lineTo(1010, 240);
            ctx.stroke();
            ctx.fillStyle = '#ffe594';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 248);

            // 4 KPI Cards
            const kpis = [
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: `${s.epochs}/10`, lbl: 'EPOCHS SEALED' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 276;
                ctx.fillStyle = 'rgba(34, 24, 12, 0.88)';
                ctx.strokeStyle = 'rgba(255, 216, 118, 0.72)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 66);

                ctx.fillStyle = '#dcc082';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            // 10 Sealed Epoch Medallions (I ✓ through X ✓)
            ctx.fillStyle = '#f2d088';
            ctx.font = '700 15px "Segoe UI", sans-serif';
            ctx.fillText('TEN SEALED HISTORICAL EPOCHS', 600, 444);

            EPOCHS.forEach((ep, i) => {
                const mx = 104 + i * 100;
                const my = 468;
                ctx.fillStyle = 'rgba(66, 46, 16, 0.92)';
                ctx.strokeStyle = '#ffd978';
                ctx.lineWidth = 1.6;
                ctx.fillRect(mx, my, 90, 56);
                ctx.strokeRect(mx, my, 90, 56);

                ctx.fillStyle = '#fff2be';
                ctx.font = '700 18px Georgia, serif';
                ctx.fillText(`${ep.num} ✓`, mx + 45, my + 27);

                ctx.fillStyle = '#e0c688';
                ctx.font = '600 10px "Segoe UI", sans-serif';
                ctx.fillText(ep.lbl.toUpperCase(), mx + 45, my + 45);
            });

            // Golden bottom bar
            const grad = ctx.createLinearGradient(150, 554, 1050, 554);
            grad.addColorStop(0, '#9e6a1e');
            grad.addColorStop(0.5, '#ffd978');
            grad.addColorStop(1, '#fff3bf');
            ctx.fillStyle = grad;
            ctx.fillRect(150, 554, 900, 8);

            ctx.fillStyle = '#cbb37c';
            ctx.font = '600 16px "Segoe UI", sans-serif';
            ctx.fillText('HALF-CENTURY SEALED  ·  ALL 9/9 SCREENS LIVING  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 598);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-50-act-golden-jubilee.png';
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
                `<span class="g50f-ep"><b>${ep.num} ✓</b><small>${ep.lbl}</small></span>`
            ).join('');

            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="g50f-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="g50f-shell">` +
                    `<div class="g50f-hero">` +
                        `<div class="g50f-eyebrow">ACT L · 50 COMPLETE ACTS · 10/10 EPOCHS SEALED · WAVE CCL (250!!)</div>` +
                        `<h3>🏆 50-Act Golden Jubilee &amp; 10-Epoch Grand Finale</h3>` +
                        `<p>Half a century of dark-fantasy craft — <strong>all 9/9 screens living</strong>, <strong>${s.gigaWaves} Giga-Waves</strong>, and <strong>${s.tools} Live Veteran Systems</strong> sealed under one unified golden crown!</p>` +
                    `</div>` +
                    `<div class="g50f-kpis">` +
                        `<div class="g50f-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="g50f-kpi"><strong>${s.epochs}/10</strong><span>EPOCHS SEALED</span></div>` +
                        `<div class="g50f-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="g50f-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="g50f-epochs">${epochBadges}</div>` +
                    `<div class="g50f-panel">` +
                        `<h4>✨ Act L Live Audition (${s.stance} · ${s.aftermathMounts}/3 aftermath · ${s.deals} deals)</h4>` +
                        `<div class="g50f-pills">` +
                            `<button type="button" class="g50f-pill" onclick="BristolGaugeCinema.previewStance('log')">⚖️ Stance Glow</button>` +
                            `<button type="button" class="g50f-pill" onclick="AftermathScreenCinema.previewAftermath()">✨ Aftermath FX</button>` +
                            `<button type="button" class="g50f-pill" onclick="DeckPileCinema.pulseDeal()">🃏 Deck Swirl</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="g50f-actions">` +
                        `<button type="button" class="g50f-cta" onclick="Golden50Finale.exportPlaque(true)">🏆 Export 50-Act Golden Jubilee PNG (1200×675)</button>` +
                        `<button type="button" class="g50f-sec" onclick="Golden50Finale.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="g50f-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 50-Act Golden Jubilee · 10-Epoch Grand Finale', html, null, 'Close Golden Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Golden50Finale = Golden50Finale;
})();
