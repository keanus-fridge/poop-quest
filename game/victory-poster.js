// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XLIX)
// VISUAL HD 1200×675 PNG RUN VICTORY POSTER EXPORTER
// 100% Client-Side Canvas 2D Renderer · Zero CORS Issues
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const VictoryPoster = {
        stats: { renders: 0, downloads: 0 },

        buildEntry(runObj = null) {
            if (runObj && typeof runObj === 'object' && runObj.weapon) return runObj;
            const st = typeof S !== 'undefined' ? S : {};
            const skin = typeof Progression !== 'undefined' ? Progression.activeSkin() : { name: 'Scarred Veteran' };
            const wObj = typeof WeaponEvolution !== 'undefined' ? WeaponEvolution.weaponObj(st) : null;
            const evoTag = typeof WeaponEvolution !== 'undefined' ? WeaponEvolution.tierInfo(st).tag : 'Mk I';
            const rt = st._runTactics || { fights: 0, pctSum: 0 };
            const avgPct = rt.fights ? Math.round(rt.pctSum / rt.fights) : (typeof TacticsHUD !== 'undefined' ? (TacticsHUD.stats?.lastPct || 92) : 92);
            const grade = avgPct >= 95 ? 'S+' : avgPct >= 88 ? 'S' : avgPct >= 78 ? 'A' : avgPct >= 65 ? 'B' : 'C';
            const deckAll = [...(st.deck || []), ...(st.hand || []), ...(st.discard || [])];
            return {
                outcome: st._catacombCleared ? 'TRUE SOVEREIGN VICTORY' : (st.hero?.hp > 0 ? 'ROYAL THRONE VICTORY' : 'VETERAN CHRONICLE'),
                grade,
                avgPct,
                skin: skin.name || 'Scarred Veteran',
                weapon: `${wObj?.name || st.weapon || 'Rusty Plunger'} · ${evoTag}`,
                companions: (st.companions || []).map(c => c.name).join(' & ') || 'Solo Vanguard',
                diff: st.difficulty === 'panic' ? 'PRO HARD' : 'NORMAL',
                ascension: typeof AscensionLadder !== 'undefined' && typeof AscensionLadder.activeLevel === 'function' ? AscensionLadder.activeLevel(st) : (Number(st.ascensionLevel) || 0),
                loop: Math.max(1, Number(st.endlessLoop) || 1),
                seed: st.runSeed || 'STANDARD',
                deckSize: deckAll.length || 12,
                charms: (st.charms || []).slice(0, 5).map(id => (typeof RUN_CHARMS !== 'undefined' ? RUN_CHARMS[id]?.name : id) || id),
                bossKills: st._fightVictoryCount || st.floorsCleared || 1,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            };
        },

        renderCanvas(runObj = null) {
            const e = this.buildEntry(runObj);
            const c = document.createElement('canvas');
            c.width = 1200;
            c.height = 675;
            const ctx = c.getContext('2d');

            // 1. Dark-Fantasy Gilded Background & Radial Spotlight
            const bg = ctx.createLinearGradient(0, 0, 1200, 675);
            bg.addColorStop(0, '#0b0e18');
            bg.addColorStop(0.5, '#15192a');
            bg.addColorStop(1, '#090b12');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 1200, 675);

            const rad = ctx.createRadialGradient(600, 220, 40, 600, 260, 560);
            rad.addColorStop(0, 'rgba(255, 206, 102, 0.20)');
            rad.addColorStop(0.55, 'rgba(130, 86, 220, 0.09)');
            rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = rad;
            ctx.fillRect(0, 0, 1200, 675);

            // 2. Royal Porcelain Double-Filigree Border
            ctx.strokeStyle = 'rgba(255, 212, 118, 0.72)';
            ctx.lineWidth = 4;
            ctx.strokeRect(24, 24, 1152, 627);
            ctx.strokeStyle = 'rgba(255, 212, 118, 0.26)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(36, 36, 1128, 603);

            // Corner Ornaments
            [[36, 36], [1164, 36], [36, 639], [1164, 639]].forEach(([x, y]) => {
                ctx.fillStyle = '#ffd478';
                ctx.beginPath();
                ctx.arc(x, y, 7, 0, Math.PI * 2);
                ctx.fill();
            });

            // 3. Kicker & Main Crest Header
            ctx.fillStyle = '#8fe4cb';
            ctx.font = '700 18px "JetBrains Mono", monospace';
            ctx.fillText("POOP QUEST: SACRED FLUSH — VETERAN'S CUT", 68, 86);

            ctx.fillStyle = '#ffe294';
            ctx.font = '900 44px Georgia, serif';
            ctx.fillText(String(e.outcome || 'ROYAL THRONE VICTORY').toUpperCase(), 68, 144);

            // Grade Emblem Badge (Top-Right)
            const gx = 1042, gy = 114;
            ctx.save();
            ctx.beginPath();
            ctx.arc(gx, gy, 56, 0, Math.PI * 2);
            const gGrad = ctx.createRadialGradient(gx - 12, gy - 14, 8, gx, gy, 58);
            gGrad.addColorStop(0, '#ffe88a');
            gGrad.addColorStop(0.7, '#d48a28');
            gGrad.addColorStop(1, '#5a2e08');
            ctx.fillStyle = gGrad;
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#fff5cc';
            ctx.stroke();
            ctx.fillStyle = '#180c04';
            ctx.font = '900 46px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(e.grade || 'S'), gx, gy - 4);
            ctx.fillStyle = '#2e1604';
            ctx.font = '800 13px "JetBrains Mono", monospace';
            ctx.fillText(`${e.avgPct || 90}% EFF`, gx, gy + 32);
            ctx.restore();

            // 4. Hero Loadout Plaque
            ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
            ctx.strokeStyle = 'rgba(255, 212, 118, 0.28)';
            ctx.lineWidth = 1.5;
            ctx.fillRect(68, 184, 1064, 128);
            ctx.strokeRect(68, 184, 1064, 128);

            const drawField = (label, val, x, y, color = '#f6f2e8', maxW = 300) => {
                ctx.fillStyle = '#92b4c8';
                ctx.font = '700 14px "JetBrains Mono", monospace';
                ctx.fillText(label, x, y);
                ctx.fillStyle = color;
                ctx.font = '700 22px "Inter", sans-serif';
                ctx.fillText(String(val).slice(0, 38), x, y + 32, maxW);
            };
            drawField('HERO SKIN', e.skin, 96, 224, '#ffd878', 290);
            drawField('ARMAMENT', e.weapon, 412, 224, '#8ae8ff', 385);
            drawField('VANGUARD SQUAD', e.companions, 824, 224, '#92f8b8', 280);

            // 5. Four KPI Telemetry Cards
            const kpis = [
                { k: 'DIFFICULTY', v: `${e.diff}${e.ascension ? ` · ASC ${e.ascension}` : ''}`, c: '#ff9668' },
                { k: 'ENDLESS LOOP', v: `LOOP ${e.loop}`, c: '#d29cff' },
                { k: 'DECK SIZE', v: `${e.deckSize} CARDS`, c: '#74e6ff' },
                { k: 'RUN SEED', v: String(e.seed).slice(0, 14), c: '#ffe074' }
            ];
            kpis.forEach((item, i) => {
                const bx = 68 + i * 272;
                ctx.fillStyle = 'rgba(14, 22, 34, 0.85)';
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
                ctx.fillRect(bx, 340, 250, 112);
                ctx.strokeRect(bx, 340, 250, 112);
                ctx.fillStyle = '#9aaec2';
                ctx.font = '700 13px "JetBrains Mono", monospace';
                ctx.fillText(item.k, bx + 20, 376);
                ctx.fillStyle = item.c;
                ctx.font = '800 26px "JetBrains Mono", monospace';
                ctx.fillText(item.v, bx + 20, 422);
            });

            // 6. Charms & Relics Ribbon
            ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
            ctx.strokeStyle = 'rgba(130, 226, 200, 0.26)';
            ctx.fillRect(68, 478, 1064, 90);
            ctx.strokeRect(68, 478, 1064, 90);
            ctx.fillStyle = '#8ee4c8';
            ctx.font = '700 14px "JetBrains Mono", monospace';
            ctx.fillText('KEY RELICS & RUN CHARMS', 96, 510);
            ctx.fillStyle = '#efe9da';
            ctx.font = '600 20px "Inter", sans-serif';
            const charmText = (Array.isArray(e.charms) && e.charms.length) ? e.charms.join('  ·  ') : 'Pure Steel Veteran Run (No Run Charms)';
            ctx.fillText(charmText.slice(0, 88), 96, 546);

            // 7. Footer Signature
            ctx.fillStyle = '#8b99ac';
            ctx.font = '600 14px "JetBrains Mono", monospace';
            ctx.fillText(`SEALED ${e.date}  ·  BATTLES CLEARED: ${e.bossKills}  ·  https://keanus-fridge.github.io/poop-quest/`, 68, 614);

            this.stats.renders++;
            return c;
        },

        exportDataUrl(runObj = null) {
            return this.renderCanvas(runObj).toDataURL('image/png');
        },

        download(runObj = null) {
            const url = this.exportDataUrl(runObj);
            const a = document.createElement('a');
            a.href = url;
            a.download = `poop-quest-poster-${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            this.stats.downloads++;
            SFX.play?.('loot');
            return url;
        },

        openPreview(runObj = null) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const dataUrl = this.exportDataUrl(runObj);
            this._lastRunObj = runObj;
            G.popShow('🖼️ HD Run Victory Poster (1200×675 PNG)',
                `<section class="vp-modal">` +
                `<img class="vp-img" src="${dataUrl}" alt="Run Victory Poster" />` +
                `<div class="vp-bar">` +
                `<small>Crisp 16:9 PNG plaque ready to save or share!</small>` +
                `<button type="button" class="btn-gold vp-dl-btn" onclick="VictoryPoster.download(VictoryPoster._lastRunObj)">⬇️ Download HD PNG</button>` +
                `</div></section>`, null, 'Close');
            SFX.play?.('click');
            return true;
        }
    };

    window.VictoryPoster = VictoryPoster;
})();
