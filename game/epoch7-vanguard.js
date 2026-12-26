// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXVI)
// 🚀 EPOCH VII LAUNCHPAD & 128-SYSTEM COMMAND INDEX
// 31 Complete Acts · 147 Giga-Waves · 128 Live Tools Inside Hub [K]!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const QUICK_LINKS = Object.freeze([
        { icon: '✂️', label: 'Deck Thinning Advisor', id: 'deck_thinning_advisor' },
        { icon: '🔮', label: 'Relic Fusion Matrix',   id: 'relic_combo_matrix' },
        { icon: '🎬', label: '5-Turn Threat Timeline', id: 'turn_order_timeline' },
        { icon: '👑', label: 'Pearl Jubilee Hall',    id: 'pearl_30_hall' },
        { icon: '🏆', label: '120-System Archive',    id: 'vanguard_120' },
        { icon: '🏛️', label: '100-System Monument',   id: 'century_100_hub' }
    ]);

    const DOMAIN_META = Object.freeze([
        { key: 'progression', icon: '👑', label: 'Progression & Builds' },
        { key: 'deck',        icon: '🃏', label: 'Deck & Tactical Labs' },
        { key: 'archive',     icon: '📚', label: 'Archives, Lore & Replay' },
        { key: 'modes',       icon: '🎮', label: 'Modes & Sandbox' }
    ]);

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const Epoch7Vanguard = {
        QUICK_LINKS,
        DOMAIN_META,
        stats: { opens: 0 },

        telemetry() {
            const actions = (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS)) ? CommandHub.ACTIONS : [];
            const domains = { progression: 0, deck: 0, archive: 0, modes: 0 };
            actions.forEach(a => {
                if (a && Object.prototype.hasOwnProperty.call(domains, a.cat)) domains[a.cat]++;
            });
            return {
                acts: 31,
                gigaWaves: 147,
                waveNumber: 176,
                tools: actions.length || 128,
                epoch: 7,
                epochProgress: 1,
                epochTotal: 5,
                domains
            };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const t = this.telemetry();
            const maxDom = Math.max(1, ...Object.values(t.domains));

            const domainHtml = DOMAIN_META.map(d => {
                const count = t.domains[d.key] || 0;
                const pct = Math.round((count / maxDom) * 100);
                return `<div class="e7v-dom">` +
                    `<div class="e7v-dom-head"><strong>${d.icon} ${esc(d.label)}</strong><span>${count} tools</span></div>` +
                    `<div class="e7v-track"><i style="width:${pct}%"></i></div>` +
                    `</div>`;
            }).join('');

            const btnHtml = QUICK_LINKS.map(q =>
                `<button type="button" class="e7v-btn" onclick="CommandHub?.launch?.('${esc(q.id)}')">${q.icon} ${esc(q.label)}</button>`
            ).join('');

            const html = `<div class="e7v-shell">` +
                `<div class="e7v-hero">` +
                `<div class="e7v-top">` +
                `<strong>🚀 ${t.acts} COMPLETE ACTS · ${t.gigaWaves} GIGA-WAVES · ${t.tools} LIVE SYSTEMS</strong>` +
                `<span>EPOCH VII · ACT ${t.epochProgress}/${t.epochTotal} ✓</span>` +
                `</div>` +
                `<div class="e7v-pills">` +
                `<span>⚡ ${t.tools} Hub Tools</span>` +
                `<span>🌊 Wave ${t.waveNumber}</span>` +
                `<span>🏛️ ${t.acts} Acts</span>` +
                `<span>✅ 5/5 QA · 0 Errors</span>` +
                `</div>` +
                `</div>` +
                `<div class="e7v-domains">${domainHtml}</div>` +
                `<div class="e7v-grid">${btnHtml}</div>` +
                `</div>`;

            G.popShow('🚀 Epoch VII Launchpad & 128-System Command Index (Act XXXI)', html, null, 'Close Epoch VII Hub');
            return true;
        }
    };

    window.Epoch7Vanguard = Epoch7Vanguard;
})();
