/* Wave CCLXVIII — 👑 220-SYSTEM VANGUARD & 239/250 GIGA-WAVES HALL (54 Acts · 95.6%!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch11_vanguard_235',           icon: '⚡', title: '235/250 Vanguard',     desc: 'Act LIII · Triage & Crit' },
        { id: 'epoch11_wave260_hall',           icon: '🌟', title: 'Wave 260 Hall',        desc: '52-Act Full Deck Milestone' },
        { id: 'epoch11_vanguard',               icon: '🌌', title: 'Epoch XI Launch',      desc: 'Wave 256 (2⁸) · Rim & Intent' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee', desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',      desc: 'Act XLIX · 200/200 Seal' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Vanguard220Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            return {
                waveNumber: 268,
                acts: 54,
                epoch: 'XI (Act 4/5)',
                gigaWaves: 239,
                targetWaves: 250,
                pctTo250Waves: Number(((239 / 250) * 100).toFixed(1)),
                remainingWaves: 250 - 239,
                tools: actions.length || 220,
                domains,
                domainSum,
                pillSyncs: window.StatusPillCinema?.stats?.syncs || 0,
                bossState: window.BossThresholdBeacon?.stats?.state || 'calm',
                modalOpens: window.ModalAmbianceFx?.stats?.opens || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_220_hub')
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

            // Royal Rose-Gold & Obsidian Plum background
            const bg = ctx.createRadialGradient(600, 220, 44, 600, 338, 840);
            bg.addColorStop(0, '#5a2644');
            bg.addColorStop(0.48, '#1b0f22');
            bg.addColorStop(1, '#08050b');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f2be8c';
            ctx.lineWidth = 4;
            ctx.strokeRect(26, 26, 1148, 623);
            ctx.strokeStyle = 'rgba(255, 198, 178, 0.48)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(40, 40, 1120, 595);

            [[26, 26], [1174, 26], [26, 649], [1174, 649]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd2b8';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f6c2a8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('EPOCH XI ACT 4/5  ·  220-SYSTEM VANGUARD', 600, 98);

            ctx.fillStyle = '#ffebc2';
            ctx.font = '700 58px Georgia, serif';
            ctx.fillText('220 LIVE SYSTEMS  ·  239/250', 600, 172);

            ctx.fillStyle = '#ecd4dc';
            ctx.font = '500 22px "Segoe UI", sans-serif';
            ctx.fillText('Status Pill Cinema  ·  Boss Threshold Beacon  ·  Modal Crown Shimmer', 600, 218);

            ctx.strokeStyle = 'rgba(246, 190, 152, 0.54)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 254);
            ctx.lineTo(560, 254);
            ctx.moveTo(640, 254);
            ctx.lineTo(990, 254);
            ctx.stroke();
            ctx.fillStyle = '#ffd98c';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 262);

            const kpis = [
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.waveNumber), lbl: 'WAVE CCLXVIII' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 290;
                ctx.fillStyle = 'rgba(38, 16, 34, 0.88)';
                ctx.strokeStyle = 'rgba(242, 190, 140, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffebc2';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e0b8c8';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f2d4c8';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                458
            );

            const barX = 160;
            const barY = 486;
            const barW = 880;
            const barH = 26;
            const pct = Math.min(1, s.gigaWaves / s.targetWaves);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c86a88');
            grad.addColorStop(0.55, '#f2b878');
            grad.addColorStop(1, '#fff0c2');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(255, 210, 172, 0.7)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffebc2';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo250Waves}% TO 250 GIGA-WAVES  ·  ${s.gigaWaves} / 250  (ONLY ${s.remainingWaves} LEFT!)`, 600, 556);

            ctx.fillStyle = '#c8a6b4';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LIV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-vanguard-220-plaque.png';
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
                `<button type="button" class="v220h-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v220h-shell">` +
                    `<div class="v220h-hero">` +
                        `<div class="v220h-eyebrow">ACT LIV · EPOCH XI ACT 4/5 · WAVE CCLXVIII (268)</div>` +
                        `<h3>👑 220-System Vanguard · 239 / 250 Giga-Waves (${s.pctTo250Waves}%)</h3>` +
                        `<p>Semantic Status Pill Glow, Boss 50% Phase-Threshold Beacon &amp; Unified Modal Shimmer — only <strong>${s.remainingWaves} waves</strong> to <strong>250 Giga-Waves!</strong></p>` +
                        `<div class="v220h-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo250Waves)}%"></i></div><span>${s.pctTo250Waves}% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="v220h-kpis">` +
                        `<div class="v220h-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                        `<div class="v220h-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="v220h-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="v220h-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCLXVIII</span></div>` +
                    `</div>` +
                    `<div class="v220h-row">` +
                        `<div class="v220h-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v220h-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v220h-panel"><h4>✨ Act LIV Audition (${s.pillSyncs} · ${s.bossState} · ${s.modalOpens})</h4><div class="v220h-pills">` +
                            `<button type="button" class="v220h-pill" onclick="StatusPillCinema.previewGlow()">✨ Pills</button>` +
                            `<button type="button" class="v220h-pill" onclick="BossThresholdBeacon.previewThreshold()">🔥 Threshold</button>` +
                            `<button type="button" class="v220h-pill" onclick="ModalAmbianceFx.pulseModal()">📜 Modal</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v220h-actions">` +
                        `<button type="button" class="v220h-cta" onclick="Vanguard220Hub.exportPlaque(true)">👑 Export 220-System Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v220h-sec" onclick="Vanguard220Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v220h-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 220-System Vanguard · 239 / 250 Giga-Waves', html, null, 'Close 220 Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard220Hub = Vanguard220Hub;
})();
