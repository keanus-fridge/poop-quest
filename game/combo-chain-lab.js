// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLVII — ACT XXVII · S2)
// INTERACTIVE 4-CARD TURN SEQUENCE & MOMENTUM OVERDRIVE BUILDER
// Snap Together Any 4-Card Line & See Exact Energy, Momentum & Burst DMG!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PALETTE = [
        { id: 'zero_cost_spark',   name: 'Zero-Cost Spark',   cost: 0, dmg: 5,  blk: 0, tag: '0⚡ Tempo',  role: 'tempo' },
        { id: 'overclock',         name: 'Overclock',         cost: 0, dmg: 0,  blk: 0, tag: '+2⚡ Gain', role: 'energy', gain: 2 },
        { id: 'visual_analysis',   name: 'Visual Analysis',   cost: 1, dmg: 0,  blk: 0, tag: 'Vuln 1.5×', role: 'vuln' },
        { id: 'toxic_miasma',      name: 'Toxic Miasma',      cost: 1, dmg: 8,  blk: 0, tag: '+8 Poison', role: 'poison' },
        { id: 'venom_rupture',     name: 'Venom Rupture',     cost: 1, dmg: 14, blk: 0, tag: 'Finisher',  role: 'venom_fin' },
        { id: 'poise_cleaver',     name: 'Poise Cleaver',     cost: 2, dmg: 15, blk: 0, tag: 'Stagger',   role: 'poise' },
        { id: 'throne_breaker',    name: 'Throne Breaker',    cost: 2, dmg: 22, blk: 0, tag: 'Finisher',  role: 'heavy' },
        { id: 'porcelain_bastion', name: 'Porcelain Bastion', cost: 1, dmg: 0,  blk: 11, tag: '+11 Block', role: 'block' },
        { id: 'stance_waltz',      name: 'Stance Waltz',      cost: 1, dmg: 6,  blk: 4, tag: 'Stance',    role: 'tempo' },
        { id: 'capsaicin_burst',   name: 'Capsaicin Burst',   cost: 2, dmg: 18, blk: 0, tag: 'Spice Burn', role: 'spice' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const ComboChainLab = {
        PALETTE,
        stats: { opens: 0, edits: 0 },
        line: ['zero_cost_spark', 'visual_analysis', 'poise_cleaver', 'venom_rupture'],

        add(id) {
            if (this.line.length >= 4) this.line.shift();
            this.line.push(id);
            this.stats.edits++;
            this.openModal();
        },

        removeAt(idx) {
            this.line.splice(Number(idx), 1);
            this.stats.edits++;
            this.openModal();
        },

        clear() {
            this.line = [];
            this.openModal();
        },

        simulate() {
            let eSpent = 0, eGained = 0, dmg = 0, blk = 0;
            let vuln = false, staggered = false, poisoned = false;
            const combos = [];

            this.line.forEach((id, i) => {
                const c = PALETTE.find(x => x.id === id);
                if (!c) return;
                eSpent += c.cost;
                if (c.gain) eGained += c.gain;
                const mom = i === 0 ? 1.0 : i === 1 ? 1.15 : i === 2 ? 1.30 : 1.50;
                let mult = mom * (vuln ? 1.5 : 1) * (staggered ? 1.35 : 1);
                let hit = Math.round(c.dmg * mult);
                if (c.role === 'venom_fin' && poisoned) {
                    hit += 14;
                    combos.push('☠️ Venom Detonation');
                }
                if (c.role === 'vuln') vuln = true;
                if (c.role === 'poise') { staggered = true; combos.push('💥 Poise Shatter'); }
                if (c.role === 'poison') poisoned = true;
                dmg += hit;
                blk += c.blk;
            });

            if (this.line.length >= 4) combos.push('🌪️ 4-Card Overdrive (1.50×!)');
            const netCost = Math.max(0, eSpent - eGained);
            const legal3E = netCost <= 3;
            const tier = this.line.length >= 4 ? '1.50× OVERDRIVE!!' : this.line.length === 3 ? '1.30× UNSTOPPABLE' : this.line.length === 2 ? '1.15× HEATED' : '1.00× BASE';
            return { count: this.line.length, netCost, dmg, blk, legal3E, tier, combos: [...new Set(combos)] };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.simulate();

            const slots = [0, 1, 2, 3].map(i => {
                const c = PALETTE.find(x => x.id === this.line[i]);
                if (!c) return `<div class="ccl-slot empty"><span>Slot ${i + 1}</span><small>Click a card below</small></div>`;
                return `<button type="button" class="ccl-slot" onclick="ComboChainLab.removeAt(${i})"><span>#${i + 1} · ${c.cost}⚡</span><strong>${esc(c.name)}</strong><small>${esc(c.tag)} (click to remove)</small></button>`;
            }).join('');

            const pal = PALETTE.map(c =>
                `<button type="button" class="ccl-pick" onclick="ComboChainLab.add('${c.id}')"><strong>${esc(c.name)}</strong><span>${c.cost}⚡ · ${esc(c.tag)}</span></button>`
            ).join('');

            const html = `<div class="ccl-shell">` +
                `<div class="ccl-kpis">` +
                `<div><strong>${r.dmg} DMG</strong><span>Projected Burst</span></div>` +
                `<div><strong>${r.blk} BLK</strong><span>Total Armor</span></div>` +
                `<div class="${r.legal3E ? 'ok' : 'warn'}"><strong>${r.netCost}⚡ (${r.legal3E ? 'LEGAL ✓' : '>3⚡'})</strong><span>Net Energy Cost</span></div>` +
                `<div><strong>${r.tier}</strong><span>Peak Momentum</span></div>` +
                `</div>` +
                `<div class="ccl-slots">${slots}</div>` +
                `<div class="ccl-combos"><span>Triggered Synergies:</span><b>${r.combos.length ? esc(r.combos.join('  ·  ')) : 'Add Setup + Finisher cards to trigger Combos!'}</b></div>` +
                `<div class="ccl-pal">${pal}</div>` +
                `</div>`;

            G.popShow('⚡ 4-Card Turn Sequence & Momentum Overdrive Builder', html, null, 'Close Chain Lab');
            return true;
        }
    };

    window.ComboChainLab = ComboChainLab;
})();
