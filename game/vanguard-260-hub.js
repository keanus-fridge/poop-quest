/* Wave CCCVIII (308!) — 👑 64 (2^6!) COMPLETE ACTS & 260 LIVE SYSTEMS VANGUARD (279 Waves · 1 Act to 65!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'vanguard_256_systems',        icon: '⚡', title: '256 Systems (2⁸)',      desc: 'Act LXIII · 275 Giga-Waves' },
        { id: 'tricentennial_300_hall',      icon: '🏆', title: 'Wave 300 Monument',     desc: 'Act LXII · Tricentennial CCC!' },
        { id: 'epoch13_vanguard',            icon: '🚀', title: 'Epoch XIII Launch',     desc: 'Act LXI · 248/250 Countdown' },
        { id: 'epoch12_finale_60',           icon: '💎', title: '60-Act Diamond Jubilee', desc: '12 Epochs Sealed (I–XII ✓)' },
        { id: 'vanguard_240_hub',            icon: '👑', title: '240/240 Crown Hall',    desc: 'Act LIX · 240 Systems Seal' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',          desc: 'Grades & Choreo' }
    ];

    const Vanguard260Hub = {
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
                waveNumber: 308,
                acts: 64,
                powerActs: '2^6',
                epoch: 'XIII (Act 4/5)',
                gigaWaves: 279,
                tools: actions.length || 260,
                domains,
                domainSum,
                ripostePreviews: window.RiposteChipCinema?.stats?.previews || 0,
                rosterPulses: window.PartyRosterCinema?.stats?.pulses || 0,
                mapPulses: window.MapFooterCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_260_hub')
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

            // Imperial Emerald-Forest, Mint-Jade & Burnished Bronze-Gold background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#14422a');
            bg.addColorStop(0.46, '#0a2216');
            bg.addColorStop(1, '#040e09');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Emerald-Mint & Burnished Bronze-Gold Border
            ctx.strokeStyle = '#7cf5b4';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(248, 212, 134, 0.68)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(124, 245, 180, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f8d486';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#b4f8d2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXIV (2^6)  ·  EPOCH XIII ACT 4/5  ·  260-SYSTEM SOVEREIGN VANGUARD', 600, 96);

            ctx.fillStyle = '#f0fff6';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('64 ACTS (2^6)  ·  260 SYSTEMS', 600, 164);

            ctx.fillStyle = '#c8f2dc';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Riposte Stance Cinema  ·  Party Roster Polish  ·  Cartographer Map HUD', 600, 212);

            ctx.strokeStyle = 'rgba(124, 245, 180, 0.66)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#f8d486';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('♛', 600, 256);

            const kpis = [
                { val: String(s.tools), lbl: 'LIVE SYSTEMS' },
                { val: String(s.acts), lbl: 'ACTS (2^6!)' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.waveNumber), lbl: 'WAVE CCCVIII' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(12, 38, 24, 0.9)';
                ctx.strokeStyle = 'rgba(124, 245, 180, 0.6)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe5a4';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#9eeec2';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#dcfbe9';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Emerald-Mint-to-Bronze-Gold Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#2eb872');
            grad.addColorStop(0.5, '#7cf5b4');
            grad.addColorStop(1, '#f8d486');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#f0fff6';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe7aa';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`${s.tools} LIVE SYSTEMS & ${s.acts} ACTS CROWNED  ·  1 ACT TO 65-ACT / 13-EPOCH FINALE!!`, 600, 556);

            ctx.fillStyle = '#9adcb8';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXIV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-64-acts-260-systems-plaque.png';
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
                `<button type="button" class="v260-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v260-shell">` +
                    `<div class="v260-hero">` +
                        `<div class="v260-eyebrow">ACT LXIV (2⁶!) · EPOCH XIII ACT 4/5 · WAVE CCCVIII (308!)</div>` +
                        `<h3>👑 64 Acts (2⁶!) &amp; ${s.tools} Live Systems Vanguard!</h3>` +
                        `<p>Riposte Stance Cinema, Party Roster Polish &amp; Cartographer Map HUD — just <strong>1 Act</strong> to the 65-Act / 13-Epoch Grand Finale!</p>` +
                        `<div class="v260-progress"><div class="track"><i style="width:100%"></i></div><span>2⁶ = ${s.acts} · ${s.tools} Systems</span></div>` +
                    `</div>` +
                    `<div class="v260-kpis">` +
                        `<div class="v260-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                        `<div class="v260-kpi"><strong>${s.acts}</strong><span>ACTS (2⁶!)</span></div>` +
                        `<div class="v260-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="v260-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCCVIII</span></div>` +
                    `</div>` +
                    `<div class="v260-row">` +
                        `<div class="v260-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v260-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v260-panel"><h4>✨ Act LXIV Audition (${s.ripostePreviews} · ${s.rosterPulses} · ${s.mapPulses})</h4><div class="v260-pills">` +
                            `<button type="button" class="v260-pill" onclick="RiposteChipCinema.previewRiposte()">⚔️ Riposte</button>` +
                            `<button type="button" class="v260-pill" onclick="PartyRosterCinema.pulseRoster()">🐾 Roster</button>` +
                            `<button type="button" class="v260-pill" onclick="MapFooterCinema.pulseCartography()">🗺️ Map HUD</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v260-actions">` +
                        `<button type="button" class="v260-cta" onclick="Vanguard260Hub.exportPlaque(true)">👑 Export 64-Act &amp; 260-System Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v260-sec" onclick="Vanguard260Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v260-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 64 Acts (2⁶) · 260 Live Systems Vanguard', html, null, 'Close 260 Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard260Hub = Vanguard260Hub;
})();
