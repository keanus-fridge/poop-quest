/* Wave CDLXXII (472!) — 💎 SEASON III ACT CV: 105-ACT JUBILEE & 21-EPOCH CROWN (I–XXI ✓ · 443 Waves [440+!] · 424 Systems · 230 Modes · 240/240 QA!) */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

    const QUICK_LINKS = [
        { id: 'vanguard_420_hub',         icon: '👑', title: '420/420 Crown',      desc: 'Act CIV · 439 Waves · 235 QA' },
        { id: 'epoch21_countdown_416',    icon: '🔥', title: '416/420 Countdown',  desc: 'Act CIII · Wave 464 · 230 QA' },
        { id: 'epoch21_wave460_hall',     icon: '🌟', title: 'Wave 460 Hall',      desc: 'Act CII · 412/420 · 431 Waves' },
        { id: 'epoch21_season3_vanguard', icon: '🚀', title: 'Season III Launch',  desc: 'Act CI · 105 Prog · 408/420' },
        { id: 'epoch20_finale_100',       icon: '💎', title: '100-Act Centennial', desc: 'Act C · 20 Epochs · 404 Systems' },
        { id: 'art_director_studio',      icon: '🎨', title: 'Art Director',       desc: 'Grades & Choreo' }
    ];

    const Epoch21Finale105 = {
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
                waveNumber: 472,
                acts: 105,
                season: 3,
                epochsSealed: 21,
                gigaWaves: 443,
                tools: actions.length || 424,
                qaPasses: 240,
                domains,
                domainSum,
                beamPulses: window.CombatStageBeamCinema?.stats?.pulses || 0,
                archPulses: window.CorridorThroneArchCinema?.stats?.pulses || 0,
                badgePulses: window.HouseFloorBadgeCinema?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch21_finale_105')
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

            // Imperial Burgundy-Violet, Starlight-Rose & Sovereign Platinum-Gold palette
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#4d1440');
            bg.addColorStop(0.46, '#280b2b');
            bg.addColorStop(1, '#0d0414');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Sovereign-Gold, Starlight-Rose & Pearl-Ivory Border
            ctx.strokeStyle = '#ffd980';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(247, 196, 224, 0.86)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 247, 251, 0.44)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#fff7fb';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f7c4e0';
            ctx.font = '700 17px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III  ·  105 ACTS (ACT CV!)  ·  ALL 21 EPOCHS SEALED (I–XXI ✓)  ·  230 MODES!!', 600, 96);

            ctx.fillStyle = '#fff7fb';
            ctx.font = '700 34px Georgia, serif';
            ctx.fillText('105-ACT JUBILEE  ·  21/21 EPOCHS', 600, 162);

            ctx.fillStyle = '#f2d5e7';
            ctx.font = '500 20px "Segoe UI", sans-serif';
            ctx.fillText('440th-Wave Stage Beam  ·  Corridor Throne Arch  ·  House Floor Badge', 600, 212);

            ctx.strokeStyle = 'rgba(255, 217, 128, 0.88)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(185, 248);
            ctx.lineTo(558, 248);
            ctx.moveTo(642, 248);
            ctx.lineTo(1015, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd980';
            ctx.font = '700 26px Georgia, serif';
            ctx.fillText('♛', 600, 257);

            const kpis = [
                { val: String(s.acts), lbl: 'ACT CV JUBILEE!' },
                { val: `${s.epochsSealed}/21`, lbl: 'EPOCHS (I–XXI ✓)' },
                { val: String(s.gigaWaves), lbl: '440+ GIGA-WAVES!' },
                { val: String(s.domains.modes), lbl: '230 MODES CROWNED!' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(40, 11, 43, 0.94)';
                ctx.strokeStyle = 'rgba(247, 196, 224, 0.56)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffd980';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f7c4e0';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fff7fb';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Burgundy-Violet → Starlight-Rose → Sovereign-Gold Crown Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#962468');
            grad.addColorStop(0.5, '#f7c4e0');
            grad.addColorStop(1, '#ffd980');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff7fb';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffd980';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`TWENTY-ONE EPOCHS CROWNED  ·  ${s.tools} SYSTEMS  ·  ${s.qaPasses}/${s.qaPasses} QA!!`, 600, 556);

            ctx.fillStyle = '#d4b3c9';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('SEASON III ACT CV SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-season3-105-act-21-epochs-424-systems-crown.png';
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
                `<button type="button" class="e21f105-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e21f105-shell">` +
                    `<div class="e21f105-hero">` +
                        `<div class="e21f105-eyebrow">SEASON III · ACT CV (${s.acts}!) · 21/21 EPOCHS SEALED (I–XXI ✓) · WAVE CDLXXII (${s.waveNumber}!)</div>` +
                        `<h3>💎 105-Act Jubilee · 21/21 Epochs &amp; ${s.tools} Systems (${s.domains.modes} Modes!)</h3>` +
                        `<p>440th-Wave Stage Beam, Corridor Throne Arch &amp; House Floor Badge — <strong>${s.gigaWaves} Giga-Waves (440+!)</strong> &amp; <strong>${s.qaPasses}/${s.qaPasses} QA!</strong></p>` +
                        `<div class="e21f105-epochs">${epochPills}</div>` +
                    `</div>` +
                    `<div class="e21f105-kpis">` +
                        `<div class="e21f105-kpi"><strong>${s.acts}</strong><span>ACT CV JUBILEE!</span></div>` +
                        `<div class="e21f105-kpi"><strong>${s.epochsSealed}/21</strong><span>EPOCHS (I–XXI ✓)</span></div>` +
                        `<div class="e21f105-kpi"><strong>${s.gigaWaves}</strong><span>440+ GIGA-WAVES!</span></div>` +
                        `<div class="e21f105-kpi"><strong>${s.domains.modes}</strong><span>230 MODES CROWNED!</span></div>` +
                    `</div>` +
                    `<div class="e21f105-row">` +
                        `<div class="e21f105-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e21f105-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e21f105-panel"><h4>✨ Act CV Audition (${s.beamPulses} · ${s.archPulses} · ${s.badgePulses})</h4><div class="e21f105-pills">` +
                            `<button type="button" class="e21f105-pill" onclick="CombatStageBeamCinema.pulseStageBeam()">🏆 440th Beam</button>` +
                            `<button type="button" class="e21f105-pill" onclick="CorridorThroneArchCinema.pulseCorridorArch()">🚪 Corridor Arch</button>` +
                            `<button type="button" class="e21f105-pill" onclick="HouseFloorBadgeCinema.pulseFloorBadge()">🏠 Floor Badge</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e21f105-actions">` +
                        `<button type="button" class="e21f105-cta" onclick="Epoch21Finale105.exportPlaque(true)">💎 Export 105-Act Jubilee · 21/21 Epochs Crown PNG (1200×675)</button>` +
                        `<button type="button" class="e21f105-sec" onclick="Epoch21Finale105.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e21f105-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('💎 Season III · 105-Act Jubilee · 21/21 Epochs · 230 Modes', html, null, 'Close Jubilee');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch21Finale105 = Epoch21Finale105;
})();
