/* Wave CCIV — 175-Giga-Wave Epoch VIII Cinema Reel & All-Screen Cohesion Inspector */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' },
        { id: 'art_director_studio', icon: '🎬', title: 'Art Director', desc: 'Grades, shadows & choreo' },
        { id: 'epoch7_finale_hall', icon: '💠', title: 'Epoch VII Finale', desc: '35-Act Sapphire Hall' },
        { id: 'vanguard_140_hub', icon: '🛡️', title: '140-Tool Vanguard', desc: 'System roulette & labs' },
        { id: 'platinum_150_hall', icon: '💎', title: 'Platinum 150+', desc: 'Wave 180 monument' },
        { id: 'photo_mode', icon: '📸', title: 'Photo Studio', desc: 'HUD-free cinema filters' }
    ];

    const ENGINE_META = [
        { key: 'cardHand', title: 'Card Hand Fan & Trails', desc: 'Magnetic hover sheen, parabolic fan & SVG play-arcs', ref: () => window.CardHandCinema },
        { key: 'titleCorr', title: 'Title & Corridor Atmo', desc: 'Torchlit title halo & misty sewer passage motes', ref: () => window.TitleCorridorCinema },
        { key: 'hudHarmony', title: 'HP Drain & HUD Harmony', desc: 'Fighting-game drain trails & zero-energy turn beacon', ref: () => window.CombatHudHarmony },
        { key: 'entrances', title: 'Entrances & Dissolves', desc: 'Hero/Boss slams, Phase-II shatter & ash dissolve', ref: () => window.CombatEntrances }
    ];

    const Epoch8CinemaReel = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 156;
            return {
                waveNumber: 204,
                acts: 38,
                gigaWaves: 175,
                epochProgress: 'Epoch VIII (Act 3/5)',
                tools,
                cardHandSyncs: window.CardHandCinema?.stats?.syncs || 0,
                cardTrails: window.CardHandCinema?.stats?.trails || 0,
                hpDrains: window.CombatHudHarmony?.stats?.drains || 0,
                titleLive: !!document.getElementById('tcc-title-canvas'),
                corrLive: !!document.getElementById('tcc-corr-canvas')
            };
        },

        exportReel(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Deep royal obsidian-crimson-gold radial backdrop
            const bg = ctx.createRadialGradient(600, 270, 50, 600, 338, 780);
            bg.addColorStop(0, '#311e38');
            bg.addColorStop(0.52, '#141125');
            bg.addColorStop(1, '#07060f');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded frame
            ctx.strokeStyle = '#e8c16c';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(232, 193, 108, 0.42)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(42, 42, 1116, 591);

            // Cinema sprocket accents along top & bottom
            ctx.fillStyle = 'rgba(246, 206, 118, 0.28)';
            for (let x = 76; x <= 1100; x += 54) {
                ctx.fillRect(x, 54, 24, 12);
                ctx.fillRect(x, 609, 24, 12);
            }

            // Eyebrow
            ctx.fillStyle = '#9ce4ff';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH VIII  ·  ACT XXXVIII  ·  ALL-SCREEN CINEMA REEL', 600, 120);

            // Central headline
            ctx.fillStyle = '#ffe59c';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('EPOCH VIII CINEMA REEL · 175 GIGA-WAVES', 600, 188);

            // Subtitle
            ctx.fillStyle = '#d8d0e8';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('38 COMPLETE ACTS · WAVE 204 (CCIV) · 156 LIVE VETERAN SYSTEMS', 600, 230);

            // Divider
            ctx.strokeStyle = 'rgba(246, 206, 112, 0.6)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();

            // 4 stat cards
            const cards = [
                { val: 'WAVE 204', lbl: 'CCIV MILESTONE' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES SHIPPED' },
                { val: String(s.tools), lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 314;
                ctx.fillStyle = 'rgba(22, 18, 40, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(246, 206, 112, 0.52)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe394';
                ctx.font = 'bold 36px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 74);

                ctx.fillStyle = '#b9c6e8';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 112);
            });

            // 7-engine checkmark bar
            ctx.fillStyle = '#92f0d6';
            ctx.font = 'bold 12.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('HAND FAN ✓ · PLAY TRAILS ✓ · TITLE HALO ✓ · CORRIDOR MIST ✓ · HP DRAIN ✓ · ENTRANCES ✓ · LIVING MAP ✓', 600, 514);

            // Footer
            ctx.fillStyle = '#cbb682';
            ctx.font = 'bold 14.5px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · EPOCH VIII CINEMA", 600, 574);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-wave-204-cinema-reel.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        toggleEngine(key) {
            const meta = ENGINE_META.find(e => e.key === key);
            const mod = meta?.ref?.();
            if (!mod || typeof mod.setEnabled !== 'function') return false;
            const next = !mod.isEnabled();
            mod.setEnabled(next);
            const pill = document.querySelector(`#game-popover .e8r-pill[data-eng="${key}"]`);
            if (pill) {
                pill.textContent = next ? 'ON ✓' : 'OFF';
                pill.classList.toggle('is-off', !next);
            }
            return next;
        },

        playFullDemo() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.CardHandCinema?.syncHand?.();
            window.CardHandCinema?.launchTrail?.(null, true);
            window.CombatHudHarmony?.triggerDrainDemo?.();
            window.CombatChoreography?.playHeroStrike?.(1.15);
            return true;
        },

        testTrail() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.CardHandCinema?.launchTrail?.(null, true);
            return true;
        },

        testDrain() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.CombatHudHarmony?.triggerDrainDemo?.();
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
            window.TitleCorridorCinema?.ensureTitleLayer?.();
            window.TitleCorridorCinema?.ensureCorridorLayer?.();
            window.CombatHudHarmony?.apply?.();

            const s = this.summary();
            const kpis = [
                { val: '204', lbl: 'Wave (CCIV)' },
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: `${s.gigaWaves}`, lbl: 'Giga-Waves' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k => `<div class="e8r-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const toggles = ENGINE_META.map(m => {
                const on = m.ref?.()?.isEnabled?.() !== false;
                return `<button type="button" class="e8r-toggle" onclick="Epoch8CinemaReel.toggleEngine('${m.key}')">` +
                    `<span class="e8r-toggle-copy"><strong>${m.title}</strong><small>${m.desc}</small></span>` +
                    `<span class="e8r-pill${on ? '' : ' is-off'}" data-eng="${m.key}">${on ? 'ON ✓' : 'OFF'}</span></button>`;
            }).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="e8r-link" onclick="Epoch8CinemaReel.launch('${q.id}')">` +
                `<span class="e8r-link-ico">${q.icon}</span>` +
                `<span class="e8r-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e8r-shell">` +
                `  <div class="e8r-hero">` +
                `    <div class="e8r-hero-eyebrow">EPOCH VIII · ACT XXXVIII · ALL-SCREEN COHESION</div>` +
                `    <h3>🎞️ 175-Giga-Wave Epoch VIII Cinema Reel</h3>` +
                `    <p>Tactile card fan &amp; play-arc trails, torchlit title &amp; misty corridor atmospheres, delayed fighting-game HP drain trails, and clean HUD harmony.</p>` +
                `  </div>` +
                `  <div class="e8r-kpis">${kpis}</div>` +
                `  <div class="e8r-block">` +
                `    <div class="e8r-block-hd">Live Cinema Controls</div>` +
                `    <div class="e8r-actions">` +
                `      <button type="button" class="e8r-btn" onclick="Epoch8CinemaReel.playFullDemo()">🎞️ Play Full Demo</button>` +
                `      <button type="button" class="e8r-btn" onclick="Epoch8CinemaReel.testTrail()">🃏 Test Play-Arc</button>` +
                `      <button type="button" class="e8r-btn" onclick="Epoch8CinemaReel.testDrain()">❤️ Test HP Drain</button>` +
                `      <button type="button" class="e8r-btn is-gold" onclick="Epoch8CinemaReel.exportReel(true)">🖼️ Download 175 PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="e8r-block">` +
                `    <div class="e8r-block-hd">Interactive Cinema Engine Toggles (Click to Switch)</div>` +
                `    <div class="e8r-toggles">${toggles}</div>` +
                `  </div>` +
                `  <div class="e8r-block">` +
                `    <div class="e8r-block-hd">Cohesion Studio Quick-Launchers</div>` +
                `    <div class="e8r-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('🎞️ Epoch VIII Cinema Reel · 175 Giga-Waves (Wave 204)', html, null, 'Close Cinema Reel');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Epoch8CinemaReel = Epoch8CinemaReel;
})();
