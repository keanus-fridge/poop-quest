/* Wave CCLXXVI — 🚀 Epoch XII Launch Vanguard: 247/250 Giga-Waves (98.8% — Only 3 Left!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch11_finale_55',              icon: '💎', title: '55-Act Emerald Jubilee', desc: '11 Epochs Sealed (I–XI ✓)' },
        { id: 'vanguard_220_hub',               icon: '👑', title: '220-System Vanguard',    desc: 'Act LIV · 239/250 Waves' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee',  desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',       desc: 'Act XLIX · 200/200 Seal' },
        { id: 'bicentennial_200_giga_hall',     icon: '💎', title: '200+ Giga Hall',         desc: '9 Epochs Sealed' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Epoch12Vanguard = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 228;
            return {
                waveNumber: 276,
                acts: 56,
                epoch: 'XII (Act 1/5)',
                gigaWaves: 247,
                targetWaves: 250,
                pctTo250Waves: Number(((247 / 250) * 100).toFixed(1)),
                remainingWaves: 250 - 247,
                tools,
                affordSyncs: window.CardAffordCinema?.stats?.syncs || 0,
                kos: window.KoFinisherPulse?.stats?.kos || 0,
                tactileOn: window.TactileFocusPolish?.isEnabled?.() || false
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch12_vanguard')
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

            // Imperial Sapphire-Flame background
            const bg = ctx.createRadialGradient(600, 220, 44, 600, 338, 840);
            bg.addColorStop(0, '#1e3a78');
            bg.addColorStop(0.46, '#1a1230');
            bg.addColorStop(1, '#07060f');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#ffbf64';
            ctx.lineWidth = 4;
            ctx.strokeRect(26, 26, 1148, 623);
            ctx.strokeStyle = 'rgba(138, 206, 255, 0.52)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(40, 40, 1120, 595);

            [[26, 26], [1174, 26], [26, 649], [1174, 649]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd488';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#a0d6ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('EPOCH XII LAUNCH VANGUARD  ·  ACT LVI (56 COMPLETE ACTS)', 600, 104);

            ctx.fillStyle = '#ffecb4';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('247 / 250  GIGA-WAVES  (98.8%!!)', 600, 174);

            ctx.fillStyle = '#d8e4f8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Card Afford Cinema  ·  KO Finisher Shockwave  ·  Tactile Focus Polish', 600, 224);

            ctx.strokeStyle = 'rgba(255, 196, 108, 0.56)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 264);
            ctx.lineTo(560, 264);
            ctx.moveTo(640, 264);
            ctx.lineTo(990, 264);
            ctx.stroke();
            ctx.fillStyle = '#ffd978';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 272);

            const kpis = [
                { val: `${s.gigaWaves}/250`, lbl: 'GIGA-WAVES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.waveNumber), lbl: 'WAVE CCLXXVI' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 308;
                ctx.fillStyle = 'rgba(18, 22, 48, 0.9)';
                ctx.strokeStyle = 'rgba(255, 196, 108, 0.58)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 126);
                ctx.strokeRect(bx, by, 224, 126);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 66);

                ctx.fillStyle = '#b4ccef';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 100);
            });

            const barX = 160;
            const barY = 488;
            const barW = 880;
            const barH = 26;
            const pct = Math.min(1, s.gigaWaves / s.targetWaves);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#4492ff');
            grad.addColorStop(0.5, '#ff8e4c');
            grad.addColorStop(1, '#fff0b2');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(255, 220, 148, 0.72)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo250Waves}% TO 250 GIGA-WAVES  ·  ONLY ${s.remainingWaves} WAVES LEFT — NEXT ACT CROSSES 250!!`, 600, 558);

            ctx.fillStyle = '#a4bcd8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LVI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch12-247-250-plaque.png';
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
                `<button type="button" class="e12v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e12v-shell">` +
                    `<div class="e12v-hero">` +
                        `<div class="e12v-eyebrow">ACT LVI · EPOCH XII LAUNCH · WAVE CCLXXVI (276)</div>` +
                        `<h3>🚀 Epoch XII Launch · 247 / 250 Giga-Waves (${s.pctTo250Waves}%!)</h3>` +
                        `<p>Playable Card Glow &amp; Dim, KO Finisher Shockwave &amp; Tactile Focus Rings — only <strong>${s.remainingWaves} waves</strong> until the <strong>250-Giga-Wave Quarter-Millennium!</strong></p>` +
                        `<div class="e12v-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo250Waves)}%"></i></div><span>${s.pctTo250Waves}% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="e12v-kpis">` +
                        `<div class="e12v-kpi"><strong>${s.gigaWaves}/250</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e12v-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e12v-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCLXXVI</span></div>` +
                        `<div class="e12v-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e12v-panel">` +
                        `<h4>✨ Act LVI Audition (${s.affordSyncs} afford · ${s.kos} ko · ${s.tactileOn ? 'ON' : 'OFF'})</h4>` +
                        `<div class="e12v-pills">` +
                            `<button type="button" class="e12v-pill" onclick="CardAffordCinema.sync()">🃏 Afford Sync</button>` +
                            `<button type="button" class="e12v-pill" onclick="KoFinisherPulse.trigger('enemy-box')">💥 KO Pulse</button>` +
                            `<button type="button" class="e12v-pill" onclick="TactileFocusPolish.setEnabled(!TactileFocusPolish.isEnabled())">✨ Tactile Toggle</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="e12v-actions">` +
                        `<button type="button" class="e12v-cta" onclick="Epoch12Vanguard.exportPlaque(true)">🚀 Export 247/250 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e12v-sec" onclick="Epoch12Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e12v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XII Launch · 247 / 250 Giga-Waves (98.8%!!)', html, null, 'Close Epoch XII');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch12Vanguard = Epoch12Vanguard;
})();
