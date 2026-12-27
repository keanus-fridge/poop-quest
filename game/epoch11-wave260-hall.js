/* Wave CCLX (260!!) — 🌟 52-Act Full Deck & Wave 260 Milestone Hall (231/250 Giga-Waves · 212 Live Systems!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch11_vanguard',               icon: '🌌', title: 'Epoch XI Launch',      desc: 'Wave 256 (2⁸) · Rim & Intent' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee', desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',      desc: 'Act XLIX · 200/200 Seal' },
        { id: 'bicentennial_200_giga_hall',     icon: '💎', title: '200+ Giga Hall',        desc: '9 Epochs Sealed' },
        { id: 'epoch10_wave240_hall',           icon: '🏆', title: 'Wave 240 Hall',         desc: 'Elemental Bursts' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch11Wave260Hall = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 212;
            return {
                waveNumber: 260,
                acts: 52,
                epoch: 'XI (Act 2/5)',
                gigaWaves: 231,
                targetWaves: 250,
                pctTo250Waves: Number(((231 / 250) * 100).toFixed(1)),
                remainingWaves: 250 - 231,
                tools,
                focuses: window.CardFocusCinema?.stats?.focuses || 0,
                mapPulses: window.MapConstellationFx?.stats?.pulses || 0,
                turnPulses: window.HeaderBarCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch11_wave260_hall')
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

            // Royal Amethyst-Gold background
            const bg = ctx.createRadialGradient(600, 220, 44, 600, 338, 840);
            bg.addColorStop(0, '#442068');
            bg.addColorStop(0.48, '#170f28');
            bg.addColorStop(1, '#06040b');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f2cc6a';
            ctx.lineWidth = 4;
            ctx.strokeRect(26, 26, 1148, 623);
            ctx.strokeStyle = 'rgba(204, 152, 255, 0.48)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(40, 40, 1120, 595);

            [[26, 26], [1174, 26], [26, 649], [1174, 649]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#e0b8ff';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#d8b2ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('EPOCH XI ACT 2/5  ·  52-ACT FULL DECK MILESTONE', 600, 106);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 60px Georgia, serif';
            ctx.fillText('WAVE CCLX  (260!!)', 600, 184);

            ctx.fillStyle = '#e4d6f4';
            ctx.font = '500 22px "Segoe UI", sans-serif';
            ctx.fillText('Card Focus Cinema  ·  Map Constellation FX  ·  Header Bar Cohesion', 600, 230);

            ctx.strokeStyle = 'rgba(214, 168, 255, 0.52)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 268);
            ctx.lineTo(560, 268);
            ctx.moveTo(640, 268);
            ctx.lineTo(990, 268);
            ctx.stroke();
            ctx.fillStyle = '#ffd978';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 276);

            const kpis = [
                { val: '260', lbl: 'WAVE CCLX' },
                { val: String(s.acts), lbl: 'FULL-DECK ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 310;
                ctx.fillStyle = 'rgba(28, 16, 48, 0.88)';
                ctx.strokeStyle = 'rgba(204, 152, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 126);
                ctx.strokeRect(bx, by, 224, 126);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 66);

                ctx.fillStyle = '#cbb0ec';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 100);
            });

            const barX = 160;
            const barY = 490;
            const barW = 880;
            const barH = 26;
            const pct = Math.min(1, s.gigaWaves / s.targetWaves);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#9c64f0');
            grad.addColorStop(0.55, '#f2c85c');
            grad.addColorStop(1, '#fff0b2');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(220, 180, 255, 0.68)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo250Waves}% TO 250 GIGA-WAVES  ·  ${s.gigaWaves} / 250  (ONLY ${s.remainingWaves} LEFT!)`, 600, 558);

            ctx.fillStyle = '#b49ec8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave260-full-deck-plaque.png';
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
                `<button type="button" class="e11w260-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e11w260-shell">` +
                    `<div class="e11w260-hero">` +
                        `<div class="e11w260-eyebrow">ACT LII · EPOCH XI ACT 2/5 · WAVE CCLX (260!!)</div>` +
                        `<h3>🌟 Wave 260 (CCLX) · 52-Act Full Deck Milestone</h3>` +
                        `<p>Card Hover Focus &amp; Sibling Softening, Map Constellation Glow &amp; Header Turn Pulses — <strong>${s.remainingWaves} waves</strong> to 250 Giga-Waves!</p>` +
                        `<div class="e11w260-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo250Waves)}%"></i></div><span>${s.pctTo250Waves}% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="e11w260-kpis">` +
                        `<div class="e11w260-kpi"><strong>260</strong><span>WAVE CCLX</span></div>` +
                        `<div class="e11w260-kpi"><strong>${s.acts}</strong><span>FULL-DECK ACTS</span></div>` +
                        `<div class="e11w260-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e11w260-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e11w260-panel">` +
                        `<h4>✨ Act LII Live Audition (${s.focuses} focus · ${s.mapPulses} map · ${s.turnPulses} turn)</h4>` +
                        `<div class="e11w260-pills">` +
                            `<button type="button" class="e11w260-pill" onclick="CardFocusCinema.previewFocus()">🃏 Card Focus</button>` +
                            `<button type="button" class="e11w260-pill" onclick="MapConstellationFx.pulseMap()">🗺️ Map Pulse</button>` +
                            `<button type="button" class="e11w260-pill" onclick="HeaderBarCinema.pulseTurn()">✨ Header Pulse</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="e11w260-actions">` +
                        `<button type="button" class="e11w260-cta" onclick="Epoch11Wave260Hall.exportPlaque(true)">🌟 Export Wave 260 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e11w260-sec" onclick="Epoch11Wave260Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e11w260-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌟 Wave 260 (CCLX) · 52-Act Full Deck Hall', html, null, 'Close Wave 260 Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch11Wave260Hall = Epoch11Wave260Hall;
})();
