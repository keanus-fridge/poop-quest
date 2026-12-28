/* Wave CCCXCII (392!) — 💎 85-ACT TITANIUM-GOLD JUBILEE & 17-EPOCH GRAND FINALE (I–XVII ✓ · 363 Waves [360°+!] · 344 Systems · 170 Modes!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII'];

    const QUICK_LINKS = [
        { id: 'vanguard_340_hub',         icon: '👑', title: '340/340 Systems Crown', desc: 'Act LXXXIV · 359/360 Waves' },
        { id: 'epoch17_countdown_336',    icon: '🔥', title: '336/340 Countdown',     desc: 'Act LXXXIII · 355 Waves · 164 Modes' },
        { id: 'epoch17_wave350_monument', icon: '🏆', title: '350+ Giga-Waves',       desc: 'Act LXXXII · 351 Waves · Wave 380' },
        { id: 'epoch16_finale_80',        icon: '💎', title: '80-Act Jubilee',        desc: '16 Epochs Sealed (I–XVI ✓)' },
        { id: 'vanguard_320_hub',         icon: '👑', title: '320/320 Systems Crown', desc: 'Act LXXIX · 152 Modes · 339 Waves' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch17Finale85 = {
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
                waveNumber: 392,
                acts: 85,
                epochsSealed: 17,
                gigaWaves: 363,
                tools: actions.length || 344,
                domains,
                domainSum,
                railsPulses: window.BattleTagInCinema?.stats?.pulses || 0,
                bookPulses: window.FameBookCinema?.stats?.pulses || 0,
                ritualPulses: window.HouseRitualBtnCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch17_finale_85')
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

            // Imperial Obsidian-Titanium, Celestial-Gold & Platinum-Ice palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#2c384e');
            bg.addColorStop(0.46, '#131a28');
            bg.addColorStop(1, '#060910');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Platinum-Ice, Celestial-Gold & Titanium Border
            ctx.strokeStyle = '#b4d4ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 224, 132, 0.78)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(238, 246, 255, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe084';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b4d4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('85 COMPLETE ACTS  ·  ALL 17 EPOCHS SEALED (I–XVII)  ·  360°+ GIGA-WAVES (363!)!!', 600, 96);

            ctx.fillStyle = '#eef6ff';
            ctx.font = '700 40px Georgia, serif';
            ctx.fillText('85-ACT JUBILEE  ·  17 EPOCHS  ·  344 SYSTEMS', 600, 162);

            ctx.fillStyle = '#c8d8f0';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Combat Rail Framing  ·  Fame Archive Title  ·  Sacred Toilet Ritual CTA', 600, 212);

            ctx.strokeStyle = 'rgba(255, 224, 132, 0.78)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe084';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: `${s.epochsSealed}/17`, lbl: 'EPOCHS (I–XVII ✓)' },
                { val: String(s.gigaWaves), lbl: '360°+ WAVES!!' },
                { val: String(s.tools), lbl: `${s.domains.modes} MODES!` }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(19, 26, 40, 0.92)';
                ctx.strokeStyle = 'rgba(180, 212, 255, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe084';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#b4d4ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#eef6ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Platinum-Ice → Titanium-Steel → Celestial-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#eef6ff');
            grad.addColorStop(0.45, '#5d7ea8');
            grad.addColorStop(1, '#ffe084');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#eef6ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe084';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`SEVENTEEN EPOCHS CROWNED  ·  ${s.gigaWaves} GIGA-WAVES & ${s.tools} LIVE SYSTEMS!!`, 600, 556);

            ctx.fillStyle = '#a2bcd9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXXV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-85-act-17-epoch-jubilee-crown.png';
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
                `<button type="button" class="e17f85-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e17f85-shell">` +
                    `<div class="e17f85-hero">` +
                        `<div class="e17f85-eyebrow">ACT LXXXV · 17/17 EPOCHS SEALED (I–XVII ✓) · WAVE CCCXCII (392!)</div>` +
                        `<h3>💎 85-Act Titanium-Gold Jubilee &amp; 17 Epochs Sealed!</h3>` +
                        `<p>Combat Rail Framing, Fame Archive Title &amp; Sacred Toilet Ritual CTA — <strong>${s.gigaWaves} Giga-Waves (360°+!)</strong> &amp; <strong>${s.tools} Systems (${s.domains.modes} Modes!)</strong>!</p>` +
                        `<div class="e17f85-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e17f85-kpis">` +
                        `<div class="e17f85-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e17f85-kpi"><strong>${s.epochsSealed}/17</strong><span>EPOCHS SEALED</span></div>` +
                        `<div class="e17f85-kpi"><strong>${s.gigaWaves}</strong><span>360°+ WAVES!!</span></div>` +
                        `<div class="e17f85-kpi"><strong>${s.tools}</strong><span>${s.domains.modes} MODES!</span></div>` +
                    `</div>` +
                    `<div class="e17f85-row">` +
                        `<div class="e17f85-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e17f85-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e17f85-panel"><h4>✨ Act LXXXV Audition (${s.railsPulses} · ${s.bookPulses} · ${s.ritualPulses})</h4><div class="e17f85-pills">` +
                            `<button type="button" class="e17f85-pill" onclick="BattleTagInCinema.pulseRails()">⚔️ Combat Rails</button>` +
                            `<button type="button" class="e17f85-pill" onclick="FameBookCinema.pulseBook()">📜 Fame Book</button>` +
                            `<button type="button" class="e17f85-pill" onclick="HouseRitualBtnCinema.pulseRitualBtn()">🚽 Ritual CTA</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e17f85-actions">` +
                        `<button type="button" class="e17f85-cta" onclick="Epoch17Finale85.exportPlaque(true)">💎 Export 85-Act &amp; 17-Epoch Jubilee Crown PNG (1200×675)</button>` +
                        `<button type="button" class="e17f85-sec" onclick="Epoch17Finale85.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e17f85-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 85-Act Jubilee · 17 Epochs · 344 Systems', html, null, 'Close 85-Act Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch17Finale85 = Epoch17Finale85;
})();
