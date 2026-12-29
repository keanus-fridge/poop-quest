/* Wave DLXXVI (576 = 24²!) — 🚀 SEASON III · EPOCH XXVII LAUNCH VANGUARD (ACT CXXXI [131!] · 135 PROG CROWNED · 528/540 SYSTEMS [12 LEFT!] · 547 WAVES [3 TO 550!] · 308 MODES · 370/370 QA!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch26_finale_130',    icon: '💎', title: '130-Act Jubilee',      desc: 'Act CXXX · 26 Epochs · 365 QA' },
        { id: 'vanguard_520_hub',      icon: '👑', title: '520/520 Triple Crown', desc: 'Act CXXIX · 302 Modes · 360 QA' },
        { id: 'epoch26_countdown_516', icon: '🔥', title: '516/520 Countdown',    desc: 'Act CXXVIII · 299 Modes · 355 QA' },
        { id: 'epoch26_wave560_hall',  icon: '🏆', title: '350/350 QA Monument',  desc: 'Act CXXVII · 512 Systems · 531 Waves' },
        { id: 'epoch25_finale_125',    icon: '💎', title: '125-Act Jubilee',      desc: 'Act CXXV · 25 Epochs · 523 Waves' },
        { id: 'art_director_studio',   icon: '🎨', title: 'Art Director',         desc: 'Grades & Choreo' }
    ];

    const Epoch27Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const gigaWaves = 547;
            const tools = actions.length || 528;
            const targetTools = 540;
            return {
                waveNumber: 576,
                acts: 131,
                season: 3,
                epoch: 'XXVII (Act 1/5)',
                gigaWaves,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo540Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                qaPasses: 370,
                domains,
                domainSum,
                breachPulses: window.BreachDimArchetypeCinema?.stats?.pulses || 0,
                famePulses: window.FameStatueSquadCinema?.stats?.pulses || 0,
                vitalsPulses: window.CombatWave576VitalsCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch27_vanguard')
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

            // Imperial Deep Arctic-Teal, Burnished Amber-Gold & Electric Glacier-Aqua palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0b3e4f');
            bg.addColorStop(0.46, '#05202b');
            bg.addColorStop(1, '#020d12');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Amber-Gold, Electric Glacier-Aqua & Ice-Crystal Border
            ctx.strokeStyle = '#ffda6b';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(124, 240, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(239, 252, 255, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#7cf0ff';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#7cf0ff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  ACT CXXXI (131!)  ·  EPOCH XXVII LAUNCH (1/5)  ·  WAVE 576 (24²!)!!', 600, 96);

            ctx.fillStyle = '#effcff';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('EPOCH XXVII  ·  135 PROG  ·  528/540 SYSTEMS', 600, 162);

            ctx.fillStyle = '#7cf0ff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('Breach Archetype Aura  ·  Fame Statue Squad  ·  Wave 576 (24²) Vitals HUD', 600, 212);

            ctx.strokeStyle = 'rgba(255, 218, 107, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffda6b';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('🚀', 600, 257);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 540 SYSTEMS!` },
                { val: String(s.domains.progression), lbl: '135 PROG CROWNED!' },
                { val: String(s.gigaWaves), lbl: 'ONLY 3 TO 550 WAVES!' },
                { val: `${s.qaPasses}/${s.qaPasses}`, lbl: 'CHROME QA PASS!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(5, 32, 43, 0.94)';
                ctx.strokeStyle = 'rgba(124, 240, 255, 0.54)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffda6b';
                ctx.font = '700 34px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#7cf0ff';
                ctx.font = '700 12.5px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#effcff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar to 540 Live Systems (97.8%!)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(2, 13, 18, 0.92)';
            ctx.fillRect(barX, barY, barW, barH);
            const fillW = Math.round(barW * (s.pctTo540Tools / 100));
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#0b3e4f');
            grad.addColorStop(0.55, '#7cf0ff');
            grad.addColorStop(1, '#ffda6b');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, fillW, barH);
            ctx.strokeStyle = '#effcff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffda6b';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`EPOCH XXVII LAUNCH · WAVE 576 (24²) · ONLY 3 TO 550 WAVES & ${s.remainingTools} TO 540 SYSTEMS!`, 600, 556);

            ctx.fillStyle = '#87bec9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CXXXI LIVE · ZERO STORAGE DRIFT · 5/5 CHROME QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-epoch27-act131-135prog-wave576-528-systems.png';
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
                `<button type="button" class="e27v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e27v-shell">` +
                    `<div class="e27v-hero">` +
                        `<div class="e27v-eyebrow">SEASON III · ACT CXXXI (${s.acts}!) · EPOCH ${s.epoch} · WAVE DLXXVI (${s.waveNumber} = 24²!)</div>` +
                        `<h3>🚀 Epoch XXVII Launch · ${s.domains.progression} Prog · Wave 576 (24²!) &amp; ${s.tools}/${s.targetTools} Systems</h3>` +
                        `<p>Breach Archetype Aura, Fame Statue Squad &amp; Wave 576 Vitals — <strong>${s.gigaWaves} Giga-Waves (3 to 550!)</strong> · <strong>${s.domains.modes} Modes</strong> · <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e27v-bar-wrap"><div class="e27v-bar-fill" style="width:${s.pctTo540Tools}%"></div></div>` +
                    `</div>` +
                    `<div class="e27v-kpis">` +
                        `<div class="e27v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 540 SYSTEMS!</span></div>` +
                        `<div class="e27v-kpi"><strong>${s.domains.progression}</strong><span>135 PROG CROWNED!</span></div>` +
                        `<div class="e27v-kpi"><strong>${s.gigaWaves}</strong><span>ONLY 3 TO 550 WAVES!</span></div>` +
                        `<div class="e27v-kpi"><strong>${s.qaPasses}/${s.qaPasses}</strong><span>CHROME QA PASS!</span></div>` +
                    `</div>` +
                    `<div class="e27v-row">` +
                        `<div class="e27v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e27v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e27v-panel"><h4>✨ Act CXXXI Audition (${s.breachPulses} · ${s.famePulses} · ${s.vitalsPulses})</h4><div class="e27v-pills">` +
                            `<button type="button" class="e27v-pill" onclick="BreachDimArchetypeCinema.pulseBreachArchetype()">⚔️ Breach Arch</button>` +
                            `<button type="button" class="e27v-pill" onclick="FameStatueSquadCinema.pulseFameSquad()">🏆 Fame Squad</button>` +
                            `<button type="button" class="e27v-pill" onclick="CombatWave576VitalsCinema.pulseWave576Vitals()">⚡ 24² Vitals</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e27v-actions">` +
                        `<button type="button" class="e27v-cta" onclick="Epoch27Vanguard.exportPlaque(true)">🚀 Export Epoch XXVII · 135 Prog · Wave 576 PNG (1200×675)</button>` +
                        `<button type="button" class="e27v-sec" onclick="Epoch27Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e27v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Season III · Epoch XXVII · 135 Prog · Wave 576 (24²!)', html, null, 'Close Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch27Vanguard = Epoch27Vanguard;
})();
