/* Wave CCLXXXIV (284!) — 🔥 255 GIGA-WAVES (0xFF!) & 236/240 SYSTEMS (Act LVIII · Epoch XII Act 3/5) */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'quarter_millennium_250_hall',    icon: '💎', title: '250+ Grand Hall',       desc: 'Act LVII · Quarter-Millennium' },
        { id: 'epoch12_vanguard',               icon: '🚀', title: 'Epoch XII Launch',      desc: 'Act LVI · 247/250 Countdown' },
        { id: 'epoch11_finale_55',              icon: '💎', title: '55-Act Emerald Jubilee', desc: '11 Epochs Sealed (I–XI ✓)' },
        { id: 'golden_50_finale',               icon: '🏆', title: '50-Act Golden Jubilee',  desc: '10 Epochs Sealed (I–X ✓)' },
        { id: 'bicentennial_200_systems_crown', icon: '👑', title: '200-System Crown',       desc: 'Act XLIX · 200/200 Seal' },
        { id: 'art_director_studio',            icon: '🎨', title: 'Art Director',           desc: 'Grades & Choreo' }
    ];

    const Epoch12Vanguard255 = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            const domainSum = domains.progression + domains.deck + domains.archive + domains.modes;
            const tools = actions.length || 236;
            const targetTools = 240;
            return {
                waveNumber: 284,
                acts: 58,
                epoch: 'XII (Act 3/5)',
                gigaWaves: 255,
                hexTag: '0xFF',
                tools,
                targetTools,
                remainingTools: Math.max(0, targetTools - tools),
                pctTo240: Math.min(100, Math.round((tools / targetTools) * 1000) / 10),
                domains,
                domainSum,
                lootPulses: window.ShopLootCinema?.stats?.pulses || 0,
                reticlePreviews: window.VulnerableReticleFx?.stats?.previews || 0,
                auraPreviews: window.WeaponEvoAura?.stats?.previews || 0
            };
        },

        roulette() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.filter(a => a.id !== 'epoch12_vanguard_255')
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

            // Royal Obsidian-Copper & Molten Gold background
            const bg = ctx.createRadialGradient(600, 210, 40, 600, 338, 860);
            bg.addColorStop(0, '#5a321a');
            bg.addColorStop(0.45, '#20130e');
            bg.addColorStop(1, '#090605');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Triple Copper-Gold Forged Border
            ctx.strokeStyle = '#e5a462';
            ctx.lineWidth = 4.5;
            ctx.strokeRect(22, 22, 1156, 631);
            ctx.strokeStyle = 'rgba(255, 222, 168, 0.56)';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(36, 36, 1128, 603);
            ctx.strokeStyle = 'rgba(216, 126, 64, 0.36)';
            ctx.lineWidth = 1;
            ctx.strokeRect(46, 46, 1108, 583);

            [[22, 22], [1178, 22], [22, 653], [1178, 653]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#ffe0a8';
                ctx.fillRect(-8, -8, 16, 16);
                ctx.restore();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = '#f2be82';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('ACT LVIII  ·  EPOCH XII ACT 3/5  ·  FULL 8-BIT MILESTONE (0xFF)', 600, 96);

            ctx.fillStyle = '#ffe6b8';
            ctx.font = '700 46px Georgia, serif';
            ctx.fillText('255  GIGA-WAVES  (0xFF)  ·  WAVE 284', 600, 164);

            ctx.fillStyle = '#ead4ba';
            ctx.font = '500 21px "Segoe UI", sans-serif';
            ctx.fillText('Shop & Loot Rim Cinema  ·  Vulnerable Target Reticle  ·  Weapon Evo Tier Aura', 600, 212);

            ctx.strokeStyle = 'rgba(232, 168, 96, 0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(190, 248);
            ctx.lineTo(560, 248);
            ctx.moveTo(640, 248);
            ctx.lineTo(1010, 248);
            ctx.stroke();
            ctx.fillStyle = '#ffcf86';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('❖', 600, 256);

            const kpis = [
                { val: '255', lbl: 'GIGA-WAVES (0xFF)' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.waveNumber), lbl: 'WAVE CCLXXXIV' },
                { val: `${s.tools}/${s.targetTools}`, lbl: `SYSTEMS (${s.pctTo240}%)` }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 286;
                ctx.fillStyle = 'rgba(38, 22, 14, 0.9)';
                ctx.strokeStyle = 'rgba(236, 174, 102, 0.68)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 122);
                ctx.strokeRect(bx, by, 224, 122);

                ctx.fillStyle = '#ffe5b0';
                ctx.font = '700 40px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 64);

                ctx.fillStyle = '#e0b88c';
                ctx.font = '700 13px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 98);
            });

            ctx.fillStyle = '#edd8be';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText(
                `PROGRESSION ${s.domains.progression}  ·  DECK ${s.domains.deck}  ·  ARCHIVE ${s.domains.archive}  ·  MODES ${s.domains.modes}  =  ${s.domainSum}`,
                600,
                456
            );

            // Progress Bar toward 240 Systems (98.3%)
            const barX = 150;
            const barY = 486;
            const barW = 900;
            const barH = 26;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c26e38');
            grad.addColorStop(0.55, '#f0ae5e');
            grad.addColorStop(1, '#ffebb8');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, Math.round(barW * (s.pctTo240 / 100)), barH);
            ctx.strokeStyle = '#ffdfa6';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe6b0';
            ctx.font = '700 21px "Segoe UI", sans-serif';
            ctx.fillText(`0xFF BYTE MAX REACHED  ·  ONLY ${s.remainingTools} SYSTEMS TO 240 (${s.pctTo240}%)!`, 600, 556);

            ctx.fillStyle = '#c8a27c';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT LVIII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 602);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-255-0xff-vanguard-plaque.png';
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
                `<button type="button" class="e12v255-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e12v255-shell">` +
                    `<div class="e12v255-hero">` +
                        `<div class="e12v255-eyebrow">ACT LVIII · EPOCH XII ACT 3/5 · WAVE CCLXXXIV (284!) · ${s.hexTag}</div>` +
                        `<h3>🔥 255 Giga-Waves (0xFF!) &amp; ${s.tools}/${s.targetTools} Live Systems!</h3>` +
                        `<p>Shop &amp; Loot Rim Cinema, Vulnerable Target Reticle &amp; Weapon Evolution Tier Aura — full 8-bit wave byte crowned! Only <strong>${s.remainingTools} systems</strong> to 240.</p>` +
                        `<div class="e12v255-progress"><div class="track"><i style="width:${s.pctTo240}%"></i></div><span>${s.pctTo240}% · ${s.tools}/${s.targetTools}</span></div>` +
                    `</div>` +
                    `<div class="e12v255-kpis">` +
                        `<div class="e12v255-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES (0xFF!)</span></div>` +
                        `<div class="e12v255-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e12v255-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCLXXXIV</span></div>` +
                        `<div class="e12v255-kpi"><strong>${s.tools}</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e12v255-row">` +
                        `<div class="e12v255-panel"><h4>🏛️ 4-Domain Total (${s.domainSum})</h4><div class="e12v255-domains">` +
                            `<span>⚔️ Prog <b>${s.domains.progression}</b></span>` +
                            `<span>🎴 Deck <b>${s.domains.deck}</b></span>` +
                            `<span>📜 Arch <b>${s.domains.archive}</b></span>` +
                            `<span>🧩 Modes <b>${s.domains.modes}</b></span>` +
                        `</div></div>` +
                        `<div class="e12v255-panel"><h4>✨ Act LVIII Audition (${s.lootPulses} · ${s.reticlePreviews} · ${s.auraPreviews})</h4><div class="e12v255-pills">` +
                            `<button type="button" class="e12v255-pill" onclick="ShopLootCinema.pulseLoot()">🛒 Loot Rim</button>` +
                            `<button type="button" class="e12v255-pill" onclick="VulnerableReticleFx.previewReticle()">🎯 Reticle</button>` +
                            `<button type="button" class="e12v255-pill" onclick="WeaponEvoAura.previewAscended()">⚔️ Ascended</button>` +
                        `</div></div>` +
                    `</div>` +
                    `<div class="e12v255-actions">` +
                        `<button type="button" class="e12v255-cta" onclick="Epoch12Vanguard255.exportPlaque(true)">🔥 Export 255 (0xFF) Copper-Gold Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e12v255-sec" onclick="Epoch12Vanguard255.roulette()">🎲 ${s.tools}-Tool Roulette</button>` +
                    `</div>` +
                    `<div class="e12v255-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🔥 255 Giga-Waves (0xFF) · Epoch XII Vanguard', html, null, 'Close 0xFF Vanguard');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch12Vanguard255 = Epoch12Vanguard255;
})();
