// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE L)
// LIVE DECK ANALYTICS, MANA-CURVE GRAPH & SMART DRAFT SYNERGY ADVISOR
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const DeckAnalytics = {
        stats: { opens: 0, badgesStamped: 0 },

        allCards(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return [];
            return [...(state.deck || []), ...(state.hand || []), ...(state.discard || [])].filter(c => c && CARDS[c.cid]);
        },

        analyze(state = (typeof S !== 'undefined' ? S : null)) {
            const list = this.allCards(state);
            const curve = { 0: 0, 1: 0, 2: 0, 3: 0 };
            const types = { attack: 0, block: 0, skill: 0, power: 0 };
            const arch = { spice: 0, poison: 0, poise: 0, squad: 0, tempo: 0 };
            let totalCost = 0, runed = 0, upgraded = 0;

            list.forEach(inst => {
                const c = CARDS[inst.cid];
                const cost = Math.max(0, Number(c.cost) || 0);
                totalCost += cost;
                curve[Math.min(3, cost)]++;
                if (types[c.type] !== undefined) types[c.type]++;
                if (inst.rune) runed++;
                if (inst.upgraded) upgraded++;

                const txt = `${inst.cid} ${c.sp || ''} ${c.desc || ''}`.toLowerCase();
                if (/spice|hot|capsaicin|pyro|ember/.test(txt) || inst.rune === 'ember') arch.spice++;
                if (/poison|venom|toxic|plague|miasma/.test(txt) || inst.rune === 'venom') arch.poison++;
                if (cost >= 2 && c.type === 'attack' || /poise|shatter|strip|pierce/.test(txt)) arch.poise++;
                if (/ally|squad|tag|party|intercept/.test(txt) || c.partyOnly) arch.squad++;
                if (cost === 0 || /draw|energy|momentum|overclock/.test(txt)) arch.tempo++;
            });

            const n = list.length || 1;
            const avgCost = (totalCost / n).toFixed(2);
            const blkRatio = types.block / n;
            const tips = [];
            if (blkRatio < 0.24) tips.push('🛡 Low Block Ratio (<24%) — draft Guard Up, Porcelain Bastion, or Stance Waltz to survive Pro Hard volleys!');
            if (Number(avgCost) > 1.38) tips.push('⚡ Heavy Mana Curve (>1.38 Avg) — pick 0-Cost Spark, Momentum Feint, or Overclock for smoother turns!');
            if (arch.poison >= 3) tips.push('☠️ Poison Core Online — prioritize Venom Rupture & Toxic Miasma to double-detonate Blight!');
            if (arch.spice >= 3) tips.push('🔥 Spice Core Online — Pyro Catalyst & Capsaicin Burst will chain 🔥 Oil & Spark nonstop!');
            if (!tips.length) tips.push('✨ Balanced Veteran Curve — socket Elemental Runes at Campfires to push into S/S+ Territory!');

            return { count: list.length, curve, types, avgCost, runed, upgraded, arch, tips };
        },

        // Evaluate a single draft candidate card against the player's current build!
        synergyFor(cid, state = (typeof S !== 'undefined' ? S : null)) {
            const c = CARDS[cid];
            if (!c || !state) return null;
            const a = this.analyze(state);
            const txt = `${cid} ${c.sp || ''} ${c.desc || ''}`.toLowerCase();

            if ((c.type === 'block' || /block/i.test(c.desc || '')) && (a.types.block / Math.max(1, a.count)) < 0.26) {
                return { label: '★ LOW BLOCK FIX', ink: '#68dcff' };
            }
            if (/poison|venom|toxic|plague|miasma/.test(txt) && (a.arch.poison >= 2 || state.weapon === 'w_b4')) {
                return { label: '★ POISON SYNERGY', ink: '#7dff68' };
            }
            if (/spice|hot|capsaicin|pyro/.test(txt) && (a.arch.spice >= 2 || state.weapon === 'w_ladle')) {
                return { label: '★ SPICE COMBO', ink: '#ff8a48' };
            }
            if (/poise|shatter|strip/.test(txt) && (a.arch.poise >= 2 || state.weapon === 'w_wrench')) {
                return { label: '★ POISE BREAKER', ink: '#ffd066' };
            }
            if (/ally|squad|tag|lifelink|triage/.test(txt) && (state.companions?.length >= 2 || state.weapon === 'w_scepter')) {
                return { label: '★ SQUAD SYNC', ink: '#c898ff' };
            }
            if (Number(c.cost) === 0 && Number(a.avgCost) >= 1.15) {
                return { label: '★ 0-COST TEMPO', ink: '#ffe866' };
            }
            return null;
        },

        // Stamp glowing ★ SYNERGY advisor chips onto post-fight reward card choices!
        decorateDraft(container, state = (typeof S !== 'undefined' ? S : null)) {
            if (!container || !state) return 0;
            let count = 0;
            container.querySelectorAll('[data-draft-cid], .reward-card, .draft-card, button').forEach(el => {
                const cid = el.dataset?.draftCid || el.dataset?.cid;
                if (!cid || el.querySelector('.da-syn-chip')) return;
                const syn = this.synergyFor(cid, state);
                if (!syn) return;
                const chip = document.createElement('span');
                chip.className = 'da-syn-chip';
                chip.style.setProperty('--da-ink', syn.ink);
                chip.textContent = syn.label;
                el.prepend(chip);
                count++;
                this.stats.badgesStamped++;
            });
            return count;
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const a = this.analyze(state);
            this.stats.opens++;
            const maxBar = Math.max(1, a.curve[0], a.curve[1], a.curve[2], a.curve[3]);
            const bars = [
                { k: '0⚡', v: a.curve[0], ink: '#ffe466' },
                { k: '1⚡', v: a.curve[1], ink: '#68dcff' },
                { k: '2⚡', v: a.curve[2], ink: '#ff9658' },
                { k: '3+⚡', v: a.curve[3], ink: '#d29cff' }
            ].map(b => {
                const h = Math.max(8, Math.round((b.v / maxBar) * 100));
                return `<div class="da-bar-col"><span class="da-bar-val">${b.v}</span><div class="da-bar-track"><div class="da-bar-fill" style="height:${h}%;--da-ink:${b.ink}"></div></div><span class="da-bar-lbl">${b.k}</span></div>`;
            }).join('');

            const pct = (v) => Math.round((v / Math.max(1, a.count)) * 100);
            const archHtml = [
                { icon: '🔥', name: 'Spice', v: a.arch.spice },
                { icon: '☠️', name: 'Poison', v: a.arch.poison },
                { icon: '💥', name: 'Poise', v: a.arch.poise },
                { icon: '🐾', name: 'Squad', v: a.arch.squad },
                { icon: '⚡', name: 'Tempo', v: a.arch.tempo }
            ].map(x => `<span class="da-arch-chip${x.v >= 3 ? ' is-hot' : ''}">${x.icon} ${x.name}: <b>${x.v}</b></span>`).join('');

            G.popShow('📊 Live Deck Analytics & Mana-Curve Advisor',
                `<section class="da-modal">` +
                `<div class="da-kpis">` +
                `<span><b>${a.count}</b> Total Cards</span>` +
                `<span><b>${a.avgCost}⚡</b> Avg Cost</span>` +
                `<span><b>${a.runed}</b> Socketed Runes</span>` +
                `<span><b>${a.upgraded}</b> Etched (+)</span>` +
                `</div>` +
                `<div class="da-split">` +
                `<div class="da-box"><h4>⚡ Mana Curve</h4><div class="da-bars">${bars}</div></div>` +
                `<div class="da-box"><h4>🎴 Card Type Balance</h4>` +
                `<div class="da-types">` +
                `<div><span>⚔️ Attack (${a.types.attack} · ${pct(a.types.attack)}%)</span><i style="width:${pct(a.types.attack)}%;background:#ff7a58"></i></div>` +
                `<div><span>🛡 Block (${a.types.block} · ${pct(a.types.block)}%)</span><i style="width:${pct(a.types.block)}%;background:#68dcff"></i></div>` +
                `<div><span>✨ Skill (${a.types.skill} · ${pct(a.types.skill)}%)</span><i style="width:${pct(a.types.skill)}%;background:#72f0b8"></i></div>` +
                `<div><span>🔮 Power (${a.types.power} · ${pct(a.types.power)}%)</span><i style="width:${pct(a.types.power)}%;background:#d29cff"></i></div>` +
                `</div>` +
                `<h4 style="margin-top:.55rem">🧭 Build Archetype Radar</h4><div class="da-arch-row">${archHtml}</div>` +
                `</div></div>` +
                `<div class="da-tips"><h4>💡 Smart Draft Coach</h4><ul>${a.tips.map(t => `<li>${t}</li>`).join('')}</ul>` +
                (typeof SynergyWeb !== 'undefined' ? `<div style="margin-top:.45rem;display:flex;justify-content:flex-end"><button type="button" class="da-arch-chip is-hot" style="cursor:pointer" onclick="SynergyWeb.openModal()">🕸️ Open Interactive Synergy Web →</button></div>` : '') +
                `</div>` +
                `</section>`, null, 'Close Analytics');
            SFX.play?.('click');
            return true;
        }
    };

    window.DeckAnalytics = DeckAnalytics;
})();
