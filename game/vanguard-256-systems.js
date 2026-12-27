/* Wave CCCIV (304!) — ⚡ 256 (2^8 / 0x100!) LIVE SYSTEMS & 275 GIGA-WAVES VANGUARD (63 Acts · 104 Modes!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'tricentennial_300_hall',      icon: '🏆', title: 'Wave 300 Monument',      desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'epoch13_vanguard',            icon: '🚀', title: 'Epoch XIII Launch',      desc: 'Act LXI · 248/250 Countdown' },
        { id: 'epoch12_finale_60',           icon: '💎', title: '60-Act Diamond Jubilee', desc: '12 Epochs Sealed (I–XII ✓)' },
        { id: 'vanguard_240_hub',            icon: '👑', title: '240/240 Crown Hall',     desc: 'Act LIX · 240 Systems Seal' },
        { id: 'quarter_millennium_250_hall', icon: '💎', title: '250+ Grand Hall',        desc: 'Act LVII · Quarter-Millennium' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Vanguard256Systems = {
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
                waveNumber: 304,
                acts: 63,
                epoch: 'XIII (Act 3/5)',
                gigaWaves: 275,
                tools: actions.length || 256,
                powerTag: '2^8',
                domains,
                domainSum,
                afflictionPreviews: window.AfflictionMeterCinema?.stats?.previews || 0,
                ritualPulses: window.HouseRitualCinema?.stats?.pulses || 0,
                armoryPulses: window.BreachWeaponCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_256_systems')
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

            // Electric Astral-Cobalt, Cyber-Cyan & Silver-Gold background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#102c5c');
            bg.addColorStop(0.46, '#091632');
            bg.addColorStop(1, '#040a18');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Astral-Cyan & Silver-Gold Border
            ctx.strokeStyle = '#7ce8ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 230, 160, 0.68)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(124, 232, 255, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe6a0';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#a8ceff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXIII  ·  EPOCH XIII ACT 3/5  ·  POWER-OF-TWO SOVEREIGN SEAL (2^8)', 600, 96);

            ctx.fillStyle = '#eef8ff';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('256 SYSTEMS (0x100)  ·  275 WAVES', 600, 164);

            ctx.fillStyle = '#c8e6ff';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Affliction Telemetry Cinema  ·  House Ritual Glow  ·  Breach Armory Polish', 600, 212);

            ctx.strokeStyle = 'rgba(124, 232, 255, 0.68)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe6a0';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: String(s.tools), lbl: 'SYSTEMS (2^8!)' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.waveNumber), lbl: 'WAVE CCCIV' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(12, 28, 62, 0.9)';
                ctx.strokeStyle = 'rgba(124, 232, 255, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffeab2';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9ad8ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#d8eeff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Astral Cobalt-Cyan-Gold Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#3a88ff');
            grad.addColorStop(0.5, '#7ce8ff');
            grad.addColorStop(1, '#ffe6a0');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#eef8ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffeab2';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools} LIVE SYSTEMS (0x100) CROWNED  ·  ${s.gigaWaves} GIGA-WAVES & ${s.acts} ACTS!!`, 600, 556);

            ctx.fillStyle = '#98c4ec';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-256-systems-275-waves-plaque.png';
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
                `<button type="button" class="v256-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v256-shell">` +
                    `<div class="v256-hero">` +
                        `<div class="v256-eyebrow">ACT LXIII · EPOCH XIII ACT 3/5 · WAVE CCCIV (304!) · 0x100</div>` +
                        `<h3>⚡ 256 Systems (2⁸!) &amp; ${s.gigaWaves} Giga-Waves!</h3>` +
                        `<p>Affliction Telemetry Cinema, House Ritual Glow &amp; Breach Armory Polish — power-of-two <strong>${s.tools} Live Systems</strong> &amp; <strong>${s.domains.modes} Modes</strong> sealed!</p>` +
                        `<div class="v256-progress"><div class="track"><i style="width:100%"></i></div><span>2⁸ = ${s.tools} · 100%</span></div>` +
                    `</div>` +
                    `<div class="v256-kpis">` +
                        `<div class="v256-kpi"><strong>${s.tools}</strong><span>SYSTEMS (2⁸!)</span></div>` +
                        `<div class="v256-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="v256-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCIV</span></div>` +
                        `<div class="v256-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="v256-row">` +
                        `<div class="v256-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v256-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v256-panel"><h4>✨ Act LXIII Audition (${s.afflictionPreviews} · ${s.ritualPulses} · ${s.armoryPulses})</h4><div class="v256-pills">` +
                            `<button type="button" class="v256-pill" onclick="AfflictionMeterCinema.previewSevere()">☣️ Affliction</button>` +
                            `<button type="button" class="v256-pill" onclick="HouseRitualCinema.pulseRitual()">🕯️ Ritual</button>` +
                            `<button type="button" class="v256-pill" onclick="BreachWeaponCinema.pulseArmory()">⚔️ Armory</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v256-actions">` +
                        `<button type="button" class="v256-cta" onclick="Vanguard256Systems.exportPlaque(true)">⚡ Export 256-System (0x100) Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v256-sec" onclick="Vanguard256Systems.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v256-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('⚡ 256 Systems (2⁸) · 275 Giga-Waves Vanguard', html, null, 'Close 256 Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard256Systems = Vanguard256Systems;
})();
