// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXVIII — ACT X)
// GRAND PANTHEON & OVERDRIVE SHRINE (8 SUMMONS · 4 TIER-9 · 6 ULTIMATES)
// Audition FF9 Summon Leitmotifs & Arm Hero Ultimates Directly!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SUMMONS = [
        { id: 'hex',      icon: '🔮', name: 'Sir Hex',                 role: 'Arcane Breaker',    ink: '#c884ff', desc: 'Hex barrage + debuff disruption across guarded enemies.' },
        { id: 'dragon',   icon: '🐉', name: 'Porcelain Dragon',        role: 'Pyro Overlord',     ink: '#ff7842', desc: 'Scorching multi-hit dragon flame scaling with aggression.' },
        { id: 'phoenix',  icon: '🔥', name: 'Cinder Phoenix',          role: 'Squad Revival',     ink: '#ffad48', desc: 'Rebirth flame restoring HP & stabilizing collapsing runs.' },
        { id: 'kraken',   icon: '🐙', name: 'Drain Kraken',            role: 'Block Shatterer',   ink: '#4ad8ff', desc: '22 DMG, shatters ALL Enemy Block & inflicts +2 Vulnerable.' },
        { id: 'golem',    icon: '🪨', name: 'Iron Porcelain Golem',    role: 'Anchored Citadel',  ink: '#7ee6ff', desc: '+16 Anchored Block & heals Hero + ALL living Allies +3 HP.' },
        { id: 'valkyrie', icon: '🪽', name: 'Plunger Valkyrie',        role: 'Storm Reviver',     ink: '#ffe066', desc: '4-hit storm spear (28–40 DMG), strips 8 Blk & revives KO Ally!' },
        { id: 'seraph',   icon: '✨', name: 'Sovereign Bidet Seraph',  role: 'Divine Cleanse',    ink: '#fff2a8', desc: 'Cleanse ALL debuffs, −4 Stress, +12 Blk, +1⚡ & +2 STR!' },
        { id: 'behemoth', icon: '🌋', name: 'Obsidian Sewer Behemoth', role: 'Volcanic Cleaver',  ink: '#ff5858', desc: '2-hit volcanic cleave (30–46 DMG!), +3 Psn, +2 Weak & Oil+Spark!' }
    ];

    const ULTIMATES = [
        { id: 'paw_slam',         icon: '🐾', name: 'Sacred Paw-Slam',            ink: '#ffe066', desc: 'Classic Veteran baseline Overdrive strike scaling with STR.' },
        { id: 'veteran_overkill', icon: '⚔️', name: 'Veteran Overkill',           ink: '#ff8a52', desc: '26 true damage + 6 Block + 1 Vulnerable execution slam.' },
        { id: 'flushstorm',       icon: '🌪️', name: 'Abyssal Flushstorm',         ink: '#7dff68', desc: '5-hit storm barrage (30+ DMG), +3 Poison & +2 Weak!' },
        { id: 'thronefall',       icon: '☄️', name: 'Cataclysmic Thronefall',     ink: '#ff5266', desc: '38+ meteor plunger slam, shatters ALL Block, +10 Blk & −3 Stress!' },
        { id: 'void_requiem',     icon: '🌌', name: 'Void Siphon Requiem',        ink: '#c898ff', desc: '24+2×INT astral drain, strips 10 Blk, Squad +5 HP & +1⚡!' },
        { id: 'solar_supernova',  icon: '☀️', name: 'Solar Porcelain Supernova',  ink: '#ffd066', desc: '3-hit meteor trinity (45+ DMG!), shatters Block & +12 Anchored Blk!' }
    ];

    const PantheonCodex = {
        SUMMONS,
        ULTIMATES,
        _tab: 'summons',
        stats: { opens: 0, armed: 0 },

        setTab(tab) {
            this._tab = tab;
            this.openModal(tab);
        },

        armUltimate(id) {
            if (!ULTIMATES.some(u => u.id === id) || typeof Progression === 'undefined') return false;
            const cur = Progression.read();
            if (cur.limitStyle !== id) {
                if (id === 'paw_slam') {
                    cur.limitStyle = 'paw_slam';
                    Progression.write(cur);
                } else {
                    Progression.toggleLimitStyle?.(id);
                    if (Progression.read().limitStyle !== id) {
                        const next = Progression.read();
                        next.limitStyle = id;
                        Progression.write(next);
                    }
                }
            }
            this.stats.armed++;
            if (typeof G !== 'undefined') G.updateFightUI?.();
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .pcx-modal')) this.openModal('ultimates');
            return true;
        },

        audition(id) {
            Soundscape?.playSummonMotif?.(id);
            SFX.play?.('click');
        },

        openModal(tab = this._tab || 'summons') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this._tab = tab;
            this.stats.opens++;
            const curUlt = typeof Progression !== 'undefined' ? (Progression.read().limitStyle || 'paw_slam') : 'paw_slam';
            const resonances = typeof PantheonResonance !== 'undefined' ? PantheonResonance.RESONANCES : [];

            const tabs = [
                { id: 'summons',    lbl: `🐉 8 Pantheon Summons` },
                { id: 'resonances', lbl: `✨ 4 Tier-9 Resonances` },
                { id: 'ultimates',  lbl: `☄️ 6 Hero Ultimates` }
            ].map(t => `<button type="button" class="pcx-tab${tab === t.id ? ' is-on' : ''}" onclick="PantheonCodex.setTab('${t.id}')">${t.lbl}</button>`).join('');

            let body = '';
            if (tab === 'summons') {
                body = `<div class="pcx-grid">` + SUMMONS.map(s =>
                    `<article class="pcx-card" style="--pcx-ink:${s.ink}">` +
                    `<div class="pcx-chead"><strong>${s.icon} ${s.name}</strong><span>${s.role}</span></div>` +
                    `<p>${s.desc}</p>` +
                    `<button type="button" class="pcx-btn" onclick="PantheonCodex.audition('${s.id}')">🔊 Audition FF9 Motif</button>` +
                    `</article>`
                ).join('') + `</div>`;
            } else if (tab === 'resonances') {
                body = `<div class="pcx-grid is-2col">` + resonances.map(r =>
                    `<article class="pcx-card" style="--pcx-ink:${r.ink}">` +
                    `<div class="pcx-chead"><strong>${r.icon} ${r.name}</strong><span>TIER-9 DUAL</span></div>` +
                    `<small class="pcx-pair">Pairing: ${r.pairLabel}</small>` +
                    `<p>${r.desc}</p></article>`
                ).join('') + `</div>`;
            } else {
                body = `<div class="pcx-grid">` + ULTIMATES.map(u => {
                    const isArmed = curUlt === u.id;
                    return `<article class="pcx-card${isArmed ? ' is-armed' : ''}" style="--pcx-ink:${u.ink}">` +
                        `<div class="pcx-chead"><strong>${u.icon} ${u.name}</strong><span>${isArmed ? '✓ ARMED' : 'OVERDRIVE'}</span></div>` +
                        `<p>${u.desc}</p>` +
                        `<button type="button" class="pcx-btn${isArmed ? ' is-on' : ''}" onclick="PantheonCodex.armUltimate('${u.id}')">${isArmed ? '⚡ Equipped Ultimate' : '⚡ Arm This Ultimate'}</button>` +
                        `</article>`;
                }).join('') + `</div>`;
            }

            G.popShow('⚡ Grand Pantheon & Overdrive Shrine',
                `<section class="pcx-modal"><div class="pcx-tabs">${tabs}</div>${body}</section>`,
                null, 'Close Shrine');
            SFX.play?.('click');
            return true;
        }
    };

    window.PantheonCodex = PantheonCodex;
})();
