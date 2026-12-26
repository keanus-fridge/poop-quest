// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXXVI — ACT XXII · S2)
// 24-FOE ENEMY INTENT & THREAT TELEGRAPH ENCYCLOPEDIA
// Exact Multi-Hit Damage, Guard-Strips, Debuffs & Pro Hard Counterplay!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const EnemyIntentAtlas = {
        stats: { opens: 0 },
        _filter: 'all',

        entries() {
            const p2Moves = (typeof BossPhases !== 'undefined' && BossPhases.PHASE2_MOVESETS) ? BossPhases.PHASE2_MOVESETS : {};
            const roster = (typeof BossTheater !== 'undefined' && typeof BossTheater.roster === 'function') ? BossTheater.roster() : [];
            const baseEnemies = (typeof ENEMIES !== 'undefined' && Array.isArray(ENEMIES)) ? ENEMIES : [];

            const seen = new Set();
            const list = [];

            const addFoe = (name, hp, isBoss, movesArr, tier) => {
                if (!name || seen.has(name)) return;
                seen.add(name);
                const extraP2 = Array.isArray(p2Moves[name]) ? p2Moves[name] : [];
                const moves = [
                    ...(Array.isArray(movesArr) ? movesArr : []),
                    ...extraP2
                ];
                const labels = moves.map(m => m.lbl || `${m.name || 'Strike'} (${m.val || 10}${m.hits > 1 ? ` × ${m.hits}` : ''})`).slice(0, 3);
                const text = labels.join(' ').toLowerCase();
                const isMulti = /×\s*[234]|multi|barrage|salvo|flurry/.test(text) || moves.some(m => (m.hits || 1) >= 2);
                const isStrip = /strip|shatter|undertow|pierce|armor/.test(text);
                const tip = isStrip
                    ? 'Bring extra Block buffer — Guard-Strip removes armor before damage lands!'
                    : isMulti
                        ? 'Strength buffs multiply every hit! Break Poise or apply Weak before Multi-Hit turns.'
                        : isBoss
                            ? 'Hold a Poise-Breaker & Guard card right before the 50% Phase II shift.'
                            : 'Play Setup → Finisher combos to end the fight before Stress climbs.';
                list.push({
                    name,
                    hp: Number(hp) || 60,
                    isBoss: !!isBoss,
                    tier: tier || (isBoss ? 'TWO-PHASE BOSS' : 'CORRIDOR FOE'),
                    isMulti,
                    isStrip,
                    moves: labels.length ? labels : ['Heavy Pipe Assault — 12 dmg', 'Porcelain Guard — +10 Block'],
                    tip
                });
            };

            roster.forEach(b => addFoe(b.name, b.hp, true, b.moves || [], b.phases >= 3 ? '3-PHASE SUPERBOSS' : (b.isBoss ? 'THRONE BOSS' : 'TWO-PHASE ELITE')));
            baseEnemies.forEach(e => addFoe(e.name, e.maxHp || e.hp, !!(e.isBoss || e.isElite), e.moves || [], e.isElite ? 'ELITE' : 'DUNGEON FOE'));
            return list;
        },

        setFilter(f) {
            this._filter = f || 'all';
            this.openModal(this._filter);
        },

        openModal(filter) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (filter) this._filter = filter;
            const all = this.entries();
            const shown = all.filter(f => {
                if (this._filter === 'multi') return f.isMulti;
                if (this._filter === 'strip') return f.isStrip;
                if (this._filter === 'boss') return f.isBoss;
                return true;
            });

            const tabs = [
                ['all', `All Foes (${all.length})`],
                ['boss', `Phase II/III Bosses (${all.filter(f => f.isBoss).length})`],
                ['multi', `Multi-Hit Threats (${all.filter(f => f.isMulti).length})`],
                ['strip', `Block Strippers (${all.filter(f => f.isStrip).length})`]
            ];
            const pills = tabs.map(([k, lbl]) =>
                `<button type="button" class="eia-pill${this._filter === k ? ' on' : ''}" onclick="EnemyIntentAtlas.setFilter('${k}')">${lbl}</button>`
            ).join('');

            const cards = shown.map(f => {
                const tags = [
                    f.isMulti ? '<span class="eia-tag red">MULTI-HIT</span>' : '',
                    f.isStrip ? '<span class="eia-tag purp">STRIP</span>' : '',
                    f.isBoss ? '<span class="eia-tag gold">BOSS</span>' : ''
                ].filter(Boolean).join('');
                const mvHtml = f.moves.map(m => `<li>${esc(m)}</li>`).join('');
                return `<article class="eia-card">` +
                    `<div class="eia-head"><strong>${esc(f.name)}</strong><span>${f.hp} HP</span></div>` +
                    `<div class="eia-sub"><span>${esc(f.tier)}</span><div class="eia-tags">${tags}</div></div>` +
                    `<ul class="eia-moves">${mvHtml}</ul>` +
                    `<p class="eia-tip">💡 ${esc(f.tip)}</p>` +
                    `</article>`;
            }).join('');

            const html = `<div class="eia-shell">` +
                `<div class="eia-pills">${pills}</div>` +
                `<div class="eia-grid">${cards}</div>` +
                `</div>`;

            G.popShow(`🎯 Enemy Intent & Threat Telegraph Encyclopedia (${all.length} Foes)`, html, null, 'Close Intent Atlas');
            return true;
        }
    };

    window.EnemyIntentAtlas = EnemyIntentAtlas;
})();
