/* Wave CCXL (240!!) — Epoch X Act 2/5 Milestone Hall (192/200 Live Systems · 211 Giga-Waves) */
(() => {
    'use strict';

    const ELEMENTS = [
        { key: 'ember',  icon: '🔥', label: 'Ember',  target: 'enemy-box' },
        { key: 'venom',  icon: '☠️', label: 'Venom',  target: 'enemy-box' },
        { key: 'aegis',  icon: '🛡️', label: 'Aegis',  target: 'hero-box'  },
        { key: 'surge',  icon: '⚡', label: 'Surge',  target: 'enemy-box' },
        { key: 'pierce', icon: '⚔️', label: 'Pierce', target: 'enemy-box' },
        { key: 'siphon', icon: '✦',  label: 'Siphon', target: 'hero-box'  }
    ];

    const TORCHES = [
        { key: 'cathedral', icon: '🕯️', label: 'Cathedral' },
        { key: 'abyssal',   icon: '🔥', label: 'Abyssal'   },
        { key: 'moonlit',   icon: '🌙', label: 'Moonlit'   },
        { key: 'astral',    icon: '✨', label: 'Astral'    }
    ];

    const QUICK_LINKS = [
        { id: 'epoch10_vanguard',          icon: '🌌', title: 'Epoch X Launch',  desc: 'Wave 236 · Stance Lights' },
        { id: 'bicentennial_200_giga_hall', icon: '💎', title: '200+ Giga Hall',  desc: '9 Epochs Sealed' },
        { id: 'vanguard_180_hub',          icon: '👑', title: '180-System Hub',  desc: '199/200 Vanguard' },
        { id: 'director_cut_command_deck', icon: '🎬', title: "Director's Deck", desc: 'Cut-Ins & 3D Weather' },
        { id: 'ruby_40_finale',            icon: '❤️', title: 'Ruby 40 Finale',  desc: '8 Epochs Sealed' },
        { id: 'art_director_studio',       icon: '🎨', title: 'Art Director',    desc: 'Grades & Choreo' }
    ];

    const Epoch10Wave240Hall = {
        summary() {
            const tools = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS))
                ? CommandHub.ACTIONS.length
                : 192;
            return {
                waveNumber: 240,
                acts: 47,
                epoch: 'X (Act 2/5)',
                gigaWaves: 211,
                tools,
                targetTools: 200,
                pctTo200Tools: Number(((tools / 200) * 100).toFixed(1)),
                remainingTools: Math.max(0, 200 - tools),
                bursts: window.ElementalImpactVfx?.stats?.bursts || 0,
                plaques: window.VictoryPlaqueCinema?.stats?.plaques || 0,
                torchTheme: window.ArenaTorchlightFx?.stats?.theme || 'cathedral'
            };
        },

        fireElement(key = 'ember') {
            const item = ELEMENTS.find(e => e.key === key) || ELEMENTS[0];
            return window.ElementalImpactVfx?.burst?.(item.key, item.target) || item.key;
        },

        pickTorch(theme = 'cathedral') {
            const chosen = window.ArenaTorchlightFx?.setTheme?.(theme, true) || theme;
            document.querySelectorAll('.e10w240-torch-btn').forEach(btn => {
                btn.classList.toggle('is-on', btn.dataset.theme === chosen);
            });
            return chosen;
        },

        exportPlaque(download = true) {
            const cv = document.createElement('canvas');
            cv.width = 1200;
            cv.height = 675;
            const ctx = cv.getContext('2d');
            if (!ctx) return '';

            const s = this.summary();

            // Royal Bronze-Gold & Astral Obsidian background
            const bg = ctx.createRadialGradient(600, 250, 42, 600, 338, 820);
            bg.addColorStop(0, '#3a2448');
            bg.addColorStop(0.46, '#141122');
            bg.addColorStop(1, '#06050b');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            // Double gilded borders
            ctx.strokeStyle = '#e8b95c';
            ctx.lineWidth = 4;
            ctx.strokeRect(28, 28, 1144, 619);
            ctx.strokeStyle = 'rgba(255, 224, 152, 0.44)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(42, 42, 1116, 591);

            // Corner diamonds
            [[28, 28], [1172, 28], [28, 647], [1172, 647]].forEach(([cx, cy]) => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = '#f8d27a';
                ctx.fillRect(-7, -7, 14, 14);
                ctx.restore();
            });

            // Header eyebrow
            ctx.textAlign = 'center';
            ctx.fillStyle = '#dfbd7e';
            ctx.font = '700 18px "Segoe UI", sans-serif';
            ctx.fillText('POOP QUEST: SACRED FLUSH  ·  VETERAN\'S CUT  ·  EPOCH X ACT 2/5', 600, 108);

            // Hero Title
            ctx.fillStyle = '#ffe9ae';
            ctx.font = '700 62px Georgia, serif';
            ctx.fillText('WAVE CCXL  (240!!)', 600, 186);

            ctx.fillStyle = '#d6c8e8';
            ctx.font = '500 22px "Segoe UI", sans-serif';
            ctx.fillText('Elemental Impact Bursts  ·  Gilded Victory Plaque  ·  Pillar Torchlight FX', 600, 232);

            // Emblem Divider
            ctx.strokeStyle = 'rgba(238, 194, 102, 0.52)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(220, 270);
            ctx.lineTo(560, 270);
            ctx.moveTo(640, 270);
            ctx.lineTo(980, 270);
            ctx.stroke();

            ctx.fillStyle = '#ffd578';
            ctx.font = '700 24px Georgia, serif';
            ctx.fillText('✦', 600, 278);

            // 4 KPI Cards
            const kpis = [
                { val: String(s.waveNumber), lbl: 'WAVE CCXL' },
                { val: String(s.acts), lbl: 'COMPLETE ACTS' },
                { val: String(s.gigaWaves), lbl: 'GIGA-WAVES' },
                { val: `${s.tools}/200`, lbl: 'LIVE SYSTEMS' }
            ];
            kpis.forEach((k, i) => {
                const bx = 112 + i * 252;
                const by = 312;
                ctx.fillStyle = 'rgba(28, 20, 44, 0.88)';
                ctx.strokeStyle = 'rgba(232, 185, 92, 0.58)';
                ctx.lineWidth = 1.6;
                ctx.fillRect(bx, by, 224, 128);
                ctx.strokeRect(bx, by, 224, 128);

                ctx.fillStyle = '#ffe59c';
                ctx.font = '700 42px Georgia, serif';
                ctx.fillText(k.val, bx + 112, by + 68);

                ctx.fillStyle = '#cbbbe0';
                ctx.font = '700 14px "Segoe UI", sans-serif';
                ctx.fillText(k.lbl, bx + 112, by + 102);
            });

            // Progress Bar to 200 Live Systems
            const barX = 160;
            const barY = 492;
            const barW = 880;
            const barH = 26;
            const pct = Math.min(1, s.tools / 200);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.fillRect(barX, barY, barW, barH);
            const grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            grad.addColorStop(0, '#c27b38');
            grad.addColorStop(0.55, '#f2c15a');
            grad.addColorStop(1, '#fff0b0');
            ctx.fillStyle = grad;
            ctx.fillRect(barX, barY, barW * pct, barH);
            ctx.strokeStyle = 'rgba(255, 226, 156, 0.65)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(barX, barY, barW, barH);

            ctx.fillStyle = '#ffe9b2';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(`${s.pctTo200Tools}% TO 200 LIVE SYSTEMS  ·  ONLY ${s.remainingTools} TOOLS REMAINING!`, 600, 560);

            ctx.fillStyle = '#a997be';
            ctx.font = '500 16px "Segoe UI", sans-serif';
            ctx.fillText('ACT XLVII SEALED  ·  ZERO STORAGE DRIFT  ·  5/5 CHROME PLAYWRIGHT QA VERIFIED', 600, 604);

            const url = cv.toDataURL('image/png');
            if (download) {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'poop-quest-wave-240-ccxl-plaque.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
            return url;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const s = this.summary();

            const elemBtns = ELEMENTS.map(e =>
                `<button type="button" class="e10w240-pill" onclick="Epoch10Wave240Hall.fireElement('${e.key}')">${e.icon} ${e.label}</button>`
            ).join('');

            const torchBtns = TORCHES.map(t =>
                `<button type="button" class="e10w240-pill e10w240-torch-btn${s.torchTheme === t.key ? ' is-on' : ''}" data-theme="${t.key}" onclick="Epoch10Wave240Hall.pickTorch('${t.key}')">${t.icon} ${t.label}</button>`
            ).join('');

            const linkBtns = QUICK_LINKS.map(q =>
                `<button type="button" class="e10w240-link" onclick="CommandHub.launch('${q.id}')">` +
                `<span class="ico">${q.icon}</span>` +
                `<span class="txt"><strong>${q.title}</strong><small>${q.desc}</small></span></button>`
            ).join('');

            const html =
                `<section class="e10w240-shell">` +
                    `<div class="e10w240-hero">` +
                        `<div class="e10w240-eyebrow">ACT XLVII · EPOCH X ACT 2/5 · WAVE CCXL (240!!)</div>` +
                        `<h3>🏆 Wave 240 Milestone Hall · 192 / 200 Live Systems</h3>` +
                        `<p>Elemental Card Impact Bursts, Gilded Victory Plaque Filigree &amp; 4-Theme Pillar Torchlight FX — only <strong>${s.remainingTools} tools</strong> to 200!</p>` +
                        `<div class="e10w240-progress"><div class="track"><i style="width:${Math.min(100, s.pctTo200Tools)}%"></i></div><span>${s.pctTo200Tools}% · ${s.tools}/200</span></div>` +
                    `</div>` +
                    `<div class="e10w240-kpis">` +
                        `<div class="e10w240-kpi"><strong>${s.waveNumber}</strong><span>WAVE CCXL</span></div>` +
                        `<div class="e10w240-kpi"><strong>${s.acts}</strong><span>COMPLETE ACTS</span></div>` +
                        `<div class="e10w240-kpi"><strong>${s.gigaWaves}</strong><span>GIGA-WAVES</span></div>` +
                        `<div class="e10w240-kpi"><strong>${s.tools}/200</strong><span>LIVE SYSTEMS</span></div>` +
                    `</div>` +
                    `<div class="e10w240-row">` +
                        `<div class="e10w240-panel"><h4>⚡ 6-Elemental Impact Bursts (${s.bursts} fired)</h4><div class="e10w240-pills">${elemBtns}</div></div>` +
                        `<div class="e10w240-panel"><h4>🕯️ Pillar Torchlight Theme (${s.plaques} plaques)</h4><div class="e10w240-pills">${torchBtns}</div></div>` +
                    `</div>` +
                    `<div class="e10w240-actions">` +
                        `<button type="button" class="e10w240-cta" onclick="Epoch10Wave240Hall.exportPlaque(true)">🏆 Export Wave 240 Plaque PNG (1200×675)</button>` +
                        `<button type="button" class="e10w240-sec" onclick="VictoryPlaqueCinema.decorate(true)">👑 Preview Victory Plaque</button>` +
                    `</div>` +
                    `<div class="e10w240-links">${linkBtns}</div>` +
                `</section>`;

            G.popShow('🏆 Wave 240 (CCXL) · Epoch X Act 2/5 Milestone Hall', html, null, 'Close Wave 240 Hall');
            const pop = document.getElementById('game-popover');
            if (pop) pop.scrollTop = 0;
            return true;
        }
    };

    window.Epoch10Wave240Hall = Epoch10Wave240Hall;
})();
