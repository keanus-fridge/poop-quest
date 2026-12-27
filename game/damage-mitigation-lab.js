// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLXXXIX — 160TH WAVE!)
// 🛡️ WEAK, ARMOR, BLOCK & INTERCEPT MITIGATION ORDER LAB
// 4-stage incoming damage pipeline & Perfect Parry simulator!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const cfg = {
        perHit: 12,
        hits: 3,
        block: 22,
        weak: true,
        phalanx: true,
        intercept: true
    };

    const DamageMitigationLab = {
        cfg,
        stats: { opens: 0, calcs: 0 },

        compute(override) {
            this.stats.calcs++;
            const s = { ...cfg, ...(override || {}) };
            const rawTotal = s.perHit * s.hits;
            const afterWeakPerHit = s.weak ? Math.floor(s.perHit * 0.75) : s.perHit;
            const afterWeakTotal = afterWeakPerHit * s.hits;
            const totalBlock = s.block + (s.phalanx ? 4 : 0) + (s.intercept ? 2 : 0);
            const hpLost = Math.max(0, afterWeakTotal - totalBlock);
            const prevented = Math.max(0, rawTotal - hpLost);
            const mitigatedPct = rawTotal > 0 ? Math.round((prevented / rawTotal) * 100) : 100;
            const parry = hpLost === 0;

            let status = 'HEAVY_LEAK';
            let label = 'HEAVY LEAK ⚠️';
            let cls = 'is-leak';
            if (parry) {
                status = 'PERFECT_PARRY';
                label = 'PERFECT PARRY ✓';
                cls = 'is-parry';
            } else if (hpLost <= 6) {
                status = 'CHIP_DAMAGE';
                label = 'CHIP DAMAGE';
                cls = 'is-chip';
            }

            return {
                ...s,
                rawTotal,
                afterWeakPerHit,
                afterWeakTotal,
                totalBlock,
                hpLost,
                prevented,
                mitigatedPct,
                parry,
                status,
                label,
                cls
            };
        },

        setField(k, v) {
            if (!(k in cfg)) return false;
            if (k === 'weak' || k === 'phalanx' || k === 'intercept') cfg[k] = !!v;
            else cfg[k] = Number(v);
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const r = this.compute();

            const html = `<div class="dml-shell">` +
                `<div class="dml-controls">` +
                `<label class="dml-field"><span>Per-Hit Raw DMG: <b>${r.perHit}</b></span><input type="range" min="6" max="32" value="${r.perHit}" oninput="DamageMitigationLab.setField('perHit', this.value)"></label>` +
                `<label class="dml-field"><span>Hit Count: <b>${r.hits}×</b></span><input type="range" min="1" max="4" value="${r.hits}" oninput="DamageMitigationLab.setField('hits', this.value)"></label>` +
                `<label class="dml-field dml-wide"><span>Block Played: <b>${r.block}</b> (Total Block: <b>${r.totalBlock}</b>)</span><input type="range" min="0" max="40" value="${r.block}" oninput="DamageMitigationLab.setField('block', this.value)"></label>` +
                `<div class="dml-toggles">` +
                `<button type="button" class="dml-chip ${r.weak ? 'is-on' : ''}" onclick="DamageMitigationLab.setField('weak', ${!r.weak})">Weak ×0.75: ${r.weak ? 'ON' : 'OFF'}</button>` +
                `<button type="button" class="dml-chip ${r.phalanx ? 'is-on' : ''}" onclick="DamageMitigationLab.setField('phalanx', ${!r.phalanx})">Phalanx +4 BLK: ${r.phalanx ? 'ON' : 'OFF'}</button>` +
                `<button type="button" class="dml-chip ${r.intercept ? 'is-on' : ''}" onclick="DamageMitigationLab.setField('intercept', ${!r.intercept})">Squad Intercept +2: ${r.intercept ? 'ON' : 'OFF'}</button>` +
                `<button type="button" class="dml-btn" onclick="DebuffMatrix?.openModal?.()">📐 Open Status Matrix</button>` +
                `</div>` +
                `</div>` +
                `<div class="dml-verdict">` +
                `<div class="dml-v-top"><strong>Mitigation: ${r.mitigatedPct}% Prevented (${r.prevented}/${r.rawTotal} DMG)</strong><span class="dml-badge ${r.cls}">${esc(r.label)}</span></div>` +
                `<div class="dml-track"><i style="width:${r.mitigatedPct}%"></i></div>` +
                `</div>` +
                `<div class="dml-pipe">` +
                `<div class="dml-stage"><small>1. Raw Incoming</small><strong>${r.rawTotal}</strong><span>${r.hits}× ${r.perHit} DMG</span></div>` +
                `<div class="dml-stage"><small>2. After Weak</small><strong>${r.afterWeakTotal}</strong><span>${r.hits}× ${r.afterWeakPerHit} DMG</span></div>` +
                `<div class="dml-stage"><small>3. Total Block</small><strong>−${r.totalBlock}</strong><span>Base + Form + Int</span></div>` +
                `<div class="dml-stage ${r.parry ? 'is-parry' : ''}"><small>4. HP Lost</small><strong>${r.hpLost}</strong><span>${r.parry ? 'Bubble Parry!' : 'Breaks through'}</span></div>` +
                `</div>` +
                `</div>`;

            G.popShow('🛡️ Weak, Armor, Block & Intercept Mitigation Lab (160th Giga-Wave!)', html, null, 'Close Mitigation Lab');
            return true;
        }
    };

    window.DamageMitigationLab = DamageMitigationLab;
})();
