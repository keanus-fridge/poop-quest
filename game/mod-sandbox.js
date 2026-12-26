// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LX — ACT II FINALE)
// CUSTOM CARD & BOSS JSON MOD SANDBOX (IMPORT · VALIDATE · PLAYTEST!)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const SAMPLE_CARD_JSON = JSON.stringify({
        id: 'mod_plasma_plunger',
        name: 'Plasma Plunger Nova',
        cost: 1,
        type: 'attack',
        val: 16,
        desc: 'Custom Mod · Deal 16 plasma damage & gain +4 Block!',
        ink: '#ff66e8'
    }, null, 2);

    const SAMPLE_BOSS_JSON = JSON.stringify({
        name: 'Lord Biohazard',
        maxHp: 185,
        poise: 4,
        intro: 'Custom Mod Boss · Enter the toxic quarantine chamber!',
        moves: [
            { name: 'Bio-Sludge Slam', type: 'attack', val: 14 },
            { name: 'Quarantine Shield', type: 'block', val: 14 },
            { name: 'Acidic Twin Barrage', type: 'multi', val: 6, hits: 2 }
        ]
    }, null, 2);

    const ModSandbox = {
        SAMPLE_CARD_JSON,
        SAMPLE_BOSS_JSON,
        customCards: [],
        customBosses: [],
        stats: { cardsImported: 0, bossesImported: 0 },

        importCard(rawJson, addToHand = true) {
            let obj;
            try { obj = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson; }
            catch (e) { return { ok: false, error: `Invalid JSON: ${e.message}` }; }

            const id = String(obj?.id || '').trim().replace(/[^a-z0-9_]/gi, '_');
            const name = String(obj?.name || '').trim().slice(0, 36);
            const type = ['attack', 'block', 'skill', 'power'].includes(obj?.type) ? obj.type : 'attack';
            const cost = Math.max(0, Math.min(5, Math.floor(Number(obj?.cost) || 0)));
            const val = Math.max(1, Math.min(99, Math.floor(Number(obj?.val) || 8)));
            const desc = String(obj?.desc || `Custom ${type} (${val})`).slice(0, 110);
            const ink = /^#[0-9a-f]{3,6}$/i.test(String(obj?.ink || '')) ? obj.ink : '#ff78e8';
            if (!id || !name) return { ok: false, error: 'Card JSON requires valid "id" and "name".' };

            const cardDef = { name, cost, type, val, desc, em: 'MOD', customMod: true };
            if (typeof CARDS !== 'undefined') CARDS[id] = cardDef;
            if (typeof CardProps !== 'undefined' && CardProps.defs) {
                CardProps.defs[id] = {
                    ink, tag: name.toUpperCase(), sub: desc, word: 'MODDED!',
                    motion: type === 'block' ? 'guard' : 'punch',
                    fx: type === 'block' ? 'shield' : 'crimsonRage',
                    sfx: type === 'block' ? 'shield' : 'punch',
                    size: [148, 148],
                    svg: `<svg viewBox="0 0 160 160"><polygon points="80,14 142,48 142,112 80,146 18,112 18,48" fill="${ink}" stroke="#fff4d2" stroke-width="5"/><circle cx="80" cy="80" r="26" fill="#141826" stroke="#ffe078" stroke-width="4"/><text x="80" y="88" text-anchor="middle" fill="#fff6dc" font-size="22" font-weight="900">MOD</text></svg>`
                };
            }
            if (!this.customCards.includes(id)) this.customCards.push(id);
            this.stats.cardsImported++;

            if (addToHand && typeof S !== 'undefined' && typeof mkInst === 'function') {
                const inst = mkInst(id);
                if (S.screen === 'fight' && Array.isArray(S.hand) && S.hand.length < 10) {
                    S.hand.push(inst);
                    G.updateFightUI?.();
                } else if (Array.isArray(S.deck)) {
                    S.deck.push(inst);
                }
            }
            G.addLog?.(`🧩 MOD LAB · Imported Custom Card "${name}" (${cost}⚡ ${type.toUpperCase()} · ${val})!`, 'heal');
            SFX.play?.('loot');
            return { ok: true, id, card: cardDef };
        },

        importBoss(rawJson, launchNow = false) {
            let obj;
            try { obj = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson; }
            catch (e) { return { ok: false, error: `Invalid JSON: ${e.message}` }; }

            const name = String(obj?.name || '').trim().slice(0, 40);
            const maxHp = Math.max(25, Math.min(999, Math.floor(Number(obj?.maxHp) || 160)));
            const poise = Math.max(2, Math.min(8, Math.floor(Number(obj?.poise) || 4)));
            const intro = String(obj?.intro || 'Custom Boss Challenge!').slice(0, 120);
            const rawMoves = Array.isArray(obj?.moves) && obj.moves.length ? obj.moves : [{ name: 'Mod Strike', type: 'attack', val: 12 }];
            const moves = rawMoves.slice(0, 5).map(m => ({
                name: String(m?.name || 'Strike').slice(0, 32),
                type: ['attack', 'block', 'multi'].includes(m?.type) ? m.type : 'attack',
                val: Math.max(1, Math.min(60, Math.floor(Number(m?.val) || 10))),
                hits: Math.max(1, Math.min(5, Math.floor(Number(m?.hits) || 2)))
            }));
            if (!name) return { ok: false, error: 'Boss JSON requires a valid "name".' };

            const baseSprite = (typeof ENEMIES !== 'undefined' && ENEMIES[0]) ? ENEMIES[0] : {};
            const bossDef = {
                ...baseSprite,
                name, maxHp, hp: maxHp, intro, isElite: true, customMod: true,
                _customPoise: poise,
                moves
            };
            this.customBosses = this.customBosses.filter(b => b.name !== name);
            this.customBosses.push(bossDef);
            this.stats.bossesImported++;

            if (launchNow && typeof S !== 'undefined' && typeof G !== 'undefined') {
                document.getElementById('game-popover')?.hidePopover?.();
                S._corridorEnemy = bossDef;
                G.startFight(false, 'mod-boss');
                if (S.enemy) {
                    S.enemy.name = name;
                    S.enemy.maxHp = maxHp;
                    S.enemy.hp = maxHp;
                    S.enemy._poise = poise;
                    S.enemy._maxPoise = poise;
                    G.updateFightUI?.();
                }
            }
            G.addLog?.(`🧩 MOD LAB · Loaded Custom Boss "${name}" (${maxHp} HP · ${poise} Poise)!`, 'sys');
            SFX.play?.('loot');
            return { ok: true, boss: bossDef };
        },

        resetMods() {
            this.customCards.forEach(id => {
                if (typeof CARDS !== 'undefined' && CARDS[id]?.customMod) delete CARDS[id];
                if (typeof CardProps !== 'undefined' && CardProps.defs?.[id]) delete CardProps.defs[id];
            });
            this.customCards = [];
            this.customBosses = [];
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            G.popShow('🧩 Custom Card & Boss JSON Mod Sandbox',
                `<section class="ms-modal">` +
                `<p class="ms-sub">Create, validate &amp; instantly playtest custom JSON Cards and Boss encounters right inside the live engine!</p>` +
                `<div class="ms-grid">` +
                `<div class="ms-col"><h4>🃏 Custom Card JSON</h4>` +
                `<textarea id="ms-card-json" class="ms-ta" rows="9">${SAMPLE_CARD_JSON}</textarea>` +
                `<button type="button" class="ms-btn" onclick="const r=ModSandbox.importCard(document.getElementById('ms-card-json').value,true);document.getElementById('ms-status').textContent=r.ok?'✓ Imported Card: '+r.card.name:r.error;">✨ Import Card into Deck/Hand</button></div>` +
                `<div class="ms-col"><h4>👹 Custom Boss JSON</h4>` +
                `<textarea id="ms-boss-json" class="ms-ta" rows="9">${SAMPLE_BOSS_JSON}</textarea>` +
                `<button type="button" class="ms-btn ms-btn-boss" onclick="const r=ModSandbox.importBoss(document.getElementById('ms-boss-json').value,true);if(!r.ok)document.getElementById('ms-status').textContent=r.error;">⚔️ Playtest Custom Boss Now</button></div>` +
                `</div>` +
                `<div class="ms-foot"><span id="ms-status">Loaded Mods: <b>${this.customCards.length}</b> Cards · <b>${this.customBosses.length}</b> Bosses</span>` +
                `<button type="button" class="ms-reset" onclick="ModSandbox.resetMods();ModSandbox.openModal()">↺ Reset Custom Mods</button></div>` +
                `</section>`, null, 'Close Mod Lab');
            SFX.play?.('click');
            return true;
        }
    };

    window.ModSandbox = ModSandbox;
})();
