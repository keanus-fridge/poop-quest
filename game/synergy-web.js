// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXII — ACT VI)
// INTERACTIVE DECK SYNERGY WEB VISUALIZER & ARCHETYPE GRAPH
// Live SVG Constellation Graph + Bridge Detection + Orphan Purge Advisor
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const HUBS = [
        { id: 'spice',  icon: '🔥', name: 'Spice / Burn',     color: '#ff7c44', rx: /spice|hot|capsaicin|pyro|ember|scoville|flame|molotov/, rune: 'ember',
          draftTip: 'Draft Pyro Catalyst, Capsaicin Burst, or Hot Sauce to chain 🔥 Oil & Spark every turn.' },
        { id: 'poison', icon: '☠️', name: 'Poison / Venom',   color: '#7dff68', rx: /poison|venom|toxic|plague|miasma|sludge|blight/, rune: 'venom',
          draftTip: 'Draft Venom Rupture or Toxic Miasma to double-detonate Blight without consuming Poison.' },
        { id: 'block',  icon: '🛡', name: 'Block / Bastion',  color: '#68dcff', rx: /block|guard|shield|bastion|bulwark|rootwall|brace|aegis/, rune: 'aegis',
          draftTip: 'Draft Porcelain Bastion, Bastion Slam, or Stance Waltz to turn defense into lethal counter-burst.' },
        { id: 'poise',  icon: '💥', name: 'Poise / Shatter',  color: '#ffd066', rx: /poise|shatter|strip|pierce|breaker|cleaver|vuln|crack/, rune: 'piercing',
          draftTip: 'Draft Poise Cleaver, Shatter Guard, or Throne Breaker to force +35% Stagger turns on Bosses.' },
        { id: 'tempo',  icon: '⚡', name: 'Tempo / Cycle',    color: '#ffe866', rx: /draw|energy|momentum|overclock|spark|jitter|feint|cycle/, rune: 'surge',
          draftTip: 'Draft Zero-Cost Spark, Momentum Feint, or Overclock to hit 4-Card Overdrive effortlessly.' },
        { id: 'squad',  icon: '🐾', name: 'Squad / Tag',      color: '#c898ff', rx: /ally|squad|tag|party|intercept|lifelink|triage/, rune: 'siphon',
          draftTip: 'Draft Tag-Team Barrage, Ally Lifelink, or Companion Signatures to chain Dual-Ally Assists.' },
        { id: 'zen',    icon: '🧘', name: 'Zen / Stance',     color: '#72f0c8', rx: /stress|bristol|stance|calm|cleanse|warmth|comfort|waltz/, rune: null,
          draftTip: 'Draft Stance Waltz, Cleanse, or Warmth to surf Sacred Log (Zen 3–4) for free draws & Paw-Slams.' }
    ];

    const SynergyWeb = {
        HUBS,
        stats: { opens: 0, inspects: 0 },
        _lastGraph: null,

        collectDeck(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return [];
            const raw = [...(state.deck || []), ...(state.hand || []), ...(state.discard || [])];
            return raw.filter(inst => inst && typeof CARDS !== 'undefined' && CARDS[inst.cid]);
        },

        tagsFor(inst) {
            const c = CARDS[inst.cid];
            if (!c) return [];
            const txt = `${inst.cid} ${c.name || ''} ${c.sp || ''} ${c.desc || ''}`.toLowerCase();
            const tags = [];
            HUBS.forEach(h => {
                const matchRx = h.rx.test(txt);
                const matchType = (h.id === 'block' && c.type === 'block')
                    || (h.id === 'poise' && Number(c.cost) >= 2 && c.type === 'attack')
                    || (h.id === 'tempo' && Number(c.cost) === 0)
                    || (h.id === 'squad' && !!c.partyOnly)
                    || (h.rune && inst.rune === h.rune);
                if (matchRx || matchType) tags.push(h.id);
            });
            return tags;
        },

        buildGraph(state = (typeof S !== 'undefined' ? S : null)) {
            const deck = this.collectDeck(state);
            const hubMap = Object.fromEntries(HUBS.map(h => [h.id, { ...h, cards: [], count: 0 }]));
            const bridges = {};
            const cardNodes = [];
            const orphans = [];

            const uniqueMap = new Map();
            deck.forEach(inst => {
                const key = `${inst.cid}:${inst.rune || ''}:${inst.upgraded ? 1 : 0}`;
                if (!uniqueMap.has(key)) uniqueMap.set(key, { inst, copies: 1 });
                else uniqueMap.get(key).copies++;
            });

            let linkedTotal = 0;
            let bridgeCards = 0;
            uniqueMap.forEach(({ inst, copies }) => {
                const c = CARDS[inst.cid];
                const tags = this.tagsFor(inst);
                const node = {
                    key: `${inst.cid}:${inst.rune || ''}`,
                    cid: inst.cid,
                    name: c.name + (inst.upgraded ? '+' : ''),
                    cost: Number(c.cost) || 0,
                    type: c.type,
                    rune: inst.rune || null,
                    copies,
                    tags,
                    desc: c.desc || ''
                };
                cardNodes.push(node);
                if (!tags.length) {
                    orphans.push(node);
                } else {
                    linkedTotal += copies;
                    if (tags.length >= 2) bridgeCards += copies;
                    tags.forEach(tid => {
                        hubMap[tid].cards.push(node);
                        hubMap[tid].count += copies;
                    });
                    for (let i = 0; i < tags.length; i++) {
                        for (let j = i + 1; j < tags.length; j++) {
                            const pair = [tags[i], tags[j]].sort().join('|');
                            bridges[pair] = (bridges[pair] || 0) + copies;
                        }
                    }
                }
            });

            const activeHubs = Object.values(hubMap).filter(h => h.count > 0).sort((a, b) => b.count - a.count);
            const total = Math.max(1, deck.length);
            const topTwo = (activeHubs[0]?.count || 0) + (activeHubs[1]?.count || 0);
            const cohesion = Math.min(100, Math.round(((linkedTotal / total) * 58) + ((bridgeCards / total) * 28) + (Math.min(1, topTwo / total) * 14)));

            const graph = { totalCards: deck.length, hubMap, activeHubs, bridges, cardNodes, orphans, cohesion, bridgeCards };
            this._lastGraph = graph;
            return graph;
        },

        renderSvg(graph) {
            const W = 720, H = 290, cx = W / 2, cy = H / 2;
            const hubR = 76, cardR = 128;
            const hubPos = {};
            HUBS.forEach((h, i) => {
                const ang = (-Math.PI / 2) + (i * (Math.PI * 2 / HUBS.length));
                hubPos[h.id] = { x: cx + Math.cos(ang) * hubR, y: cy + Math.sin(ang) * hubR, ang };
            });

            // Cross-synergy golden bridges between hubs
            const bridgeLines = Object.entries(graph.bridges).map(([pair, weight]) => {
                const [a, b] = pair.split('|');
                const pa = hubPos[a], pb = hubPos[b];
                if (!pa || !pb) return '';
                const sw = Math.min(5.5, 1.3 + weight * 0.9);
                const op = Math.min(0.92, 0.32 + weight * 0.14);
                return `<line x1="${pa.x.toFixed(1)}" y1="${pa.y.toFixed(1)}" x2="${pb.x.toFixed(1)}" y2="${pb.y.toFixed(1)}" stroke="#ffd066" stroke-width="${sw.toFixed(1)}" stroke-opacity="${op.toFixed(2)}" stroke-linecap="round"/>`;
            }).join('');

            // Outer card satellite nodes (up to 14 highest-impact unique cards)
            const topCards = [...graph.cardNodes]
                .sort((a, b) => (b.tags.length * 3 + b.copies) - (a.tags.length * 3 + a.copies))
                .slice(0, 14);

            let cardLines = '';
            let cardDots = '';
            topCards.forEach((cn, idx) => {
                const ang = (-Math.PI / 2) + (idx * (Math.PI * 2 / Math.max(1, topCards.length))) + 0.18;
                const x = cx + Math.cos(ang) * (cardR + 52);
                const y = cy + Math.sin(ang) * (cardR * 0.92);
                const primaryHub = cn.tags[0] ? graph.hubMap[cn.tags[0]] : null;
                const ink = primaryHub ? primaryHub.color : '#8a96a8';
                cn.tags.forEach(tid => {
                    const hp = hubPos[tid];
                    if (hp) {
                        cardLines += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${hp.x.toFixed(1)}" y2="${hp.y.toFixed(1)}" stroke="${graph.hubMap[tid].color}" stroke-width="1.2" stroke-opacity="0.34" stroke-dasharray="3 3"/>`;
                    }
                });
                const shortName = cn.name.length > 15 ? cn.name.slice(0, 14) + '…' : cn.name;
                const align = Math.cos(ang) > 0.25 ? 'start' : (Math.cos(ang) < -0.25 ? 'end' : 'middle');
                const lx = x + (align === 'start' ? 12 : align === 'end' ? -12 : 0);
                const ly = y + (align === 'middle' ? (Math.sin(ang) >= 0 ? 17 : -12) : 3);
                cardDots += `<g class="sw-card-node" data-cid="${cn.cid}" onclick="SynergyWeb.inspectCard('${cn.cid}')">` +
                    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${cn.tags.length >= 2 ? 7.5 : 6}" fill="#0d1322" stroke="${ink}" stroke-width="2"/>` +
                    `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${align}" fill="#dde7f4" font-size="9.5" font-family="JetBrains Mono, monospace">${shortName}</text>` +
                    `</g>`;
            });

            // Inner Archetype Hub nodes
            const hubNodes = HUBS.map(h => {
                const data = graph.hubMap[h.id];
                const p = hubPos[h.id];
                const r = data.count > 0 ? Math.min(25, 15 + data.count * 1.8) : 12;
                const op = data.count > 0 ? 1 : 0.34;
                return `<g class="sw-hub-node" data-hub="${h.id}" opacity="${op}" onclick="SynergyWeb.inspectHub('${h.id}')">` +
                    `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(11,16,28,0.94)" stroke="${h.color}" stroke-width="${data.count >= 3 ? 3 : 1.8}"/>` +
                    `<text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle" font-size="12.5">${h.icon}</text>` +
                    `<text x="${p.x.toFixed(1)}" y="${(p.y + r + 11).toFixed(1)}" text-anchor="middle" fill="${h.color}" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace">${data.count}</text>` +
                    `</g>`;
            }).join('');

            return `<svg class="sw-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Deck Synergy Web Graph">` +
                `<defs><radialGradient id="sw-bg-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(255,208,102,0.12)"/><stop offset="100%" stop-color="rgba(8,12,22,0)"/></radialGradient></defs>` +
                `<ellipse cx="${cx}" cy="${cy}" rx="180" ry="118" fill="url(#sw-bg-glow)" stroke="rgba(255,212,118,0.12)" stroke-dasharray="4 6"/>` +
                `<circle cx="${cx}" cy="${cy}" r="${hubR}" fill="none" stroke="rgba(255,255,255,0.06)"/>` +
                bridgeLines + cardLines + hubNodes + cardDots +
                `<text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#ffe694" font-size="18" font-weight="800" font-family="Cinzel, serif">${graph.cohesion}%</text>` +
                `<text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="#a8b8ce" font-size="8.5" font-family="JetBrains Mono, monospace">COHESION</text>` +
                `</svg>`;
        },

        inspectHub(hubId) {
            const g = this._lastGraph;
            const box = document.querySelector('#game-popover .sw-inspector');
            if (!g || !box || !g.hubMap[hubId]) return;
            this.stats.inspects++;
            const h = g.hubMap[hubId];
            const chips = h.cards.length
                ? h.cards.map(c => `<span class="sw-chip">${c.name}${c.copies > 1 ? ` ×${c.copies}` : ''}</span>`).join('')
                : `<span class="sw-chip is-dim">No cards in this cluster yet</span>`;
            box.innerHTML = `<div class="sw-insp-head"><strong style="color:${h.color}">${h.icon} ${h.name} Cluster (${h.count} cards)</strong></div>` +
                `<div class="sw-chips">${chips}</div><p class="sw-tip">💡 ${h.draftTip}</p>`;
            SFX.play?.('click');
        },

        inspectCard(cid) {
            const g = this._lastGraph;
            const box = document.querySelector('#game-popover .sw-inspector');
            if (!g || !box) return;
            const cn = g.cardNodes.find(n => n.cid === cid);
            if (!cn) return;
            this.stats.inspects++;
            const tagBadges = cn.tags.length
                ? cn.tags.map(t => `<span class="sw-chip" style="border-color:${g.hubMap[t].color}">${g.hubMap[t].icon} ${g.hubMap[t].name}</span>`).join('')
                : `<span class="sw-chip is-orphan">⚠️ Orphan Card (Consider Campfire Purge)</span>`;
            box.innerHTML = `<div class="sw-insp-head"><strong>${cn.name} (${cn.cost}⚡ · ${cn.type.toUpperCase()})</strong><span>${cn.tags.length >= 2 ? '✦ MULTI-SYNERGY BRIDGE' : 'Deck Node'}</span></div>` +
                `<div class="sw-chips">${tagBadges}</div><p class="sw-tip">${cn.desc}</p>`;
            SFX.play?.('click');
        },

        openModal(state = (typeof S !== 'undefined' ? S : null)) {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const g = this.buildGraph(state);
            const topHub = g.activeHubs[0];
            const orphanTxt = g.orphans.length
                ? `⚠️ ${g.orphans.length} Orphan card(s): ${g.orphans.slice(0, 4).map(o => o.name).join(', ')}`
                : '✅ Zero Orphan cards — every single card feeds an active synergy hub!';
            const defaultInsp = topHub
                ? `<div class="sw-insp-head"><strong style="color:${topHub.color}">${topHub.icon} Primary Core: ${topHub.name} (${topHub.count} cards)</strong><span>Click any node above to inspect</span></div><p class="sw-tip">💡 ${topHub.draftTip}</p>`
                : `<p class="sw-tip">Start a run or load a Deck Blueprint to populate your live Synergy Web!</p>`;

            G.popShow('🕸️ Interactive Deck Synergy Web Visualizer',
                `<section class="sw-modal">` +
                `<div class="sw-kpis">` +
                `<span><b>${g.totalCards}</b>Deck Cards</span>` +
                `<span><b>${g.cohesion}%</b>Synergy Cohesion</span>` +
                `<span><b>${g.bridgeCards}</b>Bridge Cards</span>` +
                `<span><b>${Object.keys(g.bridges).length}</b>Cross-Links</span>` +
                `</div>` +
                `<div class="sw-canvas-wrap">${this.renderSvg(g)}</div>` +
                `<div class="sw-inspector">${defaultInsp}</div>` +
                `<div class="sw-orphan-bar">${orphanTxt}</div>` +
                `</section>`, null, 'Close Web');
            SFX.play?.('click');
            return true;
        }
    };

    window.SynergyWeb = SynergyWeb;
})();
