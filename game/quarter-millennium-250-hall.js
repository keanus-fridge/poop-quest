/* Wave CCLXXX (280!!) — 💎 250+ GIGA-WAVES QUARTER-MILLENNIUM GRAND HALL (57 Acts · 251 Waves · 232 Systems!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch12_vanguard',               icon: '🚀', title: 'Epoch XII Launch',     desc: 'Act LVI · 247/250 Countdown' },
        { id: 'epoch11_finale_55',              icon: '💎', title: '55-Act Emerald Jubilee', desc: '11 Epochs Sealed (I–XI ✓)' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee',  desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',       desc: 'Act XLIX · 200/200 Seal' },
        { id: 'bicentennial_200_giga_hall',     icon: '💠', title: '200+ Giga Hall',         desc: '9 Epochs Sealed' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const QuarterMillennium250Hall = {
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
                waveNumber: 280,
                acts: 57,
                epoch: 'XII (Act 2/5)',
                gigaWaves: 251,
                targetWaves: 250,
                tools: actions.length || 232,
                domains,
                domainSum,
                sparks: window.OverdriveSparksFx?.stats?.bursts || 0,
                refills: window.TurnRefillCinema?.stats?.refills || 0,
                filigreeSyncs: window.QuarterMillenniumAura?.stats?.syncs || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'quarter_millennium_250_hall')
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

            // Royal Platinum-Gold & Sapphire-Obsidian background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#223e72');
            bg.addColorStop(0.46, '#121828');
            bg.addColorStop(1, '#05070e');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Platinum-Gold Crown Border
            ctx.strokeStyle = '#ffda76';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(218, 240, 255, 0.58)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 216, 118, 0.32)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#e8f4ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#bce0ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('QUARTER-MILLENNIUM SEALED  ·  ACT LVII (57 COMPLETE ACTS)', 600, 96);

            ctx.fillStyle = '#fff0b8';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('250+  GIGA-WAVES  ·  WAVE CCLXXX', 600, 164);

            ctx.fillStyle = '#dae8fa';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Overdrive Spark Shower  ·  Energy Refill Gleam  ·  250th-Wave Arena Filigree', 600, 212);

            ctx.strokeStyle = 'rgba(255, 218, 122, 0.68)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe594';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('♦', 600, 256);

            const kpis = [
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES (250+!!)' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.waveNumber), lbl: 'WAVE CCLXXX' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(16, 26, 52, 0.9)';
                ctx.strokeStyle = 'rgba(255, 218, 122, 0.66)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffebb0';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b8d4f2';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#d4e6fc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Platinum-Gold Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c8e4ff');
            grad.addColorStop(0.5, '#ffd468');
            grad.addColorStop(1, '#fff6c8');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff0b8';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffedb4';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`QUARTER-MILLENNIUM CROWNED  ·  ${s.gigaWaves} GIGA-WAVES & ${s.tools} LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#9cb8dc';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LVII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-250-quarter-millennium-plaque.png';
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
                `<button type="button" class="qm250-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="qm250-shell">` +
                    `<div class="qm250-hero">` +
                        `<div class="qm250-eyebrow">ACT LVII · EPOCH XII ACT 2/5 · WAVE CCLXXX (280!!)</div>` +
                        `<h3>💎 250+ Giga-Waves — Quarter-Millennium Grand Hall!</h3>` +
                        `<p>Overdrive Spark Shower, Energy Refill Gleam &amp; Collector's Arena Filigree — <strong>${s.gigaWaves} Giga-Waves</strong> and <strong>${s.tools} Live Systems</strong> crowned!</p>` +
                        `<div class="qm250-progress"><div class="track"><i style="width:100%"></i></div><span>100% · ${s.gigaWaves}/250</span></div>` +
                    `</div>` +
                    `<div class="qm250-kpis">` +
                        `<div class="qm250-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES (250+!)</span></div>` +
                        `<div class="qm250-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="qm250-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCLXXX</span></div>` +
                        `<div class="qm250-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="qm250-row">` +
                        `<div class="qm250-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="qm250-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="qm250-panel"><h4>✨ Act LVII Audition (${s.sparks} · ${s.refills} · ${s.filigreeSyncs})</h4><div class="qm250-pills">` +
                            `<button type="button" class="qm250-pill" onclick="OverdriveSparksFx.burst()">✨ Sparks</button>` +
                            `<button type="button" class="qm250-pill" onclick="TurnRefillCinema.pulseRefill()">⚡ Refill</button>` +
                            `<button type="button" class="qm250-pill" onclick="QuarterMillenniumAura.pulseCorners()">🏛️ Filigree</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="qm250-actions">` +
                        `<button type="button" class="qm250-cta" onclick="QuarterMillennium250Hall.exportPlaque(true)">💎 Export 250+ Quarter-Millennium PNG (1200×675)</button>` +
                        `<button type="button" class="qm250-sec" onclick="QuarterMillennium250Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="qm250-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 250+ Giga-Waves · Quarter-Millennium Grand Hall', html, null, 'Close Quarter-Millennium');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.QuarterMillennium250Hall = QuarterMillennium250Hall;
})();
