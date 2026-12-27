/* Wave CCXXVIII — 180-System Vanguard & 199/200 Giga-Wave Final Approach Monument */
(() => {
    'use strict';

    const QUICK_LINKS = [
        { id: 'director_cut_command_deck', icon: '🎬', title: "Director's Deck", desc: '195/200 Cinema Deck' },
        { id: 'epoch9_milestone_190', icon: '🌟', title: '190+ Milestone', desc: 'Wave 220 & Sigils' },
        { id: 'epoch9_vanguard', icon: '🚀', title: 'Epoch IX Launch', desc: '7-Weapon Slash Deck' },
        { id: 'ruby_40_finale', icon: '❤️', title: 'Ruby 40 Finale', desc: '8 Epochs Sealed' },
        { id: 'sovereign_160_hub', icon: '👑', title: '160-System Hub', desc: 'Wave 208 Sovereign' },
        { id: 'bicentennial_200_hall', icon: '🏆', title: 'Wave 200 Hall', desc: 'Bicentennial monument' }
    ];

    const Vanguard180Hub = {
        summary() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS
                : [];
            const byCat = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (Object.prototype.hasOwnProperty.call(byCat, a.cat)) byCat[a.cat]++;
            });
            return {
                waveNumber: 228,
                acts: 44,
                gigaWaves: 199,
                targetWaves: 200,
                pctTo200: 99.5,
                tools: actions.length || 180,
                byCat,
                morphs: window.BossPhaseArenaMorph?.stats?.morphs || 0,
                spikes: window.CombatAudioVisualizer?.stats?.spikes || 0,
                rareCards: window.CardRarityAura?.stats?.rareCount || 0
            };
        },

        spinRoulette() {
            if (typeof CommandHub === 'undefined' || !Array.isArray(CommandHub.ACTIONS)) return null;
            const pool = CommandHub.ACTIONS.filter(a => a.id !== 'vanguard_180_hub');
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

            const bg = ctx.createRadialGradient(600, 270, 50, 600, 338, 780);
            bg.addColorStop(0, '#3e2d16');
            bg.addColorStop(0.5, '#171422');
            bg.addColorStop(1, '#07060c');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            ctx.strokeStyle = '#f5cb6e';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(245, 203, 110, 0.42)';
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
            drawDiamond(42, 42, 8, '#ffd978');
            drawDiamond(1158, 42, 8, '#ffd978');
            drawDiamond(42, 633, 8, '#ffd978');
            drawDiamond(1158, 633, 8, '#ffd978');

            ctx.fillStyle = '#ffe092';
            ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EPOCH IX  ·  ACT XLIV  ·  199/200 GIGA-WAVES (99.5% — 1 TO 200!!)', 600, 112);

            ctx.fillStyle = '#ffe6a2';
            ctx.font = 'bold 38px Georgia, serif';
            ctx.fillText('180-SYSTEM VANGUARD · 199/200 GIGA-WAVES', 600, 184);

            ctx.fillStyle = '#e6dcc8';
            ctx.font = '18px "Segoe UI", system-ui, sans-serif';
            ctx.fillText('44 COMPLETE ACTS · WAVE 228 (CCXXVIII) · ONLY 1 GIGA-WAVE TO 200!!', 600, 228);

            ctx.strokeStyle = 'rgba(246, 206, 112, 0.65)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(210, 266);
            ctx.lineTo(990, 266);
            ctx.stroke();
            drawDiamond(600, 266, 6, '#ffe092');

            const cards = [
                { val: `${s.tools}`, lbl: 'LIVE SYSTEMS' },
                { val: `${s.acts}`, lbl: 'COMPLETE ACTS' },
                { val: '199/200', lbl: 'GIGA-WAVES (99.5%)' },
                { val: 'WAVE 228', lbl: 'CCXXVIII MILESTONE' }
            ];
            cards.forEach((c, i) => {
                const x = 98 + i * 260;
                const y = 316;
                ctx.fillStyle = 'rgba(24, 18, 30, 0.9)';
                ctx.fillRect(x, y, 224, 146);
                ctx.strokeStyle = 'rgba(245, 203, 110, 0.56)';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, 224, 146);

                ctx.fillStyle = '#ffe496';
                ctx.font = 'bold 35px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.fillText(c.val, x + 112, y + 76);

                ctx.fillStyle = '#f2cf84';
                ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
                ctx.fillText(c.lbl, x + 112, y + 114);
            });

            ctx.fillStyle = '#a4f4dc';
            ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif';
            ctx.fillText(`PROGRESSION ${s.byCat.progression}   ·   DECK & FORGE ${s.byCat.deck}   ·   LORE & REPLAY ${s.byCat.archive}   ·   MODES & CINEMA ${s.byCat.modes}`, 600, 520);

            ctx.fillStyle = '#d4b882';
            ctx.font = 'bold 15px Georgia, serif';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT · 180-SYSTEM VANGUARD", 600, 586);

            const dataUrl = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'poop-quest-wave-228-vanguard-180.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return dataUrl;
        },

        testMorph() {
            document.getElementById('game-popover')?.hidePopover?.();
            window.BossPhaseArenaMorph?.previewMorph?.(2);
            return true;
        },

        testPulse() {
            window.CombatAudioVisualizer?.spike?.(1.3, 'crimson');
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
                { val: '199/200', lbl: '99.5% to 200' },
                { val: '228', lbl: 'Wave (CCXXVIII)' }
            ].map(k => `<div class="v180-kpi"><strong>${k.val}</strong><span>${k.lbl}</span></div>`).join('');

            const cats = [
                { key: 'progression', lbl: 'Progression & Monuments', color: '#f4c76a' },
                { key: 'deck', lbl: 'Deck, Forge & Calculators', color: '#6ee7b7' },
                { key: 'archive', lbl: 'Lore, Audio & Replay', color: '#7dd3fc' },
                { key: 'modes', lbl: 'Modes, Labs & Cinema', color: '#c4b5fd' }
            ].map(c => {
                const count = s.byCat[c.key] || 0;
                const pct = Math.min(100, Math.round((count / total) * 100));
                return `<div class="v180-cat">` +
                    `<div class="v180-cat-top"><strong>${c.lbl}</strong><span>${count} (${pct}%)</span></div>` +
                    `<div class="track"><i style="width:${pct}%;background:${c.color};"></i></div>` +
                    `</div>`;
            }).join('');

            const links = QUICK_LINKS.map(q =>
                `<button type="button" class="v180-link" onclick="Vanguard180Hub.launch('${q.id}')">` +
                `<span class="v180-link-ico">${q.icon}</span>` +
                `<span class="v180-link-copy"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="v180-shell">` +
                `  <div class="v180-hero">` +
                `    <div class="v180-hero-eyebrow">EPOCH IX · ACT XLIV · ONLY 1 GIGA-WAVE TO 200 GIGA-WAVES!!</div>` +
                `    <h3>👑 180-System Vanguard &amp; 199/200 Final Approach</h3>` +
                `    <p>Boss Phase II/III arena fissure morphs, holographic card rarity glints, and the live acoustic pulse visualizer along the stage edge.</p>` +
                `    <div class="v180-progress"><div class="track"><i style="width:99.5%;"></i></div><span>199 / 200 (99.5%)</span></div>` +
                `  </div>` +
                `  <div class="v180-kpis">${kpis}</div>` +
                `  <div class="v180-block">` +
                `    <div class="v180-block-hd">Live Controls &amp; Roulette</div>` +
                `    <div class="v180-actions">` +
                `      <button type="button" class="v180-btn" onclick="Vanguard180Hub.testMorph()">🔥 Morph Phase II</button>` +
                `      <button type="button" class="v180-btn" onclick="Vanguard180Hub.testPulse()">🎵 Spike Pulse</button>` +
                `      <button type="button" class="v180-btn" onclick="Vanguard180Hub.spinRoulette()">🎲 180 Roulette</button>` +
                `      <button type="button" class="v180-btn is-gold" onclick="Vanguard180Hub.exportCrest(true)">🖼️ Download 180 PNG</button>` +
                `    </div>` +
                `  </div>` +
                `  <div class="v180-block">` +
                `    <div class="v180-block-hd">180-System Domain Distribution</div>` +
                `    <div class="v180-cats">${cats}</div>` +
                `  </div>` +
                `  <div class="v180-block">` +
                `    <div class="v180-block-hd">Monument Vault Quick-Launchers</div>` +
                `    <div class="v180-links">${links}</div>` +
                `  </div>` +
                `</section>`;

            G.popShow('👑 180-System Vanguard · 199/200 Giga-Waves (99.5%)', html, null, 'Close 180 Hub');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return true;
        }
    };

    window.Vanguard180Hub = Vanguard180Hub;
})();
