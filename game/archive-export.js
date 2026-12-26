// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CLVI — ACT XXVI · S2)
// FULL-CAREER TELEMETRY & MARKDOWN/JSON DOSSIER EXPORTER (108 SYSTEMS!)
// Export Complete Veteran Stats, Boss Kills & Contracts in 1 Click!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const ArchiveExport = {
        stats: { opens: 0, copies: 0 },

        gather() {
            const d = (typeof Progression !== 'undefined' && typeof Progression.read === 'function') ? Progression.read() : {};
            const r = d.records || {};
            return {
                edition: "Poop Quest: Sacred Flush — Veteran's Cut (Act XXVI · 127 Giga-Waves)",
                systemsLive: (typeof CommandHub !== 'undefined' && Array.isArray(CommandHub.ACTIONS)) ? CommandHub.ACTIONS.length : 108,
                xp: Number(d.xp || 0),
                wins: Number(d.wins || 0),
                hardWins: Number(r.hardWins || 0),
                runs: Number(r.runs || 0),
                bestAvgPct: Number(r.bestAvgPct || 0),
                sRanks: Number(r.sRanks || 0),
                flawlessFights: Number(r.flawlessFights || 0),
                totalParries: Number(r.totalParries || 0),
                bossKillsCount: Array.isArray(d.bossKills) ? d.bossKills.length : 0,
                contractsSealed: Array.isArray(d.bossContracts) ? d.bossContracts.length : 0,
                puzzlesSolved: Array.isArray(d.manualSolved) ? d.manualSolved.length : 0,
                skin: d.skin || 'veteran',
                limitStyle: d.limitStyle || 'paw_slam'
            };
        },

        toMarkdown() {
            const g = this.gather();
            return [
                `# ${g.edition}`,
                `- **Veteran XP:** ${g.xp} | **Wins:** ${g.wins} (Pro Hard: ${g.hardWins}) | **Runs:** ${g.runs}`,
                `- **Best Efficiency:** ${g.bestAvgPct}% | **S/S+ Ranks:** ${g.sRanks} | **Flawless Fights:** ${g.flawlessFights}`,
                `- **Total Parries:** ${g.totalParries} | **Bosses Slain:** ${g.bossKillsCount} | **Contracts Sealed:** ${g.contractsSealed}/12`,
                `- **Puzzles Solved:** ${g.puzzlesSolved} | **Equipped Skin:** ${g.skin} | **Live Systems:** ${g.systemsLive}`
            ].join('\n');
        },

        copy(kind) {
            const payload = kind === 'json' ? JSON.stringify(this.gather(), null, 2) : this.toMarkdown();
            this.stats.copies++;
            try { navigator.clipboard?.writeText?.(payload); } catch (_) {}
            const el = document.getElementById('ae-status');
            if (el) el.textContent = `✓ Copied Full Career ${kind.toUpperCase()} Report (${payload.length} chars)!`;
            return payload;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const md = this.toMarkdown();
            const g = this.gather();

            const html = `<div class="ae-shell">` +
                `<div class="ae-pills">` +
                `<span>⚡ ${g.systemsLive} Systems</span>` +
                `<span>🏆 ${g.xp} XP</span>` +
                `<span>⚔️ ${g.wins} Wins</span>` +
                `<span>🛡️ ${g.totalParries} Parries</span>` +
                `<span>📜 ${g.contractsSealed}/12 Contracts</span>` +
                `</div>` +
                `<pre class="ae-pre">${esc(md)}</pre>` +
                `<div class="ae-bar"><span id="ae-status">Ready to export full career telemetry (0 storage mutation)</span></div>` +
                `<div class="ae-acts">` +
                `<button type="button" class="gold" onclick="ArchiveExport.copy('md')">📋 Copy Markdown Report</button>` +
                `<button type="button" onclick="ArchiveExport.copy('json')">🧾 Copy Raw JSON</button>` +
                `<button type="button" onclick="SaveVault?.openModal?.()">💾 Open Save Vault (PQSV1:)</button>` +
                `</div></div>`;

            G.popShow('🧾 Full-Career Telemetry & Markdown/JSON Dossier Exporter', html, null, 'Close Career Export');
            return true;
        }
    };

    window.ArchiveExport = ArchiveExport;
})();
