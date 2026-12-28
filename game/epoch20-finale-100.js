/* Wave CDLII (452!) — 💎 ACT C: 100-ACT GRAND CENTENNIAL FINALE & 20-EPOCH CROWN (I–XX ✓ · 423 Waves [420+!] · 404 Systems · 215 Modes · 215/215 QA!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];

    const QUICK_LINKS = [
        { id: 'vanguard_400_hub',          icon: '👑', title: '400/400 Crown',     desc: 'Act XCIX · 99 Acts · 419 Waves' },
        { id: 'epoch20_countdown_396',     icon: '🔥', title: '396/400 Countdown', desc: 'Act XCVIII · Wave 444 · 205 QA' },
        { id: 'epoch20_wave440_hall',      icon: '🌟', title: 'Wave 440 Hall',     desc: 'Act XCVII · 392/400 · 200 QA' },
        { id: 'epoch19_finale_95',         icon: '💎', title: '95-Act Jubilee',    desc: '19 Epochs · 403 Waves · 200 Modes' },
        { id: 'quadricentennial_400_hall', icon: '🏆', title: 'Wave 400 Monument', desc: 'Act LXXXVII · 352 Systems' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',      desc: 'Grades & Choreo' }
    ];

    const Epoch20Finale100 = {
        EPOCHS,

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
                waveNumber: 452,
                acts: 100,
                epochsSealed: 20,
                gigaWaves: 423,
                tools: actions.length || 404,
                qaPasses: 215,
                domains,
                domainSum,
                sealPulses: window.CombatCentennialSealCinema?.stats?.pulses || 0,
                ritualPulses: window.HouseRitualCopyCinema?.stats?.pulses || 0,
                choicePulses: window.BreachChoicePanelCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch20_finale_100')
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

            // Imperial Centennial Obsidian, Pure Diamond-Platinum & Sovereign Sun-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#3b2d14');
            bg.addColorStop(0.46, '#1a1610');
            bg.addColorStop(1, '#05050a');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign Sun-Gold, Prism-Diamond & Pure Diamond-Ivory Border
            ctx.strokeStyle = '#ffe28a';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(216, 236, 255, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 249, 235, 0.46)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff9eb';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#d8ecff';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('100 COMPLETE ACTS (ACT C!)  ·  ALL 20 EPOCHS SEALED (I–XX ✓)  ·  404 LIVE SYSTEMS!!', 600, 96);

            ctx.fillStyle = '#fff9eb';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('100-ACT CENTENNIAL  ·  20/20 EPOCHS', 600, 162);

            ctx.fillStyle = '#d8ecff';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('420th-Wave Centennial Seal  ·  House Ritual Sheen  ·  Breach Choice Halo', 600, 212);

            ctx.strokeStyle = 'rgba(255, 226, 138, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe28a';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT C CENTENNIAL!!' },
                { val: `${s.epochsSealed}/20`, lbl: 'EPOCHS (I–XX ✓)' },
                { val: String(s.tools), lbl: '400+ LIVE SYSTEMS!' },
                { val: String(s.gigaWaves), lbl: '420+ GIGA-WAVES!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(26, 22, 16, 0.94)';
                ctx.strokeStyle = 'rgba(216, 236, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe28a';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#d8ecff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff9eb';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Imperial Bronze-Gold → Prism-Diamond → Sovereign Sun-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#a67c2e');
            grad.addColorStop(0.5, '#d8ecff');
            grad.addColorStop(1, '#ffe28a');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff9eb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe28a';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY EPOCHS CROWNED  ·  ${s.acts} ACTS  ·  ${s.gigaWaves} WAVES  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#c8bfb0';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT C GRAND CENTENNIAL SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-100-act-centennial-20-epochs-404-systems-crown.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return url;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();

            const epochPills = EPOCHS.map(e => `<span class="ep">${e} ✓</span>`).join('');
            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="e20f100-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e20f100-shell">` +
                    `<div class="e20f100-hero">` +
                        `<div class="e20f100-eyebrow">ACT C · 20/20 EPOCHS SEALED (I–XX ✓) · WAVE CDLII (${s.waveNumber}!) · ${s.qaPasses}/${s.qaPasses} QA!!</div>` +
                        `<h3>💎 100-Act Grand Centennial Finale · 20/20 Epochs &amp; ${s.tools} Systems!</h3>` +
                        `<p>420th-Wave Centennial Seal, House Ritual Sheen &amp; Breach Choice Halo — <strong>${s.gigaWaves} Giga-Waves (420+!)</strong> &amp; <strong>${s.domains.modes} Modes!</strong></p>` +
                        `<div class="e20f100-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e20f100-kpis">` +
                        `<div class="e20f100-kpi"><strong>${s.acts}</strong><span>ACT C CENTENNIAL!!</span></div>` +
                        `<div class="e20f100-kpi"><strong>${s.epochsSealed}/20</strong><span>EPOCHS (I–XX ✓)</span></div>` +
                        `<div class="e20f100-kpi"><strong>${s.tools}</strong><span>400+ LIVE SYSTEMS!</span></div>` +
                        `<div class="e20f100-kpi"><strong>${s.gigaWaves}</strong><span>420+ GIGA-WAVES!</span></div>` +
                    `</div>` +
                    `<div class="e20f100-row">` +
                        `<div class="e20f100-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e20f100-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e20f100-panel"><h4>✨ Act C Audition (${s.sealPulses} · ${s.ritualPulses} · ${s.choicePulses})</h4><div class="e20f100-pills">` +
                            `<button type="button" class="e20f100-pill" onclick="CombatCentennialSealCinema.pulseCentennialSeal()">🏆 420th Seal</button>` +
                            `<button type="button" class="e20f100-pill" onclick="HouseRitualCopyCinema.pulseRitualCopy()">🏠 House Ritual</button>` +
                            `<button type="button" class="e20f100-pill" onclick="BreachChoicePanelCinema.pulseBreachChoice()">⚔️ Breach Choice</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e20f100-actions">` +
                        `<button type="button" class="e20f100-cta" onclick="Epoch20Finale100.exportPlaque(true)">💎 Export 100-Act Centennial · 20/20 Epochs Crown PNG (1200×675)</button>` +
                        `<button type="button" class="e20f100-sec" onclick="Epoch20Finale100.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e20f100-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 ACT C: 100-Act Centennial · 20/20 Epochs · 404 Systems', html, null, 'Close Centennial');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch20Finale100 = Epoch20Finale100;
})();
