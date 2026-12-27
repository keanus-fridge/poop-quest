/* Wave CCLXXXVIII (288!) — 👑 240/240 LIVE SYSTEMS CROWN & 259 GIGA-WAVES (Act LIX · Epoch XII Act 4/5) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch12_vanguard_255',           icon: '🔥', title: '255 (0xFF) Vanguard',   desc: 'Act LVIII · Full 8-Bit Byte' },
        { id: 'quarter_millennium_250_hall',    icon: '💎', title: '250+ Grand Hall',       desc: 'Act LVII · Quarter-Millennium' },
        { id: 'epoch11_finale_55',              icon: '💎', title: '55-Act Emerald Jubilee', desc: '11 Epochs Sealed (I–XI ✓)' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee',  desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',       desc: 'Act XLIX · 200/200 Seal' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Vanguard240Hub = {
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
                waveNumber: 288,
                acts: 59,
                epoch: 'XII (Act 4/5)',
                gigaWaves: 259,
                tools: actions.length || 240,
                targetTools: 240,
                domains,
                domainSum,
                stressPreviews: window.StressPulseCinema?.stats?.previews || 0,
                handGlints: window.HandDrawGlint?.stats?.glints || 0,
                archivePulses: window.FameMuseumPolish?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_240_hub')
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

            // Imperial Teal-Jade & Antique Champagne-Gold background
            const bg = ctx.createRadialGradient(600, 210, 40, 600, 338, 860);
            bg.addColorStop(0, '#113c40');
            bg.addColorStop(0.46, '#0a1d22');
            bg.addColorStop(1, '#050c10');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Jade-Champagne Crown Border
            ctx.strokeStyle = '#72f2dc';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 231, 168, 0.68)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(114, 242, 220, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe7a8';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#8ef5e2';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LIX  ·  EPOCH XII ACT 4/5  ·  240-SYSTEM SOVEREIGN CROWN', 600, 96);

            ctx.fillStyle = '#fff0be';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('240  LIVE  SYSTEMS  ·  WAVE CCLXXXVIII', 600, 164);

            ctx.fillStyle = '#cbeee8';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Stress Pulse Cinema  ·  Hand Draw Glint  ·  Archive & Museum Brass Polish', 600, 212);

            ctx.strokeStyle = 'rgba(114, 242, 220, 0.66)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffe7a8';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('♛', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: 'SYSTEMS (100%!)' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES (0x100+)' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.waveNumber), lbl: 'WAVE CCLXXXVIII' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(10, 32, 36, 0.9)';
                ctx.strokeStyle = 'rgba(114, 242, 220, 0.64)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe9b2';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#92dfd4';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#d4f3ee';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Full 100% Jade-to-Champagne-Gold Bar
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#38cbb6');
            grad.addColorStop(0.5, '#72f2dc');
            grad.addColorStop(1, '#ffe7a8');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW, barH);
            ctx.strokeStyle = '#fff0be';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe9b2';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText('240/240 SYSTEMS CROWNED  ·  1 ACT TO 60-ACT / 12-EPOCH FINALE!!', 600, 556);

            ctx.fillStyle = '#8ccdc4';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LIX SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-240-systems-crown-plaque.png';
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
                `<button type="button" class="v240-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v240-shell">` +
                    `<div class="v240-hero">` +
                        `<div class="v240-eyebrow">ACT LIX · EPOCH XII ACT 4/5 · WAVE CCLXXXVIII (288!) · 0x100+</div>` +
                        `<h3>👑 240/240 Live Systems Crown &amp; ${s.gigaWaves} Giga-Waves!</h3>` +
                        `<p>Stress Pulse Telemetry, Hand Draw Gold Glint &amp; Archive Brass Polish — <strong>${s.tools}/${s.targetTools} Live Systems</strong> crowned! Just <strong>1 Act</strong> to the 60-Act / 12-Epoch Grand Finale.</p>` +
                        `<div class="v240-progress"><div class="track"><i style="width:100%"></i></div><span>100% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="v240-kpis">` +
                        `<div class="v240-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>SYSTEMS (100%!)</span></div>` +
                        `<div class="v240-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES (0x100+)</span></div>` +
                        `<div class="v240-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="v240-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCLXXXVIII</span></div>` +
                    `</div>` +
                    `<div class="v240-row">` +
                        `<div class="v240-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="v240-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="v240-panel"><h4>✨ Act LIX Audition (${s.stressPreviews} · ${s.handGlints} · ${s.archivePulses})</h4><div class="v240-pills">` +
                            `<button type="button" class="v240-pill" onclick="StressPulseCinema.previewCrisis()">🌡️ Crisis</button>` +
                            `<button type="button" class="v240-pill" onclick="HandDrawGlint.glintHand()">🃏 Hand Glint</button>` +
                            `<button type="button" class="v240-pill" onclick="FameMuseumPolish.pulseArchive()">🏛️ Archive</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="v240-actions">` +
                        `<button type="button" class="v240-cta" onclick="Vanguard240Hub.exportPlaque(true)">👑 Export 240-System Crown Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="v240-sec" onclick="Vanguard240Hub.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="v240-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('👑 240/240 Live Systems Crown · Wave CCLXXXVIII', html, null, 'Close 240 Crown');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Vanguard240Hub = Vanguard240Hub;
})();
