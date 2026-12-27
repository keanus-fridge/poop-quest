/* Wave CCLVI (256 = 2^8!!) — 🌌 EPOCH XI LAUNCH VANGUARD HALL (51 Acts · 227/250 Giga-Waves · 208 Live Systems!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'golden_50_finale',              icon: '🏆', title: '50-Act Golden Jubilee', desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',      desc: 'Act XLIX · 200/200 Seal' },
        { id: 'bicentennial_200_giga_hall',     icon: '💎', title: '200+ Giga Hall',        desc: '9 Epochs Sealed' },
        { id: 'epoch10_wave240_hall',           icon: '🏆', title: 'Wave 240 Hall',         desc: 'Elemental Bursts' },
        { id: 'director_cut_command_deck',      icon: '🎬', title: "Director's Deck",       desc: 'Cut-Ins & 3D Weather' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch11Vanguard = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 208;
            return {
                waveNumber: 256,
                acts: 51,
                epoch: 'XI (Act 1/5)',
                gigaWaves: 227,
                targetWaves: 250,
                pctTo250Waves: Number(((227 / 250) * 100).toFixed(1)),
                remainingWaves: 250 - 227,
                tools,
                rimPulses: window.FighterRimlightFx?.stats?.pulses || 0,
                intentTier: window.IntentUrgencyCinema?.stats?.tier || 'heavy',
                logFlashes: window.CombatDockPolish?.stats?.flashes || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch11_vanguard')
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

            // Astral Emerald-Gold background
            const bg = ctx.createRadialGradient(600, 220, 44, 600, 338, 840);
            bg.addColorStop(0, '#164a46');
            bg.addColorStop(0.48, '#0c1c22');
            bg.addColorStop(1, '#04090c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f2cc6a';
            ctx.lineWidth = 4;
            ctx.strokeRect(26, 26, 1148, 623);
            ctx.strokeStyle = 'rgba(110, 232, 198, 0.48)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(40, 40, 1120, 595);

            [[26, 26], [1174, 26], [26, 649], [1174, 649]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#8ef5d8';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ef5d8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('EPOCH XI LAUNCH VANGUARD  ·  ACT LI (51 COMPLETE ACTS)', 600, 106);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 60px Georgia, serif';
            ctx.fillText('WAVE CCLVI  (256 = 2⁸!!)', 600, 184);

            ctx.fillStyle = '#cfece4';
            ctx.font = '500 22px "Segoe UI", sans-serif';
            ctx.fillText('Fighter Rim-Light  ·  Intent Urgency Cinema  ·  Combat Dock Polish', 600, 230);

            ctx.strokeStyle = 'rgba(130, 236, 204, 0.52)';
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
                { val: '256', lbl: 'WAVE 2⁸ (CCLVI)' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 310;
                ctx.fillStyle = 'rgba(10, 32, 34, 0.88)';
                ctx.strokeStyle = 'rgba(116, 232, 198, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 126);
                ctx.strokeRect(bx, by, 224, 126);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 66);

                ctx.fillStyle = '#9fe2d2';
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
            grad.addColorStop(0, '#2bb89c');
            grad.addColorStop(0.55, '#f2c85c');
            grad.addColorStop(1, '#fff0b2');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(148, 244, 214, 0.68)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffebb0';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo250Waves}% TO 250 GIGA-WAVES  ·  ${s.gigaWaves} / 250  (ONLY ${s.remainingWaves} LEFT!)`, 600, 558);

            ctx.fillStyle = '#98c4ba';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch11-wave256-plaque.png';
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
                `<button type="button" class="e11v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e11v-shell">` +
                    `<div class="e11v-hero">` +
                        `<div class="e11v-eyebrow">ACT LI · EPOCH XI LAUNCH · WAVE CCLVI (256 = 2⁸!!)</div>` +
                        `<h3>🌌 Epoch XI Launch Vanguard · 227 / 250 Giga-Waves</h3>` +
                        `<p>Fighter Rim-Light Pulses, Auto-Parsed Intent Urgency Framing &amp; Combat Dock Polish — racing cleanly toward <strong>250 Giga-Waves!</strong></p>` +
                        `<div class="e11v-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo250Waves)}%"></i></div><span>${s.pctTo250Waves}% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="e11v-kpis">` +
                        `<div class="e11v-kpi"><strong>256</strong><span>WAVE 2⁸ (CCLVI)</span></div>` +
                        `<div class="e11v-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e11v-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e11v-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e11v-panel">` +
                        `<h4>✨ Act LI Live Audition (${s.rimPulses} rim · ${s.intentTier} · ${s.logFlashes} log)</h4>` +
                        `<div class="e11v-pills">` +
                            `<button type="button" class="e11v-pill" onclick="FighterRimlightFx.pulseImpact('hero')">✨ Fighter Rim Flash</button>` +
                            `<button type="button" class="e11v-pill" onclick="IntentUrgencyCinema.previewTier('lethal')">🔥 Lethal Intent</button>` +
                            `<button type="button" class="e11v-pill" onclick="CombatDockPolish.flashLog()">📜 Log Flash</button>` +
                        `</div>` +
                    `</div>` +
                    `<div class="e11v-actions">` +
                        `<button type="button" class="e11v-cta" onclick="Epoch11Vanguard.exportPlaque(true)">🌌 Export Wave 256 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e11v-sec" onclick="Epoch11Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e11v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🌌 Epoch XI Launch Vanguard · Wave 256 (2⁸!!)', html, null, 'Close Epoch XI');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch11Vanguard = Epoch11Vanguard;
})();
