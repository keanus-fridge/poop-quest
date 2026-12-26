// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXI — ACT VIII)
// 9×9 COMPANION SYNERGY MATRIX & 36/36 DUO ULTIMATE BROWSER
// Inspect any Companion Pair, Affinity Bonds, Skill Specs & 1-Click Deploy
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DuoMatrix = {
        selA: 'star_fox',
        selB: 'moss_rabbit',
        stats: { opens: 0, deploys: 0 },

        roster() {
            if (typeof COMPANIONS === 'undefined') return [];
            return Object.values(COMPANIONS).filter(c => c && c.id);
        },

        lookupDuo(idA, idB) {
            if (!idA || !idB || idA === idB || typeof COMPANIONS === 'undefined') return null;
            const a = COMPANIONS[idA], b = COMPANIONS[idB];
            if (!a || !b) return null;
            const key = [idA, idB].sort().join('|');
            const custom = typeof DUO_ULTIMATES !== 'undefined' ? DUO_ULTIMATES[key] : null;
            return custom ? { ...custom, a, b, bespoke: true } : {
                name: `${a.name.toUpperCase()} × ${b.name.toUpperCase()} FINALE`,
                subtitle: `${a.role} unites with ${b.role} for a devastating twin strike!`,
                hits: 6, power: 8, block: 6, weaken: 1,
                accent: a.accent || '#62e07c', glyph: '⚔',
                a, b, bespoke: false
            };
        },

        selectPair(idA, idB) {
            if (!idA || !idB || idA === idB) return false;
            this.selA = idA;
            this.selB = idB;
            if (document.querySelector('#game-popover .dm2-modal')) this.openModal(idA, idB);
            return true;
        },

        deployPair(idA = this.selA, idB = this.selB, state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || typeof COMPANIONS === 'undefined' || !COMPANIONS[idA] || !COMPANIONS[idB] || idA === idB) return false;
            state.companions = [COMPANIONS[idA], COMPANIONS[idB]];
            if (typeof PartySurvival !== 'undefined') PartySurvival.initRun?.(state);
            this.stats.deploys++;
            const duo = this.lookupDuo(idA, idB);
            if (typeof MilestoneToast !== 'undefined' && duo) {
                MilestoneToast.push('SQUAD DUO DEPLOYED!', `${duo.a.em} ${duo.a.name} + ${duo.b.em} ${duo.b.name} · ${duo.name}`, '💞', duo.accent || '#ffd066');
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .dm2-modal')) this.openModal(idA, idB, `✅ Deployed ${duo.a.name} + ${duo.b.name} into active squad!`);
            return true;
        },

        openModal(idA = this.selA, idB = this.selB, notice = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const list = this.roster();
            if (list.length < 2) return false;
            this.selA = COMPANIONS[idA] ? idA : list[0].id;
            this.selB = (COMPANIONS[idB] && idB !== this.selA) ? idB : list.find(c => c.id !== this.selA).id;
            this.stats.opens++;

            const duo = this.lookupDuo(this.selA, this.selB);
            const totalPairs = (list.length * (list.length - 1)) / 2;

            const hdrCols = list.map(c => `<th title="${c.name}">${c.em}</th>`).join('');
            const rows = list.map(rowC => {
                const cells = list.map(colC => {
                    if (rowC.id === colC.id) return `<td class="dm2-self">—</td>`;
                    const isSel = (rowC.id === this.selA && colC.id === this.selB) || (rowC.id === this.selB && colC.id === this.selA);
                    const hasBespoke = typeof DUO_ULTIMATES !== 'undefined' && !!DUO_ULTIMATES[[rowC.id, colC.id].sort().join('|')];
                    return `<td><button type="button" class="dm2-cell${isSel ? ' is-sel' : ''}${hasBespoke ? ' is-bespoke' : ''}" onclick="DuoMatrix.selectPair('${rowC.id}','${colC.id}')" title="${rowC.name} + ${colC.name}">${hasBespoke ? '✦' : '•'}</button></td>`;
                }).join('');
                return `<tr><th class="dm2-rhead">${rowC.em} ${rowC.name}</th>${cells}</tr>`;
            }).join('');

            const rankA = typeof AffinityCodex !== 'undefined' ? AffinityCodex.rankOf?.(this.selA) || 1 : 1;
            const rankB = typeof AffinityCodex !== 'undefined' ? AffinityCodex.rankOf?.(this.selB) || 1 : 1;
            const canDeploy = typeof S !== 'undefined' && S.screen !== 'fight';

            G.popShow(`💞 9×9 Companion Synergy Matrix & ${totalPairs}/${totalPairs} Duo Ultimates`,
                `<section class="dm2-modal">` +
                `<div class="dm2-spotlight" style="--dm2-ink:${duo.accent || '#ffd066'}">` +
                `<div class="dm2-sphead"><strong>${duo.a.em} ${duo.a.name} × ${duo.b.em} ${duo.b.name} — ${duo.name}</strong><span>${duo.bespoke ? '✦ BESPOKE DUO' : '⚡ DYNAMIC DUO'}</span></div>` +
                `<p>${duo.subtitle}</p>` +
                `<div class="dm2-stats">` +
                `<span>⚔️ ${duo.hits || 5} Hits · Power ${duo.power || 8}</span>` +
                `<span>🛡 +${duo.block || 6} Squad Block</span>` +
                `<span>💖 Affinity Lv.${rankA} + Lv.${rankB}</span>` +
                (canDeploy ? `<button type="button" class="dm2-deploy" onclick="DuoMatrix.deployPair('${this.selA}','${this.selB}')">🐾 Deploy Squad Pair</button>` : '') +
                `</div>` +
                (notice ? `<div class="dm2-notice">${notice}</div>` : '') +
                `</div>` +
                `<div class="dm2-table-wrap"><table class="dm2-table"><thead><tr><th>9×9 Pair</th>${hdrCols}</tr></thead><tbody>${rows}</tbody></table></div>` +
                `</section>`, null, 'Close Matrix');
            SFX.play?.('click');
            return true;
        }
    };

    window.DuoMatrix = DuoMatrix;
})();
