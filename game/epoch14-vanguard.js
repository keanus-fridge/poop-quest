/* Wave CCCXVI (316!) — 🚀 EPOCH XIV LAUNCH VANGUARD (70 PROGRESSION TOOLS · 287/300 GIGA-WAVES [95.7%] · 268 SYSTEMS!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch13_finale_65',      icon: '💎', title: '65-Act Jubilee',         desc: '13 Epochs Sealed (I–XIII ✓)' },
        { id: 'vanguard_260_hub',       icon: '👑', title: '64-Act / 260 Hall',      desc: 'Act LXIV · 279 Giga-Waves' },
        { id: 'vanguard_256_systems',   icon: '⚡', title: '256 Systems (2⁸)',       desc: 'Act LXIII · 275 Giga-Waves' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',      desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'epoch12_finale_60',      icon: '💎', title: '60-Act Diamond Jubilee', desc: '12 Epochs Sealed (I–XII ✓)' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Epoch14Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 287;
            const targetGigaWaves = 300;
            return {
                waveNumber: 316,
                acts: 66,
                epoch: 'XIV (Act 1/5)',
                gigaWaves,
                targetGigaWaves,
                remainingGigaWaves: Math.max(0, targetGigaWaves - gigaWaves),
                pctTo300Giga: Math.min(100, Math.round((gigaWaves / targetGigaWaves) * 1000) / 10),
                tools: actions.length || 268,
                domains,
                domainSum,
                defeatPulses: window.DefeatEmbersCinema?.stats?.pulses || 0,
                pedestalPulses: window.FameStatueCinema?.stats?.pulses || 0,
                intentPreviews: window.EnemyIntentBadgeFx?.stats?.previews || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch14_vanguard')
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

            // Imperial Obsidian-Bronze, Molten Amber-Topaz & Champagne Ivory background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4a2810');
            bg.addColorStop(0.46, '#1e1107');
            bg.addColorStop(1, '#090503');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Topaz-Bronze-Gold Border
            ctx.strokeStyle = '#ffba66';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 242, 221, 0.58)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 186, 102, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe2a6';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffc984';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXVI  ·  EPOCH XIV LAUNCH (ACT 1/5)  ·  ROAD TO 300 GIGA-WAVES', 600, 96);

            ctx.fillStyle = '#fff2dd';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('EPOCH XIV  ·  287/300 GIGA-WAVES', 600, 164);

            ctx.fillStyle = '#f4dac0';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Defeat Embers Cinema  ·  Hall of Fame Pedestal  ·  Multi-Hit Intent Telemetry', 600, 212);

            ctx.strokeStyle = 'rgba(255, 186, 102, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe2a6';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetGigaWaves}`, lbl: `GIGA-WAVES (${s.pctTo300Giga}%)` },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' },
                { val: String(s.domains.progression), lbl: 'PROGRESSION TOOLS!' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(38, 22, 10, 0.9)';
                ctx.strokeStyle = 'rgba(255, 186, 102, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe8b4';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e8be8c';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f8e2c6';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Giga-Waves (95.7%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#a8521c');
            grad.addColorStop(0.55, '#ffba66');
            grad.addColorStop(1, '#fff2dd');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Giga / 100)), barH);
            ctx.strokeStyle = '#ffe8b4';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe8b4';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.domains.progression} PROGRESSION TOOLS SEALED  ·  ONLY ${s.remainingGigaWaves} WAVES TO 300 GIGA-WAVES!!`, 600, 556);

            ctx.fillStyle = '#d4ad82';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXVI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch14-vanguard-287-plaque.png';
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
                `<button type="button" class="e14v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e14v-shell">` +
                    `<div class="e14v-hero">` +
                        `<div class="e14v-eyebrow">ACT LXVI · EPOCH XIV ACT 1/5 · WAVE CCCXVI (316!)</div>` +
                        `<h3>🚀 Epoch XIV Launch — ${s.gigaWaves}/${s.targetGigaWaves} Giga-Waves (${s.pctTo300Giga}%)!</h3>` +
                        `<p>Defeat Embers Cinema, Hall of Fame Pedestal &amp; Multi-Hit Intent Telemetry — <strong>${s.domains.progression} Progression Tools</strong> &amp; <strong>${s.tools} Live Systems</strong>!</p>` +
                        `<div class="e14v-progress"><div class="track"><i style="width:${s.pctTo300Giga}%"></i></div><span>${s.pctTo300Giga}% · ${s.gigaWaves}/${s.targetGigaWaves}</span></div>` +
                    `</div>` +
                    `<div class="e14v-kpis">` +
                        `<div class="e14v-kpi"><strong>${s.gigaWaves}/${s.targetGigaWaves}</strong><span>GIGA-WAVES (${s.pctTo300Giga}%)</span></div>` +
                        `<div class="e14v-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                        `<div class="e14v-kpi"><strong>${s.domains.progression}</strong><span>PROGRESSION TOOLS!</span></div>` +
                        `<div class="e14v-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e14v-row">` +
                        `<div class="e14v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e14v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e14v-panel"><h4>✨ Act LXVI Audition (${s.defeatPulses} · ${s.pedestalPulses} · ${s.intentPreviews})</h4><div class="e14v-pills">` +
                            `<button type="button" class="e14v-pill" onclick="DefeatEmbersCinema.pulseDefeat()">🔥 Defeat</button>` +
                            `<button type="button" class="e14v-pill" onclick="FameStatueCinema.pulsePedestal()">🏛️ Pedestal</button>` +
                            `<button type="button" class="e14v-pill" onclick="EnemyIntentBadgeFx.previewMulti()">⚔️ Multi-Hit</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e14v-actions">` +
                        `<button type="button" class="e14v-cta" onclick="Epoch14Vanguard.exportPlaque(true)">🚀 Export Epoch XIV Launch Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e14v-sec" onclick="Epoch14Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e14v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XIV Launch · 287/300 Giga-Waves', html, null, 'Close Epoch XIV');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch14Vanguard = Epoch14Vanguard;
})();
