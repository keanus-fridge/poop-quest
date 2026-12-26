// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXII — ACT VIII)
// PORTABLE CLOUD-STYLE SAVE VAULT (DESKTOP ↔ GITHUB PAGES TRANSFER!)
// Zero hardcoded prefixes — detects active storage namespace dynamically!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const BASE_KEYS = [
        'poopquest_bestiary_v1',
        'pq_throne_meta_v1',
        'pqFame2',
        'pq_ach',
        'pq_settings_v1',
        'pq_route_v1',
        'pq_unlocks_v1',
        'pq_speed_v1',
        'pq_archive_v1'
    ];

    const SaveVault = {
        BASE_KEYS,
        stats: { opens: 0, exports: 0, imports: 0 },

        prefix() {
            const k = typeof Progression !== 'undefined' && typeof Progression.STORAGE_KEY === 'string'
                ? Progression.STORAGE_KEY : 'pq_unlocks_v1';
            return k.endsWith('pq_unlocks_v1') ? k.slice(0, -'pq_unlocks_v1'.length) : '';
        },

        checksum(str) {
            let h = 2166136261;
            for (let i = 0; i < str.length; i++) {
                h ^= str.charCodeAt(i);
                h = Math.imul(h, 16777619) >>> 0;
            }
            return h.toString(36);
        },

        snapshot() {
            const pfx = this.prefix();
            const data = {};
            let filled = 0;
            BASE_KEYS.forEach(base => {
                try {
                    const v = localStorage.getItem(pfx + base);
                    if (v !== null) { data[base] = v; filled++; }
                } catch (_) {}
            });
            return { v: 1, exportedAt: new Date().toISOString(), keys: filled, data };
        },

        exportCode() {
            const snap = this.snapshot();
            const json = JSON.stringify(snap);
            const chk = this.checksum(json);
            const b64 = btoa(unescape(encodeURIComponent(json)));
            this.stats.exports++;
            return `PQSV1:${chk}:${b64}`;
        },

        importCode(code) {
            const raw = String(code || '').trim();
            if (!raw.startsWith('PQSV1:')) return { ok: false, msg: 'Invalid code format — must start with PQSV1:' };
            const parts = raw.split(':');
            if (parts.length < 3) return { ok: false, msg: 'Incomplete Save Vault code.' };
            const chk = parts[1];
            const b64 = parts.slice(2).join(':');
            let json = '';
            try { json = decodeURIComponent(escape(atob(b64))); } catch (_) { return { ok: false, msg: 'Corrupted base64 payload.' }; }
            if (this.checksum(json) !== chk) return { ok: false, msg: 'Checksum mismatch — paste was truncated or altered!' };
            let parsed = null;
            try { parsed = JSON.parse(json); } catch (_) { return { ok: false, msg: 'Malformed JSON snapshot.' }; }
            if (!parsed || typeof parsed.data !== 'object') return { ok: false, msg: 'Snapshot missing data table.' };

            const pfx = this.prefix();
            let restored = 0;
            BASE_KEYS.forEach(base => {
                if (typeof parsed.data[base] === 'string') {
                    try { localStorage.setItem(pfx + base, parsed.data[base]); restored++; } catch (_) {}
                }
            });
            this.stats.imports++;
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('SAVE VAULT RESTORED!', `${restored} canonical save buckets verified & restored!`, '💾', '#72f2b4');
            }
            return { ok: true, restored, msg: `✅ Verified checksum & restored ${restored}/9 save buckets!` };
        },

        downloadJson() {
            const snap = this.snapshot();
            const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `poop-quest-save-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            SFX.play?.('loot');
        },

        copyExport() {
            const ta = document.getElementById('sv-export-ta');
            if (!ta) return;
            ta.select();
            try { navigator.clipboard?.writeText?.(ta.value); } catch (_) {}
            const status = document.getElementById('sv-status');
            if (status) status.textContent = '📋 Copied portable PQSV1: Save Code to clipboard!';
            SFX.play?.('click');
        },

        handleImportUI() {
            const ta = document.getElementById('sv-import-ta');
            const res = this.importCode(ta?.value || '');
            const status = document.getElementById('sv-status');
            if (status) {
                status.textContent = res.msg;
                status.className = `sv-status ${res.ok ? 'is-ok' : 'is-bad'}`;
            }
            SFX.play?.(res.ok ? 'loot' : 'click');
            return res;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const prog = typeof Progression !== 'undefined' ? Progression.read() : { xp: 0, wins: 0 };
            const snap = this.snapshot();
            const code = this.exportCode();
            const envLabel = this.prefix() ? 'Local Director’s Cut' : 'GitHub Pages Web';

            G.popShow('💾 Portable Save Vault · Desktop ↔ Web Transfer',
                `<section class="sv-modal">` +
                `<div class="sv-kpis">` +
                `<span><b>${snap.keys}/9</b>Active Buckets</span>` +
                `<span><b>${prog.xp || 0}</b>Veteran XP</span>` +
                `<span><b>${prog.wins || 0}</b>Career Wins</span>` +
                `<span><b>${envLabel}</b>Namespace</span>` +
                `</div>` +
                `<div class="sv-box"><h4>📤 Export Portable Save Code (Checksum-Verified)</h4>` +
                `<textarea id="sv-export-ta" class="sv-ta" readonly>${code}</textarea>` +
                `<div class="sv-row"><button type="button" class="sv-btn is-gold" onclick="SaveVault.copyExport()">📋 Copy PQSV1: Code</button>` +
                `<button type="button" class="sv-btn" onclick="SaveVault.downloadJson()">⬇️ Download .JSON Backup</button></div></div>` +
                `<div class="sv-box"><h4>📥 Import Save Code (Auto-Normalizes Desktop ↔ GitHub Pages!)</h4>` +
                `<textarea id="sv-import-ta" class="sv-ta" placeholder="Paste any PQSV1:... code here to transfer saves cleanly…"></textarea>` +
                `<div class="sv-row"><button type="button" class="sv-btn is-ok" onclick="SaveVault.handleImportUI()">✅ Verify Checksum &amp; Restore</button>` +
                `<span id="sv-status" class="sv-status">Checksum protection prevents corrupted pastes from altering your profile.</span></div></div>` +
                `</section>`, null, 'Close Vault');
            SFX.play?.('click');
            return true;
        }
    };

    window.SaveVault = SaveVault;
})();
