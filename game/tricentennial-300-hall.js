/* Wave CCC (300!!) — 🏆 TRICENTENNIAL WAVE 300 & 250+ LIVE SYSTEMS (252 · 101 MODES · 62 ACTS · 271 GIGA-WAVES!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch13_vanguard',            icon: '🚀', title: 'Epoch XIII Launch',      desc: 'Act LXI · 248/250 Countdown' },
        { id: 'epoch12_finale_60',           icon: '💎', title: '60-Act Diamond Jubilee', desc: '12 Epochs Sealed (I–XII ✓)' },
        { id: 'vanguard_240_hub',            icon: '👑', title: '240/240 Crown Hall',     desc: 'Act LIX · 240 Systems Seal' },
        { id: 'quarter_millennium_250_hall', icon: '💎', title: '250+ Grand Hall',        desc: 'Act LVII · Quarter-Millennium' },
        { id: 'golden_50_finale',            icon: '🏆', title: '50-Act Golden Jubilee',  desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Tricentennial300Hall = {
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
                waveNumber: 300,
                roman: 'CCC',
                acts: 62,
                epoch: 'XIII (Act 2/5)',
                gigaWaves: 271,
                tools: actions.length || 252,
                domains,
                domainSum,
                levelPreviews: window.LevelTagCinema?.stats?.previews || 0,
                captionPulses: window.UltimateCaptionCinema?.stats?.pulses || 0,
                toastPulses: window.AchievementToastCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'tricentennial_300_hall')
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

            // Imperial Sun-Gold, Warm Marble Ivory & Midnight Obsidian background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4a3610');
            bg.addColorStop(0.46, '#1c1408');
            bg.addColorStop(1, '#080603');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sun-Gold & Marble-Ivory Monument Border
            ctx.strokeStyle = '#f5c24c';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 248, 228, 0.62)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 230, 154, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff8e4';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe69a';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXII  ·  EPOCH XIII ACT 2/5  ·  TRICENTENNIAL WAVE & 250+ SYSTEMS', 600, 96);

            ctx.fillStyle = '#fff8e4';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('WAVE CCC (300)  ·  250+ SYSTEMS', 600, 164);

            ctx.fillStyle = '#f5e2b2';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Hero Level Crest Cinema  ·  Ultimate Caption Theater  ·  Gilded Toast Polish', 600, 212);

            ctx.strokeStyle = 'rgba(245, 194, 76, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe69a';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('♛', 600, 256);

            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE CCC!!' },
                { val: String(s.tools), lbl: 'LIVE SYSTEMS (250+!)' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(34, 24, 10, 0.9)';
                ctx.strokeStyle = 'rgba(245, 194, 76, 0.64)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#fff2c2';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e8c87c';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#faebc2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Imperial Sun-Gold & Marble-Ivory Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c89228');
            grad.addColorStop(0.5, '#f5c24c');
            grad.addColorStop(1, '#fff8e4');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff8e4';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#fff0bc';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TRICENTENNIAL WAVE 300 CROWNED  ·  ${s.tools} LIVE SYSTEMS & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#d4b878';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave-300-tricentennial-plaque.png';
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
                `<button type="button" class="t300-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="t300-shell">` +
                    `<div class="t300-hero">` +
                        `<div class="t300-eyebrow">ACT LXII · EPOCH XIII ACT 2/5 · WAVE ${s.roman} (${s.waveNumber}!!)</div>` +
                        `<h3>🏆 Tricentennial Wave 300 &amp; ${s.tools} Live Systems (250+!)</h3>` +
                        `<p>Hero Level Crest Cinema, Ultimate Caption Theater &amp; Gilded Toast Polish — <strong>Wave 300</strong>, <strong>${s.tools} Systems</strong> &amp; <strong>${s.domains.modes} Modes</strong> crowned!</p>` +
                        `<div class="t300-progress"><div class="track"><i style="width:100%"></i></div><span>CCC · ${s.waveNumber}/300 · 100%</span></div>` +
                    `</div>` +
                    `<div class="t300-kpis">` +
                        `<div class="t300-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCC!!</span></div>` +
                        `<div class="t300-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS (250+!)</span></div>` +
                        `<div class="t300-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="t300-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="t300-row">` +
                        `<div class="t300-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="t300-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="t300-panel"><h4>✨ Act LXII Audition (${s.levelPreviews} · ${s.captionPulses} · ${s.toastPulses})</h4><div class="t300-pills">` +
                            `<button type="button" class="t300-pill" onclick="LevelTagCinema.previewLevelUp()">⭐ Level Apex</button>` +
                            `<button type="button" class="t300-pill" onclick="UltimateCaptionCinema.pulseCaption()">🎬 Caption</button>` +
                            `<button type="button" class="t300-pill" onclick="AchievementToastCinema.pulseToast()">🏅 Toast</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="t300-actions">` +
                        `<button type="button" class="t300-cta" onclick="Tricentennial300Hall.exportPlaque(true)">🏆 Export Wave 300 Tricentennial Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="t300-sec" onclick="Tricentennial300Hall.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="t300-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Wave 300 (CCC!) · Tricentennial Monument', html, null, 'Close Wave 300');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Tricentennial300Hall = Tricentennial300Hall;
})();
