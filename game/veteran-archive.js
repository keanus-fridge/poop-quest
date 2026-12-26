// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (PART XVIII)
// PERSISTENT RUN ARCHIVE, LIFETIME RECORDS, FILTERABLE HISTORY &
// 1-CLICK SHAREABLE BUILD CARD EXPORTER
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const STORAGE_KEY = 'pq_archive_v1';
    const MAX_RUNS = 40;

    function esc(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    const GRADE_ORDER = { 'S+': 5, 'S': 4, 'A': 3, 'B': 2, 'C': 1, '—': 0 };

    const VeteranArchive = {
        STORAGE_KEY,
        _lastCopied: '',

        read() {
            try {
                const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
                if (!Array.isArray(raw)) return [];
                return raw.filter(e => e && typeof e === 'object' && e.id).slice(0, MAX_RUNS);
            } catch {
                return [];
            }
        },

        write(entries) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify((entries || []).slice(0, MAX_RUNS)));
                return true;
            } catch {
                return false;
            }
        },

        snapshotCurrent(state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!st) return null;
            const res = st.result || {};
            const mode = res.mode || 'normal';
            const isWin = mode === 'boss_win' || mode === 'normal';
            const rt = st._runTactics || { fights: 0, pctSum: 0, parries: 0, flawless: 0, sRanks: 0 };
            const avgPct = rt.fights > 0 ? Math.round(rt.pctSum / rt.fights) : 0;
            const grade = rt.fights > 0 && typeof TacticsHUD !== 'undefined'
                ? TacticsHUD.rankFromPct(avgPct).rank
                : '—';

            const skinObj = typeof Progression !== 'undefined' ? Progression.activeSkin?.() : null;
            const weaponObj = st._weaponChoices?.find?.(w => w.id === st.weapon)
                || (typeof Tide !== 'undefined' ? Tide.gear?.(st.weapon) : null);
            const companions = (st.companions || []).map(c => c?.name).filter(Boolean);
            const charms = (st.charms || []).map(id => {
                if (typeof RUN_CHARMS !== 'undefined' && RUN_CHARMS[id]?.name) return RUN_CHARMS[id].name;
                return String(id);
            });
            const boons = (st.boons || []).map(b => b?.name || String(b)).filter(Boolean);
            const allCards = [...(st.deck || []), ...(st.hand || []), ...(st.discard || [])];
            const mutators = typeof Progression !== 'undefined' && typeof Progression.activeMutators === 'function'
                ? Progression.activeMutators()
                : [];
            const mutIcons = mutators.map(m => m.icon || '').join('');
            const isSandbox = mutators.length > 0;
            const defInfo = st._defeatInfo || null;
            const killer = !isWin
                ? (mode === 'accident'
                    ? `Stress Overflow (${defInfo?.enemyName || st.enemy?.name || 'Gut Dungeon'} · T${defInfo?.turn || st.turn || 1})`
                    : `${defInfo?.enemyName || st.enemy?.name || 'Gut Dungeon'} (T${defInfo?.turn || st.turn || 1})`)
                : (mode === 'boss_win' ? 'The Mega Cat · Mk II Slain' : 'Sacred Flush Complete');

            const now = new Date();
            const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const startTs = Number(st._runStartedAt) || 0;
            const durationSec = startTs > 0 ? Math.max(1, Math.min(86400, Math.round((Date.now() - startTs) / 1000))) : 0;

            return {
                id: 'run_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                ts: Date.now(),
                date: dateStr,
                durationSec,
                outcome: isWin ? 'win' : 'defeat',
                mode,
                killer,
                score: Math.max(0, Math.trunc(Number(res.score) || 0)),
                tier: String(res.tier?.name || (isWin ? 'VICTORY' : 'FALLEN')).slice(0, 42),
                difficulty: st.difficulty === 'panic' ? 'panic' : 'chill',
                ascension: Math.max(0, Math.floor(Number(st.ascension) || 0)),
                endlessLoop: Math.max(1, Math.floor(Number(st.endlessLoop) || 1)),
                seed: (typeof SeededRun !== 'undefined' ? SeededRun.current(st) : st.runSeed) || '',
                sandbox: isSandbox,
                mutIcons,
                skin: skinObj?.name || 'Scarred Veteran',
                weapon: weaponObj?.name || st.weapon || 'Rusty Plunger',
                companions,
                deckCount: allCards.length,
                charms: charms.slice(0, 8),
                boons: boons.slice(0, 6),
                floors: Math.max(0, Math.floor(Number(st.floorsCleared) || 0)),
                dmg: Math.max(0, Math.floor(Number(st.totalDmg) || 0)),
                grade,
                avgPct,
                fights: rt.fights || 0,
                sRanks: rt.sRanks || 0,
                flawless: rt.flawless || 0,
                parries: rt.parries || 0,
                intercepts: (typeof TacticsHUD !== 'undefined' && TacticsHUD.fight?.intercepts) || 0
            };
        },

        record(state) {
            const st = state || (typeof S !== 'undefined' ? S : null);
            if (!st || st._spin || st._archiveRecorded) return null;
            const entry = this.snapshotCurrent(st);
            if (!entry) return null;
            st._archiveRecorded = entry.id;
            const list = this.read();
            list.unshift(entry);
            this.write(list);
            return entry;
        },

        formatDuration(sec) {
            const s = Math.max(0, Math.floor(Number(sec) || 0));
            if (!s) return '—';
            const m = Math.floor(s / 60);
            const r = s % 60;
            return m ? `${m}m ${String(r).padStart(2, '0')}s` : `${r}s`;
        },

        summary(entries) {
            const list = Array.isArray(entries) ? entries : this.read();
            let wins = 0, proWins = 0, bestScore = 0, totalParries = 0, bestGrade = '—', deepestLoop = 1, fastestWinSec = 0;
            const skinCounts = {};
            for (const r of list) {
                if (r.outcome === 'win') {
                    wins++;
                    if (r.difficulty === 'panic') proWins++;
                    if (r.durationSec > 0 && (!fastestWinSec || r.durationSec < fastestWinSec)) fastestWinSec = r.durationSec;
                }
                if ((r.endlessLoop || 1) > deepestLoop) deepestLoop = r.endlessLoop || 1;
                if ((r.score || 0) > bestScore) bestScore = r.score || 0;
                totalParries += r.parries || 0;
                if ((GRADE_ORDER[r.grade] || 0) > (GRADE_ORDER[bestGrade] || 0)) bestGrade = r.grade;
                const sk = r.skin || 'Scarred Veteran';
                skinCounts[sk] = (skinCounts[sk] || 0) + 1;
            }
            const topSkin = Object.entries(skinCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Scarred Veteran';
            const winRate = list.length ? Math.round((wins / list.length) * 100) : 0;
            return { total: list.length, wins, winRate, proWins, bestScore, totalParries, bestGrade, topSkin, deepestLoop, fastestWinSec };
        },

        formatBuildText(entry) {
            if (!entry) return '';
            const diff = entry.sandbox
                ? `SANDBOX ${entry.mutIcons || ''}`.trim()
                : entry.difficulty === 'panic' ? 'PRO HARD' : 'NORMAL';
            const asc = entry.ascension ? ` · Trial ${entry.ascension}` : '';
            const loopTag = (entry.endlessLoop || 1) > 1 ? ` · LOOP ${entry.endlessLoop}` : '';
            const seedTag = entry.seed ? ` · SEED ${entry.seed}` : '';
            const badge = entry.outcome === 'win' ? '🏆 VICTORY' : '☠ FALLEN';
            const rank = entry.grade && entry.grade !== '—' ? ` · Rank ${entry.grade} (${entry.avgPct}%)` : '';
            const squad = entry.companions?.length ? entry.companions.join(' + ') : 'Solo';
            const charms = entry.charms?.length ? entry.charms.join(', ') : 'None';
            return [
                `🚽 POOP QUEST: SACRED FLUSH — ${badge}${rank} [${diff}${asc}${loopTag}${seedTag}]`,
                `Hero: ${entry.skin} · Weapon: ${entry.weapon} · Squad: ${squad}`,
                `Deck: ${entry.deckCount} cards · Charms: ${charms}`,
                `Floors: ${entry.floors} · Score: ${Number(entry.score || 0).toLocaleString()} · Parries: ${entry.parries || 0} · ${entry.killer}`
            ].join('\n');
        },

        copyBuild(idOrEntry, btnEl) {
            const entry = typeof idOrEntry === 'string'
                ? this.read().find(r => r.id === idOrEntry)
                : (idOrEntry || this.snapshotCurrent());
            if (!entry) return '';
            const text = this.formatBuildText(entry);
            this._lastCopied = text;
            try {
                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                    navigator.clipboard.writeText(text).catch(() => {});
                }
            } catch (_) {}
            if (btnEl) {
                const orig = btnEl.dataset.origLabel || btnEl.textContent;
                btnEl.dataset.origLabel = orig;
                btnEl.textContent = '✓ Copied!';
                btnEl.classList.add('va-copied');
                setTimeout(() => {
                    btnEl.textContent = orig;
                    btnEl.classList.remove('va-copied');
                }, 1600);
            }
            if (typeof SFX !== 'undefined') SFX.play?.('click');
            return text;
        },

        renderRows(entries, filter) {
            const filtered = entries.filter(r => {
                if (filter === 'win') return r.outcome === 'win';
                if (filter === 'panic') return r.difficulty === 'panic';
                if (filter === 'sandbox') return !!r.sandbox;
                if (filter === 'seeded') return !!r.seed;
                if (filter === 'endless') return (r.endlessLoop || 1) > 1;
                return true;
            });
            if (!filtered.length) {
                return `<div class="va-empty">No archived runs match this filter yet. Finish or fall in a run to record your Veteran legacy!</div>`;
            }
            return filtered.map(r => {
                const isWin = r.outcome === 'win';
                const diffTag = r.sandbox
                    ? `<span class="va-chip va-chip-sb">🧪 ${esc(r.mutIcons || 'SANDBOX')}</span>`
                    : r.difficulty === 'panic'
                        ? `<span class="va-chip va-chip-pro">💀 PRO HARD</span>`
                        : `<span class="va-chip va-chip-norm">⚔ NORMAL</span>`;
                const ascTag = r.ascension ? `<span class="va-chip va-chip-asc">T${r.ascension}</span>` : '';
                const loopTag = (r.endlessLoop || 1) > 1 ? `<span class="va-chip va-chip-loop">🔥 LOOP ${r.endlessLoop}</span>` : '';
                const seedTag = r.seed ? `<span class="va-chip va-chip-seed">🎲 ${esc(r.seed)}</span>` : '';
                const rankInk = r.grade === 'S+' ? '#ffe066' : r.grade === 'S' ? '#7ef8c0' : r.grade === 'A' ? '#7ce4ff' : r.grade === 'B' ? '#ffb868' : '#ff848c';
                const squad = r.companions?.length ? r.companions.join(' & ') : 'Solo';
                const charms = r.charms?.length ? ` · Relics: ${r.charms.slice(0, 4).join(', ')}${r.charms.length > 4 ? ` +${r.charms.length - 4}` : ''}` : '';
                return `<article class="va-card ${isWin ? 'is-win' : 'is-loss'}" data-run-id="${esc(r.id)}">` +
                    `<div class="va-seal" style="--va-ink:${rankInk}">${esc(r.grade || (isWin ? 'W' : '☠'))}</div>` +
                    `<div class="va-body">` +
                    `<div class="va-top">` +
                    `<strong>${isWin ? '🏆' : '☠'} ${esc(r.tier)}</strong>` +
                    `${diffTag}${ascTag}${loopTag}${seedTag}` +
                    `<span class="va-score">${Number(r.score || 0).toLocaleString()} pts</span>` +
                    `<span class="va-date">${esc(r.date || '')}</span>` +
                    `</div>` +
                    `<div class="va-line">${esc(r.skin)} · <b>${esc(r.weapon)}</b> · Squad: ${esc(squad)} · ${r.deckCount} cards</div>` +
                    `<div class="va-sub">${esc(r.killer)} · ${r.floors} floors · ${r.parries || 0} Parries${r.durationSec ? ` · ⏱ ${this.formatDuration(r.durationSec)}` : ''}${r.avgPct ? ` · ${r.avgPct}% Mastery` : ''}${esc(charms)}</div>` +
                    `</div>` +
                    `<div style="display:flex;gap:4px;flex-wrap:wrap">` +
                    `<button type="button" class="va-copy-btn" onclick="VeteranArchive.copyBuild('${esc(r.id)}',this)" title="Copy formatted build card to clipboard">📋 Copy</button>` +
                    `${typeof VictoryPoster !== 'undefined' ? `<button type="button" class="va-copy-btn" onclick="VictoryPoster.openPreview(VeteranArchive.read().find(x=>x.id==='${esc(r.id)}'))" title="Generate & download HD 1200×675 PNG Victory Poster">🖼️ Poster</button>` : ''}` +
                    `</div>` +
                    `</article>`;
            }).join('');
        },

        open(filter = 'all') {
            const entries = this.read();
            const sum = this.summary(entries);
            const html = `<section class="va-modal" data-filter="${esc(filter)}">` +
                `<div class="va-stats-bar">` +
                `<div class="va-stat"><b>${sum.total}</b><span>Runs</span></div>` +
                `<div class="va-stat"><b>${sum.wins} (${sum.winRate}%)</b><span>Win Rate</span></div>` +
                `<div class="va-stat"><b>${sum.proWins}</b><span>Pro Hard Wins</span></div>` +
                `<div class="va-stat"><b>${esc(sum.bestGrade)}</b><span>Peak Grade</span></div>` +
                `<div class="va-stat"><b>${sum.bestScore.toLocaleString()}</b><span>Best Score</span></div>` +
                `<div class="va-stat"><b>Loop ${['I','II','III','IV','V','VI','VII','VIII','IX','X'][sum.deepestLoop - 1] || sum.deepestLoop}</b><span>Deepest Loop</span></div>` +
                `<div class="va-stat"><b>${this.formatDuration(sum.fastestWinSec)}</b><span>Fastest Win</span></div>` +
                `</div>` +
                `<div class="va-tabs" role="tablist" aria-label="Filter Run Archive">` +
                `<button type="button" class="va-tab${filter === 'all' ? ' active' : ''}" data-f="all" onclick="VeteranArchive.setFilter('all',this)">All (${entries.length})</button>` +
                `<button type="button" class="va-tab${filter === 'win' ? ' active' : ''}" data-f="win" onclick="VeteranArchive.setFilter('win',this)">🏆 Victories (${sum.wins})</button>` +
                `<button type="button" class="va-tab${filter === 'panic' ? ' active' : ''}" data-f="panic" onclick="VeteranArchive.setFilter('panic',this)">💀 Pro Hard</button>` +
                `<button type="button" class="va-tab${filter === 'endless' ? ' active' : ''}" data-f="endless" onclick="VeteranArchive.setFilter('endless',this)">🔥 Endless</button>` +
                `<button type="button" class="va-tab${filter === 'sandbox' ? ' active' : ''}" data-f="sandbox" onclick="VeteranArchive.setFilter('sandbox',this)">🧪 Sandbox</button>` +
                `<button type="button" class="va-tab${filter === 'seeded' ? ' active' : ''}" data-f="seeded" onclick="VeteranArchive.setFilter('seeded',this)">🎲 Seeded</button>` +
                `</div>` +
                `<div class="va-list">${this.renderRows(entries, filter)}</div>` +
                `</section>`;
            if (typeof G !== 'undefined' && typeof G.popShow === 'function') {
                G.popShow('📜 Veteran Run Archive · Hall of Records', html, null, 'Close Archive');
            }
            return true;
        },

        setFilter(filter, btn) {
            const modal = document.querySelector('#game-popover .va-modal');
            if (!modal) return;
            modal.dataset.filter = filter;
            modal.querySelectorAll('.va-tab').forEach(b => b.classList.toggle('active', b === btn || b.dataset.f === filter));
            const listEl = modal.querySelector('.va-list');
            if (listEl) listEl.innerHTML = this.renderRows(this.read(), filter);
            if (typeof SFX !== 'undefined') SFX.cardHover?.();
        },

        // Attach Endless Royal Descent (on boss_win), Copy Build & Run Archive buttons cleanly to Result Screen
        enhanceResult() {
            const btns = document.querySelector('#s-result .res-btns');
            if (!btns) return;
            btns.querySelector('.va-endless-btn')?.remove();
            const mode = typeof S !== 'undefined' ? S?.result?.mode : '';
            if (mode === 'boss_win') {
                const nextLoop = (Number(S.endlessLoop) || 1) + 1;
                const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][nextLoop - 1] || String(nextLoop);
                const endBtn = document.createElement('button');
                endBtn.type = 'button';
                endBtn.className = 'btn-gold va-endless-btn';
                endBtn.innerHTML = `🔥 Descend Deeper · Loop ${roman} <small>(+${(nextLoop - 1) * 35}% HP · +${(nextLoop - 1) * 3} ATK · +Crate)</small>`;
                endBtn.title = 'Continue this exact run & deck into an escalated Endless Loop! Keep all cards, charms & squad HP + earn +1 Aegis Flask & +1 Espresso Shot.';
                endBtn.onclick = () => { if (typeof G !== 'undefined') G.startEndlessLoop?.(); };
                btns.prepend(endBtn);
            }
            if (typeof Catacombs !== 'undefined') Catacombs.enhanceResult(btns);
            if (!btns.querySelector('.va-res-copy')) {
                const copyBtn = document.createElement('button');
                copyBtn.type = 'button';
                copyBtn.className = 'btn-ghost va-res-copy';
                copyBtn.textContent = '📋 Copy Build';
                copyBtn.onclick = () => this.copyBuild(null, copyBtn);
                btns.append(copyBtn);
            }
            if (!btns.querySelector('.va-res-poster') && typeof VictoryPoster !== 'undefined') {
                const pBtn = document.createElement('button');
                pBtn.type = 'button';
                pBtn.className = 'btn-ghost va-res-poster';
                pBtn.textContent = '🖼️ PNG Poster';
                pBtn.onclick = () => VictoryPoster.openPreview();
                btns.append(pBtn);
            }
            if (!btns.querySelector('.va-res-open')) {
                const openBtn = document.createElement('button');
                openBtn.type = 'button';
                openBtn.className = 'btn-ghost va-res-open';
                openBtn.textContent = '📜 Run Archive';
                openBtn.onclick = () => this.open('all');
                btns.append(openBtn);
            }
        },

        enhanceFame() {
            const eye = document.querySelector('#s-fame .fame-eye');
            if (!eye || eye.querySelector('.va-fame-btn')) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'va-fame-btn';
            btn.textContent = '📜 Run Archive';
            btn.title = 'Open your full Veteran Run Archive, Win Rate & Copyable Build Cards!';
            btn.onclick = () => this.open('all');
            eye.append(btn);
        }
    };

    window.VeteranArchive = VeteranArchive;
})();
