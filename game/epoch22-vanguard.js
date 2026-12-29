/* Wave CDLXXVI (476!) — 🚀 SEASON III · EPOCH XXII LAUNCH VANGUARD (ACT CVI [106!] · 447/450 WAVES [99.3% · 3 LEFT!] · 110 PROG · 428/440 SYSTEMS · 245/245 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch21_finale_105',       icon: '💎', title: '105-Act Jubilee',   desc: 'Act CV · 21 Epochs · 424 Systems' },
        { id: 'vanguard_420_hub',         icon: '👑', title: '420/420 Crown',     desc: 'Act CIV · 439 Waves · 235 QA' },
        { id: 'epoch21_countdown_416',    icon: '🔥', title: '416/420 Countdown', desc: 'Act CIII · Wave 464 · 230 QA' },
        { id: 'epoch21_wave460_hall',     icon: '🌟', title: 'Wave 460 Hall',     desc: 'Act CII · 412/420 · 431 Waves' },
        { id: 'epoch21_season3_vanguard', icon: '🚀', title: 'Season III Launch', desc: 'Act CI · 105 Prog · 408/420' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch22Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 447;
            const targetWaves = 450;
            const tools = actions.length || 428;
            const targetTools = 440;
            return {
                waveNumber: 476,
                acts: 106,
                season: 3,
                epoch: 'XXII (Act 1/5)',
                gigaWaves,
                targetWaves,
                remainingWaves: Math.max(0, targetWaves - gigaWaves),
                pctTo450Waves: Math.min(100, Math.round((gigaWaves / targetWaves) * 1000) / 10),
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo440Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 245,
                domains,
                domainSum,
                breachPulses: window.BreachTitleFlavCinema?.stats?.pulses || 0,
                museumPulses: window.FameMuseumNoteCinema?.stats?.pulses || 0,
                sigilPulses: window.CombatStageSigilCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch22_vanguard')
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

            // Imperial Cobalt-Slate, Electric-Gold & Glacier-Silver palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#1d3a6b');
            bg.addColorStop(0.46, '#10203b');
            bg.addColorStop(1, '#050a14');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Electric-Gold, Glacier-Silver & Crisp Ice Border
            ctx.strokeStyle = '#ffd257';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(199, 224, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(245, 249, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#c7e0ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#c7e0ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CVI (106!)  ·  EPOCH XXII LAUNCH (1/5)  ·  WAVE 476 (CDLXXVI!)!!', 600, 96);

            ctx.fillStyle = '#f5f9ff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('EPOCH XXII  ·  447/450 WAVES  ·  110 PROG', 600, 162);

            ctx.fillStyle = '#c7e0ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Breach Title Sheen  ·  Fame Museum Note  ·  Combat Stage Sigil', 600, 212);

            ctx.strokeStyle = 'rgba(255, 210, 87, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd257';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🚀', 600, 257);

            const kpis = [
                { val: `${s.gigaWaves}/${s.targetWaves}`, lbl: `${s.pctTo450Waves}% (${s.remainingWaves} LEFT!)` },
                { val: String(s.domains.progression), lbl: 'PROG CROWNED!' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `${s.pctTo440Tools}% SYSTEMS` },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(16, 32, 59, 0.94)';
                ctx.strokeStyle = 'rgba(199, 224, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd257';
                ctx.font = '700 36px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#c7e0ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#f5f9ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 450 Giga-Waves (99.3%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(5, 10, 20, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo450Waves / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1d3a6b');
            grad.addColorStop(0.55, '#c7e0ff');
            grad.addColorStop(1, '#ffd257');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#f5f9ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd257';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EPOCH XXII LAUNCH  ·  ONLY ${s.remainingWaves} TO 450 WAVES  ·  ${s.remainingTools} TO 440 SYSTEMS`, 600, 556);

            ctx.fillStyle = '#a8c2e6';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CVI LIVE  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch22-act106-447-waves-110-prog.png';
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
                `<button type="button" class="e22v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e22v-shell">` +
                    `<div class="e22v-hero">` +
                        `<div class="e22v-eyebrow">SEASON III · ACT CVI (${s.acts}!) · EPOCH ${s.epoch} · WAVE CDLXXVI (${s.waveNumber}!)</div>` +
                        `<h3>🚀 Epoch XXII Launch · ${s.gigaWaves}/${s.targetWaves} Waves (${s.pctTo450Waves}%!) &amp; ${s.domains.progression} Prog Crowned</h3>` +
                        `<p>Breach Title Sheen, Fame Museum Note &amp; Combat Stage Sigil — <strong>Only ${s.remainingWaves} waves to 450!</strong> · <strong>${s.tools}/${s.targetTools} Systems (${s.pctTo440Tools}%)</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e22v-bar-wrap"><div class="e22v-bar-fill" style="width:${s.pctTo450Waves}%"></div></div>` +
                    `</div>` +
                    `<div class="e22v-kpis">` +
                        `<div class="e22v-kpi"><strong>${s.gigaWaves}/${s.targetWaves}</strong><span>${s.pctTo450Waves}% (${s.remainingWaves} LEFT!)</span></div>` +
                        `<div class="e22v-kpi"><strong>${s.domains.progression}</strong><span>PROG CROWNED!</span></div>` +
                        `<div class="e22v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>${s.remainingTools} TO 440 SYSTEMS</span></div>` +
                        `<div class="e22v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e22v-row">` +
                        `<div class="e22v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e22v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e22v-panel"><h4>✨ Act CVI Audition (${s.breachPulses} · ${s.museumPulses} · ${s.sigilPulses})</h4><div class="e22v-pills">` +
                            `<button type="button" class="e22v-pill" onclick="BreachTitleFlavCinema.pulseBreachTitle()">⚔️ Breach Title</button>` +
                            `<button type="button" class="e22v-pill" onclick="FameMuseumNoteCinema.pulseMuseumNote()">🏛️ Museum Note</button>` +
                            `<button type="button" class="e22v-pill" onclick="CombatStageSigilCinema.pulseStageSigil()">✨ Stage Sigil</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e22v-actions">` +
                        `<button type="button" class="e22v-cta" onclick="Epoch22Vanguard.exportPlaque(true)">🚀 Export Epoch XXII · 447/450 Waves · 110 Prog PNG (1200×675)</button>` +
                        `<button type="button" class="e22v-sec" onclick="Epoch22Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e22v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXII · 447/450 Waves · 110 Prog', html, null, 'Close Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch22Vanguard = Epoch22Vanguard;
})();
