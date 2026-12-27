/* Wave CCXII — 40-Act Ruby Jubilee & 8-Epoch Grand Finale Hall */
(() => {
    'use strict';

    const EPOCHS = [
        { num: 'I', name: 'Tactical Core', desc: 'Stance, Poise & Catacombs' },
        { num: 'II', name: 'Pantheon & Squad', desc: '9/9 Allies & 8 Summons' },
        { num: 'III', name: 'Forge & Modes', desc: 'Sealed, Co-Op & Mods' },
        { num: 'IV', name: 'Command Hub [K]', desc: 'Codex, Solver & Vault' },
        { num: 'V', name: 'Century & Titan', desc: '100th Wave & 90-Wave Hub' },
        { num: 'VI', name: 'Season II Jubilee', desc: 'Waves 150–170 & Pearl 30' },
        { num: 'VII', name: 'Pro Mastery Labs', desc: 'Waves 173–192 & Sapphire' },
        { num: 'VIII', name: 'Cohesive Cinema', desc: 'Waves 193–212 & Ruby 40' }
    ];

    const QUICK_LINKS = [
        { id: 'sovereign_160_hub', icon: '👑', title: '160-System Hub', desc: 'Wave 208 Sovereign' },
        { id: 'epoch8_cinema_reel', icon: '🎞️', title: 'Epoch VIII Reel', desc: '175-Wave Cinema Deck' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' },
        { id: 'epoch7_finale_hall', icon: '💠', title: 'Epoch VII Finale', desc: '35-Act Sapphire Hall' },
        { id: 'pearl_30_hall', icon: '🦪', title: 'Pearl 30 Hall', desc: '30-Act Jubilee vault' },
        { id: 'grand_centennial', icon: '🏛️', title: 'Grand Centennial', desc: '100+ Giga-Wave Crown' }
    ];

    const Ruby40Finale = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 164;
            return {
                waveNumber: 212,
                acts: 40,
                epochs: 8,
                gigaWaves: 183,
                tools,
                auraSyncs: window.StatusAuraVfx?.stats?.syncs || 0,
                breachLive: !!document.getElementById('bvc-canvas'),
                modalOpens: window.GrimoireModalPolish?.stats?.opens || 0
            };
        },

        exportCertificate(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Royal ruby-crimson to obsidian-gold radial backdrop
            const bg = ctx.createRadialGradient(600, 270, 50, 600, 338, 780);
            bg.addColorStop(0, '#4a1829');
            bg.addColorStop(0.5, '#1b0d1b');
            bg.addColorStop(1, '#08060d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded frame
            ctx.strokeStyle = '#f0c56c';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(255, 134, 152, 0.42)';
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
            drawDiamond(42, 42, 8, '#ff8ca2');
            drawDiamond(1158, 42, 8, '#ff8ca2');
            drawDiamond(42, 633, 8, '#ff8ca2');
            drawDiamond(1158, 633, 8, '#ff8ca2');

            ctx.fillStyle = '#ffa6b6';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH VIII GRAND FINALE  ·  ACT XL  ·  ALL 8 EPOCHS SEALED', 600, 112);

            ctx.fillStyle = '#ffe6a2';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('40-ACT RUBY JUBILEE · 8 EPOCHS COMPLETE', 600, 184);

            ctx.fillStyle = '#ecd6dc';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('40 COMPLETE ACTS · 183 GIGA-WAVES · WAVE 212 (CCXII) · 164 LIVE VETERAN SYSTEMS', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.65)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6, '#f6d482');

            const cards = [
                { val: `${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: `${s.epochs}`, lbl: 'EPOCHS SEALED' },
                { val: `${s.gigaWaves}`, lbl: 'GIGA-WAVES SHIPPED' },
                { val: `${s.tools}`, lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(28, 12, 24, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(242, 198, 112, 0.56)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 42px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#ffb8c4';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#ffcf9e';
            ctx.font = 'bold 14px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('I ✓   ·   II ✓   ·   III ✓   ·   IV ✓   ·   V ✓   ·   VI ✓   ·   VII ✓   ·   VIII ✓', 600, 520);

            ctx.fillStyle = '#d4b482';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · 40-ACT RUBY EDITION", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-40-act-ruby-jubilee.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        previewAuras() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.StatusAuraVfx?.previewAuras?.();
            return true;
        },

        pulseBreach() {
            window.BreachVortexCinema?.pulseVortex?.();
            if (typeof G !== 'undefined' && typeof G.show === 'function') {
                document.getElementById('game-popover')?.hidePopover?.();
                G.show('breach');
            }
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
            window.BreachVortexCinema?.ensureLayer?.();
            const s = this.summary();

            const kpis = [
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: `${s.epochs}`, lbl: 'Epochs Sealed' },
                { val: `${s.gigaWaves}`, lbl: 'Giga-Waves' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k => `<div class="r40-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const epochs = EPOCHS.map(e =>
                `<div class="r40-ep"><div class="r40-ep-top"><strong>Epoch ${e.num}</strong><span class="r40-pill">✓</span></div><div class="r40-ep-name">${e.name}</div><small>${e.desc}</small></div>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="r40-link" onclick="Ruby40Finale.launch('${q.id}')">` +
                `<span class="r40-link-ico">${q.icon}</span>` +
                `<span class="r40-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="r40-shell">` +
                `  <div class="r40-hero">` +
                `    <div class="r40-hero-eyebrow">EPOCH VIII GRAND FINALE · ACT XL · WAVE 212 (CCXII)</div>` +
                `    <h3>❤️ 40-Act Ruby Jubilee &amp; 8-Epoch Grand Finale</h3>` +
                `    <p>All 6 screens now live &amp; breathe with unified dark-fantasy lighting, status auras, breach vortexes, ornate grimoire modals, and 164 live Veteran systems.</p>` +
                `  </div>` +
                `  <div class="r40-kpis">${kpis}</div>` +
                `  <div class="r40-block">` +
                `    <div class="r40-block-hd">8 Historical Epochs — All Sealed ✓</div>` +
                `    <div class="r40-epochs">${epochs}</div>` +
                `  </div>` +
                `  <div class="r40-block">` +
                `    <div class="r40-block-hd">Live Ruby Finale Controls</div>` +
                `    <div class="r40-actions">` +
                `      <button type="button" class="r40-btn" onclick="Ruby40Finale.previewAuras()">🔥 Preview Auras</button>` +
                `      <button type="button" class="r40-btn" onclick="Ruby40Finale.pulseBreach()">🌀 Pulse Breach</button>` +
                `      <button type="button" class="r40-btn" onclick="Ruby40Finale.launch('art_director_studio')">🎬 Art Director</button>` +
                `      <button type="button" class="r40-btn is-ruby" onclick="Ruby40Finale.exportCertificate(true)">❤️ Download Ruby PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="r40-block">` +
                `    <div class="r40-block-hd">Monument Vault Quick-Launchers</div>` +
                `    <div class="r40-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('❤️ 40-Act Ruby Jubilee & 8-Epoch Grand Finale', html, null, 'Close Ruby Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Ruby40Finale = Ruby40Finale;
})();
