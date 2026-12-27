/* Wave CCVIII — 160-System Sovereign Monument & 179/180 Giga-Wave Countdown */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'epoch8_cinema_reel', icon: '🎞️', title: 'Epoch VIII Reel', desc: '175-Wave Cinema Deck' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' },
        { id: 'art_director_studio', icon: '🎬', title: 'Art Director', desc: 'Grades, shadows & choreo' },
        { id: 'epoch7_finale_hall', icon: '💠', title: 'Epoch VII Finale', desc: '35-Act Sapphire Hall' },
        { id: 'vanguard_140_hub', icon: '🛡️', title: '140-Tool Vanguard', desc: 'Previous milestone hub' },
        { id: 'century_100_hub', icon: '🏛️', title: 'Century 100 Hub', desc: 'First 100 systems' }
    ];

    const Sovereign160Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const byCat = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(byCat, a.cat)) byCat[a.cat]++;
            });
            return {
                waveNumber: 208,
                acts: 39,
                gigaWaves: 179,
                targetWaves: 180,
                pctTo180: 99.4,
                tools: actions.length || 160,
                byCat,
                transitions: window.SceneTransitions?.stats?.transitions || 0,
                fanfares: window.VictoryFanfareCinema?.stats?.fanfares || 0,
                typoPops: window.CombatTypographyFx?.stats?.pops || 0
            };
        },

        spinRoulette() {
            if (typeof CommandHub === 'undefined' || !Array.isArray(CommandHub.ACTIONS)) return null;
            const pool = CommandHub.ACTIONS.filter(a => a.id !== 'sovereign_160_hub');
            if (!pool.length) return null;
            const pick = pool[Math.floor(Math.random() * pool.length)];
            CommandHub.launch(pick.id);
            return pick.id;
        },

        exportCrest(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            const bg = ctx.createRadialGradient(600, 275, 45, 600, 338, 780);
            bg.addColorStop(0, '#173832');
            bg.addColorStop(0.5, '#0e1726');
            bg.addColorStop(1, '#060810');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded frame
            ctx.strokeStyle = '#ecc56f';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(130, 240, 206, 0.36)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(42, 42, 1116, 591);

            const drawDiamond = (x, y, r) => {
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f5d482';
                ctx.fillRect(-r, -r, r * 2, r * 2);
                ctx.restore();
            };
            drawDiamond(42, 42, 8);
            drawDiamond(1158, 42, 8);
            drawDiamond(42, 633, 8);
            drawDiamond(1158, 633, 8);

            ctx.fillStyle = '#8ef5d4';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH VIII  ·  ACT XXXIX  ·  179/180 GIGA-WAVES (99.4%)', 600, 112);

            ctx.fillStyle = '#ffe59c';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('160-SYSTEM SOVEREIGN MONUMENT · WAVE 208', 600, 184);

            ctx.fillStyle = '#d3e4df';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('39 COMPLETE ACTS · 179 GIGA-WAVES · ONLY 1 WAVE TO 180 & EPOCH VIII FINALE', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.62)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6);

            const cards = [
                { val: `${s.tools}`, lbl: 'LIVE SYSTEMS' },
                { val: `${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: '179/180', lbl: 'GIGA-WAVES (99.4%)' },
                { val: 'WAVE 208', lbl: 'CCVIII MILESTONE' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(14, 24, 34, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(242, 204, 114, 0.56)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 36px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#9fe3ce';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#a4f2d8';
            ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText(`PROGRESSION ${s.byCat.progression}   ·   DECK & FORGE ${s.byCat.deck}   ·   LORE & REPLAY ${s.byCat.archive}   ·   MODES & CINEMA ${s.byCat.modes}`, 600, 520);

            ctx.fillStyle = '#ccb782';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · 160-SYSTEM SOVEREIGN", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-wave-208-sovereign-160.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        testCurtain() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.SceneTransitions?.play?.('fight');
            return true;
        },

        testFanfare() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.VictoryFanfareCinema?.playFanfare?.(true);
            window.CombatTypographyFx?.previewTypography?.();
            return true;
        },

        launch(id) {
            if (typeof CommandHub !== 'undefined' && typeof CommandHub.launch === 'function') {
                return CommandHub.launch(id);
            }
            return false;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();
            const total = Math.max(1, s.tools);

            const kpis = [
                { val: `${s.tools}`, lbl: 'Live Systems' },
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: '179/180', lbl: '99.4% to 180' },
                { val: '208', lbl: 'Wave (CCVIII)' }
            ].map(k => `<div class="s160-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const cats = [
                { key: 'progression', lbl: 'Progression & Monuments', color: '#f4c76a' },
                { key: 'deck', lbl: 'Deck, Forge & Calculators', color: '#6ee7b7' },
                { key: 'archive', lbl: 'Lore, Audio & Replay', color: '#7dd3fc' },
                { key: 'modes', lbl: 'Modes, Labs & Cinema', color: '#c4b5fd' }
            ].map(c => {
                const count = s.byCat[c.key] || 0;
                const pct = Math.min(100, Math.round((count / total) * 100));
                return `<div class="s160-cat">` +
                    `<div class="s160-cat-top"><strong>${c.lbl}</strong><span>${count} (${pct}%)</span></div>` +
                    `<div class="track"><i style="width:${pct}%;background:${c.color};"></i></div>` +
                    `</div>`;
            }).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="s160-link" onclick="Sovereign160Hub.launch('${q.id}')">` +
                `<span class="s160-link-ico">${q.icon}</span>` +
                `<span class="s160-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="s160-shell">` +
                `  <div class="s160-hero">` +
                `    <div class="s160-hero-eyebrow">EPOCH VIII · ACT XXXIX · ONLY 1 GIGA-WAVE TO 180 &amp; FINALE</div>` +
                `    <h3>👑 160-System Sovereign Monument</h3>` +
                `    <p>Screen curtains, golden victory sunbursts, dynamic crit typography, and clean 1-line companion chips — pushing to 179/180 Giga-Waves (99.4%).</p>` +
                `    <div class="s160-progress"><div class="track"><i style="width:99.4%;"></i></div><span>179 / 180 (99.4%)</span></div>` +
                `  </div>` +
                `  <div class="s160-kpis">${kpis}</div>` +
                `  <div class="s160-block">` +
                `    <div class="s160-block-hd">Live Controls &amp; Roulette</div>` +
                `    <div class="s160-actions">` +
                `      <button type="button" class="s160-btn" onclick="Sovereign160Hub.testCurtain()">✨ Test Curtain</button>` +
                `      <button type="button" class="s160-btn" onclick="Sovereign160Hub.testFanfare()">🏆 Test Fanfare</button>` +
                `      <button type="button" class="s160-btn" onclick="Sovereign160Hub.spinRoulette()">🎲 160 Roulette</button>` +
                `      <button type="button" class="s160-btn is-gold" onclick="Sovereign160Hub.exportCrest(true)">🖼️ Download 160 PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="s160-block">` +
                `    <div class="s160-block-hd">160-System Domain Distribution</div>` +
                `    <div class="s160-cats">${cats}</div>` +
                `  </div>` +
                `  <div class="s160-block">` +
                `    <div class="s160-block-hd">Sovereign Vault Quick-Launchers</div>` +
                `    <div class="s160-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('👑 160-System Sovereign Monument · 179/180 Giga-Waves', html, null, 'Close 160 Hub');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Sovereign160Hub = Sovereign160Hub;
})();
