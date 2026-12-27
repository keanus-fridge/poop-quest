/* Wave CC (200!!) — Bicentennial Grand Monument & Live Cohesive Cinema Showcase */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'art_director_studio', icon: '🎬', title: 'Art Director Studio', desc: 'Lighting, grades & choreo' },
        { id: 'epoch7_finale_hall', icon: '💠', title: 'Epoch VII Finale', desc: '35-Act Sapphire Hall' },
        { id: 'vanguard_140_hub', icon: '🛡️', title: '140-Tool Vanguard', desc: 'System roulette & labs' },
        { id: 'platinum_150_hall', icon: '💎', title: '150+ Platinum Hall', desc: 'Wave 180 monument' },
        { id: 'pearl_30_hall', icon: '🦪', title: '30-Act Pearl Hall', desc: 'Jubilee vault & recap' },
        { id: 'century_100_hub', icon: '🏛️', title: 'Century 100 Hub', desc: 'First 100 Giga-Waves' }
    ];

    const Bicentennial200Hall = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 152;
            return {
                waveNumber: 200,
                acts: 37,
                gigaWaves: 171,
                epochs: 'VIII (Act 2/5)',
                tools,
                entrances: typeof CombatEntrances !== 'undefined' ? (CombatEntrances.stats?.entrances || 0) : 0,
                shatters: typeof CombatEntrances !== 'undefined' ? (CombatEntrances.stats?.shatters || 0) : 0,
                dissolves: typeof CombatEntrances !== 'undefined' ? (CombatEntrances.stats?.dissolves || 0) : 0,
                cottageLive: !!document.getElementById('lc-canvas'),
                mapLive: !!document.getElementById('ldm-canvas')
            };
        },

        exportMonument(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Deep midnight-indigo to obsidian-gold radial monument backdrop
            const bg = ctx.createRadialGradient(600, 290, 60, 600, 338, 760);
            bg.addColorStop(0, '#2a2346');
            bg.addColorStop(0.5, '#131127');
            bg.addColorStop(1, '#080710');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Subtle golden aurora halo
            const halo = ctx.createRadialGradient(600, 195, 20, 600, 195, 420);
            halo.addColorStop(0, 'rgba(246, 202, 108, 0.24)');
            halo.addColorStop(0.6, 'rgba(116, 224, 255, 0.08)');
            halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = halo;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded Art Deco border
            ctx.strokeStyle = '#e7be67';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(231, 190, 103, 0.45)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(42, 42, 1116, 591);

            // Corner diamonds
            const drawDiamond = (x, y, r) => {
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f6d482';
                ctx.fillRect(-r, -r, r * 2, r * 2);
                ctx.restore();
            };
            drawDiamond(42, 42, 8);
            drawDiamond(1158, 42, 8);
            drawDiamond(42, 633, 8);
            drawDiamond(1158, 633, 8);

            // Top eyebrow badge
            ctx.fillStyle = '#a8e8ff';
            ctx.font = 'bold 16px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH VIII  ·  ACT XXXVII  ·  COHESIVE CINEMA EDITION', 600, 108);

            // Central headline (strictly bold 38px Georgia, serif centered at x=600)
            ctx.fillStyle = '#ffe59c';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('WAVE 200 BICENTENNIAL · 171 GIGA-WAVES', 600, 184);

            // Subtitle
            ctx.fillStyle = '#d4d0ea';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('37 COMPLETE ACTS · 152 LIVE VETERAN SYSTEMS · EPOCH VIII COHESIVE CINEMA', 600, 228);

            // Ornamental divider
            ctx.strokeStyle = 'rgba(246, 206, 112, 0.65)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(220, 266);
            ctx.lineTo(980, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6);

            // 4 crisp stat cards
            const cards = [
                { val: 'WAVE CC', lbl: '200th WAVE MILESTONE' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES SHIPPED' },
                { val: String(s.tools), lbl: 'LIVE VETERAN SYSTEMS' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 318;
                ctx.fillStyle = 'rgba(24, 21, 44, 0.88)';
                ctx.fillRect(x, y, 224, 152);
                ctx.strokeStyle = 'rgba(246, 206, 112, 0.55)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 152);

                ctx.fillStyle = '#ffe394';
                ctx.font = 'bold 42px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 78);

                ctx.fillStyle = '#b9c6e8';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 118);
            });

            // Cinema check line
            ctx.fillStyle = '#9fe9d4';
            ctx.font = 'bold 14px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('ENTRANCES & SHATTERS ✓   ·   LIVING COTTAGE ✓   ·   LIVING DUNGEON MAP ✓   ·   ART DIRECTOR ✓', 600, 530);

            // Footer
            ctx.fillStyle = '#c8b482';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · DIRECTOR'S EDITION", 600, 592);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-wave-200-bicentennial.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        triggerEntrance() {
            document.getElementById('game-popover')?.hidePopover?.();
            CombatEntrances?.playEntrance?.(true);
            return true;
        },

        triggerShatter() {
            document.getElementById('game-popover')?.hidePopover?.();
            CombatEntrances?.playPhaseShatter?.('WAVE 200 · PHASE II SHATTER');
            return true;
        },

        triggerDissolve() {
            document.getElementById('game-popover')?.hidePopover?.();
            CombatEntrances?.playDefeatDissolve?.('ASH DISSOLVE');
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
            if (typeof LivingCottage !== 'undefined') LivingCottage.ensureLayer?.();
            if (typeof LivingDungeonMap !== 'undefined') LivingDungeonMap.ensureLayer?.();

            const s = this.summary();
            const kpis = [
                { val: 'CC (200)', lbl: 'Milestone Wave' },
                { val: `${s.acts}`, lbl: 'Complete Acts' },
                { val: `${s.gigaWaves}`, lbl: 'Giga-Waves' },
                { val: `${s.tools}`, lbl: 'Live Systems' }
            ].map(k =>
                `<div class="b200-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`
            ).join('');

            const pipeline = [
                { title: 'Combat Entrances & Dissolves', meta: `Entrances ${s.entrances} · Shatters ${s.shatters} · Dissolves ${s.dissolves}` },
                { title: 'Living Cottage Hearth & Portal', meta: 'Warm flickering hearth, study lamp & cyan portal motes' },
                { title: 'Living Dungeon Map & Boss Auras', meta: 'Mist canvas, gilded beacons & crimson Boss Crowns' },
                { title: 'Art Director Lighting & Choreo', meta: 'Unified shadows, color grades, lunges & god-rays' }
            ].map(p =>
                `<div class="b200-pipe"><div class="b200-pipe-top"><strong>${p.title}</strong><span class="b200-pill">ACTIVE ✓</span></div><small>${p.meta}</small></div>`
            ).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="b200-link" onclick="Bicentennial200Hall.launch('${q.id}')">` +
                `<span class="b200-link-ico">${q.icon}</span>` +
                `<span class="b200-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="b200-shell">` +
                `  <div class="b200-hero">` +
                `    <div class="b200-hero-eyebrow">EPOCH VIII · ACT XXXVII · BICENTENNIAL MONUMENT</div>` +
                `    <h3>🏆 Wave 200 (CC) — Cohesive Cinema Complete</h3>` +
                `    <p>Every screen now breathes together: cinematic entrances, Phase-II porcelain shatters, golden ash dissolves, a living cottage hearth, and a mist-swept dungeon map.</p>` +
                `  </div>` +
                `  <div class="b200-kpis">${kpis}</div>` +
                `  <div class="b200-block">` +
                `    <div class="b200-block-hd">Live Cinema &amp; Monument Console</div>` +
                `    <div class="b200-actions">` +
                `      <button type="button" class="b200-btn" onclick="Bicentennial200Hall.triggerEntrance()">⚔️ Play Entrance</button>` +
                `      <button type="button" class="b200-btn" onclick="Bicentennial200Hall.triggerShatter()">💥 Play Phase-II Shatter</button>` +
                `      <button type="button" class="b200-btn" onclick="Bicentennial200Hall.triggerDissolve()">✨ Play Defeat Dissolve</button>` +
                `      <button type="button" class="b200-btn is-gold" onclick="Bicentennial200Hall.exportMonument(true)">🏆 Download Wave 200 PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="b200-block">` +
                `    <div class="b200-block-hd">Epoch VIII Cohesive Pipeline Status</div>` +
                `    <div class="b200-pipes">${pipeline}</div>` +
                `  </div>` +
                `  <div class="b200-block">` +
                `    <div class="b200-block-hd">Monument Vault Quick-Launchers</div>` +
                `    <div class="b200-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('🏆 Wave 200 Bicentennial · Cohesive Cinema Monument', html, null, 'Close Wave 200 Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Bicentennial200Hall = Bicentennial200Hall;
})();
