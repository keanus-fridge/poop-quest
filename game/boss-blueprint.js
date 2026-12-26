// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXVIII — ACT XX)
// PRO HARD BOSS MATCHUP & COUNTER-DECK RECOMMENDER (99TH GIGA-WAVE!)
// Grades Your Live Deck Against Any of the 16 Bosses + Top 5 Counters!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function deckCids(state) {
        const st = state || (typeof S !== 'undefined' ? S : {});
        const pool = [
            ...(Array.isArray(st.deck) ? st.deck : []),
            ...(Array.isArray(st.hand) ? st.hand : []),
            ...(Array.isArray(st.discard) ? st.discard : [])
        ];
        return pool.map(c => typeof c === 'string' ? c : (c?.cid || c?.cardId || c?.id || '')).filter(Boolean);
    }

    const BossBlueprint = {
        stats: { opens: 0, analyses: 0 },
        _bossIdx: 15, // Default: Floor IV 3-Phase Superboss Emperor Clog!

        roster() {
            return (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function')
                ? BossTheater.roster() : [];
        },

        analyze(idx, state) {
            const list = this.roster();
            const b = list[Number(idx)] || list[list.length - 1] || { name: 'Emperor Clog', hp: 310, phases: 3, atk: 24, isBoss: true };
            this.stats.analyses++;
            const poise = (typeof BreakGauge !== 'undefined' && typeof BreakGauge.profileFor === 'function')
                ? BreakGauge.profileFor({ name: b.name, isBoss: !!b.isBoss })
                : { max: b.phases >= 3 ? 6 : 4, weak: ['SPICE', 'HEAVY'] };
            const weak = Array.isArray(poise?.weak) && poise.weak.length ? poise.weak : ['SPICE', 'HEAVY'];

            const owned = new Set(deckCids(state));
            const cards = (typeof CARDS !== 'undefined') ? CARDS : {};
            let blockCount = 0;
            let weakHits = 0;
            owned.forEach(cid => {
                const c = cards[cid];
                if (!c) return;
                if (c.type === 'block') blockCount++;
                const txt = `${cid} ${c.name || ''} ${c.desc || ''}`.toLowerCase();
                if ((weak.includes('SPICE') && /spice|hot|capsaicin|pyro|chili/.test(txt)) ||
                    (weak.includes('POISON') && /poison|venom|toxic|miasma/.test(txt)) ||
                    (weak.includes('HEAVY') && Number(c.cost) >= 2) ||
                    (weak.includes('COMBO') && /combo|stance|momentum|tag_team|throne/.test(txt)) ||
                    (weak.includes('PIERCE') && /pierce|cleaver|shatter|precision/.test(txt))) {
                    weakHits++;
                }
            });

            // Build top 5 tailored counter-card recommendations
            const recPool = [
                { cid: 'poise_cleaver', why: 'Shatters Boss Poise shields fast' },
                { cid: 'porcelain_bastion', why: 'Absorbs Phase II multi-hit fury' },
                { cid: 'throne_breaker', why: 'Massive 2-cost Phase Break execution' },
                { cid: 'venom_rupture', why: 'Detonates stacks right through Block' },
                { cid: 'capsaicin_burst', why: 'High-burn SPICE weakness opener' },
                { cid: 'stance_waltz', why: 'Free tempo + Bristol Stance control' },
                { cid: 'zero_cost_spark', why: '0-cost Combo & Momentum accelerator' }
            ];
            const recs = recPool.slice(0, 5).map(r => ({
                cid: r.cid,
                name: cards[r.cid]?.name || r.cid.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()),
                cost: cards[r.cid]?.cost ?? 1,
                why: r.why,
                inDeck: owned.has(r.cid)
            }));

            const score = Math.min(100, 48 + weakHits * 10 + blockCount * 9 + recs.filter(r => r.inDeck).length * 6);
            const grade = score >= 90 ? 'S+' : score >= 80 ? 'S' : score >= 68 ? 'A' : score >= 56 ? 'B' : 'C';
            const recFormation = b.hp >= 180 ? '🛡 Porcelain Phalanx (Turn 1) → ⚔️ Vanguard Blitz (Stagger)' : '⚔️ Vanguard Blitz Rush';
            const recDuo = b.phases >= 3 ? 'Tank + Bramble (Fortress Sustain)' : 'Solara + Nyx (Burst & Venom)';

            return { idx: Number(idx), boss: b, poiseMax: poise?.max || 4, weak, blockCount, weakHits, score, grade, recs, recFormation, recDuo };
        },

        select(idx) {
            this._bossIdx = Number(idx);
            this.openModal(this._bossIdx, typeof S !== 'undefined' ? S : {});
        },

        openModal(idx, state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (idx !== undefined && idx !== null) this._bossIdx = Number(idx);
            const list = this.roster();
            const rep = this.analyze(this._bossIdx, state);

            const opts = list.map((b, i) =>
                `<option value="${i}"${i === this._bossIdx ? ' selected' : ''}>${esc(b.name)} (${b.hp} HP · ${b.phases}P)</option>`
            ).join('');

            const recHtml = rep.recs.map(r =>
                `<div class="bbl-rec${r.inDeck ? ' on' : ''}">` +
                `<div><strong>${esc(r.name)}</strong><small>${esc(r.why)}</small></div>` +
                `<span class="bbl-tag">${r.inDeck ? '✓ IN DECK' : `★ DRAFT (${r.cost}⚡)`}</span></div>`
            ).join('');

            const html = `<div class="bbl-shell">` +
                `<div class="bbl-top">` +
                `<label>Target Boss: <select onchange="BossBlueprint.select(this.value)">${opts}</select></label>` +
                `<button type="button" class="bbl-spar" onclick="BossTheater?.sparBoss?.(${this._bossIdx})">⚔️ Spar ${esc(rep.boss.name)} (0 Risk)</button>` +
                `</div>` +
                `<div class="bbl-hero">` +
                `<div class="bbl-grade g-${rep.grade.replace('+', 'p')}"><span>${rep.grade}</span><small>MATCHUP SCORE ${rep.score}%</small></div>` +
                `<div class="bbl-kpis">` +
                `<div><strong>${rep.boss.hp} HP · ${rep.boss.phases}P</strong><span>Target Profile</span></div>` +
                `<div><strong>🛡️ ${rep.poiseMax} · ${esc(rep.weak.join('/'))}</strong><span>Poise & Weaknesses</span></div>` +
                `<div><strong>${rep.weakHits} Counters</strong><span>In Your Active Deck</span></div>` +
                `<div><strong>${rep.blockCount} Block Cards</strong><span>Phase II Mitigation</span></div>` +
                `</div></div>` +
                `<div class="bbl-cols">` +
                `<section class="bbl-box"><h4>🎯 Top 5 Counter-Cards vs ${esc(rep.boss.name)}</h4><div class="bbl-recs">${recHtml}</div></section>` +
                `<section class="bbl-box"><h4>🧠 Pro Hard Tactical Gameplan</h4>` +
                `<div class="bbl-plan">` +
                `<div><span>Recommended Squad Duo</span><strong>${esc(rep.recDuo)}</strong></div>` +
                `<div><span>Formation Cadence</span><strong>${esc(rep.recFormation)}</strong></div>` +
                `<div><span>Phase Shift Rule</span><strong>Hold a Poise-Breaker & Guard card right before ${rep.boss.phases >= 3 ? '66% & 33%' : '50%'} HP so Phase II Fury hits a walled squad!</strong></div>` +
                `</div></section></div></div>`;

            G.popShow('🎯 Pro Hard Boss Matchup & Counter-Deck Recommender', html, null, 'Close Boss Blueprint');
            return true;
        }
    };

    window.BossBlueprint = BossBlueprint;
})();
