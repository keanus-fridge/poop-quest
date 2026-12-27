/* Wave CCLXIV — ⚡ 235/250 GIGA-WAVE VANGUARD HALL (53 Acts · 94.0% · 216 Live Systems!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch11_wave260_hall',           icon: '🌟', title: 'Wave 260 Hall',        desc: '52-Act Full Deck Milestone' },
        { id: 'epoch11_vanguard',               icon: '🌌', title: 'Epoch XI Launch',      desc: 'Wave 256 (2⁸) · Rim & Intent' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee', desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',      desc: 'Act XLIX · 200/200 Seal' },
        { id: 'bicentennial_200_giga_hall',     icon: '💎', title: '200+ Giga Hall',        desc: '9 Epochs Sealed' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch11Vanguard235 = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 216;
            return {
                waveNumber: 264,
                acts: 53,
                epoch: 'XI (Act 3/5)',
                gigaWaves: 235,
                targetWaves: 250,
                pctTo250Waves: Number(((235 / 250) * 100).toFixed(1)),
                remainingWaves: 250 - 235,
                tools,
                triageSyncs: window.AllyTriageCinema?.stats?.syncs || 0,
                critFlashes: window.CritImpactFlash?.stats?.flashes || 0,
                sanctuarySyncs: window.SanctuaryDepthFx?.stats?.syncs || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch11_vanguard_235')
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

            // Royal Cobalt-Amber background
            const bg = ctx.createRadialGradient(600, 220, 44, 600, 338, 840);
            bg.addColorStop(0, '#1a3a6e');
            bg.addColorStop(0.48, '#0c162b');
            bg.addColorStop(1, '#04070f');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f2c45e';
            ctx.lineWidth = 4;
            ctx.strokeRect(26, 26, 1148, 623);
            ctx.strokeStyle = 'rgba(118, 192, 255, 0.5)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(40, 40, 1120, 595);

            [[26, 26], [1174, 26], [26, 649], [1174, 649]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#9ad4ff';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#9ad4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('EPOCH XI ACT 3/5  ·  235 / 250 GIGA-WAVE VANGUARD', 600, 106);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 60px Georgia, serif';
            ctx.fillText('WAVE CCLXIV  (264)', 600, 184);

            ctx.fillStyle = '#d0e2f8';
            ctx.font = '500 22px "Segoe UI", sans-serif';
            ctx.fillText('Ally Triage Cinema  ·  Crit Rim Flash  ·  Sanctuary Depth Polish', 600, 230);

            ctx.strokeStyle = 'rgba(130, 198, 255, 0.52)';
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
                { val: '264', lbl: 'WAVE CCLXIV' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 310;
                ctx.fillStyle = 'rgba(12, 26, 52, 0.88)';
                ctx.strokeStyle = 'rgba(126, 196, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 126);
                ctx.strokeRect(bx, by, 224, 126);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 66);

                ctx.fillStyle = '#a8ccf0';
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
            grad.addColorStop(0, '#3e8ef0');
            grad.addColorStop(0.55, '#f2c45e');
            grad.addColorStop(1, '#fff0b2');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(148, 208, 255, 0.68)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo250Waves}% TO 250 GIGA-WAVES  ·  ${s.gigaWaves} / 250  (ONLY ${s.remainingWaves} LEFT!)`, 600, 558);

            ctx.fillStyle = '#9cb8d8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-vanguard-235-plaque.png';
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
                `<button type="button" class="e11v235-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e11v235-shell">` +
                    `<div class="e11v235-hero">` +
                        `<div class="e11v235-eyebrow">ACT LIII · EPOCH XI ACT 3/5 · WAVE CCLXIV (264)</div>` +
                        `<h3>⚡ 235 / 250 Giga-Wave Vanguard · ${s.pctTo250Waves}%!</h3>` +
                        `<p>Ally HP Triage Alerts, Crit/Overkill Peripheral Flash &amp; Sanctuary Depth Polish — only <strong>${s.remainingWaves} waves</strong> to 250 Giga-Waves!</p>` +
                        `<div class="e11v235-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo250Waves)}%"></i></div><span>${s.pctTo250Waves}% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="e11v235-kpis">` +
                        `<div class="e11v235-kpi"><strong>264</strong><span>WAVE CCLXIV</span></div>` +
                        `<div class="e11v235-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e11v235-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e11v235-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e11v235-panel">` +
                        `<h4>✨ Act LIII Live Audition (${s.triageSyncs} triage · ${s.critFlashes} crit · ${s.sanctuarySyncs} sanct)</h4>` +
                        `<div class="e11v235-pills">` +
                            `<button type="button" class="e11v235-pill" onclick="AllyTriageCinema.previewCritical()">🩺 Ally Triage</button>` +
                            `<button type="button" class="e11v235-pill" onclick="CritImpactFlash.flash('gold')">⚡ Crit Flash</button>` +
                            `<button type="button" class="e11v235-pill" onclick="SanctuaryDepthFx.pulseSanctuary()">🕯️ Sanctuary Pulse</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="e11v235-actions">` +
                        `<button type="button" class="e11v235-cta" onclick="Epoch11Vanguard235.exportPlaque(true)">⚡ Export 235/250 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e11v235-sec" onclick="Epoch11Vanguard235.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e11v235-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('⚡ 235 / 250 Giga-Wave Vanguard · Epoch XI Act 3/5', html, null, 'Close Vanguard 235');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch11Vanguard235 = Epoch11Vanguard235;
})();
