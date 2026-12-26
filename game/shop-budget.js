// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXI — ACT XXVIII · S2)
// MONTY'S ATP SHOPPING CART & BUILD BUDGET SIMULATOR
// Plan Exact Shop Purchases, Vampiric Tax (+15%) & Power-Per-ATP ROI!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const ITEMS = [
        { id: 'rune',    icon: '💎', name: 'Elemental Rune Socket', cost: 35, pwr: 28, tag: 'S+ ROI' },
        { id: 'purge',   icon: '🔥', name: 'Card Purge (Thin Deck)', cost: 35, pwr: 24, tag: 'Consistency' },
        { id: 'charm',   icon: '💍', name: 'Set-Completing Charm',  cost: 65, pwr: 46, tag: 'Set Bonus' },
        { id: 'clone',   icon: '🎩', name: 'Black Market Clone',    cost: 65, pwr: 44, tag: 'Etched Copy' },
        { id: 'chest',   icon: '🧰', name: 'Cursed Mystery Chest',  cost: 50, pwr: 32, tag: 'High Variance' },
        { id: 'phoenix', icon: '🪶', name: 'Phoenix Plunger Belt',  cost: 40, pwr: 22, tag: 'Ally Revive' },
        { id: 'potion',  icon: '🧪', name: 'Gut Potion Refill',     cost: 25, pwr: 14, tag: 'Emergency HP' },
        { id: 'triage',  icon: '🩺', name: 'Campfire Squad Triage', cost: 30, pwr: 18, tag: 'No-Heal Fix' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const ShopBudget = {
        ITEMS,
        stats: { opens: 0, toggles: 0 },
        budget: 165,
        taxed: false,
        cart: new Set(['rune', 'purge', 'charm']),

        setBudget(v) {
            this.budget = Math.max(0, Math.min(400, Number(v) || 0));
            this.openModal();
        },

        toggleTax() {
            this.taxed = !this.taxed;
            this.openModal();
        },

        toggleItem(id) {
            if (this.cart.has(id)) this.cart.delete(id);
            else this.cart.add(id);
            this.stats.toggles++;
            this.openModal();
        },

        syncLive(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            this.budget = Math.max(0, Math.min(400, Number(st.atp) || 155));
            this.openModal();
        },

        totals() {
            const mult = this.taxed ? 1.15 : 1.0;
            let spent = 0, pwr = 0;
            ITEMS.forEach(it => {
                if (this.cart.has(it.id)) {
                    spent += Math.round(it.cost * mult);
                    pwr += it.pwr;
                }
            });
            const rem = this.budget - spent;
            return { spent, rem, pwr, canAfford: rem >= 0, count: this.cart.size, mult };
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const t = this.totals();

            const grid = ITEMS.map(it => {
                const on = this.cart.has(it.id);
                const price = Math.round(it.cost * t.mult);
                return `<button type="button" class="sb-item${on ? ' on' : ''}" onclick="ShopBudget.toggleItem('${it.id}')">` +
                    `<div class="sb-ihead"><strong>${it.icon} ${esc(it.name)}</strong><span>${price} ATP</span></div>` +
                    `<div class="sb-isub"><span>${esc(it.tag)}</span><b>+${it.pwr} PWR ${on ? '✓' : ''}</b></div></button>`;
            }).join('');

            const html = `<div class="sb-shell">` +
                `<div class="sb-kpis">` +
                `<div><strong>${this.budget} ATP</strong><span>Available Budget</span></div>` +
                `<div><strong>${t.spent} ATP</strong><span>Cart Total (${t.count} Items)</span></div>` +
                `<div class="${t.canAfford ? 'ok' : 'warn'}"><strong>${t.rem >= 0 ? `+${t.rem} ATP` : `${t.rem} SHORT`}</strong><span>${t.canAfford ? 'AFFORDABLE ✓' : 'OVER BUDGET'}</span></div>` +
                `<div><strong>+${t.pwr} PWR</strong><span>Est. Deck Power Gain</span></div>` +
                `</div>` +
                `<div class="sb-ctrl">` +
                `<label>ATP Budget: <b>${this.budget}</b><input type="range" min="0" max="400" step="5" value="${this.budget}" oninput="ShopBudget.setBudget(this.value)"></label>` +
                `<button type="button" class="sb-tog${this.taxed ? ' on' : ''}" onclick="ShopBudget.toggleTax()">🧛 Vampiric Tax (+15%)</button>` +
                `<button type="button" class="sb-sync" onclick="ShopBudget.syncLive(S)">💰 Sync Live ATP</button>` +
                `</div>` +
                `<div class="sb-grid">${grid}</div>` +
                `</div>`;

            G.popShow('🛒 Monty’s ATP Shopping Cart & Build Budget Simulator', html, null, 'Close Budget Cart');
            return true;
        }
    };

    window.ShopBudget = ShopBudget;
})();
