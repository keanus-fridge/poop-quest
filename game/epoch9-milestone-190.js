/* Wave CCXX (220!! & 191 Giga-Waves!) — 190+ Giga-Wave Epoch IX Milestone Hall */
(() => {
    'use strict';

    const CIRCLE_THEMES = [
        { key: 'gold', icon: '✦', label: 'Gold Sigil' },
        { key: 'aqua', icon: '💧', label: 'Aqua Sigil' },
        { key: 'crimson', icon: '🔥', label: 'Crimson Sigil' },
        { key: 'violet', icon: '☽', label: 'Violet Sigil' }
    ];

    const QUICK_LINKS = [
        { id: 'epoch9_vanguard', icon: '🚀', title: 'Epoch IX Launch', desc: '7-Weapon Slash Deck' },
        { id: 'ruby_40_finale', icon: '❤️', title: 'Ruby 40 Finale', desc: '8 Epochs Sealed' },
        { id: 'sovereign_160_hub', icon: '👑', title: '160-System Hub', desc: 'Wave 208 Sovereign' },
        { id: 'epoch8_cinema_reel', icon: '🎞️', title: 'Epoch VIII Reel', desc: '175-Wave Cinema Deck' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' },
        { id: 'art_director_studio', icon: '🎬', title: 'Art Director', desc: 'Grades, shadows & choreo' }
    ];

    const Epoch9Milestone190 = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 172;
            return {
                waveNumber: 220,
                acts: 42,
                gigaWaves: 191,
                targetWaves: 200,
                pctTo200: 95.5,
                tools,
                floorLive: !!document.getElementById('afd-floor-layer'),
                plates: window.BossIntroPlates?.stats?.plates || 0,
                circles: window.SummonCircleFx?.stats?.circles || 0
            };
        },

        exportCertificate(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            const bg = ctx.createRadialGradient(600, 270, 50, 600, 338, 780);
            bg.addColorStop(0, '#18345a');
            bg.addColorStop(0.52, '#0e162c');
            bg.addColorStop(1, '#060912');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f2c468';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(126, 206, 255, 0.42)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(42, 42, 1116, 591);

            const drawDiamond = (x, y, r, color) => {
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = color;
                ctx.fillRect(-r, -r, r * 2, r * 2);
                ctx.restore();
            };
            drawDiamond(42, 42, 8, '#7ad6ff');
            drawDiamond(1158, 42, 8, '#7ad6ff');
            drawDiamond(42, 633, 8, '#7ad6ff');
            drawDiamond(1158, 633, 8, '#7ad6ff');

            ctx.fillStyle = '#92dcff';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH IX  ·  ACT XLII  ·  191/200 GIGA-WAVES (95.5%)', 600, 112);

            ctx.fillStyle = '#ffe59c';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('190+ GIGA-WAVES · WAVE 220 MILESTONE', 600, 184);

            ctx.fillStyle = '#d4e2f2';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('42 COMPLETE ACTS · 191 GIGA-WAVES · 172 LIVE VETERAN SYSTEMS', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.62)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6, '#f6d482');

            const cards = [
                { val: '191/200', lbl: 'GIGA-WAVES (95.5%)' },
                { val: `${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: 'WAVE 220', lbl: 'CCXX MILESTONE' },
                { val: `${s.tools}`, lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(14, 24, 44, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(242, 198, 112, 0.56)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 34px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#9fd6ff';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#9ef5d8';
            ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('FLOOR DEPTH ✓   ·   BOSS PLATES ✓   ·   ARCANE CIRCLES ✓   ·   SLASH ARCS ✓', 600, 520);

            ctx.fillStyle = '#d4b882';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · EPOCH IX ACT 2/5", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-wave-220-m190.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        toggleFloor() {
            if (!window.ArenaFloorDepth) return false;
            const next = !window.ArenaFloorDepth.isEnabled();
            window.ArenaFloorDepth.setEnabled(next);
            const btn = document.getElementById('m190-floor-btn');
            if (btn) btn.textContent = next ? '🏛️ Floor Depth: ON' : '🏛️ Floor Depth: OFF';
            return next;
        },

        testPlate() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.BossIntroPlates?.previewBoss?.();
            return true;
        },

        castCircle(theme = 'gold') {
            document.getElementById('game-popover')?.hidePopover?.();
            window.SummonCircleFx?.playCircle?.(theme, 'hero-box');
            return theme;
        },

        launch(id) {
            if (typeof CommandHub !== 'undefined' && typeof CommandHub.launch === 'function') {
                return CommandHub.launch(id);
            }
            return false;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            window.ArenaFloorDepth?.ensureLayer?.();
            const s = this.summary();
            const floorOn = window.ArenaFloorDepth?.isEnabled?.() !== false;

            const kpis = [
                { val: '191/200', lbl: '95.5% to 200' },
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: '220', lbl: 'Wave (CCXX)' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k => `<div class="m190-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const sigils = CIRCLE_THEMES.map(t =>
                `<button type="button" class="m190-sbtn" onclick="Epoch9Milestone190.castCircle('${t.key}')">${t.icon} ${t.label}</button>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="m190-link" onclick="Epoch9Milestone190.launch('${q.id}')">` +
                `<span class="m190-link-ico">${q.icon}</span>` +
                `<span class="m190-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="m190-shell">` +
                `  <div class="m190-hero">` +
                `    <div class="m190-hero-eyebrow">EPOCH IX · ACT XLII · ONLY 9 GIGA-WAVES TO 200!!</div>` +
                `    <h3>🌟 190+ Giga-Wave Milestone — Stage-Craft &amp; Arcane Circles</h3>` +
                `    <p>Wet-porcelain arena floor depth, directional rim-light pools, cinematic boss intro title plates, and rotating arcane summon sigils.</p>` +
                `    <div class="m190-progress"><div class="track"><i style="width:95.5%;"></i></div><span>191 / 200 (95.5%)</span></div>` +
                `  </div>` +
                `  <div class="m190-kpis">${kpis}</div>` +
                `  <div class="m190-block">` +
                `    <div class="m190-block-hd">Live Stage-Craft Controls</div>` +
                `    <div class="m190-actions">` +
                `      <button type="button" class="m190-btn" id="m190-floor-btn" onclick="Epoch9Milestone190.toggleFloor()">🏛️ Floor Depth: ${floorOn ? 'ON' : 'OFF'}</button>` +
                `      <button type="button" class="m190-btn" onclick="Epoch9Milestone190.testPlate()">📜 Test Boss Plate</button>` +
                `      <button type="button" class="m190-btn" onclick="Epoch9Milestone190.castCircle('gold')">🔮 Cast Sigil</button>` +
                `      <button type="button" class="m190-btn is-gold" onclick="Epoch9Milestone190.exportCertificate(true)">🖼️ Download 190+ PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="m190-block">` +
                `    <div class="m190-block-hd">4-Theme Arcane Summon Circle Audition</div>` +
                `    <div class="m190-sigils">${sigils}</div>` +
                `  </div>` +
                `  <div class="m190-block">` +
                `    <div class="m190-block-hd">Monument Vault Quick-Launchers</div>` +
                `    <div class="m190-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('🌟 190+ Giga-Wave Milestone · Wave 220 (172 Systems)', html, null, 'Close 190+ Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Epoch9Milestone190 = Epoch9Milestone190;
})();
