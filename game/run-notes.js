// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXVII — ACT XVII)
// VETERAN STRATEGY NOTEBOOK & QUICK-INSERT RUN SCRATCHPAD
// Persisted cleanly inside Progression.read().runNotes (0 new keys!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RunNotes = {
        stats: { opens: 0, saves: 0 },

        read() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            return typeof d.runNotes === 'string' ? d.runNotes : '';
        },

        save(text) {
            if (typeof Progression === 'undefined') return false;
            const clean = String(text || '').slice(0, 2400);
            const cur = Progression.read();
            cur.runNotes = clean;
            Progression.write(cur);
            this.stats.saves++;
            const st = document.getElementById('rn-status');
            if (st) st.textContent = `💾 Saved (${clean.length}/2400 chars)`;
            return true;
        },

        insert(kind) {
            const ta = document.getElementById('rn-ta');
            let snippet = '';
            if (kind === 'seed') snippet = `🌱 Seed: ${(typeof S !== 'undefined' && S.runSeed) || 'SACRED-777'}`;
            else if (kind === 'pb') {
                const ms = Progression?.read?.().speedSplits?.pbTotalMs || 0;
                snippet = `⏱️ Speedrun PB: ${ms && typeof SpeedrunSplits !== 'undefined' ? SpeedrunSplits.fmt(ms) : 'Not set yet'}`;
            } else if (kind === 'boss') {
                snippet = `👑 Active Target: ${(typeof S !== 'undefined' && S.enemy?.name) || 'The Mega Cat / Emperor Clog'}`;
            } else if (kind === 'deck') {
                const cnt = typeof DeckAnalytics !== 'undefined' ? DeckAnalytics.allCards().length : 0;
                snippet = `🎴 Active Deck: ${cnt} cards · Weapon: ${(typeof S !== 'undefined' && S.weapon) || 'w_b1'}`;
            }
            const next = (this.read() ? this.read() + '\n' : '') + snippet;
            this.save(next);
            if (ta) ta.value = next;
            SFX.play?.('click');
            return next;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const val = this.read().replace(/</g, '&lt;');

            G.popShow('📝 Veteran Strategy Notebook & Run Scratchpad',
                `<section class="rn-modal">` +
                `<div class="rn-chips">` +
                `<button type="button" onclick="RunNotes.insert('seed')">+ 🌱 Current Seed</button>` +
                `<button type="button" onclick="RunNotes.insert('deck')">+ 🎴 Active Deck</button>` +
                `<button type="button" onclick="RunNotes.insert('boss')">+ 👑 Current Boss</button>` +
                `<button type="button" onclick="RunNotes.insert('pb')">+ ⏱️ Speedrun PB</button>` +
                `</div>` +
                `<textarea id="rn-ta" class="rn-ta" placeholder="Jot down favorite seeds, Boss Phase II timings, PQBP deck codes, or Pro Hard combo notes…" oninput="RunNotes.save(this.value)">${val}</textarea>` +
                `<div class="rn-foot"><span id="rn-status">Auto-saves cleanly inside your Veteran profile (portable via Save Vault!).</span>` +
                `<button type="button" class="rn-clr" onclick="RunNotes.save('');document.getElementById('rn-ta').value=''">🗑 Clear</button></div>` +
                `</section>`, null, 'Close Notes');
            SFX.play?.('click');
            return true;
        }
    };

    window.RunNotes = RunNotes;
})();
