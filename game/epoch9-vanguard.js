/* Wave CCXVI — Epoch IX Launch Vanguard & 168-System Command Index */
(() => {
    'use strict';

    const WEAPONS = [
        { key: 'plunger', icon: '🪠', label: 'Plunger' },
        { key: 'halberd', icon: '🪓', label: 'Halberd' },
        { key: 'staff', icon: '🧻', label: 'TP Staff' },
        { key: 'shield', icon: '🛡️', label: 'Seat Shield' },
        { key: 'bidet', icon: '💧', label: 'Bidet Jet' },
        { key: 'cleaver', icon: '⚔️', label: 'Cleaver' },
        { key: 'pyro', icon: '🔥', label: 'Pyro' }
    ];

    const QUICK_LINKS = [
        { id: 'ruby_40_finale', icon: '❤️', title: 'Ruby 40 Finale', desc: '8 Epochs Sealed' },
        { id: 'sovereign_160_hub', icon: '👑', title: '160-System Hub', desc: 'Wave 208 Sovereign' },
        { id: 'epoch8_cinema_reel', icon: '🎞️', title: 'Epoch VIII Reel', desc: '175-Wave Cinema Deck' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' },
        { id: 'art_director_studio', icon: '🎬', title: 'Art Director', desc: 'Lighting & choreo' },
        { id: 'vfx_studio', icon: '✨', title: 'VFX Studio', desc: 'Crit flash & foley' }
    ];

    const Epoch9Vanguard = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 168;
            return {
                waveNumber: 216,
                acts: 41,
                epoch: 'IX (Act 1/5)',
                gigaWaves: 187,
                tools,
                slashes: window.WeaponSlashVfx?.stats?.slashes || 0,
                ripples: window.MicroJuicePolish?.stats?.ripples || 0,
                tensionSyncs: window.CombatTensionVfx?.stats?.syncs || 0
            };
        },

        exportPlaque(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            const bg = ctx.createRadialGradient(600, 270, 50, 600, 338, 780);
            bg.addColorStop(0, '#2a2456');
            bg.addColorStop(0.5, '#12112a');
            bg.addColorStop(1, '#070610');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f2be62';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(164, 152, 255, 0.42)';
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
            drawDiamond(42, 42, 8, '#f4c66d');
            drawDiamond(1158, 42, 8, '#f4c66d');
            drawDiamond(42, 633, 8, '#f4c66d');
            drawDiamond(1158, 633, 8, '#f4c66d');

            ctx.fillStyle = '#b6aaff';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH IX LAUNCH  ·  ACT XLI  ·  COMBAT JUICE & MICRO-INTERACTIONS', 600, 112);

            ctx.fillStyle = '#ffe59c';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('EPOCH IX VANGUARD · 187 GIGA-WAVES', 600, 184);

            ctx.fillStyle = '#dad4f0';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('41 COMPLETE ACTS · WAVE 216 (CCXVI) · 168 LIVE VETERAN SYSTEMS', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.62)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6, '#b6aaff');

            const cards = [
                { val: `ACT ${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: 'EPOCH IX', lbl: 'NOW LAUNCHED' },
                { val: `${s.gigaWaves}`, lbl: 'GIGA-WAVES SHIPPED' },
                { val: `${s.tools}`, lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(20, 18, 44, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(242, 198, 112, 0.52)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 34px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#b9b4f2';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#a4e8ff';
            ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('PLUNGER · HALBERD · TP STAFF · SEAT SHIELD · BIDET JET · CLEAVER · PYRO SLASH ARCS ✓', 600, 520);

            ctx.fillStyle = '#d4b882';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · EPOCH IX VANGUARD", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-epoch9-vanguard.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        auditionWeapon(key) {
            document.getElementById('game-popover')?.hidePopover?.();
            window.WeaponSlashVfx?.playSlash?.(key);
            return key;
        },

        testTension() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.CombatTensionVfx?.previewTension?.('climax');
            return true;
        },

        testPulse() {
            window.MicroJuicePolish?.pulsePiles?.();
            window.MicroJuicePolish?.spawnRipple?.(window.innerWidth * 0.5, window.innerHeight * 0.5);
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
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: 'IX', lbl: 'Active Epoch' },
                { val: `${s.gigaWaves}`, lbl: 'Giga-Waves' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k => `<div class="e9v-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const wBtns = WEAPONS.map(w =>
                `<button type="button" class="e9v-wbtn" onclick="Epoch9Vanguard.auditionWeapon('${w.key}')">${w.icon} ${w.label}</button>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="e9v-link" onclick="Epoch9Vanguard.launch('${q.id}')">` +
                `<span class="e9v-link-ico">${q.icon}</span>` +
                `<span class="e9v-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e9v-shell">` +
                `  <div class="e9v-hero">` +
                `    <div class="e9v-hero-eyebrow">EPOCH IX LAUNCH · ACT XLI · WAVE 216 (CCXVI)</div>` +
                `    <h3>🚀 Epoch IX Launch Vanguard — Combat Juice &amp; Slash Arcs</h3>` +
                `    <p>Low-HP peril heartbeat, Boss Phase-II climax framing, 7 bespoke SVG weapon slash arcs, tactile button ripples, and organic squad breathing.</p>` +
                `  </div>` +
                `  <div class="e9v-kpis">${kpis}</div>` +
                `  <div class="e9v-block">` +
                `    <div class="e9v-block-hd">Live Juice Controls</div>` +
                `    <div class="e9v-actions">` +
                `      <button type="button" class="e9v-btn" onclick="Epoch9Vanguard.auditionWeapon('halberd')">⚔️ Test Slash</button>` +
                `      <button type="button" class="e9v-btn" onclick="Epoch9Vanguard.testTension()">🔥 Test Tension</button>` +
                `      <button type="button" class="e9v-btn" onclick="Epoch9Vanguard.testPulse()">✨ Test Pile Pulse</button>` +
                `      <button type="button" class="e9v-btn is-amber" onclick="Epoch9Vanguard.exportPlaque(true)">🖼️ Download Epoch IX PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="e9v-block">` +
                `    <div class="e9v-block-hd">7-Weapon Bespoke Slash Arc Audition</div>` +
                `    <div class="e9v-weapons">${wBtns}</div>` +
                `  </div>` +
                `  <div class="e9v-block">` +
                `    <div class="e9v-block-hd">Sovereign Vault Quick-Launchers</div>` +
                `    <div class="e9v-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('🚀 Epoch IX Launch Vanguard · 187 Giga-Waves (168 Systems)', html, null, 'Close Epoch IX');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Epoch9Vanguard = Epoch9Vanguard;
})();
