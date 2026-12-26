// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XCVIII — ACT XII)
// FULL COMBAT CHRONICLE & LIVE EVENT FILTER ("BATTLE LOG+")
// Hooks cleanly into G.addLog (0 combat drift!) · Search, Filter & Export
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const BattleChronicle = {
        entries: [],
        _hooked: false,
        _cat: 'all',
        stats: { opens: 0, logged: 0 },

        classify(msg, cls) {
            const s = `${msg} ${cls}`.toLowerCase();
            if (/combo|stagger|overdrive|poise|oil|spark|venom|resonance/.test(s)) return 'combo';
            if (/block|parry|guard|aegis|intercept|blk/.test(s)) return 'block';
            if (/heal|hp|revive|cleanse|triage|stress/.test(s)) return 'heal';
            if (/phase|boss|enrage|mega|emperor|goldie/.test(s)) return 'boss';
            return 'dmg';
        },

        push(msg, cls = '') {
            if (!msg) return;
            const turn = typeof S !== 'undefined' ? (Number(S.turn) || 1) : 1;
            const cat = this.classify(msg, cls);
            this.entries.unshift({
                id: ++this.stats.logged,
                turn,
                cat,
                msg: String(msg),
                time: new Date().toTimeString().slice(0, 8)
            });
            if (this.entries.length > 200) this.entries.length = 200;
        },

        clear() {
            this.entries = [];
            if (document.querySelector('#game-popover .bc-modal')) this.openModal('all');
        },

        installHook() {
            if (this._hooked || typeof G === 'undefined' || typeof G.addLog !== 'function') return;
            this._hooked = true;
            const orig = G.addLog.bind(G);
            G.addLog = (msg, cls = '') => {
                try { this.push(msg, cls); } catch (_) {}
                return orig(msg, cls);
            };
        },

        filter(cat = 'all', q = '') {
            const needle = String(q || '').trim().toLowerCase();
            return this.entries.filter(e => (cat === 'all' || e.cat === cat) && (!needle || e.msg.toLowerCase().includes(needle)));
        },

        renderRows(cat = 'all', q = '') {
            const list = this.filter(cat, q).slice(0, 80);
            if (!list.length) return `<p class="bc-empty">No matching combat events logged yet.</p>`;
            return list.map(e =>
                `<div class="bc-row is-${e.cat}"><span class="bc-t">T${e.turn} · ${e.time}</span><span class="bc-m">${e.msg}</span></div>`
            ).join('');
        },

        syncSearch(val) {
            const box = document.querySelector('#game-popover .bc-list');
            if (box) box.innerHTML = this.renderRows(this._cat, val);
        },

        setCat(cat) {
            this._cat = cat;
            this.openModal(cat);
        },

        exportText() {
            const txt = [...this.entries].reverse().map(e => `[T${e.turn} ${e.time}] (${e.cat.toUpperCase()}) ${e.msg}`).join('\n');
            try { navigator.clipboard?.writeText?.(txt); } catch (_) {}
            const el = document.getElementById('bc-status');
            if (el) el.textContent = `📋 Copied ${this.entries.length} battle log lines!`;
            SFX.play?.('click');
            return txt;
        },

        openModal(cat = this._cat || 'all') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.installHook();
            this._cat = cat;
            this.stats.opens++;
            const tabs = [
                { id: 'all',   lbl: `All (${this.entries.length})` },
                { id: 'dmg',   lbl: '⚔️ Combat' },
                { id: 'block', lbl: '🛡 Block/Parry' },
                { id: 'combo', lbl: '🔥 Combos' },
                { id: 'heal',  lbl: '💚 Heal/Buff' },
                { id: 'boss',  lbl: '👑 Boss' }
            ].map(t => `<button type="button" class="bc-tab${cat === t.id ? ' is-on' : ''}" onclick="BattleChronicle.setCat('${t.id}')">${t.lbl}</button>`).join('');

            G.popShow('📜 Full Combat Chronicle & Event Filter (Battle Log+)',
                `<section class="bc-modal">` +
                `<div class="bc-top"><input type="search" class="bc-search" placeholder="Search combat log (e.g. Parry, Stagger, Poison, Boss)…" oninput="BattleChronicle.syncSearch(this.value)"/>` +
                `<button type="button" class="bc-exp" onclick="BattleChronicle.exportText()">📋 Copy Transcript</button></div>` +
                `<div class="bc-tabs">${tabs}</div>` +
                `<div class="bc-list">${this.renderRows(cat, '')}</div>` +
                `<div id="bc-status" class="bc-status">Stores up to 200 live timestamped combat events per session.</div>` +
                `</section>`, null, 'Close Log');
            SFX.play?.('click');
            return true;
        }
    };

    window.BattleChronicle = BattleChronicle;
    window.addEventListener('load', () => BattleChronicle.installHook(), { once: true });
})();
