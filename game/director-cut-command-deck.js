/* Wave CCXXIV — 195/200 Giga-Wave Director's Cut Grand Cinema Command Deck */
(() => {
    'use strict';

    const WEATHER_BTNS = [
        { key: 'sakura_storm', icon: '🌸', label: 'Sakura' },
        { key: 'cathedral_ash', icon: '🏛️', label: 'Ash' },
        { key: 'sewer_squall', icon: '🌧️', label: 'Squall' },
        { key: 'abyssal_embers', icon: '🔥', label: 'Embers' },
        { key: 'astral_snow', icon: '❄️', label: 'Astral' }
    ];

    const QUICK_LINKS = [
        { id: 'epoch9_milestone_190', icon: '🌟', title: '190+ Milestone', desc: 'Wave 220 & Sigils' },
        { id: 'epoch9_vanguard', icon: '🚀', title: 'Epoch IX Launch', desc: '7-Weapon Slash Deck' },
        { id: 'ruby_40_finale', icon: '❤️', title: 'Ruby 40 Finale', desc: '8 Epochs Sealed' },
        { id: 'art_director_studio', icon: '🎬', title: 'Art Director', desc: 'Grades, shadows & choreo' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' },
        { id: 'epoch8_cinema_reel', icon: '🎞️', title: 'Epoch VIII Reel', desc: '175-Wave Cinema Deck' }
    ];

    const DirectorCutCommandDeck = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 176;
            return {
                waveNumber: 224,
                acts: 43,
                gigaWaves: 195,
                targetWaves: 200,
                pctTo200: 97.5,
                tools,
                cutins: window.ComboFinisherCinema?.stats?.cutins || 0,
                threatSyncs: window.BossTelegraphCinema?.stats?.syncs || 0,
                weatherPreset: window.BattlefieldWeather3D?.stats?.preset || 'sakura_storm',
                flashes: window.BattlefieldWeather3D?.stats?.flashes || 0
            };
        },

        exportMasterPlaque(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            const bg = ctx.createRadialGradient(600, 270, 50, 600, 338, 780);
            bg.addColorStop(0, '#3a1b44');
            bg.addColorStop(0.5, '#131026');
            bg.addColorStop(1, '#06050d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f4c76b';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(255, 134, 192, 0.42)';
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
            drawDiamond(42, 42, 8, '#ff98c8');
            drawDiamond(1158, 42, 8, '#ff98c8');
            drawDiamond(42, 633, 8, '#ff98c8');
            drawDiamond(1158, 633, 8, '#ff98c8');

            ctx.fillStyle = '#ffb4d8';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH IX  ·  ACT XLIII  ·  ONLY 5 GIGA-WAVES TO 200!! (97.5%)', 600, 112);

            ctx.fillStyle = '#ffe6a0';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText("DIRECTOR'S CUT COMMAND · 195 GIGA-WAVES", 600, 184);

            ctx.fillStyle = '#e0d4ea';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('43 COMPLETE ACTS · WAVE 224 (CCXXIV) · 176 LIVE VETERAN SYSTEMS', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.62)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6, '#f6d482');

            const cards = [
                { val: '195/200', lbl: 'GIGA-WAVES (97.5%)' },
                { val: `${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: 'WAVE 224', lbl: 'CCXXIV MILESTONE' },
                { val: `${s.tools}`, lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(24, 14, 38, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(244, 199, 107, 0.56)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 34px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#f2b8dc';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#a4f4dc';
            ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('FINISHER CUT-INS ✓   ·   THREAT BEAMS ✓   ·   3D PARALLAX WEATHER ✓   ·   LIGHTNING ✓', 600, 520);

            ctx.fillStyle = '#d4b882';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · DIRECTOR'S MASTER DECK", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-wave-224-directors-deck.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        fireCutIn(kind = 'overdrive') {
            document.getElementById('game-popover')?.hidePopover?.();
            window.ComboFinisherCinema?.triggerCutIn?.(kind, 28);
            return true;
        },

        fireThreat() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.BossTelegraphCinema?.previewThreat?.('danger');
            return true;
        },

        fireLightning() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.BattlefieldWeather3D?.triggerLightning?.();
            return true;
        },

        pickWeather(key) {
            window.BattlefieldWeather3D?.setPreset?.(key);
            document.querySelectorAll('#game-popover .dcd-wbtn').forEach(b => {
                b.classList.toggle('is-on', b.dataset.w === key);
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
            window.BattlefieldWeather3D?.ensureLayer?.();
            const s = this.summary();

            const kpis = [
                { val: '195/200', lbl: '97.5% to 200' },
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: '224', lbl: 'Wave (CCXXIV)' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k => `<div class="dcd-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const wBtns = WEATHER_BTNS.map(w =>
                `<button type="button" class="dcd-wbtn${s.weatherPreset === w.key ? ' is-on' : ''}" data-w="${w.key}" onclick="DirectorCutCommandDeck.pickWeather('${w.key}')">${w.icon} ${w.label}</button>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="dcd-link" onclick="DirectorCutCommandDeck.launch('${q.id}')">` +
                `<span class="dcd-link-ico">${q.icon}</span>` +
                `<span class="dcd-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="dcd-shell">` +
                `  <div class="dcd-hero">` +
                `    <div class="dcd-hero-eyebrow">EPOCH IX · ACT XLIII · ONLY 5 GIGA-WAVES TO 200!! (97.5%)</div>` +
                `    <h3>🎬 Director's Cut Grand Cinema Command Deck</h3>` +
                `    <p>Anime/FF9 finisher slash cut-ins, live enemy threat trajectory beams with net-damage parry badges, and 3-plane parallax 3D weather + lightning.</p>` +
                `    <div class="dcd-progress"><div class="track"><i style="width:97.5%;"></i></div><span>195 / 200 (97.5%)</span></div>` +
                `  </div>` +
                `  <div class="dcd-kpis">${kpis}</div>` +
                `  <div class="dcd-block">` +
                `    <div class="dcd-block-hd">Live Arena Cinema Triggers</div>` +
                `    <div class="dcd-actions">` +
                `      <button type="button" class="dcd-btn" onclick="DirectorCutCommandDeck.fireCutIn('overdrive')">⚡ Overdrive Cut-In</button>` +
                `      <button type="button" class="dcd-btn" onclick="DirectorCutCommandDeck.fireThreat()">🎯 Threat Beam</button>` +
                `      <button type="button" class="dcd-btn" onclick="DirectorCutCommandDeck.fireLightning()">⛈️ Sky Lightning</button>` +
                `      <button type="button" class="dcd-btn is-gold" onclick="DirectorCutCommandDeck.exportMasterPlaque(true)">🖼️ Download 195 PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="dcd-block">` +
                `    <div class="dcd-block-hd">3-Plane Parallax 3D Weather Presets</div>` +
                `    <div class="dcd-weathers">${wBtns}</div>` +
                `  </div>` +
                `  <div class="dcd-block">` +
                `    <div class="dcd-block-hd">Flagship Studio Quick-Launchers</div>` +
                `    <div class="dcd-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow("🎬 Director's Cut Cinema Command Deck · 195/200 Giga-Waves", html, null, 'Close Director Deck');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.DirectorCutCommandDeck = DirectorCutCommandDeck;
})();
