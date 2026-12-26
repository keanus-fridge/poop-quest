// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLVIII — ACT XXVII · S2)
// 8-SUMMON PANTHEON & 4 TIER-9 RESONANCE POWER COMPARATOR
// Compare All 8 Summons & 4 Dual Resonances + Live FF9 Motif Audition!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SUMMONS = [
        { id: 'seraph',   icon: '✨', name: 'Sovereign Bidet Seraph',  tier: 'S+', role: 'AoE Cleanse + Radiance', note: '12-frame painted sheet · Heals squad, purges Stress & blasts Bosses!' },
        { id: 'behemoth', icon: '🌋', name: 'Obsidian Sewer Behemoth', tier: 'S+', role: 'Colossal Poise Breaker', note: 'Crushes Phase II/III armor & shatters 3+ Poise shields on impact.' },
        { id: 'kraken',   icon: '🐙', name: 'Drain Kraken',            tier: 'S',  role: 'Multi-Hit Undertow',     note: 'Multi-tentacle barrage strips Enemy Block & stacks Vulnerable.' },
        { id: 'valkyrie', icon: '🪽', name: 'Plunger Valkyrie',        tier: 'S',  role: 'Sky-Dive Crit Strike',   note: 'High-multiplier single-target burst built for Goldie & Mega Cat.' },
        { id: 'golem',    icon: '🪨', name: 'Iron Porcelain Golem',    tier: 'S',  role: 'Fortress Bastion Wall',  note: 'Grants massive Squad Block + Thorns to weather Phase II Fury.' },
        { id: 'phoenix',  icon: '🔥', name: 'Inferno Phoenix',         tier: 'A+', role: 'Scoville Burn Rebirth',  note: 'Ignites enemy with heavy Burn while restoring Hero & Ally vitality.' },
        { id: 'dragon',   icon: '🐉', name: 'Septic Wyrm Dragon',      tier: 'A+', role: 'Plague Breath Sweeper',  note: 'Blankets arena in Poison stacks bypassing Armored Bosses.' },
        { id: 'hex',      icon: '🔮', name: 'Porcelain Hex Oracle',    tier: 'A',  role: 'Debuff & Weak Weaver',   note: 'Applies Weak + Vulnerable simultaneously to flip lethal turns.' }
    ];

    const RESONANCES = [
        { id: 'celestial', pair: 'Seraph + Valkyrie',   icon: '🌟', name: 'Celestial Judgement', dmg: 'Tier-9 Radiant Burst + Full Squad Cleanse' },
        { id: 'abyssal',   pair: 'Kraken + Hex',        icon: '🌑', name: 'Abyssal Cataclysm',   dmg: 'Tier-9 Block-Strip + Triple Debuff Collapse' },
        { id: 'titanic',   pair: 'Golem + Behemoth',    icon: '🛡️', name: 'Titanic Citadel',     dmg: 'Tier-9 Poise Obliteration + Fortress Shield' },
        { id: 'imperial',  pair: 'Phoenix + Dragon',    icon: '🔥', name: 'Imperial Inferno',    dmg: 'Tier-9 Scoville Burn + Venom Apocalypse' }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const SummonTierlist = {
        SUMMONS,
        RESONANCES,
        stats: { opens: 0, motifs: 0 },
        _tab: 'summons',

        setTab(t) {
            this._tab = t || 'summons';
            this.openModal(this._tab);
        },

        playMotif(id) {
            this.stats.motifs++;
            try {
                if (typeof Jukebox !== 'undefined' && typeof Jukebox.playMotif === 'function') Jukebox.playMotif(id);
                else if (typeof Soundscape !== 'undefined' && typeof Soundscape.playSummonMotif === 'function') Soundscape.playSummonMotif(id);
            } catch (_) {}
            return true;
        },

        openModal(tab) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            if (tab) this._tab = tab;
            const isRes = this._tab === 'resonances';

            const body = isRes
                ? RESONANCES.map(r =>
                    `<article class="st8-card res"><div class="st8-head"><strong>${r.icon} ${esc(r.name)}</strong><span class="st8-tier t-Sp">TIER-9</span></div>` +
                    `<div class="st8-role">Pairing: ${esc(r.pair)}</div><p>${esc(r.dmg)}</p></article>`
                ).join('')
                : SUMMONS.map(s =>
                    `<article class="st8-card"><div class="st8-head"><strong>${s.icon} ${esc(s.name)}</strong><span class="st8-tier t-${s.tier.replace('+', 'p')}">${s.tier}</span></div>` +
                    `<div class="st8-role">${esc(s.role)}</div><p>${esc(s.note)}</p>` +
                    `<button type="button" class="st8-play" onclick="SummonTierlist.playMotif('${s.id}')">🎵 Audition FF9 Motif</button></article>`
                ).join('');

            const html = `<div class="st8-shell">` +
                `<div class="st8-bar">` +
                `<div class="st8-tabs">` +
                `<button type="button" class="st8-tab${!isRes ? ' on' : ''}" onclick="SummonTierlist.setTab('summons')">⚡ 8 Pantheon Summons</button>` +
                `<button type="button" class="st8-tab${isRes ? ' on' : ''}" onclick="SummonTierlist.setTab('resonances')">👑 4 Tier-9 Resonances</button>` +
                `</div>` +
                `<button type="button" class="st8-shrine" onclick="PantheonCodex?.openModal?.('summons')">🏛️ Open Pantheon Shrine</button>` +
                `</div>` +
                `<div class="st8-grid">${body}</div>` +
                `</div>`;

            G.popShow('⚡ 8-Summon Pantheon & 4 Tier-9 Resonance Comparator', html, null, 'Close Summon Tiers');
            return true;
        }
    };

    window.SummonTierlist = SummonTierlist;
})();
