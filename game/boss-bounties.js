// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXII — ACT XXI · S2)
// 12 ROYAL BOSS EXECUTION CONTRACTS & CHALLENGE BOUNTIES
// Pin Up to 3 Active Contracts, Earn +Veteran XP & +ATP on Completion!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const CONTRACTS = [
        { id: 'goldie_flawless',   boss: 'Goldie the Unflushable', tier: 'ROYAL',  xp: 120, atp: 60, name: 'Untouched Koi Duelist',   desc: 'Defeat Goldie Phase II without losing a single point of Hero HP.' },
        { id: 'clog_poise2',       boss: 'Emperor Clog',           tier: 'MYTHIC', xp: 200, atp: 90, name: 'Double Crown Shatter',     desc: 'Break Emperor Clog’s 6-shield Poise Gauge twice in one battle.' },
        { id: 'megacat_venom',     boss: 'The Mega Cat',           tier: 'ROYAL',  xp: 140, atp: 70, name: 'Venomous Coup d’État',     desc: 'Land the lethal blow on Mega Cat Phase II using Poison or Venom Rupture.' },
        { id: 'ninja_sub3',        boss: 'Cat Ninja',              tier: 'PRO',    xp: 95,  atp: 45, name: 'Three-Turn Shogun Blitz',  desc: 'Execute Cat Ninja Phase II in 3 turns or fewer.' },
        { id: 'hush_parry',        boss: 'The Hush',               tier: 'ROYAL',  xp: 130, atp: 65, name: 'Silent Fortress Parry',    desc: 'Trigger 3 Perfect Parries during The Hush’s Abyssal Curtain.' },
        { id: 'zero_heals',        boss: 'Any Throne Boss',        tier: 'PRO',    xp: 110, atp: 55, name: 'Iron Stomach Oath',        desc: 'Clear a Floor Boss with 0 Healing items and 0 Healing cards played.' },
        { id: 'ally_finisher',     boss: 'Any Two-Phase Boss',     tier: 'PRO',    xp: 100, atp: 50, name: 'Dual-Ally Coup de Grâce',  desc: 'Win a Two-Phase Boss battle via a Dual-Ally Assist Chain.' },
        { id: 'paladin_pierce',    boss: 'Porcelain Paladin',      tier: 'PRO',    xp: 90,  atp: 45, name: 'Kintsugi Breaker',         desc: 'Shatter Porcelain Paladin’s Holy Seat Bulwark with Piercing or Poise Cleaver.' },
        { id: 'quack_combo',       boss: 'Admiral Quack',          tier: 'PRO',    xp: 95,  atp: 45, name: 'Overdrive Broadside',      desc: 'Reach 1.50× OVERDRIVE Momentum while fighting Admiral Quack Mk II.' },
        { id: 'suds_deluge',       boss: 'Suds Colossus',          tier: 'PRO',    xp: 105, atp: 50, name: 'Boiling Tide Survivor',    desc: 'Defeat Suds Colossus while entering Deluge Surge (Bristol 7) at least once.' },
        { id: 'mousse_no_ko',      boss: 'Madame Mousse',          tier: 'ROYAL',  xp: 125, atp: 60, name: 'Zero-Casualty Vanguard',   desc: 'Defeat Madame Mousse Phase II with both Companions above 50% HP.' },
        { id: 'asc5_sovereign',    boss: 'Emperor Clog',           tier: 'MYTHIC', xp: 250, atp: 120, name: 'Ascended Sovereign Seal', desc: 'Conquer Floor IV Abyssal Catacombs at Ascension V or higher.' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const BossBounties = {
        CONTRACTS,
        stats: { opens: 0, accepted: 0, claimed: 0 },
        _filter: 'all',

        completedSet() {
            const d = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? Progression.read() : {};
            return new Set(Array.isArray(d.bossContracts) ? d.bossContracts : []);
        },

        activeIds(state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            if (!Array.isArray(st._bossContracts)) st._bossContracts = [];
            return st._bossContracts;
        },

        toggleAccept(id, state) {
            const st = state || (typeof S !== 'undefined' ? S : {});
            const act = this.activeIds(st);
            const idx = act.indexOf(id);
            if (idx >= 0) {
                act.splice(idx, 1);
            } else {
                if (act.length >= 3) act.shift();
                act.push(id);
                this.stats.accepted++;
            }
            if (document.querySelector('#game-popover .bb12-shell')) this.openModal(this._filter, st);
            return act.includes(id);
        },

        claim(id, state) {
            const c = CONTRACTS.find(x => x.id === id);
            if (!c) return false;
            const done = this.completedSet();
            if (done.has(id)) return false;
            done.add(id);
            if (typeof Progression !== 'undefined' && typeof Progression.read === 'function' && typeof Progression.write === 'function') {
                const d = Progression.read();
                d.bossContracts = [...done];
                d.xp = (Number(d.xp) || 0) + c.xp;
                Progression.write(d);
            }
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (st) {
                st.atp = (Number(st.atp) || 0) + c.atp;
                const act = this.activeIds(st);
                const i = act.indexOf(id);
                if (i >= 0) act.splice(i, 1);
            }
            this.stats.claimed++;
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('BOSS CONTRACT SEALED!', `${c.name}: +${c.xp} XP & +${c.atp} ATP!`, '📜', '#ffd25a');
            }
            if (document.querySelector('#game-popover .bb12-shell')) this.openModal(this._filter, st || {});
            return true;
        },

        setFilter(f) {
            this._filter = f || 'all';
            this.openModal(this._filter, typeof S !== 'undefined' ? S : {});
        },

        openModal(filter, state) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (filter) this._filter = filter;
            const st = state || (typeof S !== 'undefined' ? S : {});
            const done = this.completedSet();
            const act = new Set(this.activeIds(st));

            const shown = CONTRACTS.filter(c => {
                if (this._filter === 'all') return true;
                if (this._filter === 'active') return act.has(c.id);
                if (this._filter === 'done') return done.has(c.id);
                return c.tier === this._filter;
            });

            const tabs = [
                ['all', `All (${CONTRACTS.length})`],
                ['active', `Pinned (${act.size}/3)`],
                ['done', `Sealed (${done.size})`],
                ['MYTHIC', `Mythic (${CONTRACTS.filter(c => c.tier === 'MYTHIC').length})`],
                ['ROYAL', `Royal (${CONTRACTS.filter(c => c.tier === 'ROYAL').length})`]
            ];
            const pills = tabs.map(([k, lbl]) =>
                `<button type="button" class="bb12-pill${this._filter === k ? ' on' : ''}" onclick="BossBounties.setFilter('${k}')">${lbl}</button>`
            ).join('');

            const cards = shown.map(c => {
                const isDone = done.has(c.id);
                const isAct = act.has(c.id);
                return `<article class="bb12-card${isDone ? ' is-done' : ''}${isAct ? ' is-act' : ''}">` +
                    `<div class="bb12-head"><strong>${esc(c.name)}</strong><span class="bb12-tier t-${c.tier.toLowerCase()}">${c.tier}</span></div>` +
                    `<div class="bb12-boss">🎯 ${esc(c.boss)} · <b>+${c.xp} XP</b> · <b>+${c.atp} ATP</b></div>` +
                    `<p>${esc(c.desc)}</p>` +
                    `<div class="bb12-foot">` +
                    (isDone
                        ? `<span class="bb12-sealed">✓ CONTRACT SEALED</span>`
                        : `<button type="button" class="bb12-btn" onclick="BossBounties.toggleAccept('${c.id}')">${isAct ? '📌 Unpin' : '📌 Pin Contract'}</button>` +
                          `<button type="button" class="bb12-btn claim" onclick="BossBounties.claim('${c.id}')">🏆 Claim Bounty</button>`) +
                    `</div></article>`;
            }).join('');

            const html = `<div class="bb12-shell">` +
                `<div class="bb12-bar"><div class="bb12-pills">${pills}</div><span class="bb12-prog">Sealed: <b>${done.size}/${CONTRACTS.length}</b> · Active Slots: <b>${act.size}/3</b></span></div>` +
                `<div class="bb12-grid">${cards || '<p class="bb12-empty">No contracts match this filter yet.</p>'}</div>` +
                `</div>`;

            G.popShow('📜 12 Royal Boss Execution Contracts (Season II Bounties)', html, null, 'Close Contracts');
            return true;
        }
    };

    window.BossBounties = BossBounties;
})();
