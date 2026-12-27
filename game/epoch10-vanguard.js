/* Wave CCXXXVI — Epoch X Launch Vanguard (188/200 Live Systems & 207 Giga-Waves) */
(() => {
    'use strict';

    const STANCES = [
        { key: 'pebble', icon: '🛡', label: 'Pebble' },
        { key: 'log', icon: '✦', label: 'Sacred Log' },
        { key: 'spasm', icon: '⚡', label: 'Spasm' },
        { key: 'purge', icon: '🔥', label: 'Purge' }
    ];

    const QUICK_LINKS = [
        { id: 'bicentennial_200_giga_hall', icon: '💎', title: '200+ Giga Hall', desc: '9 Epochs Sealed' },
        { id: 'vanguard_180_hub', icon: '👑', title: '180-System Hub', desc: '199/200 Vanguard' },
        { id: 'director_cut_command_deck', icon: '🎬', title: "Director's Deck", desc: 'Cut-Ins & 3D Weather' },
        { id: 'ruby_40_finale', icon: '❤️', title: 'Ruby 40 Finale', desc: '8 Epochs Sealed' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial Wave' },
        { id: 'art_director_studio', icon: '🎨', title: 'Art Director', desc: 'Grades & Choreo' }
    ];

    const Epoch10Vanguard = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 188;
            return {
                waveNumber: 236,
                acts: 46,
                epoch: 'X (Act 1/5)',
                gigaWaves: 207,
                tools,
                targetTools: 200,
                pctTo200Tools: Number(((tools / 200) * 100).toFixed(1)),
                punches: window.CombatHitstopCamera?.stats?.punches || 0,
                stance: window.DynamicStageLighting?.stats?.activeStance || 'log',
                callouts: window.CompanionCalloutCinema?.stats?.callouts || 0
            };
        },

        exportPlaque(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            const bg = ctx.createRadialGradient(600, 270, 48, 600, 338, 790);
            bg.addColorStop(0, '#271e58');
            bg.addColorStop(0.5, '#101028');
            bg.addColorStop(1, '#05050d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f4cb70';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(176, 152, 255, 0.44)';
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
            drawDiamond(42, 42, 8, '#cbb8ff');
            drawDiamond(1158, 42, 8, '#cbb8ff');
            drawDiamond(42, 633, 8, '#cbb8ff');
            drawDiamond(1158, 633, 8, '#cbb8ff');

            ctx.fillStyle = '#c8b8ff';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`EPOCH X LAUNCH  ·  ACT XLVI  ·  ${s.tools}/200 LIVE SYSTEMS (${s.pctTo200Tools}%)`, 600, 112);

            ctx.fillStyle = '#ffe6a2';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('EPOCH X VANGUARD · 207 GIGA-WAVES', 600, 184);

            ctx.fillStyle = '#dcd4f2';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('46 COMPLETE ACTS · WAVE 236 (CCXXXVI) · ONLY 12 TOOLS TO 200 LIVE SYSTEMS', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.62)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6, '#f6d482');

            const cards = [
                { val: `ACT ${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: 'EPOCH X', lbl: 'NOW LAUNCHED' },
                { val: `${s.gigaWaves}`, lbl: 'GIGA-WAVES SHIPPED' },
                { val: `${s.tools}/200`, lbl: `LIVE TOOLS (${s.pctTo200Tools}%)` }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(18, 16, 42, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(244, 203, 112, 0.56)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 34px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#c4b8ff';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#9cf2dc';
            ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('HIT-STOP CAMERA ✓   ·   STANCE SPOTLIGHTS ✓   ·   ALLY CALLOUTS ✓   ·   200+ GIGA-WAVES ✓', 600, 520);

            ctx.fillStyle = '#d4b882';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · EPOCH X LIVING LEGENDS", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-epoch10-vanguard.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        testPunch() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.CombatHitstopCamera?.punch?.('right', 1.2);
            return true;
        },

        testCallout() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.CompanionCalloutCinema?.previewSquad?.();
            return true;
        },

        pickStance(key) {
            window.DynamicStageLighting?.previewStance?.(key);
            document.querySelectorAll('#game-popover .e10v-sbtn').forEach(b => {
                b.classList.toggle('is-on', b.dataset.s === key);
            });
            return key;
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
                { val: 'X', lbl: 'Active Epoch' },
                { val: `${s.gigaWaves}`, lbl: 'Giga-Waves' },
                { val: `${s.tools}/200`, lbl: 'Live Systems' }
            ].map(k => `<div class="e10v-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const sBtns = STANCES.map(st =>
                `<button type="button" class="e10v-sbtn${s.stance === st.key ? ' is-on' : ''}" data-s="${st.key}" onclick="Epoch10Vanguard.pickStance('${st.key}')">${st.icon} ${st.label}</button>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="e10v-link" onclick="Epoch10Vanguard.launch('${q.id}')">` +
                `<span class="e10v-link-ico">${q.icon}</span>` +
                `<span class="e10v-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e10v-shell">` +
                `  <div class="e10v-hero">` +
                `    <div class="e10v-hero-eyebrow">EPOCH X LAUNCH · ACT XLVI · ONLY 12 TOOLS TO 200 LIVE SYSTEMS</div>` +
                `    <h3>🌌 Epoch X Launch Vanguard — Living Legends</h3>` +
                `    <p>Directional hit-stop camera recoil, Bristol-stance reactive stage spotlights, and Persona-style companion battle callout strips.</p>` +
                `    <div class="e10v-progress"><div class="track"><i style="width:${s.pctTo200Tools}%;"></i></div><span>${s.tools} / 200 (${s.pctTo200Tools}%)</span></div>` +
                `  </div>` +
                `  <div class="e10v-kpis">${kpis}</div>` +
                `  <div class="e10v-block">` +
                `    <div class="e10v-block-hd">Live Epoch X Controls</div>` +
                `    <div class="e10v-actions">` +
                `      <button type="button" class="e10v-btn" onclick="Epoch10Vanguard.testPunch()">💥 Camera Punch</button>` +
                `      <button type="button" class="e10v-btn" onclick="Epoch10Vanguard.testCallout()">🐾 Ally Callout</button>` +
                `      <button type="button" class="e10v-btn" onclick="Epoch10Vanguard.pickStance('purge')">🔥 Purge Light</button>` +
                `      <button type="button" class="e10v-btn is-astral" onclick="Epoch10Vanguard.exportPlaque(true)">🌌 Download PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="e10v-block">` +
                `    <div class="e10v-block-hd">Bristol-Stance Dynamic Spotlight Audition</div>` +
                `    <div class="e10v-stances">${sBtns}</div>` +
                `  </div>` +
                `  <div class="e10v-block">` +
                `    <div class="e10v-block-hd">Monument Vault Quick-Launchers</div>` +
                `    <div class="e10v-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('🌌 Epoch X Launch Vanguard · 207 Giga-Waves (188/200 Tools)', html, null, 'Close Epoch X');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Epoch10Vanguard = Epoch10Vanguard;
})();
