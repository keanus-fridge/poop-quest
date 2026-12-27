/* Wave CCXXXII — 200+ GIGA-WAVES BICENTENNIAL GRAND HALL · 45-ACT JUBILEE & 9-EPOCH CROWN */
(() => {
    'use strict';

    const EPOCHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

    const PRESET_BTNS = [
        { key: 'aaa_cinema', icon: '🎬', label: 'AAA Cinema' },
        { key: 'competitive_crisp', icon: '⚡', label: 'Pro Crisp' },
        { key: 'dark_oil', icon: '🎨', label: 'Dark Oil' },
        { key: 'photo_pure', icon: '📸', label: 'Photo Pure' }
    ];

    const QUICK_LINKS = [
        { id: 'vanguard_180_hub', icon: '👑', title: '180-System Hub', desc: '199/200 Vanguard' },
        { id: 'director_cut_command_deck', icon: '🎬', title: "Director's Deck", desc: 'Cut-Ins & 3D Weather' },
        { id: 'ruby_40_finale', icon: '❤️', title: 'Ruby 40 Finale', desc: '8 Epochs Sealed' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial Wave' },
        { id: 'epoch7_finale_hall', icon: '💠', title: 'Sapphire 35 Hall', desc: 'Epoch VII Finale' },
        { id: 'art_director_studio', icon: '🎨', title: 'Art Director', desc: 'Grades & Choreo' }
    ];

    const Bicentennial200GigaHall = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 184;
            return {
                waveNumber: 232,
                acts: 45,
                epochs: 9,
                gigaWaves: 203,
                tools,
                preset: window.CinematicMasterPreset?.current?.() || 'aaa_cinema',
                maxChain: window.ComboChainAuraHud?.stats?.maxChain || 0,
                banners: window.TurnBannerCinema?.stats?.banners || 0
            };
        },

        exportMonument(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Royal sapphire-diamond to obsidian-gold radial backdrop
            const bg = ctx.createRadialGradient(600, 265, 50, 600, 338, 790);
            bg.addColorStop(0, '#1e4268');
            bg.addColorStop(0.46, '#141a34');
            bg.addColorStop(1, '#070812');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Radiant diamond crown halo
            const halo = ctx.createRadialGradient(600, 175, 16, 600, 175, 390);
            halo.addColorStop(0, 'rgba(130, 232, 255, 0.22)');
            halo.addColorStop(0.5, 'rgba(246, 206, 112, 0.12)');
            halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = halo;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded Art Deco border
            ctx.strokeStyle = '#f6ce74';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(132, 232, 255, 0.48)';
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
            drawDiamond(42, 42, 9, '#94ebff');
            drawDiamond(1158, 42, 9, '#94ebff');
            drawDiamond(42, 633, 9, '#94ebff');
            drawDiamond(1158, 633, 9, '#94ebff');

            ctx.fillStyle = '#9ceeff';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH IX GRAND FINALE  ·  ACT XLV  ·  200+ GIGA-WAVES ACHIEVED!!', 600, 110);

            ctx.fillStyle = '#ffe8a4';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('200+ GIGA-WAVES · 45 ACTS · 9 EPOCHS', 600, 184);

            ctx.fillStyle = '#d8e6f4';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('203 GIGA-WAVES SHIPPED · WAVE 232 (CCXXXII) · 184 LIVE VETERAN SYSTEMS', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.65)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(200, 266);
            ctx.lineTo(1000, 266);
            ctx.stroke();
            drawDiamond(600, 266, 7, '#9ceeff');

            const cards = [
                { val: `${s.gigaWaves}`, lbl: 'GIGA-WAVES (200+!)' },
                { val: `${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: `${s.epochs}`, lbl: 'EPOCHS SEALED' },
                { val: `${s.tools}`, lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(14, 24, 46, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(246, 206, 112, 0.58)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe69c';
                ctx.font = 'bold 42px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#9ee8ff';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#a4f5dc';
            ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('I ✓  ·  II ✓  ·  III ✓  ·  IV ✓  ·  V ✓  ·  VI ✓  ·  VII ✓  ·  VIII ✓  ·  IX ✓', 600, 520);

            ctx.fillStyle = '#d8c088';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · 200+ GIGA-WAVES DIAMOND EDITION", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-200-giga-waves-diamond.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        pickPreset(key) {
            window.CinematicMasterPreset?.applyPreset?.(key);
            document.querySelectorAll('#game-popover .g200-pbtn').forEach(b => {
                b.classList.toggle('is-on', b.dataset.p === key);
            });
            return key;
        },

        testChain() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.ComboChainAuraHud?.previewChain?.(4);
            return true;
        },

        testBanner() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.TurnBannerCinema?.playBanner?.('player', 'TURN 2');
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

            const kpis = [
                { val: `${s.gigaWaves}`, lbl: 'Giga-Waves (200+!)' },
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: `${s.epochs}`, lbl: 'Epochs Sealed' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k => `<div class="g200-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const epPills = EPOCHS.map(num => `<span class="g200-ep">${num} ✓</span>`).join('');

            const pBtns = PRESET_BTNS.map(p =>
                `<button type="button" class="g200-pbtn${s.preset === p.key ? ' is-on' : ''}" data-p="${p.key}" onclick="Bicentennial200GigaHall.pickPreset('${p.key}')">${p.icon} ${p.label}</button>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="g200-link" onclick="Bicentennial200GigaHall.launch('${q.id}')">` +
                `<span class="g200-link-ico">${q.icon}</span>` +
                `<span class="g200-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="g200-shell">` +
                `  <div class="g200-hero">` +
                `    <div class="g200-hero-eyebrow">EPOCH IX GRAND FINALE · ACT XLV · WAVE 232 (CCXXXII)</div>` +
                `    <h3>💎 200+ Giga-Waves — 45-Act Jubilee &amp; 9-Epoch Crown</h3>` +
                `    <p>Over 200 Giga-Waves shipped: cohesive dark-fantasy lighting, 6/6 living screens, slash cut-ins, threat arcs, 3D weather, and 184 live Veteran systems.</p>` +
                `    <div class="g200-epochs">${epPills}</div>` +
                `  </div>` +
                `  <div class="g200-kpis">${kpis}</div>` +
                `  <div class="g200-block">` +
                `    <div class="g200-block-hd">Global Visual Cohesion Master Presets</div>` +
                `    <div class="g200-presets">${pBtns}</div>` +
                `  </div>` +
                `  <div class="g200-block">` +
                `    <div class="g200-block-hd">Live Finale Showcase Controls</div>` +
                `    <div class="g200-actions">` +
                `      <button type="button" class="g200-btn" onclick="Bicentennial200GigaHall.testChain()">🔥 Chain Crest</button>` +
                `      <button type="button" class="g200-btn" onclick="Bicentennial200GigaHall.testBanner()">✦ Turn Banner</button>` +
                `      <button type="button" class="g200-btn" onclick="Bicentennial200GigaHall.launch('director_cut_command_deck')">🎬 Director Deck</button>` +
                `      <button type="button" class="g200-btn is-diamond" onclick="Bicentennial200GigaHall.exportMonument(true)">💎 Download 200 PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="g200-block">` +
                `    <div class="g200-block-hd">Sovereign Monument Vault</div>` +
                `    <div class="g200-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('💎 200+ Giga-Waves · 45-Act Jubilee & 9-Epoch Crown', html, null, 'Close Diamond Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Bicentennial200GigaHall = Bicentennial200GigaHall;
})();
