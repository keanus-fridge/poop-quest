// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXVII — ACT XXII · S2)
// CAMPFIRE SMITHING (+) & ELEMENTAL RUNE ROI COMPARATOR
// Ranks Your Live Deck's Highest-Value Upgrade & Rune Socketing Targets!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RUNES = [
        { id: 'ember',  icon: '🔥', name: 'Ember (+4 Burn DMG)',   forType: 'attack', bonus: '+4 flat damage + Spice tag' },
        { id: 'venom',  icon: '☠️', name: 'Venom (+3 Poison)',     forType: 'attack', bonus: '+3 Poison stacks piercing Block' },
        { id: 'aegis',  icon: '🛡', name: 'Aegis (+4 Block)',      forType: 'block',  bonus: '+4 extra Block on every cast' },
        { id: 'surge',  icon: '⚡', name: 'Surge (+1 Limit)',      forType: 'skill',  bonus: '+1 Limit Charge & Draw tempo' },
        { id: 'pierce', icon: '🎯', name: 'Piercing (Armor Ign.)', forType: 'attack', bonus: 'Bypasses Enemy Block completely' },
        { id: 'siphon', icon: '🩸', name: 'Siphon (+2 Heal)',      forType: 'attack', bonus: 'Restores +2 Hero HP per cast' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const CardUpgradeLab = {
        RUNES,
        stats: { opens: 0 },

        rankDeck(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const pool = [
                ...(Array.isArray(st.deck) ? st.deck : []),
                ...(Array.isArray(st.hand) ? st.hand : []),
                ...(Array.isArray(st.discard) ? st.discard : [])
            ];
            const fallback = ['poise_cleaver', 'porcelain_bastion', 'throne_breaker', 'venom_rupture', 'stance_waltz', 'guard_up', 'basic_punch'];
            const items = pool.length ? pool : fallback.map(cid => ({ cid }));
            const cardsMap = (typeof CARDS !== 'undefined') ? CARDS : {};
            const seen = new Set();
            const ranked = [];

            items.forEach(item => {
                const cid = typeof item === 'string' ? item : (item?.cid || item?.cardId || item?.id || '');
                if (!cid || seen.has(cid)) return;
                seen.add(cid);
                const def = cardsMap[cid] || {};
                const type = String(def.type || 'attack').toLowerCase();
                const cost = Number.isFinite(def.cost) ? def.cost : 1;
                const isEtched = !!(item && (item.upgraded || item.etched));
                const curRune = item?.rune || '';
                const baseVal = Number(def.dmg || def.val || def.block || (type === 'block' ? 7 : 8));
                const upgVal = Math.round(baseVal * 1.35) + 2;
                const gain = upgVal - baseVal;
                const roi = Math.round((gain / Math.max(0.6, cost)) * 10 + (isEtched ? -20 : 18) + (curRune ? -8 : 12));
                const bestRune = type === 'block' ? RUNES[2] : (type === 'skill' || type === 'power' ? RUNES[3] : (cost >= 2 ? RUNES[4] : RUNES[0]));
                ranked.push({
                    cid,
                    name: def.name || cid.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()),
                    type,
                    cost,
                    baseVal,
                    upgVal,
                    gain,
                    roi,
                    isEtched,
                    curRune,
                    bestRune
                });
            });
            return ranked.sort((a, b) => b.roi - a.roi);
        },

        openModal(state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const list = this.rankDeck(state);
            const top = list[0];

            const rows = list.slice(0, 8).map((c, i) =>
                `<article class="cul-card${i === 0 ? ' top' : ''}">` +
                `<div class="cul-head"><strong>#${i + 1} ${esc(c.name)}${c.isEtched ? ' (+)' : ''}</strong><span class="cul-roi">ROI ${c.roi}</span></div>` +
                `<div class="cul-meta">${c.cost}⚡ · ${esc(c.type.toUpperCase())} · Base <b>${c.baseVal}</b> → Etched (+) <b>${c.upgVal}</b> (+${c.gain})</div>` +
                `<div class="cul-rune">Best Socket: <b>${c.bestRune.icon} ${esc(c.bestRune.name)}</b></div>` +
                `</article>`
            ).join('');

            const html = `<div class="cul-shell">` +
                `<div class="cul-banner">` +
                `<div><strong>⚒️ Top Campfire Smithing Priority: ${esc(top ? top.name : 'Poise Cleaver')}</strong>` +
                `<span>Upgrading lifts value from ${top?.baseVal ?? 10} → ${top?.upgVal ?? 16} (+${top?.gain ?? 6}) · Best Rune: ${top?.bestRune?.icon ?? '🔥'} ${esc(top?.bestRune?.name ?? 'Ember')}</span></div>` +
                `<button type="button" class="cul-forge" onclick="RuneSandbox?.openModal?.()">💎 Open Rune Mutator Lab</button>` +
                `</div>` +
                `<div class="cul-grid">${rows}</div>` +
                `</div>`;

            G.popShow('⚒️ Campfire Smithing (+) & Elemental Rune ROI Comparator', html, null, 'Close Smithing Lab');
            return true;
        }
    };

    window.CardUpgradeLab = CardUpgradeLab;
})();
