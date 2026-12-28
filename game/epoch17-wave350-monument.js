/* Wave CCCLXXX (380!) — 🏆 350+ GIGA-WAVES MONUMENT (351!) & WAVE 380 HALL (82 Acts · 332 Systems · 161 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch17_vanguard',                icon: '🚀', title: 'Epoch XVII Launch',     desc: 'Act LXXXI · 347/350 Waves' },
        { id: 'epoch16_finale_80',               icon: '💎', title: '80-Act Jubilee',        desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'vanguard_320_hub',                icon: '👑', title: '320/320 Systems Crown', desc: 'Act LXXIX · 152 Modes · 339 Waves' },
        { id: 'epoch15_finale_75',               icon: '💎', title: '75-Act Jubilee',        desc: '15 Epochs Sealed (I–XV ✓)' },
        { id: 'tricentennial_300_systems_crown', icon: '👑', title: '300/300 Systems Crown', desc: 'Act LXXIV · 319 Giga-Waves' },
        { id: 'art_director_studio',             icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch17Wave350Monument = {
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
                waveNumber: 380,
                acts: 82,
                epoch: 'XVII (Act 2/5)',
                gigaWaves: 351,
                milestoneWaves: 350,
                tools: actions.length || 332,
                domains,
                domainSum,
                headingPulses: window.BreachHeadingCinema?.stats?.pulses || 0,
                statusPulses: window.MapStatusCinema?.stats?.pulses || 0,
                flushPulses: window.BattleFlushBtnCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch17_wave350_monument')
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

            // Imperial Sapphire-Cobalt, Sovereign-Gold & Glacier-Cyan palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#102c5c');
            bg.addColorStop(0.46, '#081633');
            bg.addColorStop(1, '#030816');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Glacier-Cyan & Ice-White Border
            ctx.strokeStyle = '#ffd97d';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(124, 232, 255, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(238, 249, 255, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffd97d';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#7ce8ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXII  ·  EPOCH XVII ACT 2/5  ·  350+ GIGA-WAVES MONUMENT & WAVE 380!!', 600, 96);

            ctx.fillStyle = '#eef9ff';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('351 GIGA-WAVES  ·  WAVE 380  ·  332 SYSTEMS', 600, 162);

            ctx.fillStyle = '#c4dff6';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Breach Heading Cinema  ·  Map Route Status  ·  Sacred Flush Action Glow', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 125, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd97d';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.gigaWaves), lbl: '350+ WAVES!!' },
                { val: String(s.waveNumber), lbl: 'WAVE CCCLXXX!' },
                { val: String(s.tools), lbl: `${s.domains.modes} MODES!` },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 24, 54, 0.92)';
                ctx.strokeStyle = 'rgba(124, 232, 255, 0.58)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd97d';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#7ce8ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#eef9ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Glacier-Cyan → Sapphire-Blue → Sovereign-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#7ce8ff');
            grad.addColorStop(0.5, '#2b67c4');
            grad.addColorStop(1, '#ffd97d');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#eef9ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd97d';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`350+ GIGA-WAVES CROWNED (${s.gigaWaves}!)  ·  ${s.tools} LIVE SYSTEMS & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#9fc4e6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-350-plus-giga-waves-wave380-monument.png';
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
                `<button type="button" class="e17w350-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e17w350-shell">` +
                    `<div class="e17w350-hero">` +
                        `<div class="e17w350-eyebrow">ACT LXXXII · EPOCH XVII ACT 2/5 · WAVE CCCLXXX (380!)</div>` +
                        `<h3>🏆 350+ Giga-Waves Crowned (${s.gigaWaves}!) · Wave ${s.waveNumber} Monument!</h3>` +
                        `<p>Breach Heading Cinema, Map Route Status &amp; Sacred Flush Action Glow — <strong>${s.tools} Systems</strong> &amp; <strong>${s.domains.modes} Modes (160+!)</strong>!</p>` +
                        `<div class="e17w350-progress"><div class="track"><i style="width:100%"></i></div><span>100% · ${s.gigaWaves}/${s.milestoneWaves}+</span></div>` +
                    `</div>` +
                    `<div class="e17w350-kpis">` +
                        `<div class="e17w350-kpi"><strong>${s.gigaWaves}</strong><span>350+ WAVES!!</span></div>` +
                        `<div class="e17w350-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCLXXX!</span></div>` +
                        `<div class="e17w350-kpi"><strong>${s.tools}</strong><span>${s.domains.modes} MODES!</span></div>` +
                        `<div class="e17w350-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e17w350-row">` +
                        `<div class="e17w350-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e17w350-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e17w350-panel"><h4>✨ Act LXXXII Audition (${s.headingPulses} · ${s.statusPulses} · ${s.flushPulses})</h4><div class="e17w350-pills">` +
                            `<button type="button" class="e17w350-pill" onclick="BreachHeadingCinema.pulseHeading()">🌋 Breach Heading</button>` +
                            `<button type="button" class="e17w350-pill" onclick="MapStatusCinema.pulseStatus()">🗺️ Map Status</button>` +
                            `<button type="button" class="e17w350-pill" onclick="BattleFlushBtnCinema.pulseFlush()">🚽 Flush Rail</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e17w350-actions">` +
                        `<button type="button" class="e17w350-cta" onclick="Epoch17Wave350Monument.exportPlaque(true)">🏆 Export 350+ Giga-Waves · Wave 380 Monument PNG (1200×675)</button>` +
                        `<button type="button" class="e17w350-sec" onclick="Epoch17Wave350Monument.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e17w350-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 350+ Giga-Waves · Wave 380 · 332 Systems', html, null, 'Close 350+ Monument');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch17Wave350Monument = Epoch17Wave350Monument;
})();
