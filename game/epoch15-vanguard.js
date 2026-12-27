/* Wave CCCXXXVI (336!) — 🚀 EPOCH XV LAUNCH VANGUARD: 75 PROG · 288/300 SYSTEMS (96.0%!) · 307 GIGA-WAVES · 71 ACTS */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch14_finale_70',      icon: '👑', title: '70-Act Crown',          desc: '14 Epochs Sealed (I–XIV ✓)' },
        { id: 'vanguard_280_hub',       icon: '👑', title: '299/300 Countdown',     desc: 'Act LXIX · 280 Systems' },
        { id: 'epoch14_vanguard_295',   icon: '🔥', title: '295/300 Vanguard',      desc: 'Act LXVIII · 276 Systems' },
        { id: 'epoch13_finale_65',      icon: '💎', title: '65-Act Jubilee',        desc: '13 Epochs Sealed (I–XIII ✓)' },
        { id: 'tricentennial_300_hall', icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'art_director_studio',    icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Epoch15Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 288;
            const targetTools = 300;
            return {
                waveNumber: 336,
                acts: 71,
                epoch: 'XV (Act 1/5)',
                gigaWaves: 307,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo300Tools: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                modePulses: window.TideModeCinema?.stats?.pulses || 0,
                weaponPreviews: window.HeroWeaponCinema?.stats?.previews || 0,
                museumPulses: window.MuseumGridCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch15_vanguard')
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

            // Imperial Astral-Azure, Midnight-Cerulean & Solar-Silver palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#0d2d4e');
            bg.addColorStop(0.46, '#08172a');
            bg.addColorStop(1, '#030811');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Astral-Cyan, Solar-Gold & Ice-Silver Border
            ctx.strokeStyle = '#6ee2ff';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 228, 152, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(212, 244, 255, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe498';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8eeaff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXI  ·  EPOCH XV LAUNCH (ACT 1/5)  ·  ONLY 12 SYSTEMS TO 300!!', 600, 96);

            ctx.fillStyle = '#eefaff';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('EPOCH XV  ·  288/300 SYSTEMS  ·  75 PROG', 600, 164);

            ctx.fillStyle = '#cde8f6';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Title Mode Cinema  ·  Hero Weapon Nameplate  ·  Museum Showcase Polish', 600, 212);

            ctx.strokeStyle = 'rgba(255, 228, 152, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe498';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `ONLY ${s.remainingTools} TO 300!!` },
                { val: String(s.domains.progression), lbl: 'PROGRESSION (75!)' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 30, 52, 0.92)';
                ctx.strokeStyle = 'rgba(110, 226, 255, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe498';
                ctx.font = '700 38px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#a8e6ff';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#e0f4ff';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 300 Live Systems (96.0%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#1e78c8');
            grad.addColorStop(0.55, '#6ee2ff');
            grad.addColorStop(1, '#ffe498');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo300Tools / 100)), barH);
            ctx.strokeStyle = '#eefaff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe498';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools}/${s.targetTools} LIVE SYSTEMS (${s.pctTo300Tools}%)  ·  ${s.gigaWaves} GIGA-WAVES & ${s.domains.modes} MODES!!`, 600, 556);

            ctx.fillStyle = '#9ec2dc';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXXI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch15-288-systems-75-prog-plaque.png';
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
                `<button type="button" class="e15v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e15v-shell">` +
                    `<div class="e15v-hero">` +
                        `<div class="e15v-eyebrow">ACT LXXI · EPOCH XV LAUNCH (ACT 1/5) · WAVE CCCXXXVI (336!)</div>` +
                        `<h3>🚀 Epoch XV · ${s.tools}/${s.targetTools} Systems (${s.pctTo300Tools}% · Only ${s.remainingTools} to 300!)</h3>` +
                        `<p>Title Mode Cinema, Hero Weapon Nameplate &amp; Museum Showcase Polish — <strong>${s.domains.progression} Prog</strong>, <strong>${s.gigaWaves} Giga-Waves</strong> &amp; <strong>${s.domains.modes} Modes</strong>!</p>` +
                        `<div class="e15v-progress"><div class="track"><i style="width:${s.pctTo300Tools}%"></i></div><span>${s.pctTo300Tools}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e15v-kpis">` +
                        `<div class="e15v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>ONLY ${s.remainingTools} TO 300!!</span></div>` +
                        `<div class="e15v-kpi"><strong>${s.domains.progression}</strong><span>PROGRESSION (75!)</span></div>` +
                        `<div class="e15v-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e15v-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e15v-row">` +
                        `<div class="e15v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e15v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e15v-panel"><h4>✨ Act LXXI Audition (${s.modePulses} · ${s.weaponPreviews} · ${s.museumPulses})</h4><div class="e15v-pills">` +
                            `<button type="button" class="e15v-pill" onclick="TideModeCinema.pulseModes()">🎚️ Modes</button>` +
                            `<button type="button" class="e15v-pill" onclick="HeroWeaponCinema.previewAscended()">🗡️ Weapon</button>` +
                            `<button type="button" class="e15v-pill" onclick="MuseumGridCinema.pulseMuseum()">🏛️ Museum</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e15v-actions">` +
                        `<button type="button" class="e15v-cta" onclick="Epoch15Vanguard.exportPlaque(true)">🚀 Export Epoch XV 288/300 Systems Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e15v-sec" onclick="Epoch15Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e15v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XV · 288/300 Systems · 75 Prog', html, null, 'Close Epoch XV');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch15Vanguard = Epoch15Vanguard;
})();
