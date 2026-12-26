// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLIII — ACT XXVI · S2)
// INTERACTIVE PRO HARD 3-CARD DRAFT PICK TRAINER (ZERO RUN RISK!)
// Deals Live 3-Card Packs With Bespoke SVG Props & Synergy IQ Feedback!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const DraftSimulator = {
        stats: { opens: 0, picks: 0, bestPicks: 0 },
        _pack: [],
        _lastMsg: 'Choose the highest-value Pro Hard card for your active deck (zero run risk)!',

        scoreOption(cid, state) {
            const c = (typeof CARDS !== 'undefined' && CARDS[cid]) ? CARDS[cid] : {};
            const type = String(c.type || 'attack').toLowerCase();
            const cost = Number.isFinite(c.cost) ? Number(c.cost) : 1;
            let pts = 68;
            let why = 'Solid situational filler';
            if (type === 'block') { pts += 18; why = 'High-value Pro Hard mitigation'; }
            if (cost === 0) { pts += 16; why = 'Free 0-cost tempo & Overdrive fuel'; }
            if (/poise_cleaver|porcelain_bastion|throne_breaker|venom_rupture|stance_waltz|zero_cost_spark|capsaicin_burst|toxic_miasma/.test(cid)) {
                pts += 22; why = 'Flagship S+ build-around powerhouse';
            }
            if (typeof DeckAnalytics !== 'undefined' && typeof DeckAnalytics.synergyFor === 'function' && state) {
                const syn = DeckAnalytics.synergyFor(cid, state);
                if (syn) { pts += 10; why = `${syn.label} for your live deck!`; }
            }
            return { cid, name: c.name || cid, type, cost, desc: c.desc || 'Tactical card.', pts, why };
        },

        dealPack(state) {
            const allIds = (typeof CARDS !== 'undefined') ? Object.keys(CARDS) : ['poise_cleaver', 'porcelain_bastion', 'basic_punch'];
            const pool = allIds.filter(id => id && CARDS[id] && !CARDS[id].partyOnly);
            const src = pool.length >= 3 ? pool : allIds;
            const copy = src.slice();
            const picks = [];
            for (let i = 0; i < 3 && copy.length; i++) {
                const idx = Math.floor(Math.random() * copy.length);
                picks.push(this.scoreOption(copy.splice(idx, 1)[0], state));
            }
            const bestPts = Math.max(...picks.map(p => p.pts));
            picks.forEach(p => { p.isBest = p.pts === bestPts; });
            this._pack = picks;
            return picks;
        },

        choose(idx, state) {
            const p = this._pack[Number(idx)];
            if (!p) return false;
            this.stats.picks++;
            if (p.isBest) {
                this.stats.bestPicks++;
                this._lastMsg = `✅ OPTIMAL PRO PICK! ${p.name} (${p.pts} pts) — ${p.why}`;
                try { Soundscape?.playSfx?.('parryRing'); } catch (_) {}
            } else {
                const best = this._pack.find(x => x.isBest) || p;
                this._lastMsg = `💡 Good try! ${best.name} (${best.pts} pts) edged out ${p.name} (${p.pts} pts) — ${best.why}`;
                try { Soundscape?.playSfx?.('cardPlay'); } catch (_) {}
            }
            this.dealPack(state || (typeof S !== 'undefined' ? S : {}));
            if (document.querySelector('#game-popover .ds3-shell')) this.openModal(state || (typeof S !== 'undefined' ? S : {}), false);
            return p.isBest;
        },

        openModal(state, forceDeal = true) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (forceDeal || !this._pack.length) this.dealPack(state || (typeof S !== 'undefined' ? S : {}));
            const iq = this.stats.picks ? Math.round((this.stats.bestPicks / this.stats.picks) * 100) : 100;
            const props = (typeof CardProps !== 'undefined' && CardProps.defs) ? CardProps.defs : {};

            const cards = this._pack.map((p, i) => {
                const svg = props[p.cid]?.svg || '';
                return `<button type="button" class="ds3-card" onclick="DraftSimulator.choose(${i}, S)">` +
                    `<div class="ds3-head"><strong>${esc(p.name)}</strong><span>${p.cost}⚡ · ${esc(p.type.toUpperCase())}</span></div>` +
                    `<div class="ds3-art">${svg}</div>` +
                    `<p>${esc(p.desc)}</p>` +
                    `<span class="ds3-cta">Draft This Card</span>` +
                    `</button>`;
            }).join('');

            const html = `<div class="ds3-shell">` +
                `<div class="ds3-bar"><span>Draft IQ: <b>${iq}%</b> (${this.stats.bestPicks}/${this.stats.picks} Optimal)</span><button type="button" class="ds3-skip" onclick="DraftSimulator.openModal(S, true)">🎲 Deal Fresh 3-Card Pack</button></div>` +
                `<div class="ds3-grid">${cards}</div>` +
                `<div class="ds3-msg">${esc(this._lastMsg)}</div>` +
                `</div>`;

            G.popShow('🎴 Pro Hard 3-Card Draft Pick Trainer (Live Synergy Coach)', html, null, 'Close Draft Trainer');
            return true;
        }
    };

    window.DraftSimulator = DraftSimulator;
})();
