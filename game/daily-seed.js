// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXII)
// DETERMINISTIC DAILY & CUSTOM SEEDED RUN ENGINE (MULBERRY32 PRNG)
// Zero overhead when off; seeds card drafts, Rift choices & deck shuffles!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function hashSeed(str) {
        let h = 2166136261 >>> 0;
        const s = String(str || '');
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 16777619) >>> 0;
        }
        return h || 0x9e3779b9;
    }

    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a = (a + 0x6d2b79f5) >>> 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function sanitize(raw) {
        return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
    }

    const SeededRun = {
        today() {
            const d = new Date();
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}-${m}-${day}`;
        },

        sanitize,

        active(state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            return !!(st && !st._spin && typeof st.runSeed === 'string' && st.runSeed.length > 0);
        },

        current(state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            return this.active(st) ? st.runSeed : '';
        },

        set(raw, state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!st) return '';
            const clean = sanitize(raw);
            st.runSeed = clean;
            st._seedStreams = {};
            if (typeof TacticsHUD !== 'undefined') {
                TacticsHUD.syncHousePrep?.();
                TacticsHUD.syncMap?.();
            }
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return clean;
        },

        toggleDaily(state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!st) return '';
            const t = this.today();
            return this.set(st.runSeed === t ? '' : t, st);
        },

        // Deterministic [0, 1) float per named stream ('draft', 'rift', 'shuffle', etc.); falls back to Math.random when unseeded
        random(stream = 'main', state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!this.active(st)) return Math.random();
            st._seedStreams = st._seedStreams || {};
            if (typeof st._seedStreams[stream] !== 'function') {
                st._seedStreams[stream] = mulberry32(hashSeed(`${st.runSeed}::${stream}`));
            }
            return st._seedStreams[stream]();
        },

        // Reset all stream cursors cleanly (useful for deterministic replay verification)
        resetStreams(state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (st) st._seedStreams = {};
        },

        openModal() {
            const cur = this.current();
            const today = this.today();
            const html = `<section class="va-seed-modal">` +
                `<p class="va-seed-copy">Lock a <b>Daily Seed</b> or enter any custom code (letters, numbers, hyphens) to get identical card drafts, Porcelain Rift dilemmas, and deck shuffles—perfect for comparing <b>S+</b> runs and Build Cards!</p>` +
                `<div class="va-seed-row">` +
                `<input id="va-seed-input" type="text" maxlength="24" placeholder="e.g. ${today} or FLUSH-777" value="${cur}" autocomplete="off" />` +
                `<button type="button" class="btn-gold" onclick="SeededRun.applyInput()">Apply Seed</button>` +
                `</div>` +
                `<div class="va-seed-presets">` +
                `<button type="button" class="va-tab" onclick="SeededRun.applyPreset('${today}')">📅 Today’s Daily (${today})</button>` +
                `<button type="button" class="va-tab" onclick="SeededRun.applyPreset('FLUSH-777')">🚽 FLUSH-777</button>` +
                `<button type="button" class="va-tab" onclick="SeededRun.applyPreset('')">🎲 Random (Off)</button>` +
                `</div>` +
                `</section>`;
            if (typeof G !== 'undefined' && typeof G.popShow === 'function') {
                G.popShow('🎲 Daily & Custom Run Seed', html, null, 'Done');
                setTimeout(() => document.getElementById('va-seed-input')?.focus(), 40);
            }
            return true;
        },

        applyInput() {
            const val = document.getElementById('va-seed-input')?.value || '';
            this.set(val);
            document.getElementById('game-popover')?.hidePopover?.();
            return this.current();
        },

        applyPreset(code) {
            this.set(code);
            document.getElementById('game-popover')?.hidePopover?.();
            return this.current();
        }
    };

    window.SeededRun = SeededRun;
})();
