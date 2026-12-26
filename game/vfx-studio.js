// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXII — ACT XVI)
// VFX & COMBAT JUICE STUDIO + LIVE PARTICLE / AUDIO TESTER
// Persisted inside Progression.read().vfxPrefs (0 new storage keys!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const VfxStudio = {
        stats: { opens: 0, tests: 0 },

        getPrefs() {
            const d = typeof Progression !== 'undefined' ? Progression.read() : {};
            const p = d.vfxPrefs && typeof d.vfxPrefs === 'object' ? d.vfxPrefs : {};
            return {
                flash: ['minimal', 'standard', 'overdrive'].includes(p.flash) ? p.flash : 'standard',
                dmgFont: ['compact', 'standard', 'jumbo'].includes(p.dmgFont) ? p.dmgFont : 'standard',
                cardGlow: ['classic', 'neon'].includes(p.cardGlow) ? p.cardGlow : 'classic'
            };
        },

        applyPrefs() {
            const p = this.getPrefs();
            const root = document.documentElement;
            root.dataset.vfxFlash = p.flash;
            root.dataset.vfxFont = p.dmgFont;
            root.dataset.vfxGlow = p.cardGlow;
            return p;
        },

        setPref(key, val) {
            if (typeof Progression === 'undefined') return false;
            const cur = Progression.read();
            const next = { ...this.getPrefs(), [key]: val };
            cur.vfxPrefs = next;
            Progression.write(cur);
            this.applyPrefs();
            SFX.play?.('click');
            if (document.querySelector('#game-popover .vfx-modal')) this.openModal();
            return true;
        },

        fireTest(kind = 'crit') {
            this.stats.tests++;
            const msg = document.getElementById('vfx-test-msg');
            if (kind === 'crit') {
                SFX.play?.('hit');
                Soundscape?.combatHit?.('heavy');
                if (msg) msg.textContent = '💥 Fired Test Crit Impact + Heavy Foley!';
            } else if (kind === 'parry') {
                Soundscape?.parryRing?.();
                if (msg) msg.textContent = '🛡 Fired Perfect Parry Hex-Shield Ring!';
            } else {
                Soundscape?.phaseShift?.();
                if (msg) msg.textContent = '✨ Fired Poise Stagger Crystalline Shatter!';
            }
            const stage = document.getElementById('vfx-stage');
            if (stage) {
                stage.classList.remove('is-crit', 'is-parry', 'is-stagger');
                void stage.offsetWidth;
                stage.classList.add(`is-${kind}`);
            }
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const p = this.applyPrefs();
            const mkBtns = (key, opts) => opts.map(o =>
                `<button type="button" class="vfx-opt${p[key] === o.v ? ' is-on' : ''}" onclick="VfxStudio.setPref('${key}','${o.v}')">${o.l}</button>`
            ).join('');

            G.popShow('✨ Combat VFX & Juice Studio',
                `<section class="vfx-modal">` +
                `<div id="vfx-stage" class="vfx-stage"><strong>⚡ LIVE IMPACT &amp; FOLEY TEST STAGE</strong>` +
                `<div class="vfx-tbtns">` +
                `<button type="button" onclick="VfxStudio.fireTest('crit')">💥 Test Crit</button>` +
                `<button type="button" onclick="VfxStudio.fireTest('parry')">🛡 Test Parry</button>` +
                `<button type="button" onclick="VfxStudio.fireTest('stagger')">✨ Test Stagger</button>` +
                `</div><small id="vfx-test-msg">Click any trigger above to preview studio Foley audio &amp; impact pulse.</small></div>` +
                `<div class="vfx-rows">` +
                `<div class="vfx-row"><span>🔥 Hit-Flash Intensity</span><div>${mkBtns('flash', [{ v: 'minimal', l: 'Minimal' }, { v: 'standard', l: 'Standard' }, { v: 'overdrive', l: 'Overdrive' }])}</div></div>` +
                `<div class="vfx-row"><span>🔢 Floating DMG Numbers</span><div>${mkBtns('dmgFont', [{ v: 'compact', l: 'Compact' }, { v: 'standard', l: 'Standard' }, { v: 'jumbo', l: 'Jumbo Arcade' }])}</div></div>` +
                `<div class="vfx-row"><span>🃏 Hand Hover Aura</span><div>${mkBtns('cardGlow', [{ v: 'classic', l: 'Classic Gold' }, { v: 'neon', l: 'Hyper Neon' }])}</div></div>` +
                `</div></section>`, null, 'Close Studio');
            SFX.play?.('click');
            return true;
        }
    };

    window.VfxStudio = VfxStudio;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => VfxStudio.applyPrefs(), { once: true });
    else VfxStudio.applyPrefs();
})();
