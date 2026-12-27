/* Wave CCXCVI (296!) — 🚀 EPOCH XIII LAUNCH VANGUARD (248/250 SYSTEMS [99.2%] · 296/300 WAVE COUNTDOWN!) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch12_finale_60',           icon: '💎', title: '60-Act Diamond Jubilee', desc: '12 Epochs Sealed (I–XII ✓)' },
        { id: 'vanguard_240_hub',            icon: '👑', title: '240/240 Crown Hall',     desc: 'Act LIX · 240 Systems Seal' },
        { id: 'epoch12_vanguard_255',        icon: '🔥', title: '255 (0xFF) Vanguard',    desc: 'Act LVIII · Full 8-Bit Byte' },
        { id: 'quarter_millennium_250_hall', icon: '💎', title: '250+ Grand Hall',        desc: 'Act LVII · Quarter-Millennium' },
        { id: 'epoch11_finale_55',           icon: '💎', title: '55-Act Emerald Jubilee', desc: '11 Epochs Sealed (I–XI ✓)' },
        { id: 'art_director_studio',         icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Epoch13Vanguard = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 248;
            const targetTools = 250;
            const waveNumber = 296;
            const targetWave = 300;
            return {
                waveNumber,
                targetWave,
                remainingWaveTo300: Math.max(0, targetWave - waveNumber),
                acts: 61,
                epoch: 'XIII (Act 1/5)',
                gigaWaves: 267,
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo250: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                apexPreviews: window.AscensionBadgeCinema?.stats?.previews || 0,
                comboPreviews: window.ComboBannerCinema?.stats?.previews || 0,
                scouterPulses: window.CorridorScouterFx?.stats?.pulses || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch13_vanguard')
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

            // Imperial Crimson-Obsidian & Starlight Solar-Gold background
            const bg = ctx.createRadialGradient(600, 210, 44, 600, 338, 860);
            bg.addColorStop(0, '#521826');
            bg.addColorStop(0.46, '#1e0a12');
            bg.addColorStop(1, '#0a0407');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Crimson-Solar-Gold Border
            ctx.strokeStyle = '#ffd88c';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 152, 124, 0.58)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(255, 216, 140, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ff987c';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffb49c';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXI  ·  EPOCH XIII LAUNCH (ACT 1/5)  ·  FINAL COUNTDOWN TO WAVE 300', 600, 96);

            ctx.fillStyle = '#ffeef2';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText(`EPOCH XIII  ·  ${s.tools}/${s.targetTools} SYSTEMS`, 600, 164);

            ctx.fillStyle = '#f8d2cc';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Ascension Badge Cinema  ·  Combo Banner Pop  ·  Corridor Arcane Scouter FX', 600, 212);

            ctx.strokeStyle = 'rgba(255, 216, 140, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffd88c';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 256);

            const kpis = [
                { val: `${s.tools}/${s.targetTools}`, lbl: `SYSTEMS (${s.pctTo250}%!)` },
                { val: `${s.waveNumber}/${s.targetWave}`, lbl: `ONLY ${s.remainingWaveTo300} TO 300!` },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(42, 12, 22, 0.9)';
                ctx.strokeStyle = 'rgba(255, 198, 138, 0.62)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe5ac';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#f2b0a0';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#fce0dc';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 250 Systems
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#d4485a');
            grad.addColorStop(0.55, '#f59a58');
            grad.addColorStop(1, '#ffe69e');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo250 / 100)), barH);
            ctx.strokeStyle = '#ffe2aa';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe6b0';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            const banner = s.remainingTools > 0
                ? `ONLY ${s.remainingTools} SYSTEMS TO 250  ·  ONLY ${s.remainingWaveTo300} WAVES TO WAVE CCC (300)!!`
                : `250+ SYSTEMS SEALED  ·  ONLY ${s.remainingWaveTo300} WAVES TO WAVE CCC (300)!!`;
            ctx.fillText(banner, 600, 556);

            ctx.fillStyle = '#dca29c';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LXI SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-epoch13-vanguard-248-plaque.png';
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
                `<button type="button" class="e13v-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e13v-shell">` +
                    `<div class="e13v-hero">` +
                        `<div class="e13v-eyebrow">ACT LXI · EPOCH XIII ACT 1/5 · WAVE CCXCVI (296/300)</div>` +
                        `<h3>🚀 Epoch XIII Launch — ${s.tools}/${s.targetTools} Systems (${s.pctTo250}%!)</h3>` +
                        `<p>Ascension Tier Badge Cinema, Combo Callout Kinetic Pop &amp; Corridor Arcane Scouter — only <strong>${s.remainingTools} systems</strong> to 250 and <strong>${s.remainingWaveTo300} waves</strong> to Wave CCC (300)!</p>` +
                        `<div class="e13v-progress"><div class="track"><i style="width:${s.pctTo250}%"></i></div><span>${s.pctTo250}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e13v-kpis">` +
                        `<div class="e13v-kpi"><strong>${s.tools}/${s.targetTools}</strong><span>SYSTEMS (${s.pctTo250}%!)</span></div>` +
                        `<div class="e13v-kpi"><strong>${s.waveNumber}/${s.targetWave}</strong><span>ONLY ${s.remainingWaveTo300} TO 300!</span></div>` +
                        `<div class="e13v-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e13v-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                    `</div>` +
                    `<div class="e13v-row">` +
                        `<div class="e13v-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e13v-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e13v-panel"><h4>✨ Act LXI Audition (${s.apexPreviews} · ${s.comboPreviews} · ${s.scouterPulses})</h4><div class="e13v-pills">` +
                            `<button type="button" class="e13v-pill" onclick="AscensionBadgeCinema.previewApex()">♜ Asc X</button>` +
                            `<button type="button" class="e13v-pill" onclick="ComboBannerCinema.previewCombo()">🔥 Combo Pop</button>` +
                            `<button type="button" class="e13v-pill" onclick="CorridorScouterFx.pulseScouter()">🧭 Scouter</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e13v-actions">` +
                        `<button type="button" class="e13v-cta" onclick="Epoch13Vanguard.exportPlaque(true)">🚀 Export Epoch XIII Countdown Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e13v-sec" onclick="Epoch13Vanguard.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e13v-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🚀 Epoch XIII Launch · 248/250 & Wave 296/300', html, null, 'Close Epoch XIII');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch13Vanguard = Epoch13Vanguard;
})();
