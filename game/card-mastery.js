// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXVII — ACT VII)
// ROYAL CARD MASTERY RANKS & PRESTIGE FOIL AURA (0 STAT DRIFT!)
// Persists lifetime play counts inside Progression.read().cardMastery
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TIERS = [
        { lv: 4, req: 35, name: '✦ MYTHIC',  star: '✦', cls: 'cm-foil-4', ink: '#ff90e8' },
        { lv: 3, req: 18, name: '★ MASTER',  star: '★', cls: 'cm-foil-3', ink: '#ffe066' },
        { lv: 2, req: 8,  name: '◆ VETERAN', star: '◆', cls: 'cm-foil-2', ink: '#8ce6ff' },
        { lv: 1, req: 3,  name: '● SEASONED', star: '●', cls: 'cm-foil-1', ink: '#e2b07e' }
    ];

    const CardMastery = {
        TIERS,
        stats: { opens: 0, recorded: 0 },

        readMap() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            return d.cardMastery && typeof d.cardMastery === 'object' ? { ...d.cardMastery } : {};
        },

        playsOf(cid) {
            return Math.max(0, Math.floor(Number(this.readMap()[cid]) || 0));
        },

        tierFor(plays) {
            const n = Math.max(0, Math.floor(Number(plays) || 0));
            return TIERS.find(t => n >= t.req) || null;
        },

        nextReq(plays) {
            const n = Math.max(0, Math.floor(Number(plays) || 0));
            const asc = [...TIERS].reverse();
            return asc.find(t => n < t.req) || null;
        },

        recordPlay(cid) {
            if (!cid || typeof CARDS === 'undefined' || !CARDS[cid] || typeof Progression === 'undefined') return null;
            const cur = Progression.read();
            const map = cur.cardMastery && typeof cur.cardMastery === 'object' ? { ...cur.cardMastery } : {};
            const before = Math.max(0, Math.floor(Number(map[cid]) || 0));
            const after = before + 1;
            map[cid] = after;
            cur.cardMastery = map;
            Progression.write(cur);
            this.stats.recorded++;

            const prevTier = this.tierFor(before);
            const newTier = this.tierFor(after);
            if (newTier && (!prevTier || newTier.lv > prevTier.lv)) {
                if (typeof MilestoneToast !== 'undefined') {
                    MilestoneToast.push(`CARD MASTERY · ${newTier.name}`, `${CARDS[cid].name} reached ${after} lifetime casts!`, newTier.star, newTier.ink);
                }
            }
            return { cid, plays: after, tier: newTier };
        },

        decorateHand() {
            const ha = document.getElementById('hand-area');
            if (!ha) return 0;
            const map = this.readMap();
            let count = 0;
            ha.querySelectorAll('.card').forEach(el => {
                const cid = el.dataset?.cid || el.getAttribute('data-cid');
                if (!cid) return;
                const tier = this.tierFor(map[cid] || 0);
                el.classList.remove('cm-foil-1', 'cm-foil-2', 'cm-foil-3', 'cm-foil-4');
                el.querySelector('.cm-badge')?.remove();
                if (!tier) return;
                el.classList.add(tier.cls);
                const badge = document.createElement('span');
                badge.className = 'cm-badge';
                badge.style.setProperty('--cm-ink', tier.ink);
                badge.textContent = `${tier.star} Lv.${tier.lv}`;
                badge.title = `Card Mastery ${tier.name} (${map[cid]} lifetime casts)`;
                el.append(badge);
                count++;
            });
            return count;
        },

        summary() {
            const map = this.readMap();
            const entries = Object.entries(map)
                .filter(([cid, cnt]) => cnt > 0 && typeof CARDS !== 'undefined' && CARDS[cid])
                .map(([cid, plays]) => ({ cid, name: CARDS[cid].name, plays, tier: this.tierFor(plays), next: this.nextReq(plays) }))
                .sort((a, b) => b.plays - a.plays);
            const totalCasts = entries.reduce((s, e) => s + e.plays, 0);
            const mastered = entries.filter(e => e.tier && e.tier.lv >= 3).length;
            const mythics = entries.filter(e => e.tier && e.tier.lv >= 4).length;
            return { entries, totalCasts, mastered, mythics };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const s = this.summary();
            const rows = s.entries.slice(0, 12).map(e => {
                const cap = e.next ? e.next.req : 35;
                const pct = Math.min(100, Math.round((e.plays / cap) * 100));
                const lbl = e.tier ? e.tier.name : 'NOVICE';
                const ink = e.tier ? e.tier.ink : '#8fa2b8';
                return `<div class="cm-row">` +
                    `<div class="cm-rhead"><strong>${e.name}</strong><span style="color:${ink}">${lbl} · ${e.plays}${e.next ? `/${e.next.req}` : ' MAX'}</span></div>` +
                    `<div class="cm-bar"><i style="width:${pct}%;background:${ink}"></i></div></div>`;
            }).join('') || `<p class="cm-empty">Play cards in combat to earn Bronze, Silver, Gold Holo &amp; ✦ Mythic Prismatic Foils!</p>`;

            G.popShow('🌟 Royal Card Mastery Hall & Prestige Foils',
                `<section class="cm-modal">` +
                `<div class="cm-kpis">` +
                `<span><b>${s.totalCasts}</b>Lifetime Casts</span>` +
                `<span><b>${s.entries.length}</b>Cards Tracked</span>` +
                `<span><b>${s.mastered}</b>Gold+ Mastered</span>` +
                `<span><b>${s.mythics}</b>✦ Mythic Foils</span>` +
                `</div>` +
                `<div class="cm-legend"><span>● Lv.1 Seasoned (3)</span><span>◆ Lv.2 Veteran (8)</span><span>★ Lv.3 Gold Foil (18)</span><span>✦ Lv.4 Mythic Prismatic (35)</span></div>` +
                `<div class="cm-list">${rows}</div>` +
                `</section>`, null, 'Close Mastery');
            SFX.play?.('click');
            return true;
        }
    };

    window.CardMastery = CardMastery;
})();
