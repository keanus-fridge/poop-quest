"""Live Chrome QA for Tactical Normal, Pro Hard (90-95% efficiency), Throne Perks (6), and Nightmare Trials (5)."""
import os, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

SCRATCH = Path(r'D:\1 Nico\1 lx - Kong version\999 Saved Projects (cat automations, games)\pq-qa-mythic')
SCRATCH.mkdir(parents=True, exist_ok=True)
URL = 'http://127.0.0.1:38257/index.html'

def run_test():
    errors = []
    os.environ['TEMP'] = os.environ['TMP'] = os.environ['TMPDIR'] = str(SCRATCH)
    profile = tempfile.mkdtemp(prefix='diff-qa-', dir=str(SCRATCH))
    with sync_playwright() as pw:
        ctx = pw.chromium.launch_persistent_context(
            profile, channel='chrome', headless=True,
            viewport={'width': 1440, 'height': 810},
            args=['--autoplay-policy=no-user-gesture-required']
        )
        p = ctx.pages[0]
        p.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
        p.on('console', lambda m: errors.append(f'console.error: {m.text}') if m.type == 'error' else None)

        p.goto(URL, wait_until='domcontentloaded', timeout=45000)
        p.wait_for_selector('#btn-start', timeout=15000)

        # 1. Verify Title mode descriptions & 6 Throne Workshop upgrades + 5 Trials
        meta_info = p.evaluate("""() => ({
            upgrades: THRONE_UPGRADES.map(u => u.id),
            trials: Legacy.trials.map(t => [t[0], t[1], t[2], t[3]])
        })""")
        print("PROGRESSION META:", meta_info)
        assert len(meta_info['upgrades']) == 6, f"Expected 6 Throne upgrades, got {meta_info['upgrades']}"
        assert len(meta_info['trials']) == 5 and meta_info['trials'][-1][0] == 'Sacred Nightmare', f"Expected 5 Nightmare trials, got {meta_info['trials']}"

        # 2. HOUSE PREP STRIP & NORMAL MODE (Just Chilling): Fight 1 Cat Ninja should punish sloppy no-block play to death!
        OUT = Path(r'D:\1 Nico\1 lx - Kong version\999 Saved Projects (cat automations, games)\poopgame - Directors Cut\proof')
        p.click('#btn-start')
        p.wait_for_selector('#s-house.active', timeout=10000)
        p.evaluate("() => { G.quickAutoPrep(); }")
        p.wait_for_timeout(250)
        house_prep = p.evaluate("() => document.querySelector('#s-house .th-house-prep')?.innerText?.replace(/\\n/g, ' · ')")
        p.screenshot(path=OUT / 'th-house.png')
        print("HOUSE PREP STRIP:", house_prep)
        assert house_prep and 'NORMAL' in house_prep.upper() and 'SEALS' in house_prep.upper(), f"House Prep strip missing: {house_prep}"
        p.evaluate("() => { S.difficulty = 'chill'; S.corridorZonesCleared = 0; S.mapCurrent = 'n0'; S._corridorEnemy = ENEMIES[0]; G.startFight(false, 'n0'); }")
        p.wait_for_selector('#s-fight.active', timeout=10000)
        p.wait_for_timeout(400)
        norm = p.evaluate("""() => {
            const brambleBlk = S.block;
            S.block = 0; // Measure raw unblocked Normal scaling
            const mv1 = G.nextEnemyMove();
            const st1 = G.enemyStrike(mv1);
            S.cardsPlayedThisTurn = 3; S.playedGuard = false;
            const st1Hot = G.enemyStrike(mv1);
            const normExtra = Tide.extra(S);
            S.cardsPlayedThisTurn = 0;
            S.enemy.phaseIdx = 1;
            const mv2 = G.nextEnemyMove();
            const st2 = G.enemyStrike(mv2);
            S.enemy.phaseIdx = 0;
            return { hp: S.enemy.hp, blk: S.enemy.block, heroHp: S.hero.hp, brambleBlk, t1: st1.damage, t1Hot: st1Hot.damage, normExtra, t2: st2.damage, twoTurnDmg: st1.damage + st2.damage, normFury: Regent.threshold() };
        }""")
        print("NORMAL FIGHT 1 (Cat Ninja):", norm)
        assert norm['hp'] == 58 and norm['blk'] == 4 and norm['brambleBlk'] >= 3, f"Expected sharpened Normal Cat Ninja 58 HP + 4 Block & Bramble +3 Block, got {norm}"
        assert norm['t1'] == 14 and norm['normExtra'] == 2 and norm['t1Hot'] == 18 and norm['t2'] == 18, f"Expected 14 (18 unguarded) + 18 incoming on Normal, got {norm}"
        assert norm['twoTurnDmg'] > norm['heroHp'] and abs(norm['normFury'] - 0.60) < 0.001, f"Normal Fight 1 lethality / 60% Fury check failed: {norm}"

        # 3. PRO HARD MODE (panic): Cat Ninja +75% HP, +5 ATK, 6 opening armor, +4/hit unguarded penalty!
        p.evaluate("() => { S.difficulty = 'panic'; S.corridorZonesCleared = 0; S.mapCurrent = 'n0'; S._corridorEnemy = ENEMIES[0]; G.startFight(false, 'n0'); }")
        p.wait_for_timeout(400)
        hard = p.evaluate("""() => {
            S.block = 0; // Measure raw unblocked Hard scaling
            const mv1 = G.nextEnemyMove();
            const st1 = G.enemyStrike(mv1);
            // Simulate 3 unguarded cards -> Tide.extra must add +4/hit!
            S.cardsPlayedThisTurn = 3; S.playedGuard = false;
            const stHot = G.enemyStrike(mv1);
            S.cardsPlayedThisTurn = 0;
            S.enemy.phaseIdx = 1;
            const st2 = G.enemyStrike(G.nextEnemyMove());
            S.enemy.phaseIdx = 0;
            return {
                hp: S.enemy.hp, blk: S.enemy.block,
                t1: st1.damage, t1Hot: stHot.damage, extra: Tide.extra({ difficulty: 'panic', playedGuard: false, cardsPlayedThisTurn: 3 }),
                t2: st2.damage, furyThreshold: Regent.threshold()
            };
        }""")
        print("PRO HARD FIGHT 1 (Cat Ninja):", hard)
        assert hard['hp'] == 70 and hard['blk'] == 6, f"Expected Hard Cat Ninja 70 HP + 6 Block, got {hard}"
        assert hard['t1'] == 18 and hard['extra'] == 4 and hard['t1Hot'] == 26, f"Expected 18 dmg / 26 hot on Hard, got {hard}"
        assert hard['t2'] == 24, f"Expected 24 dmg on T2 Hard, got {hard}"
        assert abs(hard['furyThreshold'] - 0.70) < 0.001, f"Expected 70% Fury threshold on Hard, got {hard}"

        # 4. PRO HARD MEGA CAT BOSS + Sacred Nightmare Trial (Win 4)
        p.evaluate("() => { S.difficulty = 'panic'; S.trial = 4; S.corridorZonesCleared = 3; G.startFight(true, 'n9'); }")
        p.wait_for_timeout(300)
        boss_nm = p.evaluate("() => ({ hp: S.enemy.hp, blk: S.enemy.block, atkBonus: S.enemy.atkBonus, t1: G.enemyStrike(G.nextEnemyMove()).damage })")
        print("PRO HARD + SACRED NIGHTMARE MEGA CAT:", boss_nm)
        assert boss_nm['hp'] > 450 and boss_nm['blk'] == 16 and boss_nm['atkBonus'] >= 10, f"Nightmare Mega Cat scaling wrong: {boss_nm}"

        # 5. MAXED THRONE PERKS: verify all 6 perks apply & Folio.simulate reflects Gilded Training Block bonus!
        p.evaluate("""() => {
            S.difficulty = 'chill'; S.trial = 0; S.corridorZonesCleared = 0;
            S._throneApplied = false;
            S._throneLevels = { heatedSeat: 3, platinumPlating: 3, royalCistern: 3, ironArmrests: 3, gildedTraining: 3, secondBreakfast: 3 };
            S.hero.maxHp = 21; S.hero.hp = 21; S.atp = 0;
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
        }""")
        p.wait_for_timeout(300)
        perked = p.evaluate("""() => {
            const gCard = mkInst('guard_up');
            const sim = Folio.simulate(gCard, cardDataForInstance(gCard));
            return {
                maxHp: S.hero.maxHp, atp: S.atp, openBlk: S.block, str: S.hero.buffs.strength,
                limit: S.pounceCharge, blkBonus: S._throneBlockBonus, winHeal: S._throneVictoryHeal,
                guardPreviewBlk: sim.block
            };
        }""")
        print("MAXED THRONE PERKS:", perked)
        assert perked['maxHp'] == 30 and perked['atp'] == 45 and perked['openBlk'] == 9, f"Throne HP/ATP/Block failed (expected 6 Iron Armrests + 3 Bramble Shield = 9): {perked}"
        assert perked['str'] == 1 and perked['limit'] == 1 and perked['blkBonus'] == 1 and perked['winHeal'] == 6, f"Gilded Training/Second Breakfast failed: {perked}"
        assert perked['guardPreviewBlk'] >= 7, f"Folio.simulate should include Gilded Training +1 Block: {perked}"

        # 6. TACTICS HUD: Verify live LETHAL!, PARRY!, BREAKER pills, Live DMC Rank Meter, Low-HP pulse, and Victory S+ Grade Seal!
        p.evaluate("""() => {
            S.difficulty = 'panic'; S.trial = 0; S.corridorZonesCleared = 0;
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            if (typeof PartySurvival !== 'undefined') PartySurvival.setTarget('hero');
            S.energy = 6; S.block = 4;
            S.hero.hp = 6; S.hero.maxHp = 21; // <= 35% -> triggers Low-HP danger pulse!
            S.enemy.hp = 10; S.enemy.block = 0;
            S.hand = [mkInst('precision'), mkInst('guard_up'), mkInst('fiber_shield')];
            G.updateFightUI();
        }""")
        # Trigger reactive Boss Banter + Live Enemy HP Cut Preview Bar + capture!
        p.evaluate("() => { TacticsHUD.banter('parry'); const atk = document.querySelector('#hand-area .card.card-attack:not(.unafford)'); if (atk) TacticsHUD.previewCard(atk); }")
        p.wait_for_timeout(300)
        th_info = p.evaluate("""() => ({
            pills: [...document.querySelectorAll('#hand-area .th-pill')].map(n => n.textContent),
            lowHp: document.getElementById('s-fight')?.classList.contains('th-low-hp'),
            banter: document.querySelector('#s-fight .th-banter')?.innerText?.replace(/\\n/g, ': '),
            nextMove: document.querySelector('#enemy-box .th-next-move')?.innerText?.replace(/\\n/g, ' '),
            liveRank: document.querySelector('#s-fight .th-live-rank')?.innerText?.replace(/\\n/g, ' '),
            endWarn: document.getElementById('btn-end-turn')?.dataset?.warn,
            endLabel: document.getElementById('btn-end-turn')?.textContent,
            hasCutBar: !!document.getElementById('hp-bar-preview')
        })""")
        p.screenshot(path=OUT / 'th-badges.png')
        assert th_info['hasCutBar'], f"Expected live Enemy HP Cut Preview bar on Attack card hover: {th_info}"

        # 6b. Verify Part XVI Rich Status Chips, Clickable Live Efficiency Modal & Map Two-Phase Boss Threat Tag!
        part16 = p.evaluate("""() => {
            S.enemy.buffs.vuln = 2;
            S.enemy.buffs.poison = 3;
            G.updateFightUI();
            const vulnChip = document.querySelector('#enemy-box .fight-status-chip[data-status="vuln"]');
            const hasStatusTip = !!(vulnChip && (vulnChip.title || '').includes('+50%'));
            const rankBtn = document.querySelector('#s-fight .th-live-rank');
            if (rankBtn) rankBtn.click();
            const effOpen = (document.getElementById('pop-title')?.textContent || '').includes('Tactical Mastery');
            document.getElementById('game-popover')?.hidePopover?.();
            // Check Map Two-Phase Threat Tag on Goldie (n14)
            G.showMap();
            Director.preview('n14');
            const mapP2 = document.querySelector('#map-route-brief .th-map-p2')?.textContent || '';
            // Restore exact step 6 lethal-hover fight state cleanly for step 7
            S.difficulty = 'panic'; S.mapCurrent = 'n0'; S._corridorEnemy = ENEMIES[0]; G.startFight(false, 'n0');
            if (typeof PartySurvival !== 'undefined') PartySurvival.setTarget('hero');
            S.energy = 6; S.block = 4; S.hero.hp = 6; S.hero.maxHp = 21;
            S.enemy.hp = 10; S.enemy.block = 0;
            S.hand = [mkInst('precision'), mkInst('guard_up'), mkInst('fiber_shield')];
            G.updateFightUI();
            return { hasStatusTip, effOpen, mapP2, hasDashFn: typeof G.corridorDash === 'function' };
        }""")
        print("PART XVI STATUS CHIPS, RANK BREAKDOWN & MAP P2 INTEL:", part16)
        assert part16['hasStatusTip'] and part16['effOpen'] and '2-PHASE' in part16['mapP2'] and part16['hasDashFn'], f"Part XVI polish checks failed: {part16}"
        print("TACTICS HUD BADGES, LIVE-RANK, END-WARN, NEXT-MOVE, BANTER & LOW-HP:", th_info)
        assert 'LETHAL!' in th_info['pills'] and th_info['lowHp'] and th_info['banter'] and th_info['nextMove'] and th_info['liveRank'], f"Missing TacticsHUD widgets: {th_info}"
        assert th_info['endWarn'] == 'lethal' and 'LETHAL' in th_info['endLabel'], f"Expected Smart End-Turn LETHAL guardrail: {th_info}"

        # Verify Live Arena Center-Stage Combat Forecast on Hand Card Hover!
        forecast_info = p.evaluate("""() => {
            const firstCard = document.querySelector('#hand-area .card');
            TacticsHUD.previewCard(firstCard);
            const el = document.querySelector('#s-fight .f-arena .th-forecast');
            return { text: el?.textContent || '', tone: el?.dataset?.tone || '' };
        }""")
        p.wait_for_timeout(160)
        p.screenshot(path=OUT / 'th-forecast.png')
        print("LIVE ARENA FORECAST ON HOVER:", forecast_info)
        assert forecast_info['tone'] == 'lethal' and 'LETHAL FINISH' in forecast_info['text'], f"Expected LETHAL FINISH forecast on hover: {forecast_info}"

        # Win flawlessly -> verify S+ Tactical Efficiency Grade Seal + Bonus ATP on Victory Overlay!
        p.evaluate("""() => {
            S.hero.hp = S.hero.maxHp;
            TacticsHUD.onFightStart();
            TacticsHUD.onParry();
            S.enemy.hp = 1;
            G.playHandSlot(0);
        }""")
        p.wait_for_selector('#victory-overlay.active .th-grade-banner', timeout=10000)
        p.wait_for_timeout(450)
        grade_info = p.evaluate("""() => ({
            grade: TacticsHUD.stats.lastGrade,
            pct: TacticsHUD.stats.lastPct,
            bonusAtp: TacticsHUD.stats.bonusAtp,
            text: document.querySelector('#victory-overlay .th-grade-banner')?.innerText?.replace(/\\n/g, ' · '),
            synTags: [...document.querySelectorAll('#victory-overlay .th-syn-row')].map(n => n.innerText.replace(/\\n/g, ' '))
        })""")
        p.screenshot(path=OUT / 'th-victory.png')
        print("VICTORY TACTICAL GRADE & SYNERGY TAGS:", grade_info)
        assert grade_info['grade'] in ('S+', 'S') and grade_info['pct'] >= 90 and grade_info['bonusAtp'] >= 6, f"Expected S+/S grade + bonus ATP: {grade_info}"
        assert len(grade_info['synTags']) >= 1, f"Expected Draft Synergy tags on Victory cards: {grade_info}"

        # Verify Map Full-Deck Inspector button + modal + interactive filter tabs!
        map_info = p.evaluate("""() => {
            ['basic_punch', 'guard_up', 'hot_sauce', 'spicy', 'overclock', 'double_flush'].forEach(cid => S.deck.push(mkInst(cid)));
            G.show('map');
            G.buildMap();
            return {
                btnText: document.getElementById('map-deck-btn')?.textContent,
                rankText: document.getElementById('map-rank-chip')?.innerText?.replace(/\\n/g, ' ')
            };
        }""")
        p.wait_for_timeout(200)
        p.screenshot(path=OUT / 'th-map.png')
        deck_info = p.evaluate("""() => {
            TacticsHUD.openDeckModal();
            const modalItems = document.querySelectorAll('#game-popover .th-deck-item').length;
            const avgText = document.querySelector('#game-popover .th-deck-avg')?.textContent || '';
            const blkBtn = document.querySelector('#game-popover .th-deck-filter[data-filter="block"]');
            blkBtn?.click();
            const visibleBlocks = [...document.querySelectorAll('#game-popover .th-deck-item')].filter(n => !n.hidden).length;
            document.querySelector('#game-popover .th-deck-filter[data-filter="all"]')?.click();
            return { modalItems, avgText, visibleBlocks };
        }""")
        deck_info.update(map_info)
        p.wait_for_timeout(200)
        p.screenshot(path=OUT / 'th-deck.png')
        print("MAP DECK INSPECTOR:", deck_info)
        assert deck_info['btnText'] and 'Deck (' in deck_info['btnText'] and deck_info['modalItems'] >= 8, f"Map Deck Inspector failed: {deck_info}"
        assert deck_info['visibleBlocks'] >= 2 and 'AVG' in deck_info['avgText'], f"Deck filter tabs / avg cost failed: {deck_info}"
        assert deck_info['rankText'] and 'S+' in deck_info['rankText'], f"Map Run Rank badge missing: {deck_info}"

        # Verify End-of-Run Tactical Report Card & Defeat Tactical Autopsy on #s-result!
        run_card = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            S.result = { score: 12000, tier: FLUSH_TIERS[0], mode: 'constipation', p: 7, royalSealsEarned: 2, royalSealsTotal: 4, ascensionScoreBonus: 100, ascensionUnlocked: 1, difficulty: 'panic', trial: 0 };
            S._defeatInfo = { enemyName: 'Cat Ninja', turn: 2, mode: 'constipation', enemyHpLeft: 14, enemyMaxHp: 68, unusedTagIn: true, unusedLimit: false };
            localStorage.setItem('dc1_pq_throne_meta_v1', JSON.stringify({ seals: 4, levels: {}, unlockedAscension: 1, difficulty: 'panic' }));
            G.showResult();
            return {
                report: document.querySelector('#s-result .th-run-report')?.innerText?.replace(/\\n/g, ' · '),
                autopsy: document.querySelector('#s-result .th-autopsy')?.innerText?.replace(/\\n/g, ' · '),
                cta: document.querySelector('#s-result .th-autopsy-cta')?.textContent || ''
            };
        }""")
        p.wait_for_timeout(220)
        p.screenshot(path=OUT / 'th-autopsy.png')
        print("RUN REPORT & AUTOPSY:", run_card)
        assert run_card['report'] and 'RUN TACTICAL MASTERY' in run_card['report'].upper(), f"Missing Run Report Card: {run_card}"
        assert run_card['autopsy'] and 'CAT NINJA' in run_card['autopsy'].upper() and 'THRONE WORKSHOP' in run_card['cta'].upper(), f"Missing Defeat Autopsy / Workshop CTA: {run_card}"

        # Wave XVIII: Verify Veteran Run Archive auto-record, 1-click Copy Build, Hall of Fame hook & 20/20 Enemy Banter!
        wave18 = p.evaluate("""() => {
            const copyBtn = document.querySelector('#s-result .va-res-copy');
            const openBtn = document.querySelector('#s-result .va-res-open');
            copyBtn?.click();
            const copiedText = VeteranArchive._lastCopied || '';
            const savedCount = VeteranArchive.read().length;
            VeteranArchive.open('all');
            const modalCards = document.querySelectorAll('#game-popover .va-card').length;
            const proTab = document.querySelector('#game-popover .va-tab[data-f="panic"]');
            proTab?.click();
            const proCards = document.querySelectorAll('#game-popover .va-card').length;
            document.querySelector('#game-popover .va-tab[data-f="all"]')?.click();
            const allEnemiesHaveBanter = ENEMIES.every(e => !!TacticsHUD.lines?.[e.name]?.intro?.length);
            return { hasBtns: !!(copyBtn && openBtn), copiedText, savedCount, modalCards, proCards, allEnemiesHaveBanter, enemyCount: ENEMIES.length };
        }""")
        p.wait_for_timeout(200)
        p.screenshot(path=OUT / 'va-archive.png')
        fame_has_btn = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            G.showFame();
            return !!document.querySelector('#s-fame .va-fame-btn');
        }""")
        wave18['fameHasBtn'] = fame_has_btn
        print("WAVE XVIII VETERAN ARCHIVE & 20/20 BANTER:", {k: v for k, v in wave18.items() if k != 'copiedText'})
        assert wave18['hasBtns'] and wave18['savedCount'] >= 1 and wave18['modalCards'] >= 1 and wave18['proCards'] >= 1, f"VeteranArchive UI failed: {wave18}"
        assert 'POOP QUEST: SACRED FLUSH' in wave18['copiedText'] and 'PRO HARD' in wave18['copiedText'] and 'Cat Ninja' in wave18['copiedText'], f"Copy Build text wrong: {wave18['copiedText']}"
        assert wave18['fameHasBtn'] and wave18['allEnemiesHaveBanter'], f"Fame hook or 20/20 enemy banter failed: {wave18}"

        # Wave XIX: Verify 4-Choice Porcelain Rift with >=2 Shrine Dilemmas, Blood-Porcelain Pact execution, Save/Resume & Endless Royal Descent Loop II!
        rift_ui = p.evaluate("""() => {
            // Ensure real-run metadata so Journey.encode/decode validates identically to a live dungeon run
            if (!S.heroClass) S.heroClass = 'Gut Knight';
            if (!S.dietaryArchetype?.tag) S.dietaryArchetype = { tag: 'Balanced' };
            S._weaponChoices = Journey.weapons(S.heroClass, S.dietaryArchetype);
            if (!S._weaponChoices.some(w => w.id === S.weapon)) S.weapon = S._weaponChoices[0].id;
            S.mapCleared = [];
            S.mapCurrent = null;
            S._riftEventChoices = {};
            G.show('map');
            G.buildMap();
            G.doEvent('n2');
            return {
                totalOffers: document.querySelectorAll('#game-popover .rift-event-choice').length,
                dilemmaOffers: document.querySelectorAll('#game-popover .rift-event-choice.is-dilemma').length,
                saveDecodedOk: !!Journey.decode(Journey.encode())
            };
        }""")
        p.wait_for_timeout(220)
        p.screenshot(path=OUT / 'va-rift-dilemmas.png')
        wave19 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();

            // 2. Test Blood-Porcelain Pact dilemma directly
            S.hero.hp = 15; S.charms = [];
            FieldKit.ensure(S);
            const aegPre = S.supplies.aegis;
            const pactRes = RIFT_EVENT_REWARDS.find(r => r.id === 'blood_porcelain_pact').apply(S);
            const pactOk = S.hero.hp === 11 && S.charms.length === 1 && S.supplies.aegis === aegPre + 1;

            // 3. Test Boss Victory -> Endless Royal Descent Loop II!
            S.result = { score: 25000, tier: FLUSH_TIERS[0], mode: 'boss_win', p: 4, royalSealsEarned: 5, royalSealsTotal: 9, ascensionScoreBonus: 100, ascensionUnlocked: 1, difficulty: 'panic', trial: 0 };
            S._archiveRecorded = false;
            G.showResult();
            const hasEndlessBtn = !!document.querySelector('#s-result .va-endless-btn');
            const loopRes = G.startEndlessLoop();
            const mapLoopChip = document.getElementById('map-loop-chip')?.textContent || '';
            const decodedLoop = Journey.decode(Journey.encode());
            const loopSave = decodedLoop?.state?.endlessLoop || decodedLoop?.endlessLoop || 0;
            // Verify Loop II scales enemy HP (+35%) & ATK (+3) & Opening Block (+4) & HUD badge!
            S.difficulty = 'chill';
            S.corridorZonesCleared = 0;
            S._corridorIsElite = false;
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            const loop2Hp = S.enemy.maxHp;
            const loop2Blk = S.enemy.block;
            const loopBadge = document.getElementById('fight-loop-badge')?.textContent || '';
            return { pactOk, pactRes, hasEndlessBtn, loopRes, mapLoopChip, loopSave, loop2Hp, loop2Blk, loopBadge };
        }""")
        wave19.update(rift_ui)
        print("WAVE XIX SHRINE DILEMMAS & ENDLESS LOOP II:", wave19)
        assert wave19['totalOffers'] == 4 and wave19['dilemmaOffers'] >= 2 and wave19['saveDecodedOk'], f"Rift Shrine Dilemmas failed: {wave19}"
        assert wave19['pactOk'], f"Blood-Porcelain Pact failed: {wave19}"
        assert wave19['hasEndlessBtn'] and wave19['loopRes'] == 2 and 'LOOP II' in wave19['mapLoopChip'] and wave19['loopSave'] == 2, f"Endless Loop II failed: {wave19}"
        assert wave19['loop2Hp'] >= 78 and wave19['loop2Blk'] >= 8 and 'LOOP II' in wave19['loopBadge'], f"Loop II combat scaling failed: {wave19}"

        # Wave XX: Verify 10-card hand ergonomics at 1024x768, Native Gamepad navigation & updated Hotkeys sheet!
        p.set_viewport_size({'width': 1024, 'height': 768})
        wave20 = p.evaluate("""() => {
            S.hand = ['basic_punch','guard_up','fiber_shield','hot_sauce','spicy','cold_cut','overclock','cleanse','double_flush','plunger_vendetta'].map(mkInst);
            S.energy = 6;
            G.updateFightUI();
            const ha = document.getElementById('hand-area');
            const wideAttr = ha?.dataset?.handSize || '';
            const firstRect = ha?.children?.[0]?.getBoundingClientRect();
            const lastRect = ha?.children?.[ha.children.length - 1]?.getBoundingClientRect();
            const noClip = !!(firstRect && lastRect && firstRect.left >= 0 && lastRect.right <= 1025);
            const hudH = Math.round(document.querySelector('#s-fight .f-hud')?.getBoundingClientRect()?.height || 999);
            const arenaH = Math.round(document.querySelector('#s-fight .f-arena')?.getBoundingClientRect()?.height || 0);

            // Simulate Gamepad D-pad Right (15), then Y (3) to open Dossier, then B (1) to close!
            const mkPad = (btnIdx = -1) => ({
                axes: [0, 0, 0, 0],
                buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: i === btnIdx, value: i === btnIdx ? 1 : 0 }))
            });
            GamepadNav._lastNavAt = 0;
            GamepadNav._prevBtns = [];
            const navRes = GamepadNav.step(mkPad(15), 1000);
            const hasGpFocus = !!document.querySelector('#hand-area .card.gp-focus');
            return { wideAttr, noClip, hudH, arenaH, navRes, hasGpFocus };
        }""")
        p.wait_for_timeout(160)
        p.screenshot(path=OUT / 'va-wide-hand.png')
        wave20_more = p.evaluate("""() => {
            const mkPad = (btnIdx = -1) => ({
                axes: [0, 0, 0, 0],
                buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: i === btnIdx, value: i === btnIdx ? 1 : 0 }))
            });
            const yRes = GamepadNav.step(mkPad(3), 1300);
            const dossierOpened = !!document.querySelector('#game-popover:popover-open .th-dossier-modal');
            const bRes = GamepadNav.step(mkPad(1), 1600);
            const dossierClosed = !document.querySelector('#game-popover:popover-open');

            // Verify Hotkeys sheet includes Controller & Corridor Quick-Dash
            TacticsHUD.openHotkeys();
            const hkText = document.getElementById('pop-body')?.textContent || '';
            document.getElementById('game-popover')?.hidePopover?.();
            return { yRes, dossierOpened, bRes, dossierClosed, hkHasPad: hkText.includes('Controller') && hkText.includes('Quick-Dash') };
        }""")
        wave20.update(wave20_more)
        print("WAVE XX GAMEPAD & 10-CARD 1024x768 ERGONOMICS:", wave20)
        assert wave20['wideAttr'] == 'wide' and wave20['noClip'] and wave20['hudH'] <= 50 and wave20['arenaH'] >= 220, f"10-card 1024x768 layout / HUD crush failed: {wave20}"
        assert wave20['navRes'] == 'nav' and wave20['hasGpFocus'] and wave20['yRes'] == 'dossier' and wave20['dossierOpened'] and wave20['bRes'] == 'close_popover' and wave20['dossierClosed'], f"GamepadNav failed: {wave20}"
        assert wave20['hkHasPad'], f"Hotkeys missing Controller/Quick-Dash: {wave20}"

        # Wave XXII: Verify Deterministic Daily & Custom Seeded Runs (identical drafts, shuffles, save/resume & Build Card stamp!)
        wave22 = p.evaluate("""() => {
            SeededRun.set('FLUSH-777');
            const d1 = G.rollRewardCards(3);
            const s1 = [1, 2, 3, 4, 5, 6, 7, 8]; G.shuffle(s1);
            SeededRun.resetStreams();
            const d2 = G.rollRewardCards(3);
            const s2 = [1, 2, 3, 4, 5, 6, 7, 8]; G.shuffle(s2);
            const draftSame = JSON.stringify(d1) === JSON.stringify(d2);
            const shuffleSame = JSON.stringify(s1) === JSON.stringify(s2);

            G.show('map');
            G.buildMap();
            const mapSeedChip = document.getElementById('map-seed-chip')?.textContent || '';
            const decoded = Journey.decode(Journey.encode());
            const seedSaved = decoded?.state?.runSeed || decoded?.runSeed || '';
            const buildText = VeteranArchive.formatBuildText(VeteranArchive.snapshotCurrent(S));
            SeededRun.set('');
            return { draftSame, shuffleSame, d1, mapSeedChip, seedSaved, hasBuildSeed: buildText.includes('SEED FLUSH-777') };
        }""")
        print("WAVE XXII DAILY & CUSTOM SEEDED RUNS:", wave22)
        assert wave22['draftSame'] and wave22['shuffleSame'], f"SeededRun non-deterministic: {wave22}"
        assert 'FLUSH-777' in wave22['mapSeedChip'] and wave22['seedSaved'] == 'FLUSH-777' and wave22['hasBuildSeed'], f"SeededRun UI/save/archive failed: {wave22}"

        # Wave XXIV: Verify Starting House Meal-to-Card Build Planner modal & dish rows!
        p.set_viewport_size({'width': 1280, 'height': 760})
        wave24 = p.evaluate("""() => {
            S.foods = ['Taco'];
            G.show('house');
            TacticsHUD.syncHousePrep();
            const btnText = document.getElementById('th-house-planner-btn')?.textContent || '';
            TacticsHUD.openHousePlanner();
            const rows = document.querySelectorAll('#game-popover .va-plan-row').length;
            const eatenRows = document.querySelectorAll('#game-popover .va-plan-row.is-eaten').length;
            const modalText = document.getElementById('pop-body')?.textContent || '';
            return { btnText, rows, eatenRows, hasLead: modalText.includes('Opening Draw:') && modalText.includes('Spicy Surprise') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-house-planner.png')
        p.evaluate("() => document.getElementById('game-popover')?.hidePopover?.()")
        print("WAVE XXIV HOUSE MEAL-TO-CARD BUILD PLANNER:", wave24)
        assert 'Build Guide (1/3)' in wave24['btnText'] and wave24['rows'] >= 6 and wave24['eatenRows'] == 1 and wave24['hasLead'], f"House Build Planner failed: {wave24}"

        # Wave XXV: Verify 7/7 Companion Combat Banter, Endless Loop II/III+ Curses & Chaos Draft Build!
        wave25 = p.evaluate("""() => {
            const chaos = TacticsHUD.chaosDraftHouse();
            document.getElementById('game-popover')?.hidePopover?.();
            const lp2 = TacticsHUD.loopProfile(2);
            const lp3 = TacticsHUD.loopProfile(3);
            const lp4 = TacticsHUD.loopProfile(4);
            const allCompsBanter = Object.values(COMPANIONS).every(c =>
                !!TacticsHUD.allyLines?.[c.name]?.intercept?.length &&
                !!TacticsHUD.allyLines?.[c.name]?.tagIn?.length &&
                !!TacticsHUD.allyLines?.[c.name]?.revive?.length
            );
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            const allyOk = TacticsHUD.allyBanter(COMPANIONS.moss_rabbit, 'intercept');
            const allyBubble = document.querySelector('#s-fight .th-banter.is-ally')?.innerText?.replace(/\\n/g, ': ') || '';
            return {
                chaosFoods: chaos.foods.length,
                chaosComps: chaos.companions.length,
                lp2Atp: lp2?.bonusAtp, lp3Str: lp3?.bossP2Str, lp4Str: lp4?.startStr,
                allCompsBanter, compCount: Object.keys(COMPANIONS).length, allyOk, allyBubble
            };
        }""")
        print("WAVE XXV 7/7 ALLY BANTER, LOOP CURSES & CHAOS DRAFT:", wave25)
        assert wave25['chaosFoods'] == 3 and wave25['chaosComps'] == 2, f"Chaos Draft failed: {wave25}"
        assert wave25['lp2Atp'] == 15 and wave25['lp3Str'] == 1 and wave25['lp4Str'] == 1, f"Loop III/IV+ Curses failed: {wave25}"
        assert wave25['allCompsBanter'] and wave25['compCount'] == 9 and wave25['allyOk'] and 'BRAMBLE' in wave25['allyBubble'].upper(), f"9/9 Companion Banter failed: {wave25}"

        # Wave XXVI: Verify 3 new high-synergy Veteran cards (69/69 CardProps!), Folio.note & Archive Deepest Loop / Fastest Win / Endless tab!
        wave26 = p.evaluate("""() => {
            S.companions = [COMPANIONS.star_fox, COMPANIONS.moss_rabbit];
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.hp = 100; S.enemy.maxHp = 100; S.enemy.block = 8; S.enemy.phaseTwo = true;
            // 1. Tag-Team Barrage with Squad Sync active (+6 bonus dmg & Draw 1)
            S._interceptUsedThisTurn = true;
            S.hand = [];
            S.deck = [mkInst('basic_punch'), mkInst('guard_up')];
            const handPre = S.hand.length;
            const hpPreTag = S.enemy.hp;
            G.applyCard(CARDS.tag_team_barrage);
            const tagDealt = hpPreTag - S.enemy.hp;
            const tagDrew = S.hand.length > handPre;

            // 2. Porcelain Bastion while Ally targeted (+5 extra Block & Ally +3 HP)
            PartySurvival.setAllyHp('star_fox', 8);
            PartySurvival.setTarget('star_fox');
            S.block = 0;
            G.applyCard(CARDS.porcelain_bastion);
            const bastBlk = S.block;
            const solaraAfter = PartySurvival.vital('star_fox').hp;

            // 3. Throne Breaker vs Phase II + Armor (strips 6 Block + deals 28+ dmg!)
            S.enemy.block = 6; S.enemy.hp = 100; S.enemy.phaseTwo = true;
            G.applyCard(CARDS.throne_breaker);
            const tbBlkLeft = S.enemy.block;
            const tbDmg = 100 - S.enemy.hp;

            // 4. Verify CardProps count >= 69 & VeteranArchive Endless Loop / Fastest Win records!
            const propCount = Object.keys(CardProps.defs || {}).length;
            S._runStartedAt = Date.now() - 125000;
            S.endlessLoop = 3;
            S.result = { score: 42000, tier: FLUSH_TIERS[0], mode: 'boss_win', p: 4 };
            S._archiveRecorded = false;
            VeteranArchive.record(S);
            const sum = VeteranArchive.summary();
            VeteranArchive.open('endless');
            const endlessCards = document.querySelectorAll('#game-popover .va-card').length;
            const modalTxt = document.getElementById('pop-body')?.textContent || '';
            document.getElementById('game-popover')?.hidePopover?.();
            return { tagDealt, tagDrew, bastBlk, solaraAfter, tbBlkLeft, tbDmg, propCount, deepestLoop: sum.deepestLoop, fastestWinSec: sum.fastestWinSec, endlessCards, hasDeepest: modalTxt.includes('Loop III') };
        }""")
        print("WAVE XXVI 3 NEW SYNERGY CARDS (69/69 PROPS) & ENDLESS LEADERBOARD:", wave26)
        assert wave26['tagDealt'] >= 8 and wave26['tagDrew'], f"Tag-Team Barrage failed: {wave26}"
        assert wave26['bastBlk'] >= 14 and wave26['solaraAfter'] == 11, f"Porcelain Bastion failed: {wave26}"
        assert wave26['tbBlkLeft'] == 0 and wave26['tbDmg'] >= 28, f"Throne Breaker failed: {wave26}"
        assert wave26['propCount'] >= 69 and wave26['deepestLoop'] >= 3 and wave26['fastestWinSec'] > 0 and wave26['endlessCards'] >= 1 and wave26['hasDeepest'], f"69/69 Props / Endless Archive failed: {wave26}"

        # Wave XXVII & XXVIII: Verify 8 Duel Summons (4x2 Pantheon Altar), 6 Hero Ultimates (+ live #btn-pounce label), 8-Combo Engine, Hand Glow, Target Reticle & Codex!
        wave27 = p.evaluate("""() => {
            // Unlock all Overdrives & Summons in test profile (800 XP, 6 Wins -> all 8 Summons & 6 Hero Ultimates!)
            Progression.write({ xp: 850, wins: 6, bossKills: ['The Mega Cat'], puzzlesCleared: [0, 1, 2], skin: 'veteran', limitStyle: 'flushstorm' });
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.hp = 140; S.enemy.maxHp = 140; S.enemy.block = 12;

            // 1. Verify ALL 4 new Hero Ultimates (Flushstorm, Thronefall, Void Siphon Requiem, Solar Porcelain Supernova) + live #btn-pounce!
            const flushPlan = Finale.plan('hero');
            Progression.toggleLimitStyle('thronefall');
            const thronePlan = Finale.plan('hero');
            Progression.toggleLimitStyle('void_requiem');
            const voidPlan = Finale.plan('hero');
            Progression.toggleLimitStyle('solar_supernova');
            const solarPlan = Finale.plan('hero');
            G.updateFightUI();
            const ultBtnText = document.getElementById('btn-pounce')?.textContent || '';

            // 2. Verify Iron Porcelain Golem, Plunger Valkyrie, Sovereign Bidet Seraph & Obsidian Sewer Behemoth + 8-Summon 4x2 Pantheon Altar!
            S.duel.echoes = [mkInst('basic_punch'), mkInst('guard_up')];
            const golemPlan = Duel.plan('golem', S.duel.echoes);
            const valkPlan = Duel.plan('valkyrie', S.duel.echoes);
            const seraphPlan = Duel.plan('seraph', S.duel.echoes);
            const behemothPlan = Duel.plan('behemoth', S.duel.echoes);
            Cistern.open(false);
            const altarSummons = document.querySelectorAll('#duel-table .legend-choice').length;
            return {
                flushName: flushPlan.name, flushShots: flushPlan.shots,
                throneName: thronePlan.name, throneRaw: thronePlan.raw,
                voidName: voidPlan.name, voidHeal: voidPlan.heal,
                solarName: solarPlan.name, solarShots: solarPlan.shots, solarBlk: solarPlan.block,
                ultBtnText,
                golemBlk: golemPlan.block, golemAnchor: golemPlan.anchor,
                valkShots: valkPlan.shots, valkName: valkPlan.name,
                seraphBlk: seraphPlan.block, seraphEnergy: seraphPlan.energy,
                behemothShots: behemothPlan.shots, behemothRaw: behemothPlan.raw,
                altarSummons,
                hasPantheonPortraits: !!(Cinema.portraits.iron_boar && Cinema.portraits.valkyrie && Cinema.portraits.seraph && Cinema.portraits.behemoth)
            };
        }""")
        p.wait_for_timeout(240)
        p.screenshot(path=OUT / 'va-duel-8summons.png')
        wave27_combo = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Verify 8-Combo Setup Engine (Bastion, Venom Detonation, Crack & Shatter, Alley-Oop, Stance Harmony, Overdrive + Hand Glow + Target Reticle + Codex!)
            ComboEngine.resetFight();
            S.enemy.hp = 140; S.enemy.block = 0; S.enemy.buffs.poison = 8; S.block = 0; S.energy = 3; S.cardsPlayedThisTurn = 1;
            S.hand = [mkInst('basic_punch'), mkInst('guard_up')];
            G.updateFightUI();

            // Arm Bastion Counter -> verify Hand Card Finisher Glow & Target Hit-Box Reticle!
            ComboEngine.onCardPlayed(CARDS.guard_up, 1, S);
            const armedBastion = document.getElementById('cb-setup-pill')?.textContent || '';
            const glowingCards = document.querySelectorAll('#hand-area .card.cb-finisher-ready').length;
            const firstAtkCard = document.querySelector('#hand-area .card.cb-finisher-ready');
            if (firstAtkCard) TacticsHUD.previewCard(firstAtkCard);
            const hasReticle = !!document.getElementById('cb-target-reticle');
            const forecastHasCombo = (document.querySelector('#s-fight .f-arena .th-forecast')?.textContent || '').includes('BASTION');
            TacticsHUD.clearPreview();
            const reticleCleared = !document.getElementById('cb-target-reticle');

            // Fire Bastion Counter
            const preHp = S.enemy.hp;
            const preBlk = S.block;
            S.cardsPlayedThisTurn = 2;
            const fired1 = ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S);
            const bastionDmg = preHp - S.enemy.hp;
            const bastionBlk = S.block - preBlk;

            // Fire Venom Detonation (8 Poison -> 8 bonus burst dmg without consuming Poison!)
            ComboEngine.arm('venom');
            const preVenomHp = S.enemy.hp;
            S.cardsPlayedThisTurn = 3;
            const firedVenom = ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S);
            const venomDmg = preVenomHp - S.enemy.hp;
            const poisonPreserved = S.enemy.buffs.poison;

            // Fire Crack & Shatter (strips 10 enemy Block + 5 bonus dmg!)
            S.enemy.block = 10;
            ComboEngine.arm('shatter');
            const firedShatter = ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S);
            const shatterBlkLeft = S.enemy.block;

            // Fire Squad Alley-Oop + 4-Card Overdrive!
            ComboEngine.onSquadAction();
            S.cardsPlayedThisTurn = 4;
            const preNrg = S.energy;
            const fired2 = ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S);
            const overdriveRefund = S.energy - preNrg;

            // Fire Stance Harmony!
            S.stress = 5;
            const preStNrg = S.energy;
            ComboEngine.onStanceShift();
            const firedStance = ComboEngine.onCardPlayed(CARDS.guard_up, 1, S);
            const stanceNrg = S.energy - preStNrg;

            // Open Combo Codex modal!
            ComboEngine.openCodex();
            const codexRows = document.querySelectorAll('#game-popover .cb-codex-row').length;
            document.getElementById('game-popover')?.hidePopover?.();

            return {
                armedBastion, glowingCards, hasReticle, forecastHasCombo, reticleCleared,
                fired1: fired1?.id, bastionDmg, bastionBlk,
                firedVenom: firedVenom?.id, venomDmg, poisonPreserved,
                firedShatter: firedShatter?.id, shatterBlkLeft,
                fired2: fired2?.id, overdriveRefund,
                firedStance: firedStance?.id, stanceNrg, codexRows
            };
        }""")
        wave27.update(wave27_combo)
        print("WAVE XXVIII 8-SUMMON PANTHEON, 6 HERO ULTIMATES & 8-COMBO HIT-BOX ENGINE:", wave27)
        assert wave27['flushName'] == 'ABYSSAL FLUSHSTORM' and wave27['flushShots'] == 5, f"Flushstorm failed: {wave27}"
        assert wave27['throneName'] == 'CATACLYSMIC THRONEFALL' and wave27['throneRaw'] >= 38, f"Thronefall failed: {wave27}"
        assert wave27['voidName'] == 'VOID SIPHON REQUIEM' and wave27['voidHeal'] == 5, f"Void Requiem failed: {wave27}"
        assert wave27['solarName'] == 'SOLAR PORCELAIN SUPERNOVA' and wave27['solarShots'] == 3 and wave27['solarBlk'] == 12 and 'SUPERNOVA' in wave27['ultBtnText'], f"Solar Supernova / live ult btn failed: {wave27}"
        assert wave27['golemBlk'] == 16 and wave27['golemAnchor'] and wave27['valkShots'] == 4 and wave27['seraphBlk'] == 12 and wave27['seraphEnergy'] == 1 and wave27['behemothShots'] == 2 and wave27['altarSummons'] == 8 and wave27['hasPantheonPortraits'], f"8-Summon Pantheon failed: {wave27}"
        assert 'BASTION COUNTER' in wave27['armedBastion'] and wave27['glowingCards'] >= 1 and wave27['hasReticle'] and wave27['forecastHasCombo'] and wave27['reticleCleared'], f"Hand Glow / Target Reticle / Forecast failed: {wave27}"
        assert wave27['fired1'] == 'bastion' and wave27['bastionDmg'] >= 4 and wave27['bastionBlk'] == 2, f"Bastion Counter failed: {wave27}"
        assert wave27['firedVenom'] == 'venom' and wave27['venomDmg'] >= 8 and wave27['poisonPreserved'] == 8, f"Venom Detonation failed: {wave27}"
        assert wave27['firedShatter'] == 'shatter' and wave27['shatterBlkLeft'] == 0, f"Crack & Shatter failed: {wave27}"
        assert wave27['fired2'] == 'alleyoop' and wave27['overdriveRefund'] == 1, f"Alley-Oop / Overdrive failed: {wave27}"
        assert wave27['firedStance'] == 'stance' and wave27['stanceNrg'] == 1 and wave27['codexRows'] == 8, f"Stance Harmony / Combo Codex failed: {wave27}"

        # Wave XXIX: Verify Live 60fps Canvas Hit-Box & Particle Physics Engine + Battle Combo Momentum Meter (1.0x -> 1.50x OVERDRIVE!)
        wave29 = p.evaluate("""() => {
            ComboEngine.resetFight();
            S.enemy.hp = 200; S.enemy.maxHp = 200; S.enemy.block = 0; S.energy = 6; S.cardsPlayedThisTurn = 1;
            const beforeHits = ImpactPhysics.stats.hitsRendered;
            // 1. Live hit spawns DPR canvas + gravity/bounce sparks
            G.dealDmg(14, CARDS.basic_punch);
            const hasCanvas = !!document.getElementById('ip-canvas');
            const hitsDelta = ImpactPhysics.stats.hitsRendered - beforeHits;
            const peakP = ImpactPhysics.stats.peakParticles;

            // 2. Chain 4 combos to climb Momentum Multiplier: 1.0x -> 1.15x -> 1.30x -> 1.50x OVERDRIVE!!
            ComboEngine.arm('oil');
            ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S); // combo 1 (1.0x)
            const m1 = ImpactPhysics.comboMultiplier();
            ComboEngine.arm('oil');
            ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S); // combo 2 (1.15x)
            const m2 = ImpactPhysics.comboMultiplier();
            ComboEngine.arm('oil');
            ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S); // combo 3 (1.30x)
            const m3 = ImpactPhysics.comboMultiplier();
            ComboEngine.arm('oil');
            ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S); // combo 4 (1.50x!)
            const m4 = ImpactPhysics.comboMultiplier();

            // Verify 5th Oil & Spark (+5 base) scales at 1.50x -> +8 bonus dmg!
            ComboEngine.arm('oil');
            const preHp5 = S.enemy.hp;
            ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S);
            const scaledDmg5 = preHp5 - S.enemy.hp;
            const momHudText = document.getElementById('ip-momentum-hud')?.textContent || '';

            // 3. Verify Perfect Parry physics burst!
            const preParry = ImpactPhysics.stats.parriesRendered;
            ImpactPhysics.onParry();
            const parryDelta = ImpactPhysics.stats.parriesRendered - preParry;

            return { hasCanvas, hitsDelta, peakP, m1, m2, m3, m4, scaledDmg5, momHudText, parryDelta };
        }""")
        p.wait_for_timeout(120)
        p.screenshot(path=OUT / 'va-wave29-physics.png')
        print("WAVE XXIX CANVAS HIT-BOX PHYSICS & COMBO MOMENTUM:", wave29)
        assert wave29['hasCanvas'] and wave29['hitsDelta'] >= 1 and wave29['peakP'] >= 14, f"ImpactPhysics canvas/particles failed: {wave29}"
        assert wave29['m1'] == 1.0 and wave29['m2'] == 1.15 and wave29['m3'] == 1.3 and wave29['m4'] == 1.5, f"Momentum multiplier curve failed: {wave29}"
        assert wave29['scaledDmg5'] >= 7 and '1.50× OVERDRIVE' in wave29['momHudText'] and wave29['parryDelta'] == 1, f"Overdrive scaling / Momentum HUD / Parry FX failed: {wave29}"

        # Wave XXX: Verify Tactical Charm Set Synergies (6 Sets, 19/19 Charms, 2-pc & 3-pc combat effects, HUD pills, Shop completion tags & Codex!)
        wave30 = p.evaluate("""() => {
            const allCharmIds = Object.keys(RUN_CHARMS);
            const orphans = allCharmIds.filter(id => !CharmSynergies.setForCharm(id));

            // Test Iron Bastion 3-pc + Spice Pyromancer 3-pc live fight start!
            S.charms = ['padded_paw', 'bismuth_crystal', 'fiber_funnel', 'scoville_talisman', 'probiotic_flask', 'flask_of_fury'];
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.hp = 140; S.enemy.maxHp = 140; S.enemy.block = 0;
            const anchoredT1 = !!S._blockAnchored;
            const openBlk = S.block;
            const openStr = S.hero.buffs.strength || 0;
            const oilArmed = ComboEngine.armed()?.id === 'oil';
            const hudPills = document.querySelectorAll('#hero-companions .cs-set-pill').length;

            // Perfect Parry triggers Iron Bastion 3-pc (+6 Counter-Damage!)
            const preParryHp = S.enemy.hp;
            TacticsHUD.onParry();
            const parryCounterDmg = preParryHp - S.enemy.hp;

            // Firing Oil & Spark triggers Spice Pyromancer 3-pc (+2 Poison!)
            const prePsn = S.enemy.buffs.poison || 0;
            ComboEngine.onCardPlayed(CARDS.basic_punch, 1, S);
            const comboPoisonGain = (S.enemy.buffs.poison || 0) - prePsn;

            // Test Royal Plunger 3-pc (Royal True DMG + +25% Victory ATP) & Astral Tempo 3-pc (3rd card refund!)
            S.charms = ['golden_plunger', 'golden_spatula', 'skull_plunger', 'lucky_lint', 'espresso_slug', 'emergency_roll'];
            G.startFight(false, 'n0');
            S.enemy.hp = 120; S.enemy.block = 20;
            const t1Nrg = S.energy;
            const t1Limit = S.pounceCharge;
            const preTrueHp = S.enemy.hp;
            CharmSynergies.onAfterCard(CARDS.basic_punch, { S, G, preview: false });
            const royalTrueDmg = preTrueHp - S.enemy.hp;
            S.cardsPlayedThisTurn = 3;
            const preRefNrg = S.energy;
            CharmSynergies.onAfterCard(CARDS.guard_up, { S, G, preview: false });
            const tempoRefund = S.energy - preRefNrg;
            const wonRes = CharmSynergies.onFightWon(S, 40);

            // Verify Shop set-completion badge & 6-Set Codex modal!
            S.charms = ['padded_paw', 'bismuth_crystal'];
            const shopBadge = CharmSynergies.shopBadgeFor('fiber_funnel', S);
            CharmSynergies.openCodex(S);
            const codexCards = document.querySelectorAll('#game-popover .cs-codex-card').length;
            return {
                totalCharms: allCharmIds.length, orphans,
                anchoredT1, openBlk, openStr, oilArmed, hudPills,
                parryCounterDmg, comboPoisonGain,
                t1Nrg, t1Limit, royalTrueDmg, tempoRefund,
                royalBonusAtp: wonRes.bonusAtp,
                shopBadgeLabel: shopBadge?.label || '',
                codexCards
            };
        }""")
        p.wait_for_timeout(200)
        p.screenshot(path=OUT / 'va-wave30-charmsets.png')
        p.evaluate("() => document.getElementById('game-popover')?.hidePopover?.()")
        print("WAVE XXX TACTICAL CHARM SET SYNERGIES:", wave30)
        assert wave30['totalCharms'] == 19 and len(wave30['orphans']) == 0, f"Charm set mapping incomplete: {wave30}"
        assert wave30['anchoredT1'] and wave30['openBlk'] >= 9 and wave30['openStr'] >= 2 and wave30['oilArmed'] and wave30['hudPills'] == 2, f"Bastion/Pyro 3-pc fight start failed: {wave30}"
        assert wave30['parryCounterDmg'] >= 6 and wave30['comboPoisonGain'] == 2, f"Parry counter / Pyro combo poison failed: {wave30}"
        assert wave30['t1Nrg'] >= 4 and wave30['t1Limit'] >= 2 and wave30['royalTrueDmg'] == 6 and wave30['tempoRefund'] == 1 and wave30['royalBonusAtp'] == 10, f"Royal/Tempo 3-pc failed: {wave30}"
        assert '3/3' in wave30['shopBadgeLabel'] and wave30['codexCards'] == 6, f"Shop set badge / Codex failed: {wave30}"

        # Wave XXXI: Verify Card Fusion Alchemy Lab & Mid-Run Elemental Rune Socketing (6 Runes, Forge UI, Combat Effects, Hand Badges & Journey Save/Resume!)
        wave31 = p.evaluate("""() => {
            S.atp = 150;
            S.charms = [];
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.hp = 160; S.enemy.maxHp = 160; S.enemy.block = 10; S.block = 0; S.pounceCharge = 0;
            S.hero.hp = Math.max(5, S.hero.maxHp - 5);

            // 1. Open panoramic Elemental Rune Forge modal
            CardForge.openModal({ mode: 'shop' });
            const runeOpts = document.querySelectorAll('#game-popover .cf-rune-opt').length;
            const cardOpts = document.querySelectorAll('#game-popover .cf-card-opt').length;
            return { runeOpts, cardOpts };
        }""")
        p.wait_for_timeout(200)
        p.screenshot(path=OUT / 'va-wave31-runeforge.png')
        wave31_exec = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Socket Ember Rune onto first hand card via Shop mode (-35 ATP)
            const c0 = S.hand[0];
            const atpBefore = S.atp;
            const okEmber = CardForge.socket(c0.id, 'ember', { mode: 'shop' });
            const atpDelta = atpBefore - S.atp;
            const cardInfo = cardDataForInstance(c0);
            G.updateFightUI();
            const handRuneBadges = document.querySelectorAll('#hand-area .cf-rune-badge').length;

            // 3. Test all 6 Rune combat triggers cleanly!
            S.enemy.block = 0;
            const preHpE = S.enemy.hp;
            CardForge.onCardPlayed(c0, cardInfo, { S, G, preview: false });
            const emberDmg = preHpE - S.enemy.hp;
            const emberArmedOil = ComboEngine.armed()?.id === 'oil';

            const cVen = { ...mkInst('basic_punch'), rune: 'venom' };
            const prePsn = S.enemy.buffs.poison || 0;
            CardForge.onCardPlayed(cVen, CARDS.basic_punch, { S, G, preview: false });
            const venomPsn = (S.enemy.buffs.poison || 0) - prePsn;

            const cAeg = { ...mkInst('basic_punch'), rune: 'aegis' };
            const preBlk = S.block;
            CardForge.onCardPlayed(cAeg, CARDS.basic_punch, { S, G, preview: false });
            const aegisBlk = S.block - preBlk;

            const cPrc = { ...mkInst('basic_punch'), rune: 'pierce' };
            S.enemy.block = 10;
            const preVuln = S.enemy.buffs.vuln || 0;
            CardForge.onCardPlayed(cPrc, CARDS.basic_punch, { S, G, preview: false });
            const pierceLeft = S.enemy.block;
            const pierceVuln = (S.enemy.buffs.vuln || 0) - preVuln;

            const cSrg = { ...mkInst('basic_punch'), rune: 'surge' };
            const preLim = S.pounceCharge;
            CardForge.onCardPlayed(cSrg, CARDS.basic_punch, { S, G, preview: false });
            const surgeLim = S.pounceCharge - preLim;

            const cSph = { ...mkInst('basic_punch'), rune: 'siphon' };
            const preHeroHp = S.hero.hp;
            CardForge.onCardPlayed(cSph, CARDS.basic_punch, { S, G, preview: false });
            const siphonHeal = S.hero.hp - preHeroHp;

            // 4. Verify Journey.encode -> Journey.decode preserves inst.rune!
            const raw = Journey.encode();
            const decoded = Journey.decode(raw);
            const decState = decoded.state || decoded;
            const decodedCard = [...(decState.deck || []), ...(decState.hand || []), ...(decState.discard || [])].find(x => x.id === c0.id);

            return {
                okEmber, atpDelta, hasDescRune: cardInfo.desc.includes('Ember Rune'), handRuneBadges,
                emberDmg, emberArmedOil, venomPsn, aegisBlk, pierceLeft, pierceVuln, surgeLim, siphonHeal,
                savedRune: decodedCard?.rune
            };
        }""")
        wave31.update(wave31_exec)
        print("WAVE XXXI ELEMENTAL RUNE FORGE & SOCKETING:", wave31)
        assert wave31['runeOpts'] == 6 and wave31['cardOpts'] >= 2, f"Rune Forge modal failed: {wave31}"
        assert wave31['okEmber'] and wave31['atpDelta'] == 35 and wave31['hasDescRune'] and wave31['handRuneBadges'] >= 1, f"Ember socketing / hand badge failed: {wave31}"
        assert wave31['emberDmg'] >= 4 and wave31['emberArmedOil'] and wave31['venomPsn'] == 3 and wave31['aegisBlk'] == 5, f"Ember/Venom/Aegis triggers failed: {wave31}"
        assert wave31['pierceLeft'] == 4 and wave31['pierceVuln'] == 1 and wave31['surgeLim'] == 1 and wave31['siphonHeal'] == 2, f"Pierce/Surge/Siphon triggers failed: {wave31}"
        assert wave31['savedRune'] == 'ember', f"Journey Save/Resume did not preserve rune: {wave31}"

        # Wave XXXII: Verify Octopath/FF7R Enemy Weak-Point & Poise Break-Gauge System (Poise Pips, Weakness Match, STAGGER +35% DMG & Turn Skip!)
        wave32 = p.evaluate("""() => {
            S._corridorEnemy = ENEMIES[0]; // Cat Ninja -> 3 Poise, weak to pierce & combo
            G.startFight(false, 'n0');
            S.enemy.hp = 160; S.enemy.maxHp = 160; S.enemy.block = 0; S.energy = 5;
            S.hand = [mkInst('shiv_barrage'), mkInst('basic_punch')];
            G.updateFightUI();

            const initPoise = S.enemy._poise;
            const initMax = S.enemy._maxPoise;
            const poisePips = document.querySelectorAll('#bg-poise-row .bg-pip.on').length;
            const weakChipsInHand = document.querySelectorAll('#hand-area .bg-card-weak').length;

            // Shave Poise 3 -> 2 -> 1 -> 0 (STAGGERED!)
            BreakGauge.onCardPlayed(S.hand[0], CARDS.shiv_barrage, 1, S); // -1 (now 2)
            const after1 = S.enemy._poise;
            BreakGauge.onOverdriveHit(S); // -2 -> hits 0 -> STAGGERED!
            const isBroken = BreakGauge.isStaggered(S.enemy);
            const brokenUi = document.getElementById('bg-poise-row')?.classList.contains('is-broken');
            const brokenText = document.getElementById('bg-poise-row')?.textContent || '';

            // Verify +35% STAGGER damage boost (10 raw -> 14 dmg!)
            const preStagHp = S.enemy.hp;
            G.dealDmg(10, CARDS.basic_punch);
            const stagDmg = preStagHp - S.enemy.hp;

            return { initPoise, initMax, poisePips, weakChipsInHand, after1, isBroken, brokenUi, brokenText, stagDmg };
        }""")
        p.wait_for_timeout(160)
        p.screenshot(path=OUT / 'va-wave32-stagger.png')
        wave32_skip = p.evaluate("""() => {
            const skipped = BreakGauge.consumeStaggerOnEnemyTurn(S);
            const clearedStagger = !BreakGauge.isStaggered(S.enemy);
            const recoveredPoise = S.enemy._poise;
            return { skipped, clearedStagger, recoveredPoise };
        }""")
        wave32.update(wave32_skip)
        print("WAVE XXXII ENEMY POISE & STAGGER BREAK-GAUGE:", wave32)
        assert wave32['initPoise'] == 3 and wave32['poisePips'] == 3 and wave32['weakChipsInHand'] >= 1, f"Poise UI / hand weak chip failed: {wave32}"
        assert wave32['after1'] == 2 and wave32['isBroken'] and wave32['brokenUi'] and 'STAGGERED' in wave32['brokenText'], f"Poise Break / Stagger trigger failed: {wave32}"
        assert wave32['stagDmg'] == 14 and wave32['skipped'] and wave32['clearedStagger'] and wave32['recoveredPoise'] == 4, f"Stagger +35% DMG / Turn Skip / Escalated recovery failed: {wave32}"

        # Wave XXXIII: Verify Live Tactical Squad Formations (Phalanx / Blitz / Tempo) & Dual-Ally Assist Chains!
        wave33 = p.evaluate("""() => {
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.hp = 160; S.enemy.maxHp = 160; S.enemy.block = 0; S.block = 0; S.energy = 5;
            const fmBtns = document.querySelectorAll('#fm-stance-dock .fm-btn').length;
            const assistReady = !!document.querySelector('#fm-stance-dock .fm-assist-chip.is-ready');

            // 1. Swap to Vanguard Blitz (+20% ATK, -2 Blk, +4 Assist DMG) -> verify 1x/turn swap lock!
            const swappedBlitz = Formation.set('blitz', S);
            const secondSwapBlocked = !Formation.set('tempo', S);
            const preBlitzHp = S.enemy.hp;
            G.dealDmg(10, CARDS.basic_punch); // 10 * 1.2 = 12 dmg!
            const blitzDmg = preBlitzHp - S.enemy.hp;

            // 2. Fire Dual-Ally Assist Chain on 2nd card Attack (5 + 4 Blitz = 9 dmg & +3 Squad Block!)
            S.cardsPlayedThisTurn = 2;
            const preAsHp = S.enemy.hp;
            const preAsBlk = S.block;
            const assistRes = Formation.onCardPlayed(CARDS.basic_punch, S);
            const assistDmg = preAsHp - S.enemy.hp;
            const assistBlk = S.block - preAsBlk;
            G.updateFightUI();

            // 3. Advance to Turn 2, swap to Arcane Tempo -> verify Turn 3 stress relief & 3rd card +1 Limit / Draw 1!
            S.turn = 2;
            const swappedTempo = Formation.set('tempo', S);
            S.stress = 4;
            S.turn = 3;
            Formation.onTurnStart(S);
            const stressAfterTempo = S.stress;
            S.cardsPlayedThisTurn = 3;
            S.pounceCharge = 0;
            const handBefore = S.hand.length;
            if (!S.deck.length) S.deck.push(mkInst('basic_punch'));
            Formation.onCardPlayed(CARDS.guard_up, S);
            const tempoLim = S.pounceCharge;
            const tempoDrew = S.hand.length > handBefore;

            return {
                fmBtns, assistReady, swappedBlitz, secondSwapBlocked, blitzDmg,
                assistDmg, assistBlk, assistNames: assistRes?.names || '',
                swappedTempo, stressAfterTempo, tempoLim, tempoDrew
            };
        }""")
        p.wait_for_timeout(160)
        p.screenshot(path=OUT / 'va-wave33-formations.png')
        print("WAVE XXXIII SQUAD FORMATIONS & DUAL-ALLY ASSIST CHAINS:", wave33)
        assert wave33['fmBtns'] == 3 and wave33['assistReady'] and wave33['swappedBlitz'] and wave33['secondSwapBlocked'], f"Formation dock / swap lock failed: {wave33}"
        assert wave33['blitzDmg'] == 12 and wave33['assistDmg'] == 9 and wave33['assistBlk'] == 3 and wave33['assistNames'], f"Blitz / Dual-Ally Assist failed: {wave33}"
        assert wave33['swappedTempo'] and wave33['stressAfterTempo'] == 3 and wave33['tempoLim'] == 1 and wave33['tempoDrew'], f"Arcane Tempo passives failed: {wave33}"

        # Wave XXXIV: Verify Floor IV Secret Post-Throne Biome (Abyssal Septic Catacombs) & 3-Phase Superboss Emperor Clog!
        wave34 = p.evaluate("""() => {
            S.mapCleared = ['n6', 'n14', 'n11']; // 3 Throne Keys -> unlocks Floor IV!
            S._catacombCleared = false;
            const unlocked = Catacombs.isUnlocked(S);
            Catacombs.openSanctum(1);
            const stageCards = document.querySelectorAll('#game-popover .cat-stage-card').length;
            return { unlocked, stageCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave34-catacombs.png')
        wave34_boss = p.evaluate("""() => {
            // Launch Stage 3 directly: 3-Phase True Final Superboss Emperor Clog!
            Catacombs.launchStage(3);
            const initName = S.enemy.name;
            const initHp = S.enemy.hp;
            const initPoise = S.enemy._poise;
            const hasBiomeCls = document.getElementById('s-fight')?.classList.contains('catacomb-fight');

            // Trigger Phase II (<=66% HP -> Molten Iron Usurper!)
            S.enemy.hp = Math.floor(S.enemy.maxHp * 0.60);
            const p2Fired = G.checkBossPhaseTransition();
            const p2Phase = S.enemy._catacombPhase;
            const p2Blk = S.enemy.block;
            const p2Str = S.enemy.buffs.strength;

            // Shave Poise down, then trigger Phase III (<=33% HP -> Eternal Abyssal Sovereign restores 6/6 Poise!)
            S.enemy._poise = 1;
            S.enemy.hp = Math.floor(S.enemy.maxHp * 0.25);
            const p3Fired = G.checkBossPhaseTransition();
            const p3Phase = S.enemy._catacombPhase;
            const p3Poise = S.enemy._poise;
            const p3Title = (document.getElementById('en-name') || document.querySelector('#enemy-box .fbox-name'))?.textContent || '';
            const hasCutIn = !!document.querySelector('#s-fight .cat-cutin');
            document.getElementById('fight-intro')?.classList.remove('active');

            return { initName, initHp, initPoise, hasBiomeCls, p2Fired, p2Phase, p2Blk, p2Str, p3Fired, p3Phase, p3Poise, p3Title, hasCutIn };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave34-emperor-p3.png')
        wave34_win = p.evaluate("""() => {
            const xpBefore = Progression.read().xp;
            const sealsBefore = S._royalSealsEarned || 0;
            Catacombs.advanceStage();
            const xpDelta = Progression.read().xp - xpBefore;
            const sealsDelta = (S._royalSealsEarned || 0) - sealsBefore;
            const trueCleared = !!S._catacombCleared;
            const bossLogged = Progression.read().bossKills.includes('Emperor Clog');
            S._catacombStage = 0;
            return { xpDelta, sealsDelta, trueCleared, bossLogged };
        }""")
        wave34.update(wave34_boss)
        wave34.update(wave34_win)
        print("WAVE XXXIV FLOOR IV ABYSSAL CATACOMBS & 3-PHASE EMPEROR CLOG:", wave34)
        assert wave34['unlocked'] and wave34['stageCards'] == 3 and wave34['initName'] == 'Emperor Clog' and wave34['initPoise'] == 6 and wave34['hasBiomeCls'], f"Floor IV Sanctum / Emperor init failed: {wave34}"
        assert wave34['p2Fired'] and wave34['p2Phase'] == 2 and wave34['p2Blk'] >= 12 and wave34['p2Str'] >= 2, f"Emperor Phase II failed: {wave34}"
        assert wave34['p3Fired'] and wave34['p3Phase'] == 3 and wave34['p3Poise'] == 6 and 'ABYSSAL SOVEREIGN' in wave34['p3Title'] and wave34['hasCutIn'], f"Emperor Phase III failed: {wave34}"
        assert wave34['trueCleared'] and wave34['xpDelta'] >= 350 and wave34['sealsDelta'] >= 5 and wave34['bossLogged'], f"True Ending rewards failed: {wave34}"

        # Wave XXXV: Verify 12 Interactive Mystery Room (?) Narrative Events (1/Floor, Map Button, Choices, Free Rune & Next-Fight Buffs!)
        wave35 = p.evaluate("""() => {
            S._mysteryFloorsUsed = [];
            S._mysteryEventsSeen = [];
            S.mapCleared = [];
            S._catacombStage = 0;
            S._finished = false;
            G.show('map');
            G.buildMap();
            const evCount = MapEvents.EVENTS.length;
            const all3Choices = MapEvents.EVENTS.every(e => Array.isArray(e.choices) && e.choices.length === 3);
            const mapBtnText = document.getElementById('map-mystery-btn')?.textContent || '';
            const availF1 = MapEvents.available(S);
            // Open The Whispering Vat
            MapEvents.open('alchemist_vat');
            const choiceBtns = document.querySelectorAll('#game-popover .me-choice').length;
            return { evCount, all3Choices, mapBtnText, availF1, choiceBtns };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave35-mystery.png')
        wave35_exec = p.evaluate("""() => {
            // Pick Option 2 (index 1 -> Bottle Two Fresh Vials: +1 Potion, +1 Espresso)
            PartySurvival.ensure(S);
            const prePot = S.supplies.potion || 0;
            const preEsp = S.supplies.espresso || 0;
            MapEvents.choose(1);
            const potGain = (S.supplies.potion || 0) - prePot;
            const espGain = (S.supplies.espresso || 0) - preEsp;
            const f1Used = !MapEvents.available(S);

            // Clearing Floor 1 (n1) unlocks Floor 2 Mystery Room!
            S.mapCleared = ['n1'];
            const f2Avail = MapEvents.available(S) && MapEvents.currentFloor(S) === 2;

            // Open Molten Valve -> Option 2 (Temper Weapon: +3 STR & +6 Opening Block next fight!)
            MapEvents.open('molten_valve');
            MapEvents.choose(1);
            document.getElementById('game-popover')?.hidePopover?.();
            S.charms = [];
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            const buffStr = S.hero.buffs.strength || 0;
            const buffBlk = S.block || 0;
            return { potGain, espGain, f1Used, f2Avail, buffStr, buffBlk };
        }""")
        wave35.update(wave35_exec)
        print("WAVE XXXV 12 MYSTERY ROOM (?) NARRATIVE EVENTS:", wave35)
        assert wave35['evCount'] == 12 and wave35['all3Choices'] and 'Mystery (F1)' in wave35['mapBtnText'] and wave35['availF1'] and wave35['choiceBtns'] == 3, f"Mystery Room modal/map btn failed: {wave35}"
        assert wave35['potGain'] == 1 and wave35['espGain'] == 1 and wave35['f1Used'] and wave35['f2Avail'], f"Mystery choice / floor refresh failed: {wave35}"
        assert wave35['buffStr'] >= 3 and wave35['buffBlk'] >= 6, f"Mystery next-fight buff failed: {wave35}"

        # Wave XXXVI + XXXVII + XXXVIII (PILLAR II FINALE!): 10-Tier Ascension I-X, 15-Boss Colosseum Rush & Interactive Arena Biome Props!
        pillar2 = p.evaluate("""() => {
            // 1. Wave XXXVI: 10-Tier Ascension Mastery Ladder
            const d0 = Progression.read();
            Progression.write({ ...d0, ascPerSkin: { veteran: 8 } });
            const maxAvail = AscensionLadder.unlockedForSkin('veteran'); // 9
            AscensionLadder.setLevel(8); // Arm Ascension VIII (Relentless Phase II!)
            AscensionLadder.openSelector();
            const ascRows = document.querySelectorAll('#game-popover .asc-row').length;
            const shopMult = AscensionLadder.shopPriceMultiplier(S);
            return { maxAvail, ascRows, shopMult };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave36-ascension.png')

        p2_part2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // Verify A1-A8 fight modifiers & per-skin win recording, then cleanly disarm back to 0!
            S._corridorEnemy = ENEMIES[0];
            S.stress = 0;
            G.startFight(false, 'n0');
            const ascStress = S.stress;
            const ascPill = document.getElementById('fight-asc-chip')?.textContent || '';
            const preBlk = S.enemy.block;
            AscensionLadder.onBossPhaseTwo(S.enemy, S);
            const p2ExtraBlk = S.enemy.block - preBlk;
            AscensionLadder.setLevel(0); // Reset cleanly!

            // 2. Wave XXXVII: In-Run 15-Boss Colosseum Rush
            S._colosseumBout = 0;
            S._colosseumActive = false;
            G.show('map');
            G.buildMap();
            const hasColBtn = !!document.getElementById('map-colosseum-btn');
            BossRush.openPortal();
            const colChips = document.querySelectorAll('#game-popover .br-chip').length;
            return { ascStress, ascPill, p2ExtraBlk, hasColBtn, colChips };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave37-colosseum.png')

        p2_part3 = p.evaluate("""() => {
            // Launch Colosseum Bout 1/15 & advanceBout() -> verifies resupply + streak tracking!
            BossRush.startBout(0);
            const boutName = S.enemy.name;
            const preAtp = S.atp || 0;
            BossRush.advanceBout();
            const atpGain = (S.atp || 0) - preAtp;
            const bestCol = BossRush.bestStreak();
            S._colosseumActive = false;
            document.getElementById('game-popover')?.hidePopover?.();

            // 3. Wave XXXVIII: Interactive Arena Biome Props ([B])
            S.mapCurrent = 'n12'; // Midnight Express -> Emergency Brake Lever (-2 Poise & Draw 1!)
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n12');
            const propBtnText = document.getElementById('bp-arena-prop')?.textContent || '';
            const prePoise = S.enemy._poise;
            const preHand = S.hand.length;
            if (!S.deck.length) S.deck.push(mkInst('basic_punch'));
            const propOk = BiomeProps.trigger(S);
            const poiseDrop = prePoise - S.enemy._poise;
            const propDrew = S.hand.length > preHand;
            const propSpent = BiomeProps.used && !!document.getElementById('bp-arena-prop')?.disabled;
            return { boutName, atpGain, bestCol, propBtnText, propOk, poiseDrop, propDrew, propSpent, propTotal: Object.keys(BiomeProps.PROPS).length };
        }""")
        p.wait_for_timeout(160)
        p.screenshot(path=OUT / 'va-wave38-biomeprop.png')
        pillar2.update(p2_part2)
        pillar2.update(p2_part3)
        print("WAVES XXXVI-XXXVIII PILLAR II FINALE (ASCENSION I-X, 15-BOSS COLOSSEUM & BIOME PROPS):", pillar2)
        assert pillar2['maxAvail'] == 9 and pillar2['ascRows'] == 10 and pillar2['shopMult'] == 1.2 and pillar2['ascStress'] >= 2 and 'ASC VIII' in pillar2['ascPill'] and pillar2['p2ExtraBlk'] == 6, f"Ascension I-X failed: {pillar2}"
        assert pillar2['hasColBtn'] and pillar2['colChips'] == 15 and pillar2['boutName'] == 'Cat Ninja' and pillar2['atpGain'] == 25 and pillar2['bestCol'] >= 1, f"15-Boss Colosseum failed: {pillar2}"
        assert pillar2['propTotal'] == 8 and 'Emergency Brake' in pillar2['propBtnText'] and pillar2['propOk'] and pillar2['poiseDrop'] == 2 and pillar2['propDrew'] and pillar2['propSpent'], f"Biome Props failed: {pillar2}"

        # Wave XXXIX + XL + XLI + XLIII (PILLAR III QUAD-DROP!): Pantheon Resonance, 7/7 Companion Trees, 18-Node Constellation & QTE Ring!
        p3_part1 = p.evaluate("""() => {
            // 1. Wave XXXIX: Dual-Summon Pantheon Resonance (4 Secret Tier-9 Finishers inside #duel-table!)
            const d0 = Progression.read();
            Progression.write({ ...d0, summons: ['golem', 'valkyrie', 'kraken', 'seraph', 'behemoth'] });
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.maxHp = 120; S.enemy.hp = 120; S.enemy.block = 18;
            S.duel.echoes = [mkInst('basic_punch'), mkInst('guard_up')];
            S.duel.used = null;
            Duel.refresh();
            Cistern.open(false);
            const prBtns = document.querySelectorAll('#duel-table .pr-btn').length;
            const prEnabled = document.querySelectorAll('#duel-table .pr-btn:not([disabled])').length;
            return { prBtns, prEnabled };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave39-pantheon.png')

        p3_part2 = p.evaluate("""() => {
            const preHp = S.enemy.hp;
            const castOk = PantheonResonance.cast('celestial_judgement');
            const dmgDealt = preHp - S.enemy.hp;
            const enemyBlkAfter = S.enemy.block;
            const duelSpent = !!S.duel.used;

            // 2. Wave XL: Divergent Companion Skill Trees (7/7 Companions, 2 Branches each!)
            CompanionTrees.setBranch('star_fox', 'b');    // Astral Ward (+4 Block on 2+ Cost card!)
            CompanionTrees.setBranch('moss_rabbit', 'a'); // Thorn Brambles (+5 Thorn DMG on Parry!)
            CompanionTrees.openModal();
            const ctCards = document.querySelectorAll('#game-popover .ct-card').length;
            const ctActive = document.querySelectorAll('#game-popover .ct-opt.is-on').length;
            return { castOk, dmgDealt, enemyBlkAfter, duelSpent, ctCards, ctActive };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave40-trees.png')

        p3_part3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // Verify live Star Fox Branch B (+4 Block on 2-cost card) & Moss Rabbit Branch A (+5 Thorn DMG on Parry)!
            S.companions = [COMPANIONS.star_fox, COMPANIONS.moss_rabbit];
            PartySurvival.ensure(S);
            const preBlk = S.block;
            CompanionTrees.onAfterCard({ id: 'test_heavy', cost: 2, type: 'attack' }, S);
            const foxBlkGain = S.block - preBlk;
            const preEnHp = S.enemy.hp;
            CompanionTrees.onParry(S);
            const rabbitThornDmg = preEnHp - S.enemy.hp;
            // Cleanly reset compSpecs back to empty!
            const d1 = Progression.read();
            Progression.write({ ...d1, compSpecs: {} });

            // 3. Wave XLI: 18-Node Hero Talent Constellation Star-Chart (1 Star per 100 XP!)
            Progression.write({ ...Progression.read(), xp: 850, constellation: [] });
            const conPoints = Constellation.totalPoints(); // 8
            Constellation.toggle('w1'); // +1 STR
            Constellation.toggle('w2'); // +2 Pierce
            Constellation.toggle('c1'); // +3 Opening Block
            Constellation.openModal();
            const conNodes = document.querySelectorAll('#game-popover .con-node').length;
            const conLit = document.querySelectorAll('#game-popover .con-node.is-on').length;
            const conLeft = Constellation.pointsLeft();
            return { foxBlkGain, rabbitThornDmg, conPoints, conNodes, conLit, conLeft };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave41-constellation.png')

        p3_part4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // Verify Constellation combat hooks (w1 +1 STR, w2 +2 Pierce, c1 +3 Block) & Free Respec!
            const pierceBonus = Constellation.extraPierce();
            const preStr = S.hero.buffs.strength || 0;
            const preBlk = S.block || 0;
            Constellation.onFightStart(S);
            const strGain = (S.hero.buffs.strength || 0) - preStr;
            const blkGain = (S.block || 0) - preBlk;
            Constellation.respec();
            const afterRespec = Constellation.allocated().length;

            // 4. Wave XLIII: Optional FF8/FF9 Golden Overdrive QTE Timing Ring!
            let qteHit = false;
            const arena = document.querySelector('#s-fight .f-arena') || document.body;
            const qteShown = QTERing.prompt(arena, () => { qteHit = true; }, 1200);
            const qteBtnExists = !!document.getElementById('qte-ring-btn');
            const qteTriggered = QTERing.triggerNow();
            const qtePerfects = QTERing.stats.perfects;
            QTERing.clear();
            return { pierceBonus, strGain, blkGain, afterRespec, qteShown, qteBtnExists, qteTriggered, qteHit, qtePerfects };
        }""")
        pillar3 = { **p3_part1, **p3_part2, **p3_part3, **p3_part4 }
        print("WAVES XXXIX-XLIII PILLAR III QUAD-DROP (PANTHEON, TREES, CONSTELLATION & QTE RING):", pillar3)
        assert pillar3['prBtns'] == 4 and pillar3['prEnabled'] == 4 and pillar3['castOk'] and pillar3['dmgDealt'] >= 40 and pillar3['enemyBlkAfter'] == 0 and pillar3['duelSpent'], f"Wave XXXIX Pantheon Resonance failed: {pillar3}"
        assert pillar3['ctCards'] == 9 and pillar3['ctActive'] == 2 and pillar3['foxBlkGain'] == 4 and pillar3['rabbitThornDmg'] >= 5, f"Wave XL Companion Trees failed: {pillar3}"
        assert pillar3['conPoints'] == 8 and pillar3['conNodes'] == 18 and pillar3['conLit'] == 3 and pillar3['conLeft'] == 5 and pillar3['pierceBonus'] == 2 and pillar3['strGain'] >= 1 and pillar3['blkGain'] >= 3 and pillar3['afterRespec'] == 0, f"Wave XLI Constellation failed: {pillar3}"
        assert pillar3['qteShown'] and pillar3['qteBtnExists'] and pillar3['qteTriggered'] and pillar3['qteHit'] and pillar3['qtePerfects'] >= 1, f"Wave XLIII QTE Ring failed: {pillar3}"

        # Waves XLIV + XLV + XLVI + XLVII (PILLAR IV QUAD-DROP!): 10 New Archetype Cards (81/81 SVGs), 3 New Weapons + Mid-Run Weapon Evolution, Tank & Nyx (9/9 Squad) & Underground Armory Wing #3!
        p4_part1 = p.evaluate("""() => {
            // 1. Wave XLIV: Verify all 10 new Archetype Cards + 2 Companion Signatures exist with unique SVGs & live play resolution!
            const newIds = ['venom_rupture','poise_cleaver','stance_waltz','soul_siphon_link','zero_spark','pyro_catalyst','bastion_slam','toxic_miasma','momentum_feint','crown_execution','croc_chomper','moth_veil'];
            const allDefined = newIds.every(id => !!CARDS[id] && !!CardProps.defs[id]?.svg);
            const totalProps = Object.keys(CardProps.defs).length;
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.maxHp = 150; S.enemy.hp = 150; S.enemy.block = 10; S.enemy.buffs.poison = 4; S.block = 14;
            // Test Venom Rupture (5 + 2*4 = 13+ dmg, keeps poison & adds +2 -> 6)
            const preHp1 = S.enemy.hp;
            G.applyCard(CARDS.venom_rupture, Folio.live());
            const vrDmg = preHp1 - S.enemy.hp;
            const vrPsn = S.enemy.buffs.poison;
            // Test Bastion Slam (deals Block >=14 dmg, strips 6 Enemy Block, keeps hero Block!)
            S.enemy.block = 10;
            const preBlk2 = S.enemy.block;
            const preHeroBlk = S.block;
            G.applyCard(CARDS.bastion_slam, Folio.live());
            const bsStripped = preBlk2 - S.enemy.block;
            const bsKeptHeroBlk = S.block === preHeroBlk;
            // Test Momentum Feint (+1 Combo Momentum!)
            const preMom = ImpactPhysics.comboCount;
            G.applyCard(CARDS.momentum_feint, Folio.live());
            const momGain = ImpactPhysics.comboCount - preMom;

            // 2. Wave XLV: Verify 7 Starting Weapons (4 base + 3 Veteran) & Mid-Run Weapon Evolution (Mk I -> Mk II -> Ascended)!
            const weapons = Journey.weapons('Veteran', S.dietaryArchetype);
            const has3NewWeapons = ['w_wrench', 'w_ladle', 'w_scepter'].every(id => weapons.some(w => w.id === id));
            S._weaponChoices = weapons;
            S.weapon = 'w_wrench';
            S.weaponEvo = { tier: 1, pts: 0 };
            WeaponEvolution.gainMastery(6, 'Test Mk II', S);
            const tier2 = S.weaponEvo.tier;
            WeaponEvolution.gainMastery(8, 'Test Ascended', S);
            const tier3 = S.weaponEvo.tier;
            const ascPierce = WeaponEvolution.extraPierce(S);
            WeaponEvolution.openModal(S);
            const evoTiers = document.querySelectorAll('#game-popover .we-tier.is-on').length;
            return { allDefined, totalProps, vrDmg, vrPsn, bsStripped, bsKeptHeroBlk, momGain, weaponCount: weapons.length, has3NewWeapons, tier2, tier3, ascPierce, evoTiers };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave45-weapons.png')

        p4_part2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave XLVI: Tank (sewer_croc) & Nyx (phantom_moth) — 9/9 Companions, Duo Ultimate, Signature Cards & Trees!
            S.companions = [COMPANIONS.sewer_croc, COMPANIONS.phantom_moth];
            PartySurvival.ensure(S);
            const duo = G.getDuoUltimate();
            const tankMaxHp = PartySurvival.vital('sewer_croc', S)?.maxHp;
            const nyxMaxHp = PartySurvival.vital('phantom_moth', S)?.maxHp;
            const preEnBlk = S.enemy.block = 8;
            const preHeroBlk = S.block;
            G.applyCard(CARDS.croc_chomper, Folio.live());
            const crocStrip = preEnBlk - S.enemy.block;
            const crocBlkGain = S.block - preHeroBlk;
            // Open 9/9 Companion Skill Tree Modal with Tank & Nyx branches active!
            CompanionTrees.setBranch('sewer_croc', 'a');
            CompanionTrees.setBranch('phantom_moth', 'a');
            CompanionTrees.openModal();
            const compTreesCount = document.querySelectorAll('#game-popover .ct-card').length;
            return { duoName: duo?.ultimateName || '', tankMaxHp, nyxMaxHp, crocStrip, crocBlkGain, compTreesCount };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave46-companions.png')

        p4_part3 = p.evaluate("""() => {
            // Reset compSpecs cleanly
            Progression.write({ ...Progression.read(), compSpecs: {} });
            document.getElementById('game-popover')?.hidePopover?.();

            // 4. Wave XLVII: Starting House Wing #3 — The Underground Armory (Rune + Belt + Pact!)
            ArmoryWing.set('rune', 'ember');
            ArmoryWing.set('belt', 'breacher');
            ArmoryWing.set('pact', 'blood_oath');
            ArmoryWing.openModal();
            const awOpts = document.querySelectorAll('#game-popover .aw-opt').length;
            const awActive = document.querySelectorAll('#game-popover .aw-opt.is-on').length;
            return { awOpts, awActive };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave47-armory.png')

        p4_part4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // Verify applyRunStart applies Ember Rune, Blitz Breacher Belt (2 Espresso!), Blood Oath Pact (-4 MaxHP, +2 STR, 1.35x XP)!
            S._armoryApplied = false;
            S.deck = [mkInst('basic_punch'), mkInst('guard_up')];
            const preMaxHp = S.hero.maxHp;
            ArmoryWing.applyRunStart(S);
            const runedCard = S.deck.find(c => c.rune === 'ember')?.cid || '';
            const breacherEsp = S.supplies?.espresso || 0;
            const maxHpDrop = preMaxHp - S.hero.maxHp;
            const xpMult = ArmoryWing.xpMultiplier(S);
            const preStr = S.hero.buffs.strength || 0;
            ArmoryWing.onFightStart(S);
            const pactStrGain = (S.hero.buffs.strength || 0) - preStr;
            // Cleanly reset Armory back to neutral default!
            ArmoryWing.set('rune', 'none');
            ArmoryWing.set('belt', 'standard');
            ArmoryWing.set('pact', 'none');
            return { runedCard, breacherEsp, maxHpDrop, xpMult, pactStrGain };
        }""")
        pillar4 = { **p4_part1, **p4_part2, **p4_part3, **p4_part4 }
        print("WAVES XLIV-XLVII PILLAR IV QUAD-DROP (81/81 CARDS, WEAPON EVO, TANK & NYX, UNDERGROUND ARMORY):", pillar4)
        assert pillar4['allDefined'] and pillar4['totalProps'] == 81 and pillar4['vrDmg'] >= 10 and pillar4['vrPsn'] == 6 and pillar4['bsStripped'] >= 6 and pillar4['bsKeptHeroBlk'] and pillar4['momGain'] == 1, f"Wave XLIV 10 Archetype Cards failed: {pillar4}"
        assert pillar4['weaponCount'] == 7 and pillar4['has3NewWeapons'] and pillar4['tier2'] == 2 and pillar4['tier3'] == 3 and pillar4['ascPierce'] == 2 and pillar4['evoTiers'] == 3, f"Wave XLV Weapon Evolution failed: {pillar4}"
        assert pillar4['duoName'] == 'SEWER PHANTOM DEMOLITION' and pillar4['tankMaxHp'] == 22 and pillar4['nyxMaxHp'] == 17 and pillar4['crocStrip'] == 6 and pillar4['crocBlkGain'] >= 5 and pillar4['compTreesCount'] == 9, f"Wave XLVI Tank & Nyx failed: {pillar4}"
        assert pillar4['awOpts'] == 14 and pillar4['awActive'] == 3 and pillar4['runedCard'] == 'basic_punch' and pillar4['breacherEsp'] == 2 and pillar4['maxHpDrop'] == 4 and pillar4['xpMult'] == 1.35 and pillar4['pactStrGain'] == 2, f"Wave XLVII Underground Armory failed: {pillar4}"

        # Waves XLVIII + XLIX + L + LI (PILLAR V QUAD-DROP!): Adaptive FF9 Multi-Stem Audio 2.0, HD PNG Victory Poster, Live Deck Analytics & Synergy Advisor, and UX Polish / Rumble!
        p5_part1 = p.evaluate("""() => {
            // 1. Wave XLVIII: Dynamic Adaptive FF9 Multi-Stem Soundtrack 2.0 & 8 Summon Leitmotifs!
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            ComboEngine.arm('oil');
            S.hero.hp = Math.max(1, Math.floor(S.hero.maxHp * 0.3));
            S.enemy.phaseTwo = true;
            const ad = Soundscape.adaptiveState();
            const motifCount = Object.keys(Soundscape.SUMMON_MOTIFS || {}).length;
            Soundscape.playSummonMotif('seraph');
            const lastMotif = Soundscape.adaptive.lastMotif;

            // 2. Wave XLIX: Visual 1200x675 HD PNG Run Victory Poster Exporter!
            const url = VictoryPoster.exportDataUrl();
            const isPng = typeof url === 'string' && url.startsWith('data:image/png;base64,') && url.length > 5000;
            VictoryPoster.openPreview();
            const posterImgOk = !!document.querySelector('#game-popover .vp-img');
            return { comboHarp: ad.comboHarp, lowHpCello: ad.lowHpCello, phase2Brass: ad.phase2Brass, motifCount, lastMotif, isPng, posterImgOk };
        }""")
        p.wait_for_timeout(200)
        p.screenshot(path=OUT / 'va-wave49-poster.png')

        p5_part2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave L: Live Deck Analytics, Mana-Curve Graph & Smart Draft Synergy Advisor!
            S.deck = [
                mkInst('poison_dart'), mkInst('toxic_miasma'), mkInst('venom_rupture'),
                mkInst('basic_punch'), mkInst('poise_cleaver'), mkInst('zero_spark'),
                mkInst('guard_up'), mkInst('bastion_slam')
            ];
            S.hand = []; S.discard = [];
            S.deck[0].rune = 'venom';
            const a = DeckAnalytics.analyze(S);
            const psnSyn = DeckAnalytics.synergyFor('plague_flask', S)?.label || '';
            const blkSyn = DeckAnalytics.synergyFor('porcelain_bastion', S)?.label || '';
            // Verify decorateDraft stamps ★ SYNERGY chips onto candidate cards!
            const tmp = document.createElement('div');
            tmp.innerHTML = `<button data-cid="plague_flask"></button><button data-cid="porcelain_bastion"></button>`;
            const stamped = DeckAnalytics.decorateDraft(tmp, S);
            DeckAnalytics.openModal(S);
            const bars = document.querySelectorAll('#game-popover .da-bar-col').length;

            // 4. Wave LI: Drag-to-Play binding & Gamepad Rumble Haptics!
            const rumbleOk = UXPolish.rumble('parry') && UXPolish.stats.rumbles >= 1;
            const dragBound = !!UXPolish._bound;
            return { cardCount: a.count, runedCount: a.runed, psnCount: a.arch.poison, psnSyn, blkSyn, stamped, bars, rumbleOk, dragBound };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave50-analytics.png')
        pillar5 = { **p5_part1, **p5_part2 }
        print("WAVES XLVIII-LI PILLAR V QUAD-DROP (ADAPTIVE AUDIO 2.0, HD PNG POSTER, DECK ANALYTICS & UX POLISH):", pillar5)
        assert pillar5['comboHarp'] and pillar5['lowHpCello'] and pillar5['phase2Brass'] and pillar5['motifCount'] == 8 and pillar5['lastMotif'] == 'seraph', f"Wave XLVIII Adaptive Audio failed: {pillar5}"
        assert pillar5['isPng'] and pillar5['posterImgOk'], f"Wave XLIX PNG Poster failed: {pillar5}"
        assert pillar5['cardCount'] == 8 and pillar5['runedCount'] == 1 and pillar5['psnCount'] >= 3 and 'SYNERGY' in pillar5['psnSyn'] and 'BLOCK' in pillar5['blkSyn'] and pillar5['stamped'] == 2 and pillar5['bars'] == 4, f"Wave L Deck Analytics failed: {pillar5}"
        assert pillar5['rumbleOk'] and pillar5['dragBound'], f"Wave LI UX Polish failed: {pillar5}"

        # Waves LII + LIII (PILLAR VI GRAND FINALE!): 50-Trophy Achievement Hall + Animated Card Frames + Zero-Hitch Preloader & Frame-Budget Audit!
        p6_part1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LII: 50-Trophy Achievement Hall & Animated Metallic Card Frames
            const d0 = Progression.read();
            Progression.write({
                ...d0, xp: 1050, wins: 5, bossKills: ['The Mega Cat', 'Goldie the Unflushable', 'Emperor Clog', 'Cat Ninja'],
                puzzlesCleared: [0],
                records: { ...d0.records, totalKills: 55, totalParries: 18, flawlessFights: 10, sRanks: 10, bestAvgPct: 96, hardWins: 1, dailyClears: 1, gauntletClears: 1, colosseumBest: 5 }
            });
            const totalTrophies = TrophyHall.TROPHIES.length;
            const earnedCount = TrophyHall.earnedCount();
            const setOk = TrophyHall.setFrame('gilded');
            const appliedFrame = document.documentElement.dataset.cardFrame;
            const badgeName = TrophyHall.activeBadge().name;
            TrophyHall.openModal('all');
            const renderedTrophies = document.querySelectorAll('#game-popover .th-tr-card').length;
            const renderedFrames = document.querySelectorAll('#game-popover .th-frame-btn').length;
            return { totalTrophies, earnedCount, setOk, appliedFrame, badgeName, renderedTrophies, renderedFrames };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave52-trophies.png')

        p6_part2 = p.evaluate("""async () => {
            // Reset frame cleanly back to default
            TrophyHall.setFrame('default');
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LIII: Zero-Hitch Preloader & Live Frame-Budget Audit!
            PerfGuard.warmCriticalAssets();
            await PerfGuard.openModal();
            const audit = PerfGuard._lastAudit || {};
            const hasSeal = !!document.querySelector('#game-popover .pg-perf-seal');
            return { samples: audit.samples || 0, fps: audit.fps || 0, preloaded: audit.preloaded || 0, totalCritical: audit.totalCritical || 0, domNodes: audit.domNodes || 0, hasSeal };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave53-perf.png')
        pillar6 = { **p6_part1, **p6_part2 }
        print("WAVES LII-LIII PILLAR VI GRAND FINALE (50-TROPHY HALL, ANIMATED FRAMES & PERF AUDIT):", pillar6)
        assert pillar6['totalTrophies'] == 50 and pillar6['earnedCount'] >= 20 and pillar6['setOk'] and pillar6['appliedFrame'] == 'gilded' and pillar6['renderedTrophies'] == 50 and pillar6['renderedFrames'] == 5, f"Wave LII 50-Trophy Hall failed: {pillar6}"
        assert pillar6['samples'] >= 3 and pillar6['preloaded'] == 11 and pillar6['totalCritical'] == 11 and pillar6['domNodes'] > 100 and pillar6['hasSeal'], f"Wave LIII PerfGuard Audit failed: {pillar6}"

        # Waves LIV + LV + LVI + LVII (ACT II QUAD-DROP!): Turn Replay Theater, Dynamic Sewer Weather, Cursed Relic Fusion Forge & Monty's Bounty Board!
        act2_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LIV: Interactive Turn Replay Theater & Scrubber
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            TurnReplay.record('card', 'Poise Cleaver', 'Dealt 14 DMG & shaved -2 Poise', S);
            TurnReplay.record('combo', '🔥 OIL & SPARK', '+12 DMG burst!', S);
            TurnReplay.record('parry', '🛡 Perfect Parry!', 'Full damage negated', S);
            TurnReplay.openModal();
            const trRows = document.querySelectorAll('#game-popover .tr-row').length;
            const scrubOk = TurnReplay.scrub(1) && TurnReplay._idx === 1;
            return { trRows, scrubOk };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave54-replay.png')

        act2_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LV: Dynamic Sewer Tide & Dungeon Floor Weather
            const n0W = SewerWeather.rollForNode('n0', S).id; // Must stay 'calm' on baseline n0!
            const n6W = SewerWeather.rollForNode('n6', S).id; // Active weather on deeper nodes!
            SewerWeather.set('acid_drizzle', S);
            const acidPierce = SewerWeather.extraPierce(S);
            SewerWeather.set('high_tide', S);
            const tideBlk = SewerWeather.adjustBlock(8, S);
            const wxChip = document.getElementById('sw-weather-chip')?.textContent || '';
            SewerWeather.set('calm', S);

            // 3. Wave LVI: Cursed Relic Fusion Forge (Fuse 2 Run Charms -> 1 Mythic Hybrid!)
            S.charms = ['padded_paw', 'lucky_lint', 'victory_mint'];
            S.fusedRelics = [];
            RelicFusion.toggleCharm('padded_paw');
            RelicFusion.toggleCharm('lucky_lint');
            const rfHybs = document.querySelectorAll('#game-popover .rf-hyb').length;
            const fuseOk = RelicFusion.fuse('padded_paw', 'lucky_lint', 'vampiric_plunger', S);
            const charmsLeft = S.charms.length;
            const vampPierce = RelicFusion.extraPierce(S);
            RelicFusion.openModal(S);
            return { n0W, n6W, acidPierce, tideBlk, wxChip, rfHybs, fuseOk, charmsLeft, vampPierce };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave56-fusion.png')

        act2_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave LVII: Monty's In-Run Bounty Board (6 Side Quests + Map Button + Live Completion Payout!)
            S._activeBounty = null;
            S._completedBounties = [];
            G.show('map');
            G.buildMap();
            const mapBountyBtn = document.getElementById('map-bounty-btn')?.textContent || '';
            const preAtp = S.atp || 0;
            PartySurvival.ensure(S);
            const preAegis = S.supplies.aegis || 0;
            BountyBoard.accept('parry_master', S);
            BountyBoard.onEvent('parry', 1, S);
            const claimed = BountyBoard.onEvent('parry', 1, S);
            const atpGain = (S.atp || 0) - preAtp;
            const aegisGain = (S.supplies.aegis || 0) - preAegis;
            BountyBoard.openBoard(S);
            const bbCards = document.querySelectorAll('#game-popover .bb-card').length;
            return { mapBountyBtn, claimed, atpGain, aegisGain, bbCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave57-bounties.png')
        act2 = { **act2_p1, **act2_p2, **act2_p3 }
        print("WAVES LIV-LVII ACT II QUAD-DROP (REPLAY THEATER, SEWER WEATHER, RELIC FUSION & BOUNTY BOARD):", act2)
        assert act2['trRows'] >= 4 and act2['scrubOk'], f"Wave LIV Turn Replay failed: {act2}"
        assert act2['n0W'] == 'calm' and act2['n6W'] != 'calm' and act2['acidPierce'] == 1 and act2['tideBlk'] == 10 and 'High Tide' in act2['wxChip'], f"Wave LV Sewer Weather failed: {act2}"
        assert act2['rfHybs'] == 4 and act2['fuseOk'] and act2['charmsLeft'] == 1 and act2['vampPierce'] == 2, f"Wave LVI Relic Fusion failed: {act2}"
        assert 'Bounties' in act2['mapBountyBtn'] and act2['claimed'] and act2['atpGain'] == 65 and act2['aegisGain'] == 1 and act2['bbCards'] == 6, f"Wave LVII Bounty Board failed: {act2}"

        # Waves LVIII + LIX + LX (ACT II FINALE!): Sealed Gauntlet Draft Mode, Local 2P Co-Op Hotseat & Chaos Wheel, and Custom Card/Boss JSON Mod Sandbox!
        act2f_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LVIII: Sealed Gauntlet Draft (6 rounds -> custom 12-card deck + 45 ATP!)
            const preAtp = S.atp || 0;
            SealedDraft.start(S);
            const sdCards = document.querySelectorAll('#game-popover .sd-card').length;
            return { preAtp, sdCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave58-sealed.png')

        act2f_p2 = p.evaluate("""() => {
            for (let r = 0; r < 6; r++) {
                const cid = SealedDraft._session?.options?.[0];
                if (cid) SealedDraft.choose(cid, S);
            }
            const draftedDeckLen = S.deck.length;
            const sealedFlag = !!S._sealedDrafted;
            const atpNow = S.atp || 0;

            // 2. Wave LIX: Local 2P Co-Op Hotseat & Chaos Modifier Wheel
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            CoopHotseat.toggleCoop(true);
            CoopHotseat.passControl();
            const pilotAfterPass = CoopHotseat.pilot;
            const coopPill = document.getElementById('ch-turn-pill')?.textContent || '';
            CoopHotseat.spinWheel('hyper_lim');
            S.pounceCharge = 0;
            CoopHotseat.onFightStart(S);
            const wheelLimitGain = S.pounceCharge;
            CoopHotseat.openModal();
            const wheelSlices = document.querySelectorAll('#game-popover .ch-slice').length;
            return { draftedDeckLen, sealedFlag, atpNow, pilotAfterPass, coopPill, wheelLimitGain, wheelSlices };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave59-coop.png')

        act2f_p3 = p.evaluate("""() => {
            CoopHotseat.toggleCoop(false);
            CoopHotseat.clearMod();
            document.getElementById('game-popover')?.hidePopover?.();

            // 3. Wave LX: Custom Card & Boss JSON Mod Sandbox
            ModSandbox.openModal();
            const hasCardTa = !!document.getElementById('ms-card-json');
            const hasBossTa = !!document.getElementById('ms-boss-json');
            return { hasCardTa, hasBossTa };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave60-modlab.png')

        act2f_p4 = p.evaluate("""() => {
            const cardRes = ModSandbox.importCard(ModSandbox.SAMPLE_CARD_JSON, true);
            const cardRegistered = !!CARDS.mod_plasma_plunger && !!CardProps.defs.mod_plasma_plunger;
            const bossRes = ModSandbox.importBoss(ModSandbox.SAMPLE_BOSS_JSON, true);
            const customBossName = S.enemy?.name || '';
            const customBossHp = S.enemy?.maxHp || 0;
            ModSandbox.resetMods();
            const cleanedCard = !CARDS.mod_plasma_plunger;
            return { cardOk: cardRes.ok, cardRegistered, bossOk: bossRes.ok, customBossName, customBossHp, cleanedCard };
        }""")
        act2f = { **act2f_p1, **act2f_p2, **act2f_p3, **act2f_p4 }
        print("WAVES LVIII-LX ACT II FINALE (SEALED DRAFT, 2P CO-OP & CHAOS WHEEL, JSON MOD SANDBOX):", act2f)
        assert act2f['sdCards'] == 3 and act2f['draftedDeckLen'] == 12 and act2f['sealedFlag'] and (act2f['atpNow'] - act2f['preAtp']) == 45, f"Wave LVIII Sealed Draft failed: {act2f}"
        assert act2f['pilotAfterPass'] == 2 and 'P2 SQUAD' in act2f['coopPill'] and act2f['wheelLimitGain'] == 2 and act2f['wheelSlices'] == 6, f"Wave LIX 2P Co-Op / Chaos Wheel failed: {act2f}"
        assert act2f['hasCardTa'] and act2f['hasBossTa'] and act2f['cardOk'] and act2f['cardRegistered'] and act2f['bossOk'] and act2f['customBossName'] == 'Lord Biohazard' and act2f['customBossHp'] == 185 and act2f['cleanedCard'], f"Wave LX JSON Mod Sandbox failed: {act2f}"

        # Waves LXI + LXII + LXIII (ACT III TRIPLE-DROP!): Deck Blueprints, Weekly Spire & Boss Affixes, and 9/9 Companion Affinity & Lore Codex!
        act3_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXI: Deck Blueprint Saver & Archetype Importer
            const applyOk = DeckBlueprints.apply('bp_poise_crusher', S);
            const deckLen = S.deck.length;
            const saved = DeckBlueprints.saveCurrent('QA Test Blueprint', S);
            const code = DeckBlueprints.exportCode('bp_venom_reaper');
            const imp = DeckBlueprints.importCode(code, S);
            DeckBlueprints.openModal(S);
            const bpCards = document.querySelectorAll('#game-popover .bp-card').length;
            return { applyOk, deckLen, savedOk: !!saved?.id, codeOk: code.startsWith('PQBP:'), impOk: imp.ok && imp.count === 12, bpCards, savedId: saved?.id || '' };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave61-blueprints.png')

        act3_p2 = p.evaluate("""(savedId) => {
            if (savedId) DeckBlueprints.removeSaved(savedId);
            document.getElementById('game-popover')?.hidePopover?.();

            // 2. Wave LXII: Endless Spire Boss Affixes & Weekly Community Challenge Seeds
            const wk = WeeklySpire.thisWeek();
            S.endlessLoop = 3;
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.isBoss = true;
            const rolled = WeeklySpire.rollForFight(S);
            S.endlessLoop = 1;
            WeeklySpire.openModal();
            const wsAffs = document.querySelectorAll('#game-popover .ws-aff').length;
            return { weekKey: wk.weekKey, seedOk: wk.seed.startsWith('WEEK_'), rolledCount: rolled.length, wsAffs };
        }""", act3_p1['savedId'])
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave62-weekly.png')

        act3_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXIII: 9/9 Companion Affinity & World Lore Codex
            AffinityCodex.award('sewer_croc', 100);
            AffinityCodex.award('star_fox', 50);
            const crocRank = AffinityCodex.rank('sewer_croc');
            const foxRank = AffinityCodex.rank('star_fox');
            AffinityCodex.openModal('bonds');
            const bondCards = document.querySelectorAll('#game-popover .ac-bond-card').length;
            AffinityCodex.viewScene('sewer_croc');
            const openScenes = document.querySelectorAll('#game-popover .ac-scene.is-open').length;
            const loreCount = AffinityCodex.LORE_CHAPTERS.length;
            return { crocRank, foxRank, bondCards, openScenes, loreCount };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave63-affinity.png')
        act3 = { **act3_p1, **act3_p2, **act3_p3 }
        print("WAVES LXI-LXIII ACT III TRIPLE-DROP (DECK BLUEPRINTS, WEEKLY SPIRE AFFIXES & 9/9 AFFINITY CODEX):", act3)
        assert act3['applyOk'] and act3['deckLen'] == 12 and act3['savedOk'] and act3['codeOk'] and act3['impOk'] and act3['bpCards'] >= 5, f"Wave LXI Deck Blueprints failed: {act3}"
        assert 'W' in act3['weekKey'] and act3['seedOk'] and act3['rolledCount'] >= 1 and act3['wsAffs'] == 6, f"Wave LXII Weekly Spire failed: {act3}"
        assert act3['crocRank'] == 5 and act3['foxRank'] == 3 and act3['bondCards'] == 9 and act3['openScenes'] == 5 and act3['loreCount'] == 6, f"Wave LXIII Affinity Lore Codex failed: {act3}"

        # Waves LXIV + LXV + LXVI + LXVII (ACT IV QUAD-DROP!): Command Hub [K], Live Intent Counterplay Coach, JRPG Milestone Toasts & Grand 81-Card Encyclopedia!
        act4_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXIV: Universal Command Hub [K] (20 Veteran tools searchable & filterable!)
            CommandHub.openModal('all');
            const hubItems = document.querySelectorAll('#game-popover .chub-item').length;
            const filteredMods = CommandHub.filter('Mod', 'all').length;
            return { hubItems, filteredMods };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave64-hub.png')

        act4_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXV + LXVI: Live Intent Counterplay Coach + JRPG Milestone Toast Ribbon!
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.block = 0;
            IntentCoach.syncHud(S);
            const threatText = document.getElementById('ic-threat-pill')?.textContent || '';
            const assess = IntentCoach.assess(S);
            MilestoneToast.push('WEAPON EVOLVED · ✦ ASCENDED!', 'Steam Pipe Wrench reached Mythic Tier!', '⚔️', '#ff78c8');
            const hasToast = !!document.getElementById('mt-toast-ribbon');
            IntentCoach.openModal(S);
            const coachTips = document.querySelectorAll('#game-popover .ic-tips li').length;
            return { threatText, assessOk: !!assess && assess.enemyName === S.enemy.name, hasToast, coachTips };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave65-coach.png')

        act4_p3 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXVII: Grand 81-Card Encyclopedia (searchable, filterable, bespoke SVGs!)
            CardCodex.openModal('all');
            const codexCards = document.querySelectorAll('#game-popover .ccx-card').length;
            const poisonHits = CardCodex.filter('poison', 'all').length;
            const sigHits = CardCodex.filter('', 'party').length;
            return { codexCards, poisonHits, sigHits };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave67-codex.png')
        act4 = { **act4_p1, **act4_p2, **act4_p3 }
        print("WAVES LXIV-LXVII ACT IV QUAD-DROP (COMMAND HUB, INTENT COACH, MILESTONE TOAST & 81-CARD CODEX):", act4)
        assert act4['hubItems'] >= 75 and act4['filteredMods'] >= 1, f"Wave LXIV Command Hub failed: {act4}"
        assert act4['threatText'] and act4['assessOk'] and act4['hasToast'] and act4['coachTips'] >= 1, f"Wave LXV/LXVI Coach & Toast failed: {act4}"
        assert act4['codexCards'] == 81 and act4['poisonHits'] >= 5 and act4['sigHits'] == 9, f"Wave LXVII 81-Card Codex failed: {act4}"

        # Waves LXVIII + LXIX + LXX + LXXI (ACT V QUAD-DROP!): House Bar Declutter, Live Damage Meter, Monty's Black Market & Zero-Risk Sparring Dummy!
        act5_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXIX: Live Combat Damage Meter & Per-Source DPS Breakdown
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            DamageMeter.reset();
            DamageMeter.recordDamage(34, 'Throne Breaker', 'cards');
            DamageMeter.recordDamage(18, '🔥 OIL & SPARK', 'combos');
            DamageMeter.recordDamage(12, '🤝 Dual-Ally Assist', 'allies');
            DamageMeter.recordBlock(22);
            const dpsPill = document.getElementById('dm-dps-pill')?.textContent || '';
            const mvpName = DamageMeter.mvp()?.name || '';
            DamageMeter.openModal();
            const dmRows = document.querySelectorAll('#game-popover .dm-row').length;
            return { dpsPill, mvpName, dmRows, totalDmg: DamageMeter.totalDmg, totalBlk: DamageMeter.totalBlk };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave69-dps.png')

        act5_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXX: Monty's Shady Black Market (Cursed Chest, Blood-for-Gold & Rune-Preserving Card Duplicator!)
            S.atp = 150;
            S.hero.maxHp = 24; S.hero.hp = 20;
            S.charms = [];
            S.deck = [mkInst('poise_cleaver')];
            S.deck[0].upgraded = true;
            S.deck[0].rune = 'ember';
            const chestRes = BlackMarket.buyChest(S);
            const bloodRes = BlackMarket.bloodForGold(S);
            const cloneRes = BlackMarket.cloneCard(S.deck[0].id, S);
            const clonedHasRune = !!(cloneRes.copy?.upgraded && cloneRes.copy?.rune === 'ember');
            BlackMarket.openModal(S, cloneRes.msg);
            const bmDeals = document.querySelectorAll('#game-popover .bm-card').length;
            return { chestOk: chestRes.ok, bloodOk: bloodRes.ok, cloneOk: cloneRes.ok, clonedHasRune, bmDeals, hpAfterBlood: S.hero.hp };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave70-blackmarket.png')

        act5_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXXI: Zero-Risk Sparring Arena Dummy ("Porcelain Automaton", 999 HP, restores state cleanly on exit!)
            const snapHp = S.hero.hp = 16;
            TrainingDummy.enter();
            const dummyName = S.enemy?.name || '';
            const dummyHp = S.enemy?.maxHp || 0;
            const exitBtnTxt = document.getElementById('td-exit-btn')?.textContent || '';
            // Take damage in sparring, then exit -> HP must restore cleanly!
            S.hero.hp = 9;
            return { snapHp, dummyName, dummyHp, exitBtnTxt };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave71-dummy.png')

        act5_p4 = p.evaluate("""() => {
            const exited = TrainingDummy.exit();
            const restoredHp = S.hero.hp;
            MilestoneToast.clear();
            return { exited, restoredHp };
        }""")
        act5 = { **act5_p1, **act5_p2, **act5_p3, **act5_p4 }
        print("WAVES LXVIII-LXXI ACT V QUAD-DROP (HOUSE POLISH, DAMAGE METER, BLACK MARKET & SPARRING DUMMY):", act5)
        assert act5['totalDmg'] == 64 and act5['totalBlk'] == 22 and act5['mvpName'] == 'Throne Breaker' and act5['dmRows'] == 3 and '64 DMG' in act5['dpsPill'], f"Wave LXIX Damage Meter failed: {act5}"
        assert act5['chestOk'] and act5['bloodOk'] and act5['cloneOk'] and act5['clonedHasRune'] and act5['bmDeals'] == 2 and act5['hpAfterBlood'] == 16, f"Wave LXX Black Market failed: {act5}"
        assert act5['dummyName'] == 'Porcelain Automaton' and act5['dummyHp'] == 999 and 'Exit Sparring' in act5['exitBtnTxt'] and act5['exited'] and act5['restoredHp'] == 16, f"Wave LXXI Sparring Dummy failed: {act5}"

        # Waves LXXII + LXXIII + LXXIV + LXXV (ACT VI QUAD-DROP!): Interactive Synergy Web, Speedrun LiveSplit HUD, Hotkey/A11y Deck & Combat Field Manual!
        act6_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXXII: Interactive Deck Synergy Web Visualizer (SVG graph, bridges, inspector!)
            S.deck = [
                mkInst('hot_sauce'), mkInst('capsaicin_burst'), mkInst('volatile_brew'),
                mkInst('toxic_miasma'), mkInst('venom_rupture'), mkInst('poise_cleaver'),
                mkInst('porcelain_bastion'), mkInst('stance_waltz'), mkInst('zero_spark'),
                mkInst('tag_team_barrage')
            ];
            S.hand = []; S.discard = [];
            const g = SynergyWeb.buildGraph(S);
            SynergyWeb.openModal(S);
            SynergyWeb.inspectHub('poison');
            const svgNodes = document.querySelectorAll('#game-popover .sw-hub-node').length;
            const inspTxt = document.querySelector('#game-popover .sw-inspector')?.textContent || '';
            return { totalCards: g.totalCards, cohesion: g.cohesion, bridgeCards: g.bridgeCards, svgNodes, inspHasPoison: inspTxt.includes('Poison') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave72-synergy.png')

        act6_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXXIII: Pro Speedrun LiveSplit HUD, PB & Gold Splits!
            SpeedrunSplits.clearPB();
            SpeedrunSplits.toggle(true);
            SpeedrunSplits.startRun(true);
            SpeedrunSplits.startedAt = Date.now() - 42300;
            const sp1 = SpeedrunSplits.recordSplit('f1');
            SpeedrunSplits.startedAt = Date.now() - 95800;
            const sp2 = SpeedrunSplits.recordSplit('f2');
            const fin = SpeedrunSplits.finishRun(true);
            const hasHud = !!document.getElementById('ss-hud');
            SpeedrunSplits.openModal();
            const splitRows = document.querySelectorAll('#game-popover .ss-table tbody tr').length;
            return { sp1Gold: !!sp1?.isGold, sp2Gold: !!sp2?.isGold, pbSet: !!fin?.isNewPB, hasHud, splitRows, sob: SpeedrunSplits.sumOfBest() };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave73-splits.png')

        act6_p3 = p.evaluate("""() => {
            SpeedrunSplits.toggle(false);
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXXIV: Custom Hotkey Remapper & Accessibility Control Deck!
            HotkeyRemapper.setBinding('synergy', 'KeyG');
            const hiOn = HotkeyRemapper.toggleA11y('highContrastIntent');
            const hasHiClass = document.documentElement.classList.contains('a11y-hi-intent');
            HotkeyRemapper.openModal();
            const bindBtns = document.querySelectorAll('#game-popover .hk-bind-btn').length;
            const savedBind = HotkeyRemapper.getBindings().synergy;
            return { savedBind, hiOn, hasHiClass, bindBtns };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave74-hotkeys.png')

        act6_p4 = p.evaluate("""() => {
            HotkeyRemapper.resetAll();
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave LXXV: Veteran Pro-Tips & Interactive Combat Field Manual + 5 Tactical Quizzes (+15 XP)!
            const xpBefore = Progression.read().xp;
            FieldManual.openModal('stances');
            const okAns = FieldManual.answerQuiz('q_stagger', 1);
            const xpAfter = Progression.read().xp;
            const solvedCnt = FieldManual.solvedIds().length;
            const quizCards = document.querySelectorAll('#game-popover .fm-qcard').length;
            return { okAns, xpDelta: xpAfter - xpBefore, solvedCnt, quizCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave75-manual.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act6 = { **act6_p1, **act6_p2, **act6_p3, **act6_p4 }
        print("WAVES LXXII-LXXV ACT VI QUAD-DROP (SYNERGY WEB, SPEEDRUN SPLITS, HOTKEYS & FIELD MANUAL):", act6)
        assert act6['totalCards'] == 10 and act6['cohesion'] >= 65 and act6['svgNodes'] == 7 and act6['inspHasPoison'], f"Wave LXXII Synergy Web failed: {act6}"
        assert act6['sp1Gold'] and act6['sp2Gold'] and act6['pbSet'] and act6['hasHud'] and act6['splitRows'] == 5 and act6['sob'] > 0, f"Wave LXXIII Speedrun Splits failed: {act6}"
        assert act6['savedBind'] == 'KeyG' and act6['hiOn'] and act6['hasHiClass'] and act6['bindBtns'] == 11, f"Wave LXXIV Hotkey Remapper failed: {act6}"
        assert act6['okAns'] and act6['xpDelta'] == 15 and act6['solvedCnt'] >= 1 and act6['quizCards'] == 5, f"Wave LXXV Field Manual failed: {act6}"

        # Waves LXXVI + LXXVII + LXXVIII + LXXIX (ACT VII — 50TH GIGA-WAVE MILESTONE!): FF9 Jukebox, Card Mastery Foils, Deck Doctor & Sovereign Packs!
        act7_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXXVI: Royal Chapel FF9 Jukebox & Adaptive Soundscape Mixer (12 themes + 8 summon motifs!)
            Jukebox.playTrack('boss');
            Jukebox.togglePin('boss');
            Jukebox.auditionMotif('seraph');
            Jukebox.openModal();
            const trackCount = document.querySelectorAll('#game-popover .jb-track').length;
            const motifCount = document.querySelectorAll('#game-popover .jb-motif').length;
            const pinned = Jukebox.pinnedTrack;
            return { trackCount, motifCount, pinned, lastMotif: Jukebox.lastMotif };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave76-jukebox.png')

        act7_p2 = p.evaluate("""() => {
            Jukebox.togglePin('boss');
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXXVII: Royal Card Mastery Ranks & Prestige Foil Aura (0 stat drift!)
            for (let i = 0; i < 18; i++) CardMastery.recordPlay('throne_breaker');
            for (let i = 0; i < 35; i++) CardMastery.recordPlay('poise_cleaver');
            for (let i = 0; i < 8; i++) CardMastery.recordPlay('porcelain_bastion');
            CardMastery.openModal();
            const sum = CardMastery.summary();
            const cmRows = document.querySelectorAll('#game-popover .cm-row').length;
            return { totalCasts: sum.totalCasts, mastered: sum.mastered, mythics: sum.mythics, cmRows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave77-mastery.png')

        act7_p3 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXXVIII: Dr. Porcelain's Live Deck Doctor & 35 ATP Purge!
            S.screen = 'map';
            S.atp = 100;
            S.deck = [
                mkInst('basic_punch'), mkInst('poise_cleaver'), mkInst('throne_breaker'),
                mkInst('porcelain_bastion'), mkInst('porcelain_bastion'), mkInst('guard_up'),
                mkInst('guard_up'), mkInst('stance_waltz'), mkInst('zero_spark'),
                mkInst('venom_rupture'), mkInst('toxic_miasma'), mkInst('tag_team_barrage')
            ];
            S.hand = []; S.discard = [];
            const diag = DeckDoctor.diagnose(S);
            const purgeRes = DeckDoctor.purgeCard(S.deck[0].id, S);
            const ddPillars = document.querySelectorAll('#game-popover .dd-pil').length;
            return { grade: diag.grade, score: diag.score, passed: diag.passed, purgeOk: purgeRes.ok, deckAfterPurge: S.deck.length, atpAfterPurge: S.atp, ddPillars };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave78-doctor.png')

        act7_p4 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave LXXIX: 50-Wave Sovereign Milestone Hall & 6 Curated Challenge Packs!
            SovereignPacks.openModal();
            const packCards = document.querySelectorAll('#game-popover .sp-card').length;
            return { packCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave79-sovereign.png')

        act7_p5 = p.evaluate("""() => {
            const res = SovereignPacks.applyPack('pack_sovereign', S);
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            return { packOk: res.ok, packDeckLen: res.deckLen, packKeys: res.keys };
        }""")
        act7 = { **act7_p1, **act7_p2, **act7_p3, **act7_p4, **act7_p5 }
        print("WAVES LXXVI-LXXIX ACT VII — 50TH GIGA-WAVE MILESTONE (JUKEBOX, CARD MASTERY, DECK DOCTOR & SOVEREIGN PACKS):", act7)
        assert act7['trackCount'] == 12 and act7['motifCount'] == 8 and act7['pinned'] == 'boss' and act7['lastMotif'] == 'seraph', f"Wave LXXVI Jukebox failed: {act7}"
        assert act7['totalCasts'] >= 61 and act7['mastered'] >= 2 and act7['mythics'] >= 1 and act7['cmRows'] >= 3, f"Wave LXXVII Card Mastery failed: {act7}"
        assert act7['passed'] >= 4 and act7['purgeOk'] and act7['deckAfterPurge'] == 11 and act7['atpAfterPurge'] == 65 and act7['ddPillars'] == 5, f"Wave LXXVIII Deck Doctor failed: {act7}"
        assert act7['packCards'] == 6 and act7['packOk'] and act7['packDeckLen'] == 12 and act7['packKeys'] == 3, f"Wave LXXIX Sovereign Packs failed: {act7}"

        # Waves LXXX + LXXXI + LXXXII + LXXXIII (ACT VIII — 54 GIGA-WAVES!): Lethal Solver, 9x9 Duo Matrix, Portable Save Vault & 16-Boss Practice Theater!
        act8_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXXX: Live Lethal & Turn-Line Optimizer (exact subset-energy solver!)
            S._corridorEnemy = ENEMIES[0];
            G.startFight(false, 'n0');
            S.enemy.hp = 24; S.enemy.block = 4; S.enemy.buffs.poison = 4;
            S.energy = 3; S.block = 0;
            S.hand = [mkInst('throne_breaker'), mkInst('poise_cleaver'), mkInst('guard_up'), mkInst('zero_spark')];
            const sol = CombatCalc.solve(S);
            CombatCalc.openModal(S);
            const ccLines = document.querySelectorAll('#game-popover .cc-line').length;
            return { hasLethal: sol.hasLethal, maxBurst: sol.bestDmg.dmg, maxBlk: sol.bestBlk.blk, ccLines };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave80-solver.png')

        act8_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXXXI: 9x9 Companion Synergy Matrix & 36/36 Duo Ultimate Browser!
            S.screen = 'map';
            DuoMatrix.openModal('sewer_croc', 'phantom_moth');
            const deployed = DuoMatrix.deployPair('sewer_croc', 'phantom_moth', S);
            const cells = document.querySelectorAll('#game-popover .dm2-cell').length;
            const compIds = (S.companions || []).map(c => c.id);
            return { deployed, cells, compIds };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave81-duomatrix.png')

        act8_p3 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXXXII: Portable Cloud-Style Save Vault (checksum export, corrupt rejection & round-trip import!)
            const code = SaveVault.exportCode();
            const badRes = SaveVault.importCode(code + 'CORRUPT');
            const okRes = SaveVault.importCode(code);
            SaveVault.openModal();
            const hasTa = !!document.getElementById('sv-export-ta');
            return { startsOk: code.startsWith('PQSV1:'), badRejected: !badRes.ok, okRestored: okRes.ok && okRes.restored >= 1, hasTa };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave82-savevault.png')

        act8_p4 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave LXXXIII: Grand Porcelain Boss Theater (16 Bosses + Zero-Risk Rehearsal & State Restore!)
            BossTheater.openModal();
            const btCards = document.querySelectorAll('#game-popover .bt-card').length;
            return { btCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave83-theater.png')

        act8_p5 = p.evaluate("""() => {
            S.hero.hp = 19;
            const sparOk = BossTheater.sparBoss(15); // Emperor Clog (310 HP, 3 Phases!)
            const foeName = S.enemy?.name || '';
            const foeHp = S.enemy?.maxHp || 0;
            S.hero.hp = 5;
            const exitOk = TrainingDummy.exit();
            const restoredHp = S.hero.hp;
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            return { sparOk, foeName, foeHp, exitOk, restoredHp };
        }""")
        act8 = { **act8_p1, **act8_p2, **act8_p3, **act8_p4, **act8_p5 }
        print("WAVES LXXX-LXXXIII ACT VIII QUAD-DROP (LETHAL SOLVER, 9x9 DUO MATRIX, SAVE VAULT & 16-BOSS THEATER):", act8)
        assert act8['hasLethal'] and act8['maxBurst'] >= 24 and act8['ccLines'] == 3, f"Wave LXXX Combat Solver failed: {act8}"
        assert act8['deployed'] and act8['cells'] == 72 and 'sewer_croc' in act8['compIds'] and 'phantom_moth' in act8['compIds'], f"Wave LXXXI Duo Matrix failed: {act8}"
        assert act8['startsOk'] and act8['badRejected'] and act8['okRestored'] and act8['hasTa'], f"Wave LXXXII Save Vault failed: {act8}"
        assert act8['btCards'] == 16 and act8['sparOk'] and act8['foeName'] == 'Emperor Clog' and act8['foeHp'] == 310 and act8['exitOk'] and act8['restoredHp'] == 19, f"Wave LXXXIII Boss Theater failed: {act8}"

        # Waves LXXXIV + LXXXV + LXXXVI + LXXXVII (ACT IX — 58 GIGA-WAVES!): Relic Compendium, Route Planner, Photo Studio & Career Passport!
        act9_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXXXIV: Grand Relic & Charm Compendium + Interactive Set Simulator!
            CharmCompendium.clearSim();
            CharmCompendium.toggleSim('scoville_talisman');
            CharmCompendium.toggleSim('probiotic_flask');
            CharmCompendium.toggleSim('flask_of_fury');
            CharmCompendium.openModal('all');
            const simActive = CharmCompendium.activeSimSets();
            const cards = document.querySelectorAll('#game-popover .ccmp-card').length;
            return { simCount: simActive.length, simTier: simActive[0]?.tier || 0, cards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave84-relics.png')

        act9_p2 = p.evaluate("""() => {
            CharmCompendium.clearSim();
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXXXV: Porcelain Cartographer · Live Run Economy & Route Planner!
            S.atp = 140; S.throneKeys = 2; S.hero.hp = 18; S.hero.maxHp = 22;
            const rp = RoutePlanner.analyze(S);
            RoutePlanner.openModal(S);
            const kpis = document.querySelectorAll('#game-popover .rp-kpis span').length;
            return { clones: rp.afford.clones, purges: rp.afford.purges, keys: rp.keys, kpis };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave85-route.png')

        act9_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave LXXXVI: Cinematic Photo Mode & Arena Lighting Studio!
            PhotoMode.applyFilter('chapel');
            PhotoMode.openModal();
            const fcards = document.querySelectorAll('#game-popover .pm-fcard').length;
            const hasCls = document.documentElement.classList.contains('pm-flt-chapel');
            return { fcards, hasCls, activeFlt: PhotoMode.activeFilter };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave86-photo.png')

        act9_p4 = p.evaluate("""() => {
            PhotoMode.resetAll();
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave LXXXVII: Gilded Veteran Career Passport & Sovereign Completion Tracker!
            const cp = CareerPassport.compute();
            CareerPassport.openModal();
            const tracks = document.querySelectorAll('#game-popover .cp-track').length;
            const copied = CareerPassport.copySummary();
            return { pct: cp.pct, rankName: cp.rank.name, tracks, hasSummary: copied.includes('VETERAN PASSPORT') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave87-passport.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act9 = { **act9_p1, **act9_p2, **act9_p3, **act9_p4 }
        print("WAVES LXXXIV-LXXXVII ACT IX QUAD-DROP (RELIC COMPENDIUM, ROUTE PLANNER, PHOTO STUDIO & CAREER PASSPORT):", act9)
        assert act9['simCount'] == 1 and act9['simTier'] == 3 and act9['cards'] >= 22, f"Wave LXXXIV Relic Compendium failed: {act9}"
        assert act9['clones'] == 2 and act9['purges'] == 4 and act9['keys'] == 2 and act9['kpis'] == 4, f"Wave LXXXV Route Planner failed: {act9}"
        assert act9['fcards'] == 6 and act9['hasCls'] and act9['activeFlt'] == 'chapel', f"Wave LXXXVI Photo Studio failed: {act9}"
        assert act9['tracks'] == 6 and act9['hasSummary'] and act9['pct'] >= 0, f"Wave LXXXVII Career Passport failed: {act9}"

        # Waves LXXXVIII + LXXXIX + XC + XCI (ACT X — GRAND DECADE EDITION · 62 GIGA-WAVES!): Pantheon Shrine, Draw Odds, Gauntlet Architect & 10-Act Chronicle!
        act10_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave LXXXVIII: Grand Pantheon & Overdrive Shrine (8 Summons, 4 Tier-9 Resonances & 6 Armable Ultimates!)
            PantheonCodex.armUltimate('solar_supernova');
            PantheonCodex.openModal('ultimates');
            const ultCards = document.querySelectorAll('#game-popover .pcx-card').length;
            const armedStyle = Progression.read().limitStyle;
            PantheonCodex.openModal('summons');
            const sumCards = document.querySelectorAll('#game-popover .pcx-card').length;
            return { ultCards, sumCards, armedStyle };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave88-pantheon.png')

        act10_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave LXXXIX: Live Hypergeometric Draw Odds & Deck-Cycle Forecaster!
            S.deck = [
                mkInst('guard_up'), mkInst('guard_up'), mkInst('porcelain_bastion'),
                mkInst('poise_cleaver'), mkInst('throne_breaker'), mkInst('hot_sauce'),
                mkInst('venom_rupture'), mkInst('zero_spark'), mkInst('stance_waltz'), mkInst('basic_punch')
            ];
            S.discard = [];
            const o = DrawOdds.compute(S, 5);
            DrawOdds.openModal(S);
            const doRows = document.querySelectorAll('#game-popover .do-row').length;
            return { blockPct: o.blockPct, poisePct: o.poisePct, turns: o.turnsToReshuffle, doRows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave89-odds.png')

        act10_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave XC: Dungeon Architect · Custom Boss Gauntlet Builder + PQGB1: Share Code!
            GauntletBuilder.toggleBoss(15); // add Emperor Clog!
            const code = GauntletBuilder.encode();
            const dec = GauntletBuilder.decode('PQGB1:0,12,15|acid|molten');
            GauntletBuilder.openModal();
            const gbBosses = document.querySelectorAll('#game-popover .gb-boss').length;
            return { codeOk: code.startsWith('PQGB1:'), decOk: dec.ok && dec.lineup.length === 3 && dec.weather === 'acid', gbBosses };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave90-gauntlet.png')

        act10_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave XCI: Grand 10-Act Chronicle (62 Giga-Waves · 43 Systems!)
            DecadeChronicle.openModal();
            const actCards = document.querySelectorAll('#game-popover .dc-act').length;
            return { actCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave91-chronicle.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act10 = { **act10_p1, **act10_p2, **act10_p3, **act10_p4 }
        print("WAVES LXXXVIII-XCI ACT X GRAND DECADE (PANTHEON SHRINE, DRAW ODDS, GAUNTLET ARCHITECT & 10-ACT CHRONICLE):", act10)
        assert act10['ultCards'] == 6 and act10['sumCards'] == 8 and act10['armedStyle'] == 'solar_supernova', f"Wave LXXXVIII Pantheon Shrine failed: {act10}"
        assert act10['blockPct'] >= 85 and act10['poisePct'] >= 70 and act10['turns'] == 2 and act10['doRows'] >= 8, f"Wave LXXXIX Draw Odds failed: {act10}"
        assert act10['codeOk'] and act10['decOk'] and act10['gbBosses'] == 16, f"Wave XC Gauntlet Architect failed: {act10}"
        assert act10['actCards'] == 10, f"Wave XCI 10-Act Chronicle failed: {act10}"

        # Waves XCII + XCIII + XCIV + XCV (ACT XI — 66 GIGA-WAVES!): Rune Forge Lab, Battle Telemetry Graph, Seed Studio & 7-Weapon Arsenal Codex!
        act11_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave XCII: Interactive Rune Forge Sandbox & Card Mutator Lab!
            RuneSandbox.setCard('throne_breaker');
            RuneSandbox.setRune('ember');
            RuneSandbox.upgraded = true;
            const pv = RuneSandbox.preview();
            RuneSandbox.openModal();
            const rbtns = document.querySelectorAll('#game-popover .rsx-rbtn').length;
            return { totalDmg: pv.totalDmg, critStagger: pv.critStagger, rbtns };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave92-runelab.png')

        act11_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave XCIII: Live Battle Telemetry Sparkline & Turn Efficiency Analyzer!
            BattleGraph.reset();
            BattleGraph.recordTurn({ turn: 1, heroHp: 22, heroMax: 22, enemyHp: 96, enemyMax: 120, dmg: 24, blk: 12, effPct: 100 });
            BattleGraph.recordTurn({ turn: 2, heroHp: 20, heroMax: 22, enemyHp: 62, enemyMax: 120, dmg: 34, blk: 16, effPct: 95 });
            BattleGraph.recordTurn({ turn: 3, heroHp: 19, heroMax: 22, enemyHp: 26, enemyMax: 120, dmg: 36, blk: 14, effPct: 92 });
            BattleGraph.recordTurn({ turn: 4, heroHp: 19, heroMax: 22, enemyHp: 0,  enemyMax: 120, dmg: 28, blk: 8,  effPct: 100 });
            BattleGraph.openModal();
            const rows = document.querySelectorAll('#game-popover .bg-table tbody tr').length;
            const hasSvg = !!document.querySelector('#game-popover .bg-svg polyline');
            return { rows, hasSvg, snaps: BattleGraph.history.length };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave93-graph.png')

        act11_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave XCIV: Veteran Seed Studio & Curated Challenge Seeds!
            const pv = SeedStudio.armSeed('EMPEROR-666');
            SeedStudio.openModal('EMPEROR-666');
            const scards = document.querySelectorAll('#game-popover .sst-card').length;
            return { seed: pv.seed, hashLen: pv.hashHex.length, scards, runSeed: S.runSeed };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave94-seeds.png')

        act11_p4 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave XCV: Grand Weapon Arsenal & Evolution Showcase (7/7)!
            S.screen = 'map';
            const eqOk = WeaponCodex.equip('w_ladle', S);
            WeaponCodex.openModal(S);
            const wcards = document.querySelectorAll('#game-popover .wc-card').length;
            return { eqOk, equipped: S.weapon, wcards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave95-weapons.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act11 = { **act11_p1, **act11_p2, **act11_p3, **act11_p4 }
        print("WAVES XCII-XCV ACT XI QUAD-DROP (RUNE LAB, BATTLE GRAPH, SEED STUDIO & 7-WEAPON CODEX):", act11)
        assert act11['totalDmg'] >= 15 and act11['critStagger'] > act11['totalDmg'] and act11['rbtns'] == 7, f"Wave XCII Rune Lab failed: {act11}"
        assert act11['rows'] == 4 and act11['hasSvg'] and act11['snaps'] == 4, f"Wave XCIII Battle Graph failed: {act11}"
        assert act11['seed'] == 'EMPEROR-666' and act11['hashLen'] == 8 and act11['scards'] == 6 and act11['runSeed'] == 'EMPEROR-666', f"Wave XCIV Seed Studio failed: {act11}"
        assert act11['eqOk'] and act11['equipped'] == 'w_ladle' and act11['wcards'] == 7, f"Wave XCV Weapon Codex failed: {act11}"

        # Waves XCVI + XCVII + XCVIII + XCIX (ACT XII — 70 GIGA-WAVES CROWN EDITION!): Weakness Atlas, Skin Wardrobe, Full Battle Log+ & Hub Favorites!
        act12_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave XCVI: Tactical Poise & Weakness Atlas (24/24 Foes & Bosses!)
            WeaknessAtlas.openModal('boss');
            const bossRows = document.querySelectorAll('#game-popover .wa-card').length;
            const totalFoes = WeaknessAtlas.ROSTER.length;
            return { bossRows, totalFoes };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave96-atlas.png')

        act12_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave XCVII: Royal Throne Wardrobe & Hero Skin Comparator (5/5 Skins!)
            const eqOk = SkinWardrobe.equip('ronin');
            SkinWardrobe.openModal();
            const skinCards = document.querySelectorAll('#game-popover .swd-card').length;
            const curSkin = Progression.read().skin;
            return { eqOk, skinCards, curSkin };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave97-wardrobe.png')

        act12_p3 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave XCVIII: Full Combat Chronicle & Event Filter (Battle Log+)
            BattleChronicle.installHook();
            BattleChronicle.push('🔥 OIL & SPARK triggered (+18 Combo DMG)!', 'combo');
            BattleChronicle.push('🛡 PERFECT PARRY blocked 14 DMG!', 'blk');
            BattleChronicle.push('👑 Emperor Clog awakens Phase II!', 'boss');
            BattleChronicle.openModal('all');
            const logRows = document.querySelectorAll('#game-popover .bc-row').length;
            const transcript = BattleChronicle.exportText();
            return { logRows, hasTranscript: transcript.includes('Emperor Clog') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave98-log.png')

        act12_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave XCIX: 70-Wave Sovereign Favorites Dock & Hub Customizer!
            HubFavorites.togglePin('weakness_atlas');
            HubFavorites.openModal();
            const dockBtns = document.querySelectorAll('#game-popover .hf-qbtn').length;
            const pickBtns = document.querySelectorAll('#game-popover .hf-pick').length;
            return { dockBtns, pickBtns, isPinned: HubFavorites.isPinned('weakness_atlas') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave99-favorites.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act12 = { **act12_p1, **act12_p2, **act12_p3, **act12_p4 }
        print("WAVES XCVI-XCIX ACT XII — 70 GIGA-WAVES (WEAKNESS ATLAS, SKIN WARDROBE, BATTLE LOG+ & FAVORITES DOCK):", act12)
        assert act12['bossRows'] == 18 and act12['totalFoes'] == 24, f"Wave XCVI Weakness Atlas failed: {act12}"
        assert act12['eqOk'] and act12['skinCards'] == 5 and act12['curSkin'] == 'ronin', f"Wave XCVII Skin Wardrobe failed: {act12}"
        assert act12['logRows'] >= 3 and act12['hasTranscript'], f"Wave XCVIII Battle Chronicle failed: {act12}"
        assert act12['dockBtns'] >= 7 and act12['pickBtns'] >= 75 and act12['isPinned'], f"Wave XCIX Hub Favorites failed: {act12}"

        # Waves C (100!) + CI + CII + CIII (ACT XIII — CENTENNIAL SOVEREIGN EDITION!): Wave C Museum + HD PNG, Diet Lab, Keyword Glossary & Ironman Roller!
        act13_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave C (100!): Centennial Sovereign Museum & 1200x675 HD PNG Certificate!
            const inv = CentennialHall.inventory();
            const cvs = CentennialHall.renderCertificateCanvas();
            CentennialHall.openModal();
            const tiles = document.querySelectorAll('#game-popover .ch100-tile').length;
            return { cards: inv.cards, tools: inv.tools, cvsW: cvs.width, cvsH: cvs.height, tiles };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave100-centennial.png')

        act13_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CI: Interactive Gastro-Alchemy Diet & Bristol Stance Planner!
            const sim = DietLab.simulate();
            const appOk = DietLab.applyToRun(S);
            DietLab.openModal();
            const fcards = document.querySelectorAll('#game-popover .dl-fcard').length;
            return { pressure: sim.pressure, bristol: sim.bristol, appOk, fcards, foodsLen: (S.foods || []).length };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave101-dietlab.png')

        act13_p3 = p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CII: Searchable 18-Term Tactical Keyword & Combat Formula Glossary!
            KeywordGlossary.openModal();
            const allCards = document.querySelectorAll('#game-popover .kg-card').length;
            const staggerHits = KeywordGlossary.filter('stagger').length;
            return { allCards, staggerHits };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave102-glossary.png')

        act13_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CIII: Pro Hard Ironman Contract Roller + PQIC1: Share Code!
            const rolled = IronmanRoller.roll(987654);
            const accOk = IronmanRoller.accept(S);
            IronmanRoller.openModal();
            return { codeOk: rolled.code.startsWith('PQIC1:'), asc: rolled.asc, accOk, hasContract: !!S._ironmanContract };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave103-ironman.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act13 = { **act13_p1, **act13_p2, **act13_p3, **act13_p4 }
        print("WAVES C-CIII ACT XIII CENTENNIAL EDITION (WAVE 100 MUSEUM, DIET LAB, KEYWORD GLOSSARY & IRONMAN ROLLER):", act13)
        assert act13['cards'] == 81 and act13['tools'] >= 75 and act13['cvsW'] == 1200 and act13['cvsH'] == 675 and act13['tiles'] == 12, f"Wave C Centennial Museum failed: {act13}"
        assert act13['appOk'] and act13['fcards'] == 10 and act13['foodsLen'] >= 3, f"Wave CI Diet Lab failed: {act13}"
        assert act13['allCards'] == 18 and act13['staggerHits'] >= 2, f"Wave CII Keyword Glossary failed: {act13}"
        assert act13['codeOk'] and 1 <= act13['asc'] <= 10 and act13['accOk'] and act13['hasContract'], f"Wave CIII Ironman Roller failed: {act13}"

        # Waves CIV + CV + CVI + CVII (ACT XIV — 78 GIGA-WAVES!): DPS Scaling Lab, Field Triage Commander, 12-Event Almanac & 4-Slot Loadout Presets!
        act14_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CIV: Interactive DPS Scaling & Crit Multiplier Lab!
            DpsLab.set('momentum', 1.5);
            const r = DpsLab.compute();
            DpsLab.openModal();
            return { netHp: r.netHp, mult: r.mult, hasVerdict: !!r.verdict };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave104-dpslab.png')

        act14_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CV: Field Triage & Emergency Supply Commander!
            S.screen = 'map';
            S.hero.maxHp = 22; S.hero.hp = 10;
            S.supplies = { potion: 2, phoenix: 1, aegis: 1, espresso: 1 };
            const hRes = TriagePlanner.healHero(S);
            TriagePlanner.openModal(S);
            const units = document.querySelectorAll('#game-popover .tp-unit').length;
            return { healOk: hRes.ok, hpAfter: S.hero.hp, potionsLeft: S.supplies.potion, units };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave105-triage.png')

        act14_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CVI: 12-Event Mystery Room (?) Almanac!
            EventCodex.openModal();
            const evCards = document.querySelectorAll('#game-popover .ec-card').length;
            const runeHits = EventCodex.filter('rune').length;
            return { evCards, runeHits };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave106-almanac.png')

        act14_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CVII: 4-Slot Full Veteran Loadout Presets!
            S.weapon = 'w_wrench';
            const saved = LoadoutPresets.saveSlot(0, 'Catacomb Crusher');
            S.weapon = 'w_b1';
            const loaded = LoadoutPresets.loadSlot(0, S);
            LoadoutPresets.openModal();
            const lpCards = document.querySelectorAll('#game-popover .lp-card').length;
            return { savedOk: !!saved, loaded, weaponRestored: S.weapon, lpCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave107-presets.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act14 = { **act14_p1, **act14_p2, **act14_p3, **act14_p4 }
        print("WAVES CIV-CVII ACT XIV QUAD-DROP (DPS LAB, FIELD TRIAGE, 12-EVENT ALMANAC & 4-SLOT PRESETS):", act14)
        assert act14['netHp'] >= 100 and act14['mult'] >= 3.0 and act14['hasVerdict'], f"Wave CIV DPS Lab failed: {act14}"
        assert act14['healOk'] and act14['hpAfter'] == 17 and act14['potionsLeft'] == 1 and act14['units'] >= 1, f"Wave CV Triage failed: {act14}"
        assert act14['evCards'] == 12 and act14['runeHits'] >= 1, f"Wave CVI Event Almanac failed: {act14}"
        assert act14['savedOk'] and act14['loaded'] and act14['weaponRestored'] == 'w_wrench' and act14['lpCards'] == 4, f"Wave CVII Loadout Presets failed: {act14}"

        # Waves CVIII + CIX + CX + CXI (ACT XV — 82 GIGA-WAVES & 63 VETERAN SYSTEMS!): Shop ROI Advisor, 9/9 Squad Studio, 9-Biome Atlas & Head-to-Head Run Compare!
        act15_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CVIII: Monty's Shop Value & Economy ROI Advisor!
            S.atp = 110;
            const ev = ShopAdvisor.evaluate(S);
            ShopAdvisor.openModal(S);
            const saRows = document.querySelectorAll('#game-popover .sa-row').length;
            return { topId: ev.topPick.id, saRows, canAffordTop: ev.topPick.canAfford };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave108-shoproi.png')

        act15_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CIX: 9/9 Gritty Companion Roster & Talent Studio!
            SquadStudio.openModal('all');
            const sqCards = document.querySelectorAll('#game-popover .sqs-card').length;
            return { sqCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave109-squad.png')

        act15_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CX: Porcelain World & 9-Biome Hazard Atlas!
            BiomeAtlas.openModal();
            const baCards = document.querySelectorAll('#game-popover .ba-card').length;
            return { baCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave110-biomes.png')

        act15_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXI: 80-Wave Hall of Fame & Head-to-Head Run Compare!
            RunCompare.openModal(S);
            const rcRows = document.querySelectorAll('#game-popover .rc-table tbody tr').length;
            return { rcRows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave111-compare.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act15 = { **act15_p1, **act15_p2, **act15_p3, **act15_p4 }
        print("WAVES CVIII-CXI ACT XV — 82 GIGA-WAVES (SHOP ROI, 9/9 SQUAD STUDIO, 9-BIOME ATLAS & RUN COMPARE):", act15)
        assert act15['saRows'] == 5 and act15['canAffordTop'], f"Wave CVIII Shop Advisor failed: {act15}"
        assert act15['sqCards'] == 9, f"Wave CIX Squad Studio failed: {act15}"
        assert act15['baCards'] == 9, f"Wave CX Biome Atlas failed: {act15}"
        assert act15['rcRows'] == 7, f"Wave CXI Run Compare failed: {act15}"

        # Waves CXII + CXIII + CXIV + CXV (ACT XVI — 86 GIGA-WAVES & 67 SYSTEMS!): VFX Studio, 8-Combo Sparring Dojo, Difficulty Scaling Matrix & Unlock Radar!
        act16_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXII: Combat VFX & Juice Studio!
            VfxStudio.setPref('dmgFont', 'jumbo');
            VfxStudio.setPref('cardGlow', 'neon');
            VfxStudio.openModal();
            VfxStudio.fireTest('stagger');
            const fontAttr = document.documentElement.dataset.vfxFont;
            const glowAttr = document.documentElement.dataset.vfxGlow;
            return { fontAttr, glowAttr, tests: VfxStudio.stats.tests };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave112-vfx.png')

        act16_p2 = p.evaluate("""() => {
            VfxStudio.setPref('dmgFont', 'standard');
            VfxStudio.setPref('cardGlow', 'classic');
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXIII: 8-Combo Interactive Dojo & Live Sparring Drills!
            ComboTrainer.openModal();
            const ctCards = document.querySelectorAll('#game-popover .ct-card').length;
            return { ctCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave113-combodojo.png')

        act16_p3 = p.evaluate("""() => {
            // Test live Venom Detonation sparring drill + clean state exit!
            const drillOk = ComboTrainer.drill('venom');
            const drillPoison = S.enemy?.buffs?.poison || 0;
            const exitOk = TrainingDummy.exit();
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXIV: Difficulty, Ascension & Endless Scaling Matrix!
            DifficultyMatrix.set('mode', 'hard');
            DifficultyMatrix.set('asc', 10);
            DifficultyMatrix.set('loop', 2);
            const m = DifficultyMatrix.compute();
            DifficultyMatrix.openModal();
            return { drillOk, drillPoison, exitOk, hpPct: m.hpPct, xpBonus: m.xpBonus };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave114-scaling.png')

        act16_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXV: Next-Unlock Radar & Milestone Compass!
            const sc = UnlockRadar.scan();
            UnlockRadar.openModal();
            const kpis = document.querySelectorAll('#game-popover .ur-kpis span').length;
            return { totalVault: sc.totalVault, unlockedCount: sc.unlockedCount, kpis };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave115-radar.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act16 = { **act16_p1, **act16_p2, **act16_p3, **act16_p4 }
        print("WAVES CXII-CXV ACT XVI — 86 GIGA-WAVES (VFX STUDIO, 8-COMBO DOJO, SCALING MATRIX & UNLOCK RADAR):", act16)
        assert act16['fontAttr'] == 'jumbo' and act16['glowAttr'] == 'neon' and act16['tests'] >= 1, f"Wave CXII VFX Studio failed: {act16}"
        assert act16['ctCards'] == 8 and act16['drillOk'] and act16['drillPoison'] == 6 and act16['exitOk'], f"Wave CXIII Combo Dojo failed: {act16}"
        assert act16['hpPct'] >= 250 and act16['xpBonus'] >= 150, f"Wave CXIV Difficulty Matrix failed: {act16}"
        assert act16['totalVault'] >= 30 and act16['kpis'] == 4, f"Wave CXV Unlock Radar failed: {act16}"

        # Waves CXVI + CXVII + CXVIII + CXIX (ACT XVII — 90 GIGA-WAVES TITAN EDITION!): Dynamic Tier List, Strategy Notes, 12-Pad Foley Board & 90-Wave Titan Hub!
        act17_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXVI: Dynamic 81-Card Tactical Tier List!
            TierList.openModal('S+', S);
            const spCards = document.querySelectorAll('#game-popover .tl-card').length;
            const totalRanked = TierList.allRanked(S).length;
            return { spCards, totalRanked };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave116-tierlist.png')

        act17_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXVII: Veteran Strategy Notebook & Run Scratchpad!
            RunNotes.save('Pro Hard Plan: Hold Poise Cleaver for Goldie Phase II.');
            RunNotes.openModal();
            RunNotes.insert('seed');
            RunNotes.insert('pb');
            const savedTxt = RunNotes.read();
            return { hasPlan: savedTxt.includes('Goldie Phase II'), hasSeed: savedTxt.includes('Seed:') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave117-notes.png')

        act17_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXVIII: 12-Pad Organic Foley & Battle SFX Soundboard!
            FoleyBoard.openModal();
            FoleyBoard.trigger('parry');
            const pads = document.querySelectorAll('#game-popover .fb-pad').length;
            return { pads, lastId: FoleyBoard.lastId };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave118-foley.png')

        act17_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXIX: 90-Wave Titan Launchpad & Road to 100 Giga-Waves!
            TitanHub.openModal();
            const h = TitanHub.health();
            const tiles = document.querySelectorAll('#game-popover .th90-tile').length;
            return { waves: h.waves, tools: h.tools, tiles };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave119-titan.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act17 = { **act17_p1, **act17_p2, **act17_p3, **act17_p4 }
        print("WAVES CXVI-CXIX ACT XVII — 90 GIGA-WAVES (TIER LIST, STRATEGY NOTES, FOLEY BOARD & 90-WAVE TITAN):", act17)
        assert act17['spCards'] >= 8 and act17['totalRanked'] == 81, f"Wave CXVI Tier List failed: {act17}"
        assert act17['hasPlan'] and act17['hasSeed'], f"Wave CXVII Run Notes failed: {act17}"
        assert act17['pads'] == 12 and act17['lastId'] == 'parry', f"Wave CXVIII Foley Board failed: {act17}"
        assert act17['waves'] == 90 and act17['tools'] >= 71 and act17['tiles'] == 6, f"Wave CXIX Titan Hub failed: {act17}"

        # Waves CXX + CXXI + CXXII + CXXIII (ACT XVIII — 94 GIGA-WAVES & 75 SYSTEMS!): Boss Phase II Gallery, Turn Coach, 81-Card Cinema Studio & 75-System Command Matrix!
        act18_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXX: 16-Boss Phase II Metamorphosis & Counterplay Gallery!
            BossPhasesCodex.openModal('all');
            const totalBosses = BossPhasesCodex.entries().length;
            const cards = document.querySelectorAll('#game-popover .bpc-card').length;
            return { totalBosses, cards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave120-bossphases.png')

        act18_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXXI: Opening Hand Analyzer & 100-Deal Mulligan Coach!
            const sim = TurnCoach.simulateDeck(S, 100);
            TurnCoach.openModal(S);
            const steps = document.querySelectorAll('#game-popover .tc-step').length;
            return { trials: sim.trials, deckSize: sim.deckSize, steps };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave121-turncoach.png')

        act18_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXXII: 81-Card Cinema Theater & Bespoke SVG Prop Studio!
            CardArtShowcase.openModal('all', 'throne_breaker');
            CardArtShowcase.audition('throne_breaker');
            const totalProps = CardArtShowcase.list().length;
            const tiles = document.querySelectorAll('#game-popover .cas-tile').length;
            return { totalProps, tiles, auditions: CardArtShowcase.stats.auditions };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave122-cinema.png')

        act18_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXXIII: 75-System Sovereign Command Matrix (94/100 Giga-Waves!)
            MilestoneWall.openModal();
            const sum = MilestoneWall.summary();
            const doms = document.querySelectorAll('#game-popover .mw-dom').length;
            return { waves: sum.waves, tools: sum.tools, remaining: sum.remaining, doms };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave123-matrix.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act18 = { **act18_p1, **act18_p2, **act18_p3, **act18_p4 }
        print("WAVES CXX-CXXIII ACT XVIII — 94 GIGA-WAVES (16-BOSS PHASE II GALLERY, TURN COACH, 81-CARD CINEMA & 75-SYSTEM MATRIX):", act18)
        assert act18['totalBosses'] == 16 and act18['cards'] == 16, f"Wave CXX Boss Phases Gallery failed: {act18}"
        assert act18['trials'] == 100 and act18['steps'] >= 1, f"Wave CXXI Turn Coach failed: {act18}"
        assert act18['totalProps'] == 81 and act18['tiles'] == 81 and act18['auditions'] >= 1, f"Wave CXXII Cinema Studio failed: {act18}"
        assert act18['waves'] == 94 and act18['tools'] >= 75 and act18['remaining'] == 6 and act18['doms'] == 6, f"Wave CXXIII Command Matrix failed: {act18}"

        # Waves CXXIV + CXXV + CXXVI + CXXVII (ACT XIX — 98 GIGA-WAVES & 79 SYSTEMS!): Status/Stance Lab, FF9 Stem Studio, 23-Relic Tier List & 98/100 Final Approach!
        act19_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXXIV: Buff/Debuff, Bristol Stance & Formation Interaction Lab!
            StatusLab.set('stance', 'deluge');
            StatusLab.set('formation', 'blitz');
            const r = StatusLab.compute();
            StatusLab.openModal();
            const kpis = document.querySelectorAll('#game-popover .sl-kpis div').length;
            return { outDmg: r.outDmg, mult: r.mult, kpis };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave124-statuslab.png')

        act19_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXXV: FF9 Medieval Lofi Stem Mixer & Dynamic Tension Studio!
            SoundtrackStudio.previewLayer('phase2');
            SoundtrackStudio.playMotif('seraph');
            const layers = document.querySelectorAll('#game-popover .sts-layer').length;
            const motifs = document.querySelectorAll('#game-popover .sts-motif').length;
            return { layers, motifs, activeLayer: SoundtrackStudio.activeLayer, lastMotif: SoundtrackStudio.lastMotif };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave125-soundtrack.png')

        act19_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXXVI: 23-Relic & Charm Tier List + Build-Set Priority Matrix!
            RelicTierlist.openModal('all', S);
            const totalRelics = RelicTierlist.allRanked(S).length;
            const cards = document.querySelectorAll('#game-popover .rt-card').length;
            return { totalRelics, cards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave126-relictiers.png')

        act19_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXXVII: 98/100 Final Approach Launchpad & Acts I-XIX Ledger!
            CentennialCountdown.openModal();
            const t = CentennialCountdown.telemetry();
            const rows = document.querySelectorAll('#game-popover .cc98-row').length;
            return { waves: t.waves, remaining: t.remaining, tools: t.tools, relics: t.relics, rows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave127-countdown.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act19 = { **act19_p1, **act19_p2, **act19_p3, **act19_p4 }
        print("WAVES CXXIV-CXXVII ACT XIX — 98 GIGA-WAVES (STATUS LAB, FF9 STEM STUDIO, 23-RELIC TIER LIST & 98/100 COUNTDOWN):", act19)
        assert act19['outDmg'] >= 40 and act19['mult'] >= 2.0 and act19['kpis'] == 4, f"Wave CXXIV Status Lab failed: {act19}"
        assert act19['layers'] == 4 and act19['motifs'] == 8 and act19['activeLayer'] == 'phase2' and act19['lastMotif'] == 'seraph', f"Wave CXXV Soundtrack Studio failed: {act19}"
        assert act19['totalRelics'] == 23 and act19['cards'] == 23, f"Wave CXXVI Relic Tier List failed: {act19}"
        assert act19['waves'] == 98 and act19['remaining'] == 2 and act19['tools'] >= 79 and act19['relics'] == 23 and act19['rows'] == 6, f"Wave CXXVII Final Approach failed: {act19}"

        # Waves CXXVIII + CXXIX + CXXX + CXXXI (ACT XX — 100+ GIGA-WAVE GRAND FINALE · 102 WAVES & 83 SYSTEMS!): Boss Blueprint, 100th-Wave Build Card PNG, Arena Director & 100+ Grand Crown Hall!
        act20_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXXVIII: Pro Hard Boss Matchup & Counter-Deck Recommender!
            BossBlueprint.openModal(15, S);
            const rep = BossBlueprint.analyze(15, S);
            const recs = document.querySelectorAll('#game-popover .bbl-rec').length;
            return { bossName: rep.boss.name, score: rep.score, recs };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave128-bossblueprint.png')

        act20_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXXIX (100TH GIGA-WAVE!): Shareable Build Card & 1200x675 HD PNG Exporter!
            RunSummaryCard.openModal(S);
            const hasPng = RunSummaryCard.lastPng.startsWith('data:image/png;base64,');
            const hasCode = RunSummaryCard.lastCode.startsWith('PQFULL1:');
            return { hasPng, hasCode };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave129-buildcard.png')

        act20_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXXX: Live Arena Sandbox Director & Encounter Spawner!
            ArenaDirector.set('biome', 'catacombs');
            ArenaDirector.set('weather', 'arcane_storm');
            ArenaDirector.testVfx('overdrive');
            const biomes = ArenaDirector.BIOMES.length;
            const weathers = ArenaDirector.WEATHERS.length;
            return { biomes, weathers, vfxTests: ArenaDirector.stats.vfxTests };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave130-director.png')

        act20_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXXXI: 100+ Giga-Wave Grand Centennial Crown Hall (Acts I-XX!)
            GrandCentennial.openModal();
            const cert = GrandCentennial.exportCertificate();
            const a = GrandCentennial.audit();
            const tiles = document.querySelectorAll('#game-popover .gc100-tile').length;
            return { waves: a.waves, acts: a.acts, tools: a.tools, svgs: a.svgs, tiles, hasCert: cert.startsWith('data:image/png;base64,') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave131-grandcrown.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act20 = { **act20_p1, **act20_p2, **act20_p3, **act20_p4 }
        print("WAVES CXXVIII-CXXXI ACT XX — 102 GIGA-WAVES GRAND FINALE (BOSS BLUEPRINT, 100TH-WAVE BUILD PNG, ARENA DIRECTOR & 100+ CROWN HALL):", act20)
        assert act20['bossName'] == 'Emperor Clog' and act20['recs'] == 5, f"Wave CXXVIII Boss Blueprint failed: {act20}"
        assert act20['hasPng'] and act20['hasCode'], f"Wave CXXIX 100th-Wave Build Card failed: {act20}"
        assert act20['biomes'] == 6 and act20['weathers'] == 4 and act20['vfxTests'] >= 1, f"Wave CXXX Arena Director failed: {act20}"
        assert act20['waves'] == 102 and act20['acts'] == 20 and act20['tools'] >= 83 and act20['svgs'] == 81 and act20['tiles'] == 8 and act20['hasCert'], f"Wave CXXXI Grand Crown Hall failed: {act20}"

        # Waves CXXXII + CXXXIII + CXXXIV + CXXXV (ACT XXI — SEASON II LAUNCH · 106 GIGA-WAVES & 87 SYSTEMS!): 12 Boss Contracts, 6 Archetypes, Speedrun Cheat-Sheet & Season II Portal!
        act21_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXXXII: 12 Royal Boss Execution Contracts!
            const preXp = Progression.read().xp;
            const preAtp = S.atp || 0;
            BossBounties.toggleAccept('goldie_flawless', S);
            BossBounties.toggleAccept('clog_poise2', S);
            const claimed = BossBounties.claim('ninja_sub3', S);
            BossBounties.openModal('all', S);
            const xpGain = Progression.read().xp - preXp;
            const atpGain = (S.atp || 0) - preAtp;
            const contractCards = document.querySelectorAll('#game-popover .bb12-card').length;
            return { claimed, xpGain, atpGain, contractCards, sealed: BossBounties.completedSet().size };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave132-contracts.png')

        act21_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXXXIII: 6 Master Pro Hard Archetypes & Live Deck Match Advisor!
            DeckArchetypes.openModal(S);
            const ranked = DeckArchetypes.scoreAll(S);
            const archCards = document.querySelectorAll('#game-popover .da-card').length;
            return { archCount: ranked.length, topPct: ranked[0]?.matchPct ?? 0, archCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave133-archetypes.png')

        act21_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXXXIV: Pro Speedrunner & Keyboard-Only Cheat-Sheet ([Alt+H])!
            CombatShortcuts.openModal();
            const bindings = CombatShortcuts.totalBindings();
            const rows = document.querySelectorAll('#game-popover .cs2-row').length;
            return { bindings, rows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave134-shortcuts.png')

        act21_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXXXV: Season II Vanguard Portal (106 Giga-Waves & 87 Systems!)
            Season2Hub.openModal();
            const st = Season2Hub.status();
            const s2Cards = document.querySelectorAll('#game-popover .s2h-card').length;
            return { season: st.season, act: st.act, waves: st.waves, tools: st.tools, sealedNow: st.contractsSealed, s2Cards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave135-season2.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act21 = { **act21_p1, **act21_p2, **act21_p3, **act21_p4 }
        print("WAVES CXXXII-CXXXV ACT XXI SEASON II — 106 GIGA-WAVES (12 BOSS CONTRACTS, 6 ARCHETYPES, SPEEDRUN CHEAT-SHEET & SEASON II PORTAL):", act21)
        assert act21['claimed'] and act21['xpGain'] == 95 and act21['atpGain'] == 45 and act21['contractCards'] == 12 and act21['sealed'] >= 1, f"Wave CXXXII Boss Contracts failed: {act21}"
        assert act21['archCount'] == 6 and act21['archCards'] == 6, f"Wave CXXXIII Deck Archetypes failed: {act21}"
        assert act21['bindings'] == 16 and act21['rows'] == 16, f"Wave CXXXIV Speedrun Cheat-Sheet failed: {act21}"
        assert act21['season'] == 2 and act21['act'] == 21 and act21['waves'] == 106 and act21['tools'] >= 87 and act21['s2Cards'] == 6, f"Wave CXXXV Season II Portal failed: {act21}"

        # Waves CXXXVI + CXXXVII + CXXXVIII + CXXXIX (ACT XXII — 110 GIGA-WAVES & 91 SYSTEMS!): Enemy Intent Atlas, Smithing ROI Lab, Endless Planner & 110-Wave Vanguard Hall!
        act22_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXXXVI: Enemy Intent & Threat Telegraph Encyclopedia!
            EnemyIntentAtlas.openModal('all');
            const eiaCount = EnemyIntentAtlas.entries().length;
            const eiaCards = document.querySelectorAll('#game-popover .eia-card').length;
            return { eiaCount, eiaCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave136-intents.png')

        act22_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXXXVII: Campfire Smithing (+) & Elemental Rune ROI Comparator!
            CardUpgradeLab.openModal(S);
            const culRanked = CardUpgradeLab.rankDeck(S).length;
            const culCards = document.querySelectorAll('#game-popover .cul-card').length;
            return { culRanked, culCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave137-smithing.png')

        act22_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXXXVIII: Endless Loop (I-V) & 15-Boss Colosseum Survival Planner!
            EndlessPlanner.openModal(3, S);
            const ev = EndlessPlanner.evaluate(3, S);
            const epPills = document.querySelectorAll('#game-popover .ep-pill').length;
            return { epLoop: ev.loop.num, epHpMult: ev.loop.hpMult, epPills };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave138-endless.png')

        act22_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXXXIX: 110-Wave / 91-System Sovereign Vanguard Hall!
            Vanguard110.openModal();
            const br = Vanguard110.breakdown();
            const v110Bars = document.querySelectorAll('#game-popover .v110-bar').length;
            return { v110Waves: br.waves, v110Acts: br.acts, v110Total: br.total, v110Bars };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave139-vanguard110.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act22 = { **act22_p1, **act22_p2, **act22_p3, **act22_p4 }
        print("WAVES CXXXVI-CXXXIX ACT XXII — 110 GIGA-WAVES & 91 SYSTEMS (INTENT ATLAS, SMITHING ROI, ENDLESS PLANNER & 110-WAVE HALL):", act22)
        assert act22['eiaCount'] >= 18 and act22['eiaCards'] == act22['eiaCount'], f"Wave CXXXVI Intent Atlas failed: {act22}"
        assert act22['culRanked'] >= 5 and act22['culCards'] >= 5, f"Wave CXXXVII Smithing ROI Lab failed: {act22}"
        assert act22['epLoop'] == 3 and act22['epHpMult'] == 1.95 and act22['epPills'] == 5, f"Wave CXXXVIII Endless Planner failed: {act22}"
        assert act22['v110Waves'] == 110 and act22['v110Acts'] == 22 and act22['v110Total'] >= 91 and act22['v110Bars'] == 4, f"Wave CXXXIX Vanguard 110 Hall failed: {act22}"

        # Waves CXL + CXLI + CXLII + CXLIII (ACT XXIII — 114 GIGA-WAVES & 95 SYSTEMS!): Parry Reflex Dojo, Economy Drop Almanac, God-Roll Synergy Finder & 95/100 Systems Board!
        act23_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXL: Interactive Perfect Parry & QTE Overdrive Reflex Dojo!
            ParryDojo.openModal();
            const hit = ParryDojo.strike(50); // Dead-center sweet-spot test!
            return { pdPerfect: hit.isPerfect, pdStreak: ParryDojo.stats.streak, pdSpeeds: ParryDojo.SPEEDS.length };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave140-parrydojo.png')

        act23_p2 = p.evaluate("""() => {
            ParryDojo.stopLoop();
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXLI: Economy, Draft Weights & Boss Crate Drop-Rate Almanac!
            LootOdds.openModal();
            const loRows = document.querySelectorAll('#game-popover .lo-row').length;
            return { loRows, loTotal: LootOdds.totalRows() };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave141-lootodds.png')

        act23_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXLII: Cross-System God-Roll Synergy Finder (6 Win-Conditions)!
            SynergyFinder.openModal('burst');
            const sfSlots = document.querySelectorAll('#game-popover .sf-slot').length;
            const sfGoals = SynergyFinder.GOALS.length;
            return { sfSlots, sfGoals };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave142-synergyfinder.png')

        act23_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXLIII: 95/100 Veteran Systems Countdown & Season II Telemetry Board!
            RoadTo100Tools.openModal();
            const r100 = RoadTo100Tools.status();
            const r100Rows = document.querySelectorAll('#game-popover .r100-row').length;
            return { r100Waves: r100.waves, r100Tools: r100.tools, r100Rem: r100.remaining, r100Rows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave143-roadto100.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act23 = { **act23_p1, **act23_p2, **act23_p3, **act23_p4 }
        print("WAVES CXL-CXLIII ACT XXIII — 114 GIGA-WAVES & 95 SYSTEMS (PARRY DOJO, ECONOMY ALMANAC, SYNERGY FINDER & 95/100 BOARD):", act23)
        assert act23['pdPerfect'] and act23['pdStreak'] >= 1 and act23['pdSpeeds'] == 3, f"Wave CXL Parry Dojo failed: {act23}"
        assert act23['loRows'] == 12 and act23['loTotal'] == 12, f"Wave CXLI Economy Almanac failed: {act23}"
        assert act23['sfSlots'] == 6 and act23['sfGoals'] == 6, f"Wave CXLII Synergy Finder failed: {act23}"
        assert act23['r100Waves'] == 114 and act23['r100Tools'] >= 95 and act23['r100Rem'] >= 0 and act23['r100Rows'] == 3, f"Wave CXLIII 95/100 Board failed: {act23}"

        # Waves CXLIV + CXLV + CXLVI + CXLVII + CXLVIII (ACT XXIV — 119 GIGA-WAVES & 100/100 VETERAN SYSTEMS CENTURY!): Energy Curve, 5-Turn DoT Solver, Squad Matchup, Banter Theater & 100-System Monument!
        act24_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXLIV: Energy Curve & 0-Cost Tempo Engine Analyzer (#96)
            EnergyPlanner.openModal(S);
            const ea = EnergyPlanner.analyze(S);
            const ep2Bars = document.querySelectorAll('#game-popover .ep2-bar').length;
            return { ep2Total: ea.total, ep2Bars };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave144-energy.png')

        act24_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXLV: 5-Turn Poison, Burn & Armor-Bypass Lethal Forecaster (#97)
            PoisonBurnCalc.openModal();
            const sim = PoisonBurnCalc.simulate();
            const pbcRows = document.querySelectorAll('#game-popover .pbc-row').length;
            return { pbcLethal: sim.lethalTurn, pbcRows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave145-dotcalc.png')

        act24_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXLVI: 9/9 Companion Synergy & Squad Role Coverage Advisor (#98)
            SquadMatchup.openModal(S);
            const smEv = SquadMatchup.evaluate(S);
            const smRecs = document.querySelectorAll('#game-popover .sm-rec').length;
            return { smPillars: smEv.pillars.length, smRecs };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave146-squadmatch.png')

        act24_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXLVII: JRPG Boss Phase II & Gritty Squad Banter Theater (#99)
            BossQuotes.openModal('all');
            BossQuotes.spotlight(0);
            const bqCards = document.querySelectorAll('#game-popover .bq-card').length;
            return { bqTotal: BossQuotes.LINES.length, bqCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave147-banter.png')

        act24_p5 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 5. Wave CXLVIII: 100-Veteran-System Century Monument (#100!!)
            Century100Hub.openModal();
            const cert = Century100Hub.exportCert();
            const au = Century100Hub.audit();
            const c100Items = document.querySelectorAll('#game-popover .c100-item').length;
            return { c100Waves: au.waves, c100Acts: au.acts, c100Tools: au.tools, c100Items, c100Cert: cert.startsWith('data:image/png;base64,') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave148-century100.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act24 = { **act24_p1, **act24_p2, **act24_p3, **act24_p4, **act24_p5 }
        print("WAVES CXLIV-CXLVIII ACT XXIV — 119 GIGA-WAVES & 100/100 SYSTEMS CENTURY (ENERGY, DOT SOLVER, SQUAD MATCHUP, BANTER & 100-SYSTEM MONUMENT):", act24)
        assert act24['ep2Total'] >= 5 and act24['ep2Bars'] == 4, f"Wave CXLIV Energy Planner failed: {act24}"
        assert act24['pbcLethal'] >= 1 and act24['pbcRows'] == 5, f"Wave CXLV DoT Solver failed: {act24}"
        assert act24['smPillars'] == 4 and act24['smRecs'] == 3, f"Wave CXLVI Squad Matchup failed: {act24}"
        assert act24['bqTotal'] == 12 and act24['bqCards'] == 12, f"Wave CXLVII Banter Theater failed: {act24}"
        assert act24['c100Waves'] == 119 and act24['c100Acts'] == 24 and act24['c100Tools'] >= 100 and act24['c100Items'] >= 100 and act24['c100Cert'], f"Wave CXLVIII 100-System Monument failed: {act24}"

        # Waves CXLIX + CL [150!] + CLI + CLII (ACT XXV — 25 ACTS SILVER JUBILEE · 123 GIGA-WAVES & 104 SYSTEMS!): 6 Lethal Puzzles, S+ Coach, Floor IV Key Radar & Wave 150 Jubilee!
        act25_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CXLIX: 6 Interactive Pro Hard Lethal & Survival Tactical Puzzles (+35 XP!)
            const preXp = Progression.read().xp;
            TacticalPuzzles.openModal(0);
            const ok = TacticalPuzzles.answer(0);
            const xpGain = Progression.read().xp - preXp;
            const pzTabs = document.querySelectorAll('#game-popover .tp6-tab').length;
            return { pzOk: ok, pzXp: xpGain, pzTabs };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave149-puzzles.png')

        act25_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CL (150!): Pro Hard 95% Efficiency & S+ Rank Mastery Coach!
            SRankCoach.openModal();
            const sr = SRankCoach.score();
            return { srRank: sr.rank, srPct: sr.finalPct, srF4: sr.unlocksFloor4 };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave150-srank.png')

        act25_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLI: Live Campaign Progress & 3-Key Floor IV Radar!
            RunTracker.openModal(S);
            const sn = RunTracker.snapshot(S);
            const rtkKeys = document.querySelectorAll('#game-popover .rtk-key').length;
            return { rtkKeys, rtkHeld: sn.keysHeld };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave151-tracker.png')

        act25_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLII: Wave CL (150!) Silver Jubilee & 25-Act Archive Hall!
            Jubilee150.openModal();
            const jb = Jubilee150.audit();
            const jbRows = document.querySelectorAll('#game-popover .jb150-row').length;
            return { jbActs: jb.acts, jbGiga: jb.gigaWaves, jbTools: jb.tools, jbRows };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave152-jubilee.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act25 = { **act25_p1, **act25_p2, **act25_p3, **act25_p4 }
        print("WAVES CXLIX-CLII ACT XXV — WAVE 150 SILVER JUBILEE (6 PUZZLES, S+ COACH, FLOOR IV RADAR & 25-ACT HALL):", act25)
        assert act25['pzOk'] and act25['pzXp'] == 35 and act25['pzTabs'] == 6, f"Wave CXLIX Tactical Puzzles failed: {act25}"
        assert act25['srRank'] == 'S+' and act25['srF4'], f"Wave CL S+ Rank Coach failed: {act25}"
        assert act25['rtkKeys'] == 3, f"Wave CLI Run Tracker failed: {act25}"
        assert act25['jbActs'] == 25 and act25['jbGiga'] == 123 and act25['jbTools'] >= 104 and act25['jbRows'] == 5, f"Wave CLII Silver Jubilee failed: {act25}"

        # Waves CLIII + CLIV + CLV + CLVI (ACT XXVI — 127 GIGA-WAVES & 108 SYSTEMS!): Draft Trainer, 7-Weapon Asc X Tiers, Stress Meltdown Forecaster & Career Telemetry Exporter!
        act26_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLIII: Interactive Pro Hard 3-Card Draft Pick Trainer!
            DraftSimulator.openModal(S, true);
            DraftSimulator.choose(0, S);
            const dsCards = document.querySelectorAll('#game-popover .ds3-card').length;
            return { dsCards, dsPicks: DraftSimulator.stats.picks };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave153-draftsim.png')

        act26_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLIV: 7-Weapon Tier & Ascension X Matchup Comparator!
            WeaponMatchups.openModal('ascX');
            const wmCards = document.querySelectorAll('#game-popover .wm7-card').length;
            return { wmCards, wmTotal: WeaponMatchups.WEAPONS.length };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave154-weapontiers.png')

        act26_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLV: Bristol Pressure & Stress Meltdown 5-Turn Forecast Lab!
            StressGuard.openModal();
            const sgPr = StressGuard.project();
            const sgRows = document.querySelectorAll('#game-popover .sg-row').length;
            return { sgRows, sgDelta: sgPr.netDelta };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave155-stressguard.png')

        act26_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLVI: Full-Career Telemetry & Markdown/JSON Dossier Exporter!
            ArchiveExport.openModal();
            const aeMd = ArchiveExport.copy('md');
            const aeG = ArchiveExport.gather();
            return { aeTools: aeG.systemsLive, aeHasMd: aeMd.includes('Veteran XP') };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave156-careerexport.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act26 = { **act26_p1, **act26_p2, **act26_p3, **act26_p4 }
        print("WAVES CLIII-CLVI ACT XXVI — 127 GIGA-WAVES & 108 SYSTEMS (DRAFT TRAINER, 7-WEAPON TIERS, STRESS LAB & CAREER EXPORTER):", act26)
        assert act26['dsCards'] == 3 and act26['dsPicks'] >= 1, f"Wave CLIII Draft Trainer failed: {act26}"
        assert act26['wmCards'] == 7 and act26['wmTotal'] == 7, f"Wave CLIV Weapon Tiers failed: {act26}"
        assert act26['sgRows'] == 5 and act26['sgDelta'] > 0, f"Wave CLV Stress Lab failed: {act26}"
        assert act26['aeTools'] >= 108 and act26['aeHasMd'], f"Wave CLVI Career Exporter failed: {act26}"

        # Waves CLVII + CLVIII + CLIX + CLX [160!] (ACT XXVII — 131 GIGA-WAVES & 112 SYSTEMS!): 4-Card Momentum Lab, 8-Summon Tiers, Constellation Builds & Wave 160 Speedrun Bible!
        act27_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLVII: Interactive 4-Card Turn Sequence & Momentum Overdrive Builder!
            ComboChainLab.openModal();
            const sim = ComboChainLab.simulate();
            const cclSlots = document.querySelectorAll('#game-popover .ccl-slot').length;
            return { cclDmg: sim.dmg, cclCount: sim.count, cclSlots };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave157-chainlab.png')

        act27_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLVIII: 8-Summon Pantheon & 4 Tier-9 Resonance Power Comparator!
            SummonTierlist.openModal('summons');
            SummonTierlist.playMotif('seraph');
            const st8Cards = document.querySelectorAll('#game-popover .st8-card').length;
            return { st8Cards, st8Res: SummonTierlist.RESONANCES.length, st8Motifs: SummonTierlist.stats.motifs };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave158-summontiers.png')

        act27_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLIX: 18-Node Hero Constellation Preset Build Planner!
            ConstellationBuilds.openModal();
            const cbCards = document.querySelectorAll('#game-popover .cb18-card').length;
            const cbBudget = ConstellationBuilds.starBudget();
            return { cbCards, cbStars: cbBudget.totalStars };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave159-starbuilds.png')

        act27_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLX (160!): Sub-5-Minute Pro Speedrun Routing & Gold Split Targets Bible!
            SpeedrunGuide.openModal();
            const sg160Rows = document.querySelectorAll('#game-popover .sg160-row').length;
            const totalToolsNow = CommandHub.ACTIONS.length;
            return { sg160Rows, totalToolsNow };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave160-speedguide.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act27 = { **act27_p1, **act27_p2, **act27_p3, **act27_p4 }
        print("WAVES CLVII-CLX ACT XXVII — WAVE 160 · 131 GIGA-WAVES & 112 SYSTEMS (CHAIN LAB, 8-SUMMON TIERS, STAR BUILDS & SPEEDRUN BIBLE):", act27)
        assert act27['cclDmg'] >= 50 and act27['cclCount'] == 4 and act27['cclSlots'] == 4, f"Wave CLVII Chain Lab failed: {act27}"
        assert act27['st8Cards'] == 8 and act27['st8Res'] == 4 and act27['st8Motifs'] >= 1, f"Wave CLVIII Summon Tiers failed: {act27}"
        assert act27['cbCards'] == 4 and act27['cbStars'] >= 1, f"Wave CLIX Constellation Builds failed: {act27}"
        assert act27['sg160Rows'] == 5 and act27['totalToolsNow'] >= 112, f"Wave CLX Speedrun Bible failed: {act27}"

        # Waves CLXI + CLXII + CLXIII + CLXIV (ACT XXVIII — 135 GIGA-WAVES & 116 SYSTEMS!): ATP Shopping Cart, Poise-Break Planner, 9/9 Bond Tracker & Daily Mutator Briefing!
        act28_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXI: Monty's ATP Shopping Cart & Build Budget Simulator!
            ShopBudget.openModal();
            const sbt = ShopBudget.totals();
            const sbItems = document.querySelectorAll('#game-popover .sb-item').length;
            return { sbItems, sbAfford: sbt.canAfford, sbPwr: sbt.pwr };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave161-shopbudget.png')

        act28_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXII: Live Boss Poise-Shield Break Turn Planner!
            PoiseCalculator.selectTarget('clog');
            PoiseCalculator.apply('cleaver');
            PoiseCalculator.apply('breaker');
            const broken = PoiseCalculator.apply('cleaver');
            const pcPips = document.querySelectorAll('#game-popover .pc-pip').length;
            return { pcBroken: broken, pcPips };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave162-poisecalc.png')

        act28_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXIII: 9/9 Companion Affinity & Campfire Bond Progress Tracker!
            CompanionBanterLab.openModal();
            const cblCards = document.querySelectorAll('#game-popover .cbl-card').length;
            return { cblCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave163-bondtracker.png')

        act28_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXIV: Daily Seeded Mutator Counterplay & Briefing Room!
            DailyPrep.openModal();
            const dpInfo = DailyPrep.todayInfo();
            const dpCards = document.querySelectorAll('#game-popover .dp-card').length;
            const total116 = CommandHub.ACTIONS.length;
            return { dpMuts: dpInfo.muts.length, dpCards, total116 };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave164-dailyprep.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act28 = { **act28_p1, **act28_p2, **act28_p3, **act28_p4 }
        print("WAVES CLXI-CLXIV ACT XXVIII — 135 GIGA-WAVES & 116 SYSTEMS (ATP CART, POISE PLANNER, 9/9 BOND TRACKER & DAILY BRIEFING):", act28)
        assert act28['sbItems'] == 8 and act28['sbAfford'] and act28['sbPwr'] >= 80, f"Wave CLXI Shop Budget failed: {act28}"
        assert act28['pcBroken'] and act28['pcPips'] == 6, f"Wave CLXII Poise Calculator failed: {act28}"
        assert act28['cblCards'] == 9, f"Wave CLXIII Bond Tracker failed: {act28}"
        assert act28['dpMuts'] == 5 and act28['dpCards'] == 5 and act28['total116'] >= 116, f"Wave CLXIV Daily Briefing failed: {act28}"

        # Waves CLXV + CLXVI + CLXVII + CLXVIII (ACT XXIX — 139 GIGA-WAVES & 120 SYSTEMS TITANIUM!): No-Heal Survival Budget, Status Multiplier Matrix, 5/5 Skin Asc Mastery & 120-System Titanium Archive!
        act29_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXV: No-Auto-Heal Attrition & Campfire Survival Budget Planner!
            HealingBudget.openModal();
            const r = HealingBudget.compute();
            return { hbBossHp: r.bossEntryHp, hbSafe: r.safeToSmith };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave165-healbudget.png')

        act29_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXVI: Complete Status Effect, Multiplier & Stacking Matrix!
            DebuffMatrix.openModal();
            const dmCards = document.querySelectorAll('#game-popover .dm8-card').length;
            return { dmCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave166-debuffmatrix.png')

        act29_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXVII: 5/5 Hero Skin Ascension Mastery & Perk Synergy Matrix!
            SkinChallenge.openModal();
            const scCards = document.querySelectorAll('#game-popover .sc5-card').length;
            return { scCards };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave167-skinasc.png')

        act29_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXVIII: 120-Veteran-System Titanium Archive & Random Tool Roulette!
            Vanguard120.openModal();
            const t = Vanguard120.telemetry();
            return { v120Acts: t.acts, v120Waves: t.gigaWaves, v120Tools: t.tools };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave168-vanguard120.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act29 = { **act29_p1, **act29_p2, **act29_p3, **act29_p4 }
        print("WAVES CLXV-CLXVIII ACT XXIX — 139 GIGA-WAVES & 120 SYSTEMS TITANIUM (SURVIVAL BUDGET, STATUS MATRIX, SKIN ASC & 120-SYSTEM HUB):", act29)
        assert act29['hbBossHp'] >= 0 and act29['hbSafe'] is True, f"Wave CLXV Healing Budget failed: {act29}"
        assert act29['dmCards'] == 8, f"Wave CLXVI Debuff Matrix failed: {act29}"
        assert act29['scCards'] == 5, f"Wave CLXVII Skin Challenge failed: {act29}"
        assert act29['v120Acts'] == 29 and act29['v120Waves'] == 139 and act29['v120Tools'] >= 120, f"Wave CLXVIII Vanguard 120 failed: {act29}"

        # Waves CLXIX + CLXX + CLXXI + CLXXII (ACT XXX — 30-ACT PEARL JUBILEE: 143 GIGA-WAVES & 124 SYSTEMS!): Deck Combo Scanner, Boss Phase-Shift Timer, Starting House 3-Wing Hub & Pearl Jubilee Hall!
        act30_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXIX: Live Deck Combo Scanner & Missing-Piece Detector!
            CardComboFinder.openModal(S);
            const r = CardComboFinder.analyze(S);
            return { ccfTotal: r.total, ccfCards: document.querySelectorAll('#game-popover .ccf-card').length };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave169-combofinder.png')

        act30_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXX (170!): Boss Phase-Transition Threshold & Burst-Window Timer!
            BossPhaseTimer.openModal();
            const r = BossPhaseTimer.compute();
            return { bptBoss: r.bossName, bptStatus: r.status };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave170-phasetimer.png')

        act30_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXXI: Pre-Run Starting House & 3-Wing Prep Cockpit!
            StartingHousePlanner.openModal(S);
            const snap = StartingHousePlanner.snapshot(S);
            return { shpWings: document.querySelectorAll('#game-popover .shp-wing').length, shpPct: snap.readinessPct };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave171-houseplan.png')

        act30_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXXII: 30-Act Pearl Jubilee Grand Hall & 1200x675 HD Certificate!
            Pearl30Hall.openModal();
            const t = Pearl30Hall.telemetry();
            return {
                p30Acts: t.acts,
                p30Waves: t.gigaWaves,
                p30Tools: t.tools,
                p30Epochs: t.epochs,
                p30Cert: Pearl30Hall.exportCert(false).startsWith('data:image/png;base64,')
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave172-pearl30.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act30 = { **act30_p1, **act30_p2, **act30_p3, **act30_p4 }
        print("WAVES CLXIX-CLXXII ACT XXX — 30-ACT PEARL JUBILEE (143 GIGA-WAVES & 124 SYSTEMS!):", act30)
        assert act30['ccfTotal'] == 8 and act30['ccfCards'] == 8, f"Wave CLXIX Combo Finder failed: {act30}"
        assert 'Emperor Clog' in act30['bptBoss'] and act30['bptStatus'] in ('SAFE_PARK', 'TRIGGERS_SHIFT', 'OVERKILL'), f"Wave CLXX Boss Phase Timer failed: {act30}"
        assert act30['shpWings'] == 3 and 0 <= act30['shpPct'] <= 100, f"Wave CLXXI Starting House Planner failed: {act30}"
        assert act30['p30Acts'] == 30 and act30['p30Waves'] == 143 and act30['p30Tools'] >= 124 and act30['p30Epochs'] == 6 and act30['p30Cert'] is True, f"Wave CLXXII Pearl 30 Hall failed: {act30}"

        # Waves CLXXIII + CLXXIV + CLXXV + CLXXVI (ACT XXXI — EPOCH VII LAUNCH: 147 GIGA-WAVES & 128 SYSTEMS!): Deck Thinning ROI Advisor, Relic Fusion Matrix, 5-Turn Boss Timeline & Epoch VII Hub!
        act31_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXXIII: Deck Thinning & Card Removal ROI Advisor!
            DeckThinningAdvisor.openModal(S);
            const r = DeckThinningAdvisor.analyze(S);
            return { dtaDeck: r.deckSize, dtaCards: document.querySelectorAll('#game-popover .dta-card').length };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave173-deckthin.png')

        act31_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXXIV: Relic & Charm Fusion Recipe Matrix!
            RelicComboMatrix.openModal(S);
            return {
                rcmHybrids: document.querySelectorAll('#game-popover .rcm-hybrid').length,
                rcmSets: document.querySelectorAll('#game-popover .rcm-set').length
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave174-relicmatrix.png')

        act31_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXXV: Multi-Turn Boss Threat & Block Cadence Timeline!
            TurnOrderTimeline.openModal();
            const r = TurnOrderTimeline.simulate();
            return {
                totBoss: r.bossName,
                totTurns: document.querySelectorAll('#game-popover .tot-turn').length,
                totPeak: r.peakDmg
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave175-timeline.png')

        act31_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXXVI: Epoch VII Launchpad & 128-System Command Index!
            Epoch7Vanguard.openModal();
            const t = Epoch7Vanguard.telemetry();
            return {
                e7Acts: t.acts,
                e7Waves: t.gigaWaves,
                e7Tools: t.tools,
                e7Domains: Object.keys(t.domains).length
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave176-epoch7.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act31 = { **act31_p1, **act31_p2, **act31_p3, **act31_p4 }
        print("WAVES CLXXIII-CLXXVI ACT XXXI — EPOCH VII LAUNCH (147 GIGA-WAVES & 128 SYSTEMS!):", act31)
        assert act31['dtaDeck'] >= 5 and act31['dtaCards'] >= 4, f"Wave CLXXIII Deck Thinning Advisor failed: {act31}"
        assert act31['rcmHybrids'] == 4 and act31['rcmSets'] == 6, f"Wave CLXXIV Relic Fusion Matrix failed: {act31}"
        assert 'Emperor Clog' in act31['totBoss'] and act31['totTurns'] == 5 and act31['totPeak'] > 0, f"Wave CLXXV Turn Order Timeline failed: {act31}"
        assert act31['e7Acts'] == 31 and act31['e7Waves'] == 147 and act31['e7Tools'] >= 128 and act31['e7Domains'] == 4, f"Wave CLXXVI Epoch VII Hub failed: {act31}"

        # Waves CLXXVII + CLXXVIII + CLXXIX + CLXXX (ACT XXXII — 150+ GIGA-WAVE PLATINUM & WAVE 180!: 151 Giga-Waves & 132 Systems!)
        act32_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXXVII: Turn-1 Opening Hand & Keep/Mulligan Simulator!
            OpeningHandMulligan.openModal(S);
            return {
                ohmCards: document.querySelectorAll('#game-popover .ohm-card').length,
                ohmGrade: OpeningHandMulligan.evaluate().grade
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave177-mulligan.png')

        act32_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXXVIII: Ally Intercept, Target Split & Revive Calculator!
            AllySurvivalCalc.openModal(S);
            return {
                ascUnits: document.querySelectorAll('#game-popover .asc-unit').length,
                ascStatus: AllySurvivalCalc.compute().status
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave178-allycalc.png')

        act32_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXXIX: Mana Curve, 0-Cost Ratio & Turn-3 Energy Efficiency Lab!
            CardCostCurve.openModal(S);
            return {
                cccRows: document.querySelectorAll('#game-popover .ccc-row').length,
                cccAvg: CardCostCurve.analyze(S).avgCost
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave179-costcurve.png')

        act32_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXXX (180!): 150+ Giga-Wave Platinum Hall & 1200x675 HD Seal!
            Platinum150Hall.openModal();
            const t = Platinum150Hall.telemetry();
            return {
                p150Acts: t.acts,
                p150Waves: t.gigaWaves,
                p150WaveNum: t.waveNumber,
                p150Tools: t.tools,
                p150Seal: Platinum150Hall.exportSeal(false).startsWith('data:image/png;base64,')
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave180-platinum150.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act32 = { **act32_p1, **act32_p2, **act32_p3, **act32_p4 }
        print("WAVES CLXXVII-CLXXX ACT XXXII — 150+ GIGA-WAVE PLATINUM & WAVE 180 (151 GIGA-WAVES & 132 SYSTEMS!):", act32)
        assert act32['ohmCards'] == 5 and act32['ohmGrade'] in ('S+', 'S', 'A', 'B', 'C', 'D'), f"Wave CLXXVII Mulligan Sim failed: {act32}"
        assert act32['ascUnits'] == 3 and act32['ascStatus'] in ('ALL_SAFE', 'INTERCEPT_SAVED', 'REVIVE_RISK'), f"Wave CLXXVIII Ally Survival Calc failed: {act32}"
        assert act32['cccRows'] == 4 and act32['cccAvg'] >= 0, f"Wave CLXXIX Card Cost Curve failed: {act32}"
        assert act32['p150Acts'] == 32 and act32['p150Waves'] == 151 and act32['p150WaveNum'] == 180 and act32['p150Tools'] >= 132 and act32['p150Seal'] is True, f"Wave CLXXX Platinum 150 Hall failed: {act32}"

        # Waves CLXXXI + CLXXXII + CLXXXIII + CLXXXIV (ACT XXXIII — EPOCH VII ACT 3/5: 155 GIGA-WAVES & 136 SYSTEMS!)
        act33_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXXXI: Veteran Pact & Trial Multi-Mutator Risk Calculator!
            PactRiskCalculator.openModal();
            return {
                prcMuts: document.querySelectorAll('#game-popover .prc-mut').length,
                prcXp: PactRiskCalculator.compute().xpBonusPct
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave181-pactrisk.png')

        act33_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXXXII: Floor IV Abyssal Catacombs & Emperor Clog Gate Checker!
            Floor4Readiness.openModal(S);
            return {
                f4Cards: document.querySelectorAll('#game-popover .f4r-card').length,
                f4Pct: Floor4Readiness.audit(S).readinessPct
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave182-floor4.png')

        act33_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXXXIII: Card Mastery Foil & Upgrade Priority Tracker!
            CardMasteryPlanner.openModal(S);
            return {
                cmpCards: document.querySelectorAll('#game-popover .cmp-card').length
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave183-foilplan.png')

        act33_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXXXIV: Pro Hard 95% Efficiency & Waste-Leak Telemetry Audit!
            CombatEfficiencyAudit.openModal();
            const r = CombatEfficiencyAudit.compute();
            return {
                ceaEff: r.efficiency,
                ceaActs: r.acts,
                ceaWaves: r.gigaWaves,
                ceaTools: r.tools
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave184-effaudit.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act33 = { **act33_p1, **act33_p2, **act33_p3, **act33_p4 }
        print("WAVES CLXXXI-CLXXXIV ACT XXXIII — EPOCH VII ACT 3/5 (155 GIGA-WAVES & 136 SYSTEMS!):", act33)
        assert act33['prcMuts'] == 5 and act33['prcXp'] > 0, f"Wave CLXXXI Pact Risk Calc failed: {act33}"
        assert act33['f4Cards'] == 6 and 0 <= act33['f4Pct'] <= 100, f"Wave CLXXXII Floor IV Readiness failed: {act33}"
        assert act33['cmpCards'] >= 4, f"Wave CLXXXIII Mastery Foil Tracker failed: {act33}"
        assert 0 < act33['ceaEff'] <= 100 and act33['ceaActs'] == 33 and act33['ceaWaves'] == 155 and act33['ceaTools'] >= 136, f"Wave CLXXXIV Efficiency Audit failed: {act33}"

        # Waves CLXXXV + CLXXXVI + CLXXXVII + CLXXXVIII (ACT XXXIV — 140-SYSTEM VANGUARD: 159/160 GIGA-WAVES & 140 SYSTEMS!)
        act34_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXXXV: Boss Crate, Key & Supply Drop Planner!
            BossLootPlanner.openModal();
            return {
                blpFloors: document.querySelectorAll('#game-popover .blp-floor').length,
                blpAtp: BossLootPlanner.compute().totalAtp
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave185-bossloot.png')

        act34_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CLXXXVI: Limit Break, Duo & Summon Charge Turn Planner!
            UltimateChargePlanner.openModal();
            return {
                ucpMeters: document.querySelectorAll('#game-popover .ucp-meter').length,
                ucpDmg: UltimateChargePlanner.compute().projectedUltDmg
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave186-ultcharge.png')

        act34_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CLXXXVII: Campfire Rest vs Smith (+) vs Free Rune ROI Lab!
            CampfireDecisionLab.openModal();
            return {
                cdlOpts: document.querySelectorAll('#game-popover .cdl-opt').length,
                cdlBest: CampfireDecisionLab.compute().best.id
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave187-campfire.png')

        act34_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CLXXXVIII: 140-System Vanguard Hall & 160-Wave Countdown!
            Vanguard140Hub.openModal();
            const t = Vanguard140Hub.telemetry();
            return {
                v140Acts: t.acts,
                v140Waves: t.gigaWaves,
                v140Tools: t.tools
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave188-vanguard140.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act34 = { **act34_p1, **act34_p2, **act34_p3, **act34_p4 }
        print("WAVES CLXXXV-CLXXXVIII ACT XXXIV — 140-SYSTEM VANGUARD (159/160 GIGA-WAVES & 140 SYSTEMS!):", act34)
        assert act34['blpFloors'] == 4 and act34['blpAtp'] > 0, f"Wave CLXXXV Boss Loot Planner failed: {act34}"
        assert act34['ucpMeters'] == 3 and act34['ucpDmg'] > 0, f"Wave CLXXXVI Ultimate Charge Planner failed: {act34}"
        assert act34['cdlOpts'] == 3 and act34['cdlBest'] in ('rest', 'smith', 'rune'), f"Wave CLXXXVII Campfire Lab failed: {act34}"
        assert act34['v140Acts'] == 34 and act34['v140Waves'] == 159 and act34['v140Tools'] >= 140, f"Wave CLXXXVIII Vanguard 140 Hub failed: {act34}"

        # Waves CLXXXIX + CXC + CXCI + CXCII (ACT XXXV — 35-ACT SAPPHIRE JUBILEE & EPOCH VII GRAND FINALE: 163 GIGA-WAVES & 144 SYSTEMS!)
        act35_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 1. Wave CLXXXIX (160th Giga-Wave!): Weak, Armor, Block & Intercept Mitigation Lab!
            DamageMitigationLab.openModal();
            const r = DamageMitigationLab.compute();
            return { dmlPct: r.mitigatedPct, dmlStatus: r.status };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave189-mitigation.png')

        act35_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 2. Wave CXC (190!): Boss Phase I -> II -> III Moveset & Enrage Diff!
            BossPhaseMoveset.openModal();
            const r = BossPhaseMoveset.inspect();
            return {
                bpmBoss: r.bossName,
                bpmPhases: document.querySelectorAll('#game-popover .bpm-phase').length
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave190-phasediff.png')

        act35_p3 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 3. Wave CXCI: Primary & Backup Win-Condition Deck Classifier!
            DeckWinconAnalyzer.openModal(S);
            return {
                dwaAxes: document.querySelectorAll('#game-popover .dwa-axis').length,
                dwaPrimary: DeckWinconAnalyzer.classify(S).primary.id
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave191-wincon.png')

        act35_p4 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            // 4. Wave CXCII: 35-Act Sapphire Jubilee & 7-Epoch Grand Finale Hall!
            Epoch7FinaleHall.openModal();
            const t = Epoch7FinaleHall.telemetry();
            return {
                e7fActs: t.acts,
                e7fEpochs: t.epochs,
                e7fWaves: t.gigaWaves,
                e7fTools: t.tools,
                e7fCert: Epoch7FinaleHall.exportCert(false).startsWith('data:image/png;base64,')
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave192-sapphire35.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act35 = { **act35_p1, **act35_p2, **act35_p3, **act35_p4 }
        print("WAVES CLXXXIX-CXCII ACT XXXV — 35-ACT SAPPHIRE JUBILEE & EPOCH VII FINALE (163 GIGA-WAVES & 144 SYSTEMS!):", act35)
        assert 0 <= act35['dmlPct'] <= 100 and act35['dmlStatus'] in ('PERFECT_PARRY', 'CHIP_DAMAGE', 'HEAVY_LEAK'), f"Wave CLXXXIX Mitigation Lab failed: {act35}"
        assert 'Emperor Clog' in act35['bpmBoss'] and act35['bpmPhases'] == 3, f"Wave CXC Phase Diff failed: {act35}"
        assert act35['dwaAxes'] == 6 and bool(act35['dwaPrimary']), f"Wave CXCI Win-Con Analyzer failed: {act35}"
        assert act35['e7fActs'] == 35 and act35['e7fEpochs'] == 7 and act35['e7fWaves'] == 163 and act35['e7fTools'] >= 144 and act35['e7fCert'] is True, f"Wave CXCII Sapphire 35 Hall failed: {act35}"

        # Waves CXCIII + CXCIV + CXCV + CXCVI (ACT XXXVI — EPOCH VIII COHESIVE AAA ART & ANIMATION OVERHAUL: 167 GIGA-WAVES & 148 SYSTEMS!)
        act36_p1 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            MilestoneToast.clear();
            CohesiveArtPolish.apply();
            ArenaAtmosphere.ensureLayer();
            ArenaAtmosphere.pulseBurst();
            CombatChoreography.playHeroStrike(1.3);
            CombatChoreography.playGuardRipple('#6ef2d6');
            return {
                capShadows: document.querySelectorAll('#s-fight .cap-ground-shadow').length,
                aaCanvas: !!document.getElementById('aa-canvas'),
                cchStrikes: CombatChoreography.stats.strikes,
                cchGuards: CombatChoreography.stats.guards
            };
        }""")
        p.wait_for_timeout(120)
        p.screenshot(path=OUT / 'va-wave193-cohesive-combat.png')

        act36_p2 = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            ArtDirectorStudio.openModal();
            const a = ArtDirectorStudio.audit();
            return {
                adsActs: a.acts,
                adsWaves: a.gigaWaves,
                adsTools: a.tools,
                adsToggles: document.querySelectorAll('#game-popover .ads-toggle').length,
                adsGrades: document.querySelectorAll('#game-popover .ads-grade').length
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave196-artdirector.png')

        p.evaluate("""() => {
            MilestoneToast.clear();
            document.getElementById('game-popover')?.hidePopover?.();
        }""")
        act36 = { **act36_p1, **act36_p2 }
        print("WAVES CXCIII-CXCVI ACT XXXVI — EPOCH VIII COHESIVE ART & ANIMATION (167 GIGA-WAVES & 148 SYSTEMS!):", act36)
        assert act36['capShadows'] >= 2 and act36['aaCanvas'] is True and act36['cchStrikes'] >= 1 and act36['cchGuards'] >= 1, f"Wave CXCIII-CXCV visual engines failed: {act36}"
        assert act36['adsActs'] == 36 and act36['adsWaves'] == 167 and act36['adsTools'] >= 148 and act36['adsToggles'] == 4 and act36['adsGrades'] == 4, f"Wave CXCVI Art Director Studio failed: {act36}"

        # Waves CXCVII + CXCVIII + CXCIX + CC (ACT XXXVII — WAVE 200 BICENTENNIAL: COHESIVE CINEMA, ENTRANCES, DISSOLVES & LIVING WORLD!)
        act37_fx = p.evaluate("""() => {
            document.getElementById('game-popover')?.hidePopover?.();
            CombatEntrances.playEntrance(true);
            CombatEntrances.playPhaseShatter('EMPEROR CLOG PHASE II');
            CombatEntrances.playDefeatDissolve('VANQUISHED');
            return {
                cneEntrances: CombatEntrances.stats.entrances,
                cneShatters: CombatEntrances.stats.shatters,
                cneDissolves: CombatEntrances.stats.dissolves
            };
        }""")
        p.wait_for_timeout(120)

        act37_world = p.evaluate("""() => {
            G.show('house');
            LivingCottage.ensureLayer();
            const lcCanvas = !!document.getElementById('lc-canvas');
            G.show('map');
            LivingDungeonMap.ensureLayer();
            const ldmDecorated = LivingDungeonMap.decorateNodes();
            const ldmCanvas = !!document.getElementById('ldm-canvas');
            return { lcCanvas, ldmCanvas, ldmDecorated };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave197-living-map.png')

        act37_hall = p.evaluate("""() => {
            Bicentennial200Hall.openModal();
            const pngUrl = Bicentennial200Hall.exportMonument(false);
            const sum = Bicentennial200Hall.summary();
            return {
                b200WaveNum: sum.waveNumber,
                b200Acts: sum.acts,
                b200Waves: sum.gigaWaves,
                b200Tools: sum.tools,
                b200Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave200-bicentennial.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act37 = { **act37_fx, **act37_world, **act37_hall }
        print("WAVES CXCVII-CC (200!!) ACT XXXVII — BICENTENNIAL COHESIVE CINEMA & LIVING WORLD (171 GIGA-WAVES & 152 SYSTEMS!):", act37)
        assert act37['cneEntrances'] >= 1 and act37['cneShatters'] >= 1 and act37['cneDissolves'] >= 1, f"Wave CXCVII CombatEntrances failed: {act37}"
        assert act37['lcCanvas'] is True and act37['ldmCanvas'] is True and act37['ldmDecorated'] >= 1, f"Wave CXCVIII-CXCIX living world failed: {act37}"
        assert act37['b200WaveNum'] == 200 and act37['b200Acts'] == 37 and act37['b200Waves'] == 171 and act37['b200Tools'] >= 152 and act37['b200Png'] is True, f"Wave CC Bicentennial Hall failed: {act37}"

        # Waves CCI + CCII + CCIII + CCIV (ACT XXXVIII — EPOCH VIII ACT 3/5: 175 GIGA-WAVES & 156 SYSTEMS!)
        act38_env = p.evaluate("""() => {
            TitleCorridorCinema.ensureTitleLayer();
            TitleCorridorCinema.ensureCorridorLayer();
            CardHandCinema.syncHand();
            CardHandCinema.launchTrail(null, true);
            const chhDrainEls = CombatHudHarmony.apply();
            CombatHudHarmony.triggerDrainDemo();
            return {
                tccTitleCanvas: !!document.getElementById('tcc-title-canvas'),
                tccCorrCanvas: !!document.getElementById('tcc-corr-canvas'),
                chcTrails: CardHandCinema.stats.trails,
                chhDrains: CombatHudHarmony.stats.drains,
                chhDrainEls
            };
        }""")
        p.wait_for_timeout(120)

        act38_reel = p.evaluate("""() => {
            Epoch8CinemaReel.openModal();
            const pngUrl = Epoch8CinemaReel.exportReel(false);
            const sum = Epoch8CinemaReel.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e8rWave: sum.waveNumber,
                e8rActs: sum.acts,
                e8rWaves: sum.gigaWaves,
                e8rTools: sum.tools,
                e8rPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e8rTop: Math.round(r.top),
                e8rBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave204-cinema-reel.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act38 = { **act38_env, **act38_reel }
        print("WAVES CCI-CCIV ACT XXXVIII — EPOCH VIII CINEMA REEL (175 GIGA-WAVES & 156 SYSTEMS!):", act38)
        assert act38['tccTitleCanvas'] is True and act38['tccCorrCanvas'] is True, f"Wave CCII TitleCorridorCinema failed: {act38}"
        assert act38['chcTrails'] >= 1 and act38['chhDrains'] >= 1 and act38['chhDrainEls'] >= 2, f"Wave CCI/CCIII card/HUD cinema failed: {act38}"
        assert act38['e8rWave'] == 204 and act38['e8rActs'] == 38 and act38['e8rWaves'] == 175 and act38['e8rTools'] >= 156 and act38['e8rPng'] is True and act38['e8rTop'] >= 8 and act38['e8rBottom'] <= 712, f"Wave CCIV Epoch8CinemaReel failed: {act38}"

        # Waves CCV + CCVI + CCVII + CCVIII (ACT XXXIX — EPOCH VIII ACT 4/5: 179/180 GIGA-WAVES & 160 SYSTEMS!!)
        act39_fx = p.evaluate("""() => {
            SceneTransitions.play('fight');
            VictoryFanfareCinema.playFanfare(true);
            CombatTypographyFx.previewTypography();
            return {
                stCount: SceneTransitions.stats.transitions,
                vfcCount: VictoryFanfareCinema.stats.fanfares,
                ctfPops: CombatTypographyFx.stats.pops,
                ctfMegas: CombatTypographyFx.stats.megas
            };
        }""")
        p.wait_for_timeout(100)

        act39_hub = p.evaluate("""() => {
            VictoryFanfareCinema.clear();
            SceneTransitions.clear();
            Sovereign160Hub.openModal();
            const pngUrl = Sovereign160Hub.exportCrest(false);
            const sum = Sovereign160Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                s160Wave: sum.waveNumber,
                s160Acts: sum.acts,
                s160Waves: sum.gigaWaves,
                s160Tools: sum.tools,
                s160Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                s160Top: Math.round(r.top),
                s160Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave208-sovereign160.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act39 = { **act39_fx, **act39_hub }
        print("WAVES CCV-CCVIII ACT XXXIX — 160-SYSTEM SOVEREIGN MONUMENT (179/180 GIGA-WAVES & 160 SYSTEMS!!):", act39)
        assert act39['stCount'] >= 1 and act39['vfcCount'] >= 1 and act39['ctfPops'] >= 1 and act39['ctfMegas'] >= 1, f"Wave CCV-CCVII cinema engines failed: {act39}"
        assert act39['s160Wave'] == 208 and act39['s160Acts'] == 39 and act39['s160Waves'] == 179 and act39['s160Tools'] >= 160 and act39['s160Png'] is True and act39['s160Top'] >= 8 and act39['s160Bottom'] <= 712, f"Wave CCVIII Sovereign160Hub failed: {act39}"

        # Waves CCIX + CCX + CCXI + CCXII (ACT XL — 40-ACT RUBY JUBILEE & EPOCH VIII GRAND FINALE: 8 EPOCHS · 183 GIGA-WAVES · 164 SYSTEMS!!)
        act40_fx = p.evaluate("""() => {
            StatusAuraVfx.apply();
            const savRings = StatusAuraVfx.previewAuras();
            BreachVortexCinema.ensureLayer();
            BreachVortexCinema.pulseVortex();
            const gmpEnabled = GrimoireModalPolish.apply();
            return {
                savPreviews: StatusAuraVfx.stats.previews,
                savRings,
                bvcCanvas: !!document.getElementById('bvc-canvas'),
                bvcPulses: BreachVortexCinema.stats.pulses,
                gmpEnabled
            };
        }""")
        p.wait_for_timeout(100)

        act40_hall = p.evaluate("""() => {
            Ruby40Finale.openModal();
            const pngUrl = Ruby40Finale.exportCertificate(false);
            const sum = Ruby40Finale.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                r40Wave: sum.waveNumber,
                r40Acts: sum.acts,
                r40Epochs: sum.epochs,
                r40Waves: sum.gigaWaves,
                r40Tools: sum.tools,
                r40Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                r40Top: Math.round(r.top),
                r40Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave212-ruby40.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act40 = { **act40_fx, **act40_hall }
        print("WAVES CCIX-CCXII ACT XL — 40-ACT RUBY JUBILEE & 8-EPOCH FINALE (183 GIGA-WAVES & 164 SYSTEMS!!):", act40)
        assert act40['savPreviews'] >= 1 and act40['savRings'] >= 2 and act40['bvcCanvas'] is True and act40['bvcPulses'] >= 1 and act40['gmpEnabled'] is True, f"Wave CCIX-CCXI finale engines failed: {act40}"
        assert act40['r40Wave'] == 212 and act40['r40Acts'] == 40 and act40['r40Epochs'] == 8 and act40['r40Waves'] == 183 and act40['r40Tools'] >= 164 and act40['r40Png'] is True and act40['r40Top'] >= 8 and act40['r40Bottom'] <= 712, f"Wave CCXII Ruby40Finale failed: {act40}"

        # Waves CCXIII + CCXIV + CCXV + CCXVI (ACT XLI — EPOCH IX LAUNCH: 187 GIGA-WAVES & 168 SYSTEMS!!)
        act41_fx = p.evaluate("""() => {
            CombatTensionVfx.apply();
            CombatTensionVfx.previewTension('climax');
            const wsvStyle = WeaponSlashVfx.playSlash('halberd');
            MicroJuicePolish.spawnRipple(640, 360);
            MicroJuicePolish.pulsePiles();
            return {
                ctvPreviews: CombatTensionVfx.stats.previews,
                wsvSlashes: WeaponSlashVfx.stats.slashes,
                wsvStyle,
                mjpRipples: MicroJuicePolish.stats.ripples,
                mjpPiles: MicroJuicePolish.stats.pilePulses
            };
        }""")
        p.wait_for_timeout(100)

        act41_hub = p.evaluate("""() => {
            Epoch9Vanguard.openModal();
            const pngUrl = Epoch9Vanguard.exportPlaque(false);
            const sum = Epoch9Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e9vWave: sum.waveNumber,
                e9vActs: sum.acts,
                e9vWaves: sum.gigaWaves,
                e9vTools: sum.tools,
                e9vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e9vTop: Math.round(r.top),
                e9vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave216-epoch9.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act41 = { **act41_fx, **act41_hub }
        print("WAVES CCXIII-CCXVI ACT XLI — EPOCH IX LAUNCH (187 GIGA-WAVES & 168 SYSTEMS!!):", act41)
        assert act41['ctvPreviews'] >= 1 and act41['wsvSlashes'] >= 1 and act41['wsvStyle'] == 'halberd' and act41['mjpRipples'] >= 1 and act41['mjpPiles'] >= 1, f"Wave CCXIII-CCXV juice engines failed: {act41}"
        assert act41['e9vWave'] == 216 and act41['e9vActs'] == 41 and act41['e9vWaves'] == 187 and act41['e9vTools'] >= 168 and act41['e9vPng'] is True and act41['e9vTop'] >= 8 and act41['e9vBottom'] <= 712, f"Wave CCXVI Epoch9Vanguard failed: {act41}"

        # Waves CCXVII + CCXVIII + CCXIX + CCXX (ACT XLII — 190+ GIGA-WAVE MILESTONE: 191/200 GIGA-WAVES & 172 SYSTEMS!!)
        act42_fx = p.evaluate("""() => {
            const afdLayer = ArenaFloorDepth.apply();
            BossIntroPlates.previewBoss();
            const scfTheme = SummonCircleFx.playCircle('gold', 'hero-box');
            return {
                afdLayer,
                bipPlates: BossIntroPlates.stats.plates,
                scfCircles: SummonCircleFx.stats.circles,
                scfTheme
            };
        }""")
        p.wait_for_timeout(100)

        act42_hall = p.evaluate("""() => {
            Epoch9Milestone190.openModal();
            const pngUrl = Epoch9Milestone190.exportCertificate(false);
            const sum = Epoch9Milestone190.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                m190Wave: sum.waveNumber,
                m190Acts: sum.acts,
                m190Waves: sum.gigaWaves,
                m190Tools: sum.tools,
                m190Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                m190Top: Math.round(r.top),
                m190Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave220-m190.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act42 = { **act42_fx, **act42_hall }
        print("WAVES CCXVII-CCXX ACT XLII — 190+ GIGA-WAVE MILESTONE (191/200 & 172 SYSTEMS!!):", act42)
        assert act42['afdLayer'] is True and act42['bipPlates'] >= 1 and act42['scfCircles'] >= 1 and act42['scfTheme'] == 'gold', f"Wave CCXVII-CCXIX stage-craft engines failed: {act42}"
        assert act42['m190Wave'] == 220 and act42['m190Acts'] == 42 and act42['m190Waves'] == 191 and act42['m190Tools'] >= 172 and act42['m190Png'] is True and act42['m190Top'] >= 8 and act42['m190Bottom'] <= 712, f"Wave CCXX Epoch9Milestone190 failed: {act42}"

        # Waves CCXXI + CCXXII + CCXXIII + CCXXIV (ACT XLIII — DIRECTOR'S CUT CINEMA DECK: 195/200 GIGA-WAVES & 176 SYSTEMS!!)
        act43_fx = p.evaluate("""() => {
            ComboFinisherCinema.triggerCutIn('overdrive', 28);
            BossTelegraphCinema.previewThreat('danger');
            const bw3Preset = BattlefieldWeather3D.setPreset('abyssal_embers');
            BattlefieldWeather3D.triggerLightning();
            return {
                cfcCutins: ComboFinisherCinema.stats.cutins,
                btcDangers: BossTelegraphCinema.stats.dangers,
                bw3Canvas: !!document.getElementById('bw3-canvas'),
                bw3Preset,
                bw3Flashes: BattlefieldWeather3D.stats.flashes
            };
        }""")
        p.wait_for_timeout(120)

        act43_hub = p.evaluate("""() => {
            ComboFinisherCinema.clear();
            DirectorCutCommandDeck.openModal();
            const pngUrl = DirectorCutCommandDeck.exportMasterPlaque(false);
            const sum = DirectorCutCommandDeck.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                dcdWave: sum.waveNumber,
                dcdActs: sum.acts,
                dcdWaves: sum.gigaWaves,
                dcdTools: sum.tools,
                dcdPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                dcdTop: Math.round(r.top),
                dcdBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave224-directors-deck.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act43 = { **act43_fx, **act43_hub }
        print("WAVES CCXXI-CCXXIV ACT XLIII — DIRECTOR'S CUT CINEMA DECK (195/200 & 176 SYSTEMS!!):", act43)
        assert act43['cfcCutins'] >= 1 and act43['btcDangers'] >= 1 and act43['bw3Canvas'] is True and act43['bw3Preset'] == 'abyssal_embers' and act43['bw3Flashes'] >= 1, f"Wave CCXXI-CCXXIII cinema engines failed: {act43}"
        assert act43['dcdWave'] == 224 and act43['dcdActs'] == 43 and act43['dcdWaves'] == 195 and act43['dcdTools'] >= 176 and act43['dcdPng'] is True and act43['dcdTop'] >= 8 and act43['dcdBottom'] <= 712, f"Wave CCXXIV DirectorCutCommandDeck failed: {act43}"

        # Waves CCXXV + CCXXVI + CCXXVII + CCXXVIII (ACT XLIV — 180-SYSTEM VANGUARD & 199/200 GIGA-WAVES!!)
        act44_fx = p.evaluate("""() => {
            const cavStrip = !!CombatAudioVisualizer.ensureStrip();
            CombatAudioVisualizer.spike(1.2, 'gold');
            const craDecorated = CardRarityAura.decorateHand();
            const bpamMorphs = BossPhaseArenaMorph.previewMorph(2);
            return {
                cavStrip,
                cavSpikes: CombatAudioVisualizer.stats.spikes,
                craDecorated,
                bpamMorphs
            };
        }""")
        p.wait_for_timeout(100)

        act44_hub = p.evaluate("""() => {
            BossPhaseArenaMorph.clear();
            Vanguard180Hub.openModal();
            const pngUrl = Vanguard180Hub.exportCrest(false);
            const sum = Vanguard180Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v180Wave: sum.waveNumber,
                v180Acts: sum.acts,
                v180Waves: sum.gigaWaves,
                v180Tools: sum.tools,
                v180Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v180Top: Math.round(r.top),
                v180Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave228-vanguard180.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act44 = { **act44_fx, **act44_hub }
        print("WAVES CCXXV-CCXXVIII ACT XLIV — 180-SYSTEM VANGUARD (199/200 & 180 SYSTEMS!!):", act44)
        assert act44['cavStrip'] is True and act44['cavSpikes'] >= 1 and act44['bpamMorphs'] >= 1, f"Wave CCXXV-CCXXVII engines failed: {act44}"
        assert act44['v180Wave'] == 228 and act44['v180Acts'] == 44 and act44['v180Waves'] == 199 and act44['v180Tools'] >= 180 and act44['v180Png'] is True and act44['v180Top'] >= 8 and act44['v180Bottom'] <= 712, f"Wave CCXXVIII Vanguard180Hub failed: {act44}"

        # Waves CCXXIX + CCXXX + CCXXXI + CCXXXII (ACT XLV — 200+ GIGA-WAVES DIAMOND FINALE: 45 ACTS · 9 EPOCHS · 203 GIGA-WAVES · 184 SYSTEMS!!)
        act45_fx = p.evaluate("""() => {
            const ccahMax = ComboChainAuraHud.previewChain(4);
            TurnBannerCinema.playBanner('player', 'TURN 2');
            CinematicMasterPreset.applyPreset('dark_oil');
            const cmpCurrent = CinematicMasterPreset.applyPreset('aaa_cinema');
            return {
                ccahMax: ComboChainAuraHud.stats.maxChain,
                tbcBanners: TurnBannerCinema.stats.banners,
                cmpSwitches: CinematicMasterPreset.stats.switches,
                cmpCurrent
            };
        }""")
        p.wait_for_timeout(100)

        act45_hub = p.evaluate("""() => {
            TurnBannerCinema.clear();
            ComboChainAuraHud.clear();
            Bicentennial200GigaHall.openModal();
            const pngUrl = Bicentennial200GigaHall.exportMonument(false);
            const sum = Bicentennial200GigaHall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                g200Wave: sum.waveNumber,
                g200Acts: sum.acts,
                g200Epochs: sum.epochs,
                g200Waves: sum.gigaWaves,
                g200Tools: sum.tools,
                g200Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                g200Top: Math.round(r.top),
                g200Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave232-giga200.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act45 = { **act45_fx, **act45_hub }
        print("WAVES CCXXIX-CCXXXII ACT XLV — 200+ GIGA-WAVES DIAMOND FINALE (45 ACTS · 9 EPOCHS · 203 WAVES · 184 SYSTEMS!!):", act45)
        assert act45['ccahMax'] >= 4 and act45['tbcBanners'] >= 1 and act45['cmpSwitches'] >= 2 and act45['cmpCurrent'] == 'aaa_cinema', f"Wave CCXXIX-CCXXXI finale engines failed: {act45}"
        assert act45['g200Wave'] == 232 and act45['g200Acts'] == 45 and act45['g200Epochs'] == 9 and act45['g200Waves'] == 203 and act45['g200Tools'] >= 184 and act45['g200Png'] is True and act45['g200Top'] >= 8 and act45['g200Bottom'] <= 712, f"Wave CCXXXII Bicentennial200GigaHall failed: {act45}"

        # Waves CCXXXIII + CCXXXIV + CCXXXV + CCXXXVI (ACT XLVI — EPOCH X LAUNCH: 207 GIGA-WAVES & 188/200 SYSTEMS!!)
        act46_fx = p.evaluate("""() => {
            CombatHitstopCamera.punch('right', 1);
            DynamicStageLighting.sync();
            const dslStance = DynamicStageLighting.previewStance('purge');
            CompanionCalloutCinema.previewSquad();
            return {
                chscPunches: CombatHitstopCamera.stats.punches,
                dslLayer: !!document.getElementById('dsl-spotlight-layer'),
                dslStance,
                cccCallouts: CompanionCalloutCinema.stats.callouts
            };
        }""")
        p.wait_for_timeout(100)

        act46_hub = p.evaluate("""() => {
            CompanionCalloutCinema.clear();
            Epoch10Vanguard.openModal();
            const pngUrl = Epoch10Vanguard.exportPlaque(false);
            const sum = Epoch10Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e10Wave: sum.waveNumber,
                e10Acts: sum.acts,
                e10Waves: sum.gigaWaves,
                e10Tools: sum.tools,
                e10Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e10Top: Math.round(r.top),
                e10Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave236-epoch10.png')
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act46 = { **act46_fx, **act46_hub }
        print("WAVES CCXXXIII-CCXXXVI ACT XLVI — EPOCH X LAUNCH (207 GIGA-WAVES & 188/200 SYSTEMS!!):", act46)
        assert act46['chscPunches'] >= 1 and act46['dslLayer'] is True and act46['dslStance'] == 'purge' and act46['cccCallouts'] >= 1, f"Wave CCXXXIII-CCXXXV Epoch X engines failed: {act46}"
        assert act46['e10Wave'] == 236 and act46['e10Acts'] == 46 and act46['e10Waves'] == 207 and act46['e10Tools'] >= 188 and act46['e10Png'] is True and act46['e10Top'] >= 8 and act46['e10Bottom'] <= 712, f"Wave CCXXXVI Epoch10Vanguard failed: {act46}"

        # Waves CCXXXVII + CCXXXVIII + CCXXXIX + CCXL (240!!) (ACT XLVII — EPOCH X ACT 2/5: 211 GIGA-WAVES & 192/200 SYSTEMS!!)
        act47_fx = p.evaluate("""() => {
            ElementalImpactVfx.burst('ember', 'enemy-box');
            ElementalImpactVfx.burst('aegis', 'hero-box');
            VictoryPlaqueCinema.decorate(true);
            const atfTheme = ArenaTorchlightFx.setTheme('cathedral', true);
            return {
                eivBursts: ElementalImpactVfx.stats.bursts,
                vpcPlaques: VictoryPlaqueCinema.stats.plaques,
                atfLayer: !!document.getElementById('atf-torchlight-layer'),
                atfTheme
            };
        }""")
        p.wait_for_timeout(100)

        act47_hub = p.evaluate("""() => {
            VictoryPlaqueCinema.clear();
            Epoch10Wave240Hall.openModal();
            const pngUrl = Epoch10Wave240Hall.exportPlaque(false);
            const sum = Epoch10Wave240Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w240Wave: sum.waveNumber,
                w240Acts: sum.acts,
                w240Waves: sum.gigaWaves,
                w240Tools: sum.tools,
                w240PngUrl: pngUrl,
                w240Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w240Top: Math.round(r.top),
                w240Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave240-hall.png')
        if act47_hub.get('w240Png'):
            import base64
            b64 = act47_hub['w240PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave240-certificate.png').write_bytes(base64.b64decode(b64))
        act47_hub.pop('w240PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act47 = { **act47_fx, **act47_hub }
        print("WAVES CCXXXVII-CCXL (240!!) ACT XLVII — EPOCH X ACT 2/5 (211 GIGA-WAVES & 192/200 SYSTEMS!!):", act47)
        assert act47['eivBursts'] >= 2 and act47['vpcPlaques'] >= 1 and act47['atfLayer'] is True and act47['atfTheme'] == 'cathedral', f"Wave CCXXXVII-CCXXXIX Act XLVII engines failed: {act47}"
        assert act47['w240Wave'] == 240 and act47['w240Acts'] == 47 and act47['w240Waves'] == 211 and act47['w240Tools'] >= 192 and act47['w240Png'] is True and act47['w240Top'] >= 8 and act47['w240Bottom'] <= 712, f"Wave CCXL Epoch10Wave240Hall failed: {act47}"

        # Waves CCXLI + CCXLII + CCXLIII + CCXLIV (ACT XLVIII — EPOCH X ACT 3/5: 215 GIGA-WAVES & 196/200 SYSTEMS — 98%!!)
        act48_fx = p.evaluate("""() => {
            EnergyOrbCinema.sync();
            EnergyOrbCinema.pulseSpend();
            PoiseShatterCinema.shatter('enemy-box');
            RelicProcCinema.previewSuite();
            return {
                eocPulses: EnergyOrbCinema.stats.pulses,
                pscShatters: PoiseShatterCinema.stats.shatters,
                rpcProcs: RelicProcCinema.stats.procs
            };
        }""")
        p.wait_for_timeout(100)

        act48_hub = p.evaluate("""() => {
            PoiseShatterCinema.clear();
            RelicProcCinema.clear();
            Epoch10FinalCountdown.openModal();
            const pngUrl = Epoch10FinalCountdown.exportPlaque(false);
            const sum = Epoch10FinalCountdown.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w244Wave: sum.waveNumber,
                w244Acts: sum.acts,
                w244Waves: sum.gigaWaves,
                w244Tools: sum.tools,
                w244Remaining: sum.remainingTools,
                w244PngUrl: pngUrl,
                w244Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w244Top: Math.round(r.top),
                w244Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave244-countdown.png')
        if act48_hub.get('w244Png'):
            import base64
            b64 = act48_hub['w244PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave244-certificate.png').write_bytes(base64.b64decode(b64))
        act48_hub.pop('w244PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act48 = { **act48_fx, **act48_hub }
        print("WAVES CCXLI-CCXLIV ACT XLVIII — 196/200 FINAL COUNTDOWN (215 GIGA-WAVES & 98%!!):", act48)
        assert act48['eocPulses'] >= 1 and act48['pscShatters'] >= 1 and act48['rpcProcs'] >= 1, f"Wave CCXLI-CCXLIII Act XLVIII engines failed: {act48}"
        assert act48['w244Wave'] == 244 and act48['w244Acts'] == 48 and act48['w244Waves'] == 215 and act48['w244Tools'] >= 196 and act48['w244Png'] is True and act48['w244Top'] >= 8 and act48['w244Bottom'] <= 712, f"Wave CCXLIV Epoch10FinalCountdown failed: {act48}"

        # Waves CCXLV + CCXLVI + CCXLVII + CCXLVIII (ACT XLIX — 👑 200-SYSTEM BICENTENNIAL CROWN: 49 ACTS · 219 GIGA-WAVES · 200/200 LIVE SYSTEMS!!)
        act49_fx = p.evaluate("""() => {
            LimitReadyAura.sync();
            LimitReadyAura.previewReady();
            BanterFrameCinema.previewBanter();
            BlockShieldCinema.sync();
            BlockShieldCinema.pulseShield('hero-box');
            return {
                lraPreviews: LimitReadyAura.stats.previews,
                bfcPreviews: BanterFrameCinema.stats.previews,
                bscFlares: BlockShieldCinema.stats.flares
            };
        }""")
        p.wait_for_timeout(100)

        act49_hub = p.evaluate("""() => {
            BanterFrameCinema.clear();
            BlockShieldCinema.clear();
            Bicentennial200SystemsCrown.openModal();
            const pngUrl = Bicentennial200SystemsCrown.exportPlaque(false);
            const sum = Bicentennial200SystemsCrown.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                b200Wave: sum.waveNumber,
                b200Acts: sum.acts,
                b200Waves: sum.gigaWaves,
                b200Tools: sum.tools,
                b200DomainSum: sum.domainSum,
                b200PngUrl: pngUrl,
                b200Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                b200Top: Math.round(r.top),
                b200Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave248-crown200.png')
        if act49_hub.get('b200Png'):
            import base64
            b64 = act49_hub['b200PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave248-certificate.png').write_bytes(base64.b64decode(b64))
        act49_hub.pop('b200PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act49 = { **act49_fx, **act49_hub }
        print("WAVES CCXLV-CCXLVIII ACT XLIX — 👑 200-SYSTEM BICENTENNIAL CROWN (49 ACTS · 219 WAVES · 200/200 SYSTEMS!!):", act49)
        assert act49['lraPreviews'] >= 1 and act49['bfcPreviews'] >= 1 and act49['bscFlares'] >= 1, f"Wave CCXLV-CCXLVII Act XLIX engines failed: {act49}"
        assert act49['b200Wave'] == 248 and act49['b200Acts'] == 49 and act49['b200Waves'] == 219 and act49['b200Tools'] >= 200 and act49['b200DomainSum'] >= 200 and act49['b200Png'] is True and act49['b200Top'] >= 8 and act49['b200Bottom'] <= 712, f"Wave CCXLVIII Bicentennial200SystemsCrown failed: {act49}"

        # Waves CCXLIX + CCL (250!!) + CCLI + CCLII (ACT L — 🏆 50-ACT GOLDEN JUBILEE & 10-EPOCH GRAND FINALE: 50 ACTS · 10 EPOCHS · 223 WAVES · 204 SYSTEMS!!)
        act50_fx = p.evaluate("""() => {
            BristolGaugeCinema.sync();
            const bgcStance = BristolGaugeCinema.previewStance('log');
            const ascMounts = AftermathScreenCinema.previewAftermath();
            DeckPileCinema.apply();
            DeckPileCinema.pulseDeal();
            return {
                bgcStance,
                ascMounts,
                dpcDeals: DeckPileCinema.stats.deals
            };
        }""")
        p.wait_for_timeout(100)

        act50_hub = p.evaluate("""() => {
            Golden50Finale.openModal();
            const pngUrl = Golden50Finale.exportPlaque(false);
            const sum = Golden50Finale.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                g50Wave: sum.waveNumber,
                g50Acts: sum.acts,
                g50Epochs: sum.epochs,
                g50Waves: sum.gigaWaves,
                g50Tools: sum.tools,
                g50PngUrl: pngUrl,
                g50Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                g50Top: Math.round(r.top),
                g50Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave252-golden50.png')
        if act50_hub.get('g50Png'):
            import base64
            b64 = act50_hub['g50PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave252-certificate.png').write_bytes(base64.b64decode(b64))
        act50_hub.pop('g50PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act50 = { **act50_fx, **act50_hub }
        print("WAVES CCXLIX-CCLII ACT L — 🏆 50-ACT GOLDEN JUBILEE & 10-EPOCH GRAND FINALE (50 ACTS · 10 EPOCHS · 223 WAVES · 204 SYSTEMS!!):", act50)
        assert act50['bgcStance'] == 'log' and act50['ascMounts'] >= 3 and act50['dpcDeals'] >= 1, f"Wave CCXLIX-CCLI Act L engines failed: {act50}"
        assert act50['g50Wave'] == 252 and act50['g50Acts'] == 50 and act50['g50Epochs'] == 10 and act50['g50Waves'] == 223 and act50['g50Tools'] >= 204 and act50['g50Png'] is True and act50['g50Top'] >= 8 and act50['g50Bottom'] <= 712, f"Wave CCLII Golden50Finale failed: {act50}"

        # Waves CCLIII + CCLIV + CCLV + CCLVI (256 = 2^8!!) (ACT LI — 🌌 EPOCH XI LAUNCH: 51 ACTS · 227/250 GIGA-WAVES · 208 SYSTEMS!!)
        act51_fx = p.evaluate("""() => {
            FighterRimlightFx.apply();
            FighterRimlightFx.pulseImpact('hero');
            IntentUrgencyCinema.sync();
            const iucTier = IntentUrgencyCinema.previewTier('lethal');
            CombatDockPolish.apply();
            CombatDockPolish.flashLog();
            return {
                frfPulses: FighterRimlightFx.stats.pulses,
                iucTier,
                cdpFlashes: CombatDockPolish.stats.flashes
            };
        }""")
        p.wait_for_timeout(100)

        act51_hub = p.evaluate("""() => {
            Epoch11Vanguard.openModal();
            const pngUrl = Epoch11Vanguard.exportPlaque(false);
            const sum = Epoch11Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e11Wave: sum.waveNumber,
                e11Acts: sum.acts,
                e11Waves: sum.gigaWaves,
                e11Tools: sum.tools,
                e11PngUrl: pngUrl,
                e11Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e11Top: Math.round(r.top),
                e11Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave256-epoch11.png')
        if act51_hub.get('e11Png'):
            import base64
            b64 = act51_hub['e11PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave256-certificate.png').write_bytes(base64.b64decode(b64))
        act51_hub.pop('e11PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act51 = { **act51_fx, **act51_hub }
        print("WAVES CCLIII-CCLVI (256!!) ACT LI — 🌌 EPOCH XI LAUNCH (51 ACTS · 227 WAVES · 208 SYSTEMS!!):", act51)
        assert act51['frfPulses'] >= 1 and act51['iucTier'] == 'lethal' and act51['cdpFlashes'] >= 1, f"Wave CCLIII-CCLV Act LI engines failed: {act51}"
        assert act51['e11Wave'] == 256 and act51['e11Acts'] == 51 and act51['e11Waves'] == 227 and act51['e11Tools'] >= 208 and act51['e11Png'] is True and act51['e11Top'] >= 8 and act51['e11Bottom'] <= 712, f"Wave CCLVI Epoch11Vanguard failed: {act51}"

        # Waves CCLVII + CCLVIII + CCLIX + CCLX (260!!) (ACT LII — 🌟 52-ACT FULL DECK: 231/250 GIGA-WAVES · 212 SYSTEMS!!)
        act52_fx = p.evaluate("""() => {
            CardFocusCinema.apply();
            CardFocusCinema.previewFocus();
            MapConstellationFx.apply();
            MapConstellationFx.pulseMap();
            HeaderBarCinema.apply();
            HeaderBarCinema.pulseTurn();
            return {
                cfcFocuses: CardFocusCinema.stats.focuses,
                mcfPulses: MapConstellationFx.stats.pulses,
                hbcPulses: HeaderBarCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(100)

        act52_hub = p.evaluate("""() => {
            Epoch11Wave260Hall.openModal();
            const pngUrl = Epoch11Wave260Hall.exportPlaque(false);
            const sum = Epoch11Wave260Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w260Wave: sum.waveNumber,
                w260Acts: sum.acts,
                w260Waves: sum.gigaWaves,
                w260Tools: sum.tools,
                w260PngUrl: pngUrl,
                w260Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w260Top: Math.round(r.top),
                w260Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave260-hall.png')
        if act52_hub.get('w260Png'):
            import base64
            b64 = act52_hub['w260PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave260-certificate.png').write_bytes(base64.b64decode(b64))
        act52_hub.pop('w260PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act52 = { **act52_fx, **act52_hub }
        print("WAVES CCLVII-CCLX (260!!) ACT LII — 🌟 52-ACT FULL DECK (231/250 GIGA-WAVES · 212 SYSTEMS!!):", act52)
        assert act52['cfcFocuses'] >= 1 and act52['mcfPulses'] >= 1 and act52['hbcPulses'] >= 1, f"Wave CCLVII-CCLIX Act LII engines failed: {act52}"
        assert act52['w260Wave'] == 260 and act52['w260Acts'] == 52 and act52['w260Waves'] == 231 and act52['w260Tools'] >= 212 and act52['w260Png'] is True and act52['w260Top'] >= 8 and act52['w260Bottom'] <= 712, f"Wave CCLX Epoch11Wave260Hall failed: {act52}"

        # Waves CCLXI + CCLXII + CCLXIII + CCLXIV (ACT LIII — ⚡ 235/250 GIGA-WAVE VANGUARD: 53 ACTS · 94% · 216 SYSTEMS!!)
        act53_fx = p.evaluate("""() => {
            AllyTriageCinema.sync();
            AllyTriageCinema.previewCritical();
            CritImpactFlash.flash('gold');
            SanctuaryDepthFx.apply();
            SanctuaryDepthFx.pulseSanctuary();
            return {
                atcPreviews: AllyTriageCinema.stats.previews,
                cifFlashes: CritImpactFlash.stats.flashes,
                sdfPulses: SanctuaryDepthFx.stats.pulses
            };
        }""")
        p.wait_for_timeout(100)

        act53_hub = p.evaluate("""() => {
            Epoch11Vanguard235.openModal();
            const pngUrl = Epoch11Vanguard235.exportPlaque(false);
            const sum = Epoch11Vanguard235.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w264Wave: sum.waveNumber,
                w264Acts: sum.acts,
                w264Waves: sum.gigaWaves,
                w264Tools: sum.tools,
                w264PngUrl: pngUrl,
                w264Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w264Top: Math.round(r.top),
                w264Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave264-v235.png')
        if act53_hub.get('w264Png'):
            import base64
            b64 = act53_hub['w264PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave264-certificate.png').write_bytes(base64.b64decode(b64))
        act53_hub.pop('w264PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act53 = { **act53_fx, **act53_hub }
        print("WAVES CCLXI-CCLXIV ACT LIII — ⚡ 235/250 GIGA-WAVE VANGUARD (53 ACTS · 94% · 216 SYSTEMS!!):", act53)
        assert act53['atcPreviews'] >= 1 and act53['cifFlashes'] >= 1 and act53['sdfPulses'] >= 1, f"Wave CCLXI-CCLXIII Act LIII engines failed: {act53}"
        assert act53['w264Wave'] == 264 and act53['w264Acts'] == 53 and act53['w264Waves'] == 235 and act53['w264Tools'] >= 216 and act53['w264Png'] is True and act53['w264Top'] >= 8 and act53['w264Bottom'] <= 712, f"Wave CCLXIV Epoch11Vanguard235 failed: {act53}"

        # Waves CCLXV + CCLXVI + CCLXVII + CCLXVIII (ACT LIV — 👑 220-SYSTEM VANGUARD & 239/250 GIGA-WAVES: 54 ACTS · 95.6%!!)
        act54_fx = p.evaluate("""() => {
            StatusPillCinema.sync();
            StatusPillCinema.previewGlow();
            BossThresholdBeacon.sync();
            BossThresholdBeacon.previewThreshold();
            ModalAmbianceFx.apply();
            ModalAmbianceFx.pulseModal();
            return {
                spcPreviews: StatusPillCinema.stats.previews,
                btbPreviews: BossThresholdBeacon.stats.previews,
                mafOpens: ModalAmbianceFx.stats.opens
            };
        }""")
        p.wait_for_timeout(100)

        act54_hub = p.evaluate("""() => {
            Vanguard220Hub.openModal();
            const pngUrl = Vanguard220Hub.exportPlaque(false);
            const sum = Vanguard220Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v220Wave: sum.waveNumber,
                v220Acts: sum.acts,
                v220Waves: sum.gigaWaves,
                v220Tools: sum.tools,
                v220DomainSum: sum.domainSum,
                v220PngUrl: pngUrl,
                v220Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v220Top: Math.round(r.top),
                v220Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave268-v220.png')
        if act54_hub.get('v220Png'):
            import base64
            b64 = act54_hub['v220PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave268-certificate.png').write_bytes(base64.b64decode(b64))
        act54_hub.pop('v220PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act54 = { **act54_fx, **act54_hub }
        print("WAVES CCLXV-CCLXVIII ACT LIV — 👑 220-SYSTEM VANGUARD & 239/250 GIGA-WAVES (54 ACTS · 95.6%!!):", act54)
        assert act54['spcPreviews'] >= 1 and act54['btbPreviews'] >= 1 and act54['mafOpens'] >= 1, f"Wave CCLXV-CCLXVII Act LIV engines failed: {act54}"
        assert act54['v220Wave'] == 268 and act54['v220Acts'] == 54 and act54['v220Waves'] == 239 and act54['v220Tools'] >= 220 and act54['v220DomainSum'] >= 220 and act54['v220Png'] is True and act54['v220Top'] >= 8 and act54['v220Bottom'] <= 712, f"Wave CCLXVIII Vanguard220Hub failed: {act54}"

        # Waves CCLXIX + CCLXX (270!!) + CCLXXI + CCLXXII (ACT LV — 💎 55-ACT EMERALD JUBILEE & 11-EPOCH GRAND FINALE: 243/250 WAVES · 224 SYSTEMS!!)
        act55_fx = p.evaluate("""() => {
            TitleEmblemCinema.apply();
            TitleEmblemCinema.pulseTitle();
            CombatFloatPolish.apply();
            CombatFloatPolish.pulsePreview();
            BossLetterboxFx.sync();
            BossLetterboxFx.previewBoss();
            return {
                tecPulses: TitleEmblemCinema.stats.pulses,
                cfpPreviews: CombatFloatPolish.stats.previews,
                blfPreviews: BossLetterboxFx.stats.previews
            };
        }""")
        p.wait_for_timeout(100)

        act55_hub = p.evaluate("""() => {
            Epoch11Finale55.openModal();
            const pngUrl = Epoch11Finale55.exportPlaque(false);
            const sum = Epoch11Finale55.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e11fWave: sum.waveNumber,
                e11fActs: sum.acts,
                e11fEpochs: sum.epochs,
                e11fWaves: sum.gigaWaves,
                e11fTools: sum.tools,
                e11fPngUrl: pngUrl,
                e11fPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e11fTop: Math.round(r.top),
                e11fBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave272-emerald55.png')
        if act55_hub.get('e11fPng'):
            import base64
            b64 = act55_hub['e11fPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave272-certificate.png').write_bytes(base64.b64decode(b64))
        act55_hub.pop('e11fPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act55 = { **act55_fx, **act55_hub }
        print("WAVES CCLXIX-CCLXXII ACT LV — 💎 55-ACT EMERALD JUBILEE & 11-EPOCH FINALE (55 ACTS · 11 EPOCHS · 243/250 · 224 SYSTEMS!!):", act55)
        assert act55['tecPulses'] >= 1 and act55['cfpPreviews'] >= 1 and act55['blfPreviews'] >= 1, f"Wave CCLXIX-CCLXXI Act LV engines failed: {act55}"
        assert act55['e11fWave'] == 272 and act55['e11fActs'] == 55 and act55['e11fEpochs'] == 11 and act55['e11fWaves'] == 243 and act55['e11fTools'] >= 224 and act55['e11fPng'] is True and act55['e11fTop'] >= 8 and act55['e11fBottom'] <= 712, f"Wave CCLXXII Epoch11Finale55 failed: {act55}"

        # Waves CCLXXIII + CCLXXIV + CCLXXV + CCLXXVI (ACT LVI — 🚀 EPOCH XII LAUNCH: 247/250 GIGA-WAVES [98.8%!] · 228 SYSTEMS!!)
        act56_fx = p.evaluate("""() => {
            CardAffordCinema.sync();
            KoFinisherPulse.trigger('enemy-box');
            TactileFocusPolish.apply();
            return {
                cacSyncs: CardAffordCinema.stats.syncs,
                kfpKos: KoFinisherPulse.stats.kos,
                tfpOn: TactileFocusPolish.isEnabled()
            };
        }""")
        p.wait_for_timeout(100)

        act56_hub = p.evaluate("""() => {
            KoFinisherPulse.clear();
            Epoch12Vanguard.openModal();
            const pngUrl = Epoch12Vanguard.exportPlaque(false);
            const sum = Epoch12Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e12Wave: sum.waveNumber,
                e12Acts: sum.acts,
                e12Waves: sum.gigaWaves,
                e12Remaining: sum.remainingWaves,
                e12Tools: sum.tools,
                e12PngUrl: pngUrl,
                e12Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e12Top: Math.round(r.top),
                e12Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave276-epoch12.png')
        if act56_hub.get('e12Png'):
            import base64
            b64 = act56_hub['e12PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave276-certificate.png').write_bytes(base64.b64decode(b64))
        act56_hub.pop('e12PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act56 = { **act56_fx, **act56_hub }
        print("WAVES CCLXXIII-CCLXXVI ACT LVI — 🚀 EPOCH XII LAUNCH (56 ACTS · 247/250 GIGA-WAVES [98.8%!] · 228 SYSTEMS!!):", act56)
        assert act56['cacSyncs'] >= 1 and act56['kfpKos'] >= 1 and act56['tfpOn'] is True, f"Wave CCLXXIII-CCLXXV Act LVI engines failed: {act56}"
        assert act56['e12Wave'] == 276 and act56['e12Acts'] == 56 and act56['e12Waves'] == 247 and act56['e12Remaining'] == 3 and act56['e12Tools'] >= 228 and act56['e12Png'] is True and act56['e12Top'] >= 8 and act56['e12Bottom'] <= 712, f"Wave CCLXXVI Epoch12Vanguard failed: {act56}"

        # Waves CCLXXVII + CCLXXVIII + CCLXXIX (250th GIGA-WAVE!!) + CCLXXX (280!!) (ACT LVII — 💎 QUARTER-MILLENNIUM GRAND HALL: 57 ACTS · 251 WAVES · 232 SYSTEMS!!)
        act57_fx = p.evaluate("""() => {
            OverdriveSparksFx.burst();
            TurnRefillCinema.pulseRefill();
            QuarterMillenniumAura.apply();
            QuarterMillenniumAura.pulseCorners();
            return {
                osfBursts: OverdriveSparksFx.stats.bursts,
                trcRefills: TurnRefillCinema.stats.refills,
                qmaPulses: QuarterMillenniumAura.stats.pulses,
                qmaLayer: !!document.getElementById('qma-corner-crests')
            };
        }""")
        p.wait_for_timeout(100)

        act57_hub = p.evaluate("""() => {
            OverdriveSparksFx.clear();
            QuarterMillennium250Hall.openModal();
            const pngUrl = QuarterMillennium250Hall.exportPlaque(false);
            const sum = QuarterMillennium250Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                qmWave: sum.waveNumber,
                qmActs: sum.acts,
                qmWaves: sum.gigaWaves,
                qmTools: sum.tools,
                qmDomainSum: sum.domainSum,
                qmPngUrl: pngUrl,
                qmPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                qmTop: Math.round(r.top),
                qmBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave280-qm250.png')
        if act57_hub.get('qmPng'):
            import base64
            b64 = act57_hub['qmPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave280-certificate.png').write_bytes(base64.b64decode(b64))
        act57_hub.pop('qmPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act57 = { **act57_fx, **act57_hub }
        print("WAVES CCLXXVII-CCLXXX (280!!) ACT LVII — 💎 250+ GIGA-WAVES QUARTER-MILLENNIUM (57 ACTS · 251 WAVES · 232 SYSTEMS!!):", act57)
        assert act57['osfBursts'] >= 1 and act57['trcRefills'] >= 1 and act57['qmaPulses'] >= 1 and act57['qmaLayer'] is True, f"Wave CCLXXVII-CCLXXIX Act LVII engines failed: {act57}"
        assert act57['qmWave'] == 280 and act57['qmActs'] == 57 and act57['qmWaves'] == 251 and act57['qmTools'] >= 232 and act57['qmDomainSum'] >= 232 and act57['qmPng'] is True and act57['qmTop'] >= 8 and act57['qmBottom'] <= 712, f"Wave CCLXXX QuarterMillennium250Hall failed: {act57}"

        # Waves CCLXXXI + CCLXXXII + CCLXXXIII + CCLXXXIV (ACT LVIII — 🔥 255 GIGA-WAVES [0xFF!] · 58 ACTS · 236/240 SYSTEMS!)
        act58_fx = p.evaluate("""() => {
            ShopLootCinema.apply();
            ShopLootCinema.pulseLoot();
            VulnerableReticleFx.previewReticle();
            WeaponEvoAura.previewAscended();
            return {
                slcEnhanced: document.documentElement.classList.contains('slc-enhanced'),
                slcPulses: ShopLootCinema.stats.pulses,
                vrfPreviews: VulnerableReticleFx.stats.previews,
                vrfActive: !!document.getElementById('vrf-reticle-fx')?.classList.contains('is-active'),
                weaPreviews: WeaponEvoAura.stats.previews,
                weaAscended: !!document.getElementById('hero-weapon-label')?.classList.contains('wea-ascended')
            };
        }""")
        p.wait_for_timeout(120)

        act58_hub = p.evaluate("""() => {
            Epoch12Vanguard255.openModal();
            const pngUrl = Epoch12Vanguard255.exportPlaque(false);
            const sum = Epoch12Vanguard255.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v255Wave: sum.waveNumber,
                v255Acts: sum.acts,
                v255Waves: sum.gigaWaves,
                v255Hex: sum.hexTag,
                v255Tools: sum.tools,
                v255DomainSum: sum.domainSum,
                v255Rem: sum.remainingTools,
                v255PngUrl: pngUrl,
                v255Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v255Top: Math.round(r.top),
                v255Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave284-v255.png')
        if act58_hub.get('v255Png'):
            import base64
            b64 = act58_hub['v255PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave284-certificate.png').write_bytes(base64.b64decode(b64))
        act58_hub.pop('v255PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act58 = { **act58_fx, **act58_hub }
        print("WAVES CCLXXXI-CCLXXXIV (284!) ACT LVIII — 🔥 255 GIGA-WAVES (0xFF!) · 58 ACTS · 236/240 SYSTEMS (98.3%!):", act58)
        assert act58['slcEnhanced'] is True and act58['slcPulses'] >= 1 and act58['vrfPreviews'] >= 1 and act58['vrfActive'] is True and act58['weaPreviews'] >= 1 and act58['weaAscended'] is True, f"Wave CCLXXXI-CCLXXXIII Act LVIII engines failed: {act58}"
        assert act58['v255Wave'] == 284 and act58['v255Acts'] == 58 and act58['v255Waves'] == 255 and act58['v255Hex'] == '0xFF' and act58['v255Tools'] >= 236 and act58['v255DomainSum'] >= 236 and act58['v255Rem'] >= 0 and act58['v255Png'] is True and act58['v255Top'] >= 8 and act58['v255Bottom'] <= 712, f"Wave CCLXXXIV Epoch12Vanguard255 failed: {act58}"

        # Waves CCLXXXV (0x100!) + CCLXXXVI + CCLXXXVII + CCLXXXVIII (288!) (ACT LIX — 👑 240/240 LIVE SYSTEMS CROWN · 59 ACTS · 259 GIGA-WAVES!)
        act59_fx = p.evaluate("""() => {
            StressPulseCinema.previewCrisis();
            HandDrawGlint.glintHand();
            FameMuseumPolish.apply();
            FameMuseumPolish.pulseArchive();
            return {
                spcCrisis: !!document.querySelector('#s-fight .f-pressure.spc-crisis'),
                spcPreviews: StressPulseCinema.stats.previews,
                hdgGlints: HandDrawGlint.stats.glints,
                fmpEnhanced: document.documentElement.classList.contains('fmp-enhanced'),
                fmpPulses: FameMuseumPolish.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act59_hub = p.evaluate("""() => {
            Vanguard240Hub.openModal();
            const pngUrl = Vanguard240Hub.exportPlaque(false);
            const sum = Vanguard240Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v240Wave: sum.waveNumber,
                v240Acts: sum.acts,
                v240Waves: sum.gigaWaves,
                v240Tools: sum.tools,
                v240DomainSum: sum.domainSum,
                v240PngUrl: pngUrl,
                v240Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v240Top: Math.round(r.top),
                v240Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave288-v240.png')
        if act59_hub.get('v240Png'):
            import base64
            b64 = act59_hub['v240PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave288-certificate.png').write_bytes(base64.b64decode(b64))
        act59_hub.pop('v240PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act59 = { **act59_fx, **act59_hub }
        print("WAVES CCLXXXV-CCLXXXVIII (288!) ACT LIX — 👑 240/240 LIVE SYSTEMS CROWN · 59 ACTS · 259 GIGA-WAVES (0x100+):", act59)
        assert act59['spcCrisis'] is True and act59['spcPreviews'] >= 1 and act59['hdgGlints'] >= 1 and act59['fmpEnhanced'] is True and act59['fmpPulses'] >= 1, f"Wave CCLXXXV-CCLXXXVII Act LIX engines failed: {act59}"
        assert act59['v240Wave'] == 288 and act59['v240Acts'] == 59 and act59['v240Waves'] == 259 and act59['v240Tools'] >= 240 and act59['v240DomainSum'] >= 240 and act59['v240Png'] is True and act59['v240Top'] >= 8 and act59['v240Bottom'] <= 712, f"Wave CCLXXXVIII Vanguard240Hub failed: {act59}"

        # Waves CCLXXXIX (260th!) + CCXC (290!) + CCXCI + CCXCII (292!) (ACT LX — 💎 60-ACT DIAMOND JUBILEE & 12-EPOCH FINALE [I-XII] · 263 WAVES · 244 SYSTEMS!)
        act60_fx = p.evaluate("""() => {
            CombatLogCinema.apply();
            CombatLogCinema.pulseLog();
            PounceOverdriveCinema.previewArmed();
            HudTelemetryPolish.apply();
            HudTelemetryPolish.pulseBar();
            return {
                clcEnhanced: document.documentElement.classList.contains('clc-enhanced'),
                clcPulses: CombatLogCinema.stats.pulses,
                pocArmed: !!document.getElementById('btn-pounce')?.classList.contains('poc-armed'),
                pocPreviews: PounceOverdriveCinema.stats.previews,
                htpEnhanced: document.documentElement.classList.contains('htp-enhanced'),
                htpPulses: HudTelemetryPolish.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act60_hub = p.evaluate("""() => {
            Epoch12Finale60.openModal();
            const pngUrl = Epoch12Finale60.exportPlaque(false);
            const sum = Epoch12Finale60.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                j60Wave: sum.waveNumber,
                j60Acts: sum.acts,
                j60Epochs: sum.epochsSealed,
                j60Waves: sum.gigaWaves,
                j60Tools: sum.tools,
                j60DomainSum: sum.domainSum,
                j60PngUrl: pngUrl,
                j60Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                j60Top: Math.round(r.top),
                j60Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave292-jubilee60.png')
        if act60_hub.get('j60Png'):
            import base64
            b64 = act60_hub['j60PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave292-certificate.png').write_bytes(base64.b64decode(b64))
        act60_hub.pop('j60PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act60 = { **act60_fx, **act60_hub }
        print("WAVES CCLXXXIX-CCXCII (292!) ACT LX — 💎 60-ACT DIAMOND JUBILEE & 12-EPOCH FINALE (I-XII · 263 WAVES · 244 SYSTEMS!):", act60)
        assert act60['clcEnhanced'] is True and act60['clcPulses'] >= 1 and act60['pocArmed'] is True and act60['pocPreviews'] >= 1 and act60['htpEnhanced'] is True and act60['htpPulses'] >= 1, f"Wave CCLXXXIX-CCXCI Act LX engines failed: {act60}"
        assert act60['j60Wave'] == 292 and act60['j60Acts'] == 60 and act60['j60Epochs'] == 12 and act60['j60Waves'] == 263 and act60['j60Tools'] >= 244 and act60['j60DomainSum'] >= 244 and act60['j60Png'] is True and act60['j60Top'] >= 8 and act60['j60Bottom'] <= 712, f"Wave CCXCII Epoch12Finale60 failed: {act60}"

        # Waves CCXCIII + CCXCIV + CCXCV + CCXCVI (296!) (ACT LXI — 🚀 EPOCH XIII LAUNCH · 248/250 SYSTEMS [99.2%!] · 296/300 WAVE COUNTDOWN!)
        act61_fx = p.evaluate("""() => {
            AscensionBadgeCinema.previewApex();
            ComboBannerCinema.previewCombo();
            CorridorScouterFx.apply();
            CorridorScouterFx.pulseScouter();
            return {
                abcApex: !!document.getElementById('ascension-fight-badge')?.classList.contains('abc-apex'),
                abcPreviews: AscensionBadgeCinema.stats.previews,
                cbcEnhanced: document.documentElement.classList.contains('cbc-enhanced'),
                cbcPreviews: ComboBannerCinema.stats.previews,
                csfEnhanced: document.documentElement.classList.contains('csf-enhanced'),
                csfPulses: CorridorScouterFx.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act61_hub = p.evaluate("""() => {
            Epoch13Vanguard.openModal();
            const pngUrl = Epoch13Vanguard.exportPlaque(false);
            const sum = Epoch13Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e13Wave: sum.waveNumber,
                e13Acts: sum.acts,
                e13Waves: sum.gigaWaves,
                e13Tools: sum.tools,
                e13DomainSum: sum.domainSum,
                e13RemTools: sum.remainingTools,
                e13RemWave: sum.remainingWaveTo300,
                e13PngUrl: pngUrl,
                e13Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e13Top: Math.round(r.top),
                e13Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave296-epoch13.png')
        if act61_hub.get('e13Png'):
            import base64
            b64 = act61_hub['e13PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave296-certificate.png').write_bytes(base64.b64decode(b64))
        act61_hub.pop('e13PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act61 = { **act61_fx, **act61_hub }
        print("WAVES CCXCIII-CCXCVI (296!) ACT LXI — 🚀 EPOCH XIII LAUNCH (61 ACTS · 267 WAVES · 248/250 SYSTEMS [99.2%!] · 296/300!):", act61)
        assert act61['abcApex'] is True and act61['abcPreviews'] >= 1 and act61['cbcEnhanced'] is True and act61['cbcPreviews'] >= 1 and act61['csfEnhanced'] is True and act61['csfPulses'] >= 1, f"Wave CCXCIII-CCXCV Act LXI engines failed: {act61}"
        assert act61['e13Wave'] == 296 and act61['e13Acts'] == 61 and act61['e13Waves'] == 267 and act61['e13Tools'] >= 248 and act61['e13DomainSum'] >= 248 and act61['e13RemTools'] >= 0 and act61['e13RemWave'] == 4 and act61['e13Png'] is True and act61['e13Top'] >= 8 and act61['e13Bottom'] <= 712, f"Wave CCXCVI Epoch13Vanguard failed: {act61}"

        # Waves CCXCVII + CCXCVIII + CCXCIX + CCC (300!!) (ACT LXII — 🏆 TRICENTENNIAL WAVE 300 & 250+ LIVE SYSTEMS [252 · 101 MODES!] · 62 ACTS · 271 WAVES!)
        act62_fx = p.evaluate("""() => {
            LevelTagCinema.previewLevelUp();
            UltimateCaptionCinema.apply();
            UltimateCaptionCinema.pulseCaption();
            AchievementToastCinema.apply();
            AchievementToastCinema.pulseToast();
            return {
                ltcApex: !!document.getElementById('hero-level-tag')?.classList.contains('ltc-apex'),
                ltcPreviews: LevelTagCinema.stats.previews,
                uccEnhanced: document.documentElement.classList.contains('ucc-enhanced'),
                uccPulses: UltimateCaptionCinema.stats.pulses,
                atcEnhanced: document.documentElement.classList.contains('atc-enhanced'),
                atcPulses: AchievementToastCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act62_hub = p.evaluate("""() => {
            Tricentennial300Hall.openModal();
            const pngUrl = Tricentennial300Hall.exportPlaque(false);
            const sum = Tricentennial300Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                t300Wave: sum.waveNumber,
                t300Roman: sum.roman,
                t300Acts: sum.acts,
                t300Waves: sum.gigaWaves,
                t300Tools: sum.tools,
                t300DomainSum: sum.domainSum,
                t300Modes: sum.domains.modes,
                t300PngUrl: pngUrl,
                t300Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                t300Top: Math.round(r.top),
                t300Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave300-tricentennial.png')
        if act62_hub.get('t300Png'):
            import base64
            b64 = act62_hub['t300PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave300-certificate.png').write_bytes(base64.b64decode(b64))
        act62_hub.pop('t300PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act62 = { **act62_fx, **act62_hub }
        print("WAVES CCXCVII-CCC (300!!) ACT LXII — 🏆 TRICENTENNIAL WAVE 300 & 250+ SYSTEMS (252 · 101 MODES · 62 ACTS · 271 WAVES!):", act62)
        assert act62['ltcApex'] is True and act62['ltcPreviews'] >= 1 and act62['uccEnhanced'] is True and act62['uccPulses'] >= 1 and act62['atcEnhanced'] is True and act62['atcPulses'] >= 1, f"Wave CCXCVII-CCXCIX Act LXII engines failed: {act62}"
        assert act62['t300Wave'] == 300 and act62['t300Roman'] == 'CCC' and act62['t300Acts'] == 62 and act62['t300Waves'] == 271 and act62['t300Tools'] >= 252 and act62['t300DomainSum'] >= 252 and act62['t300Modes'] >= 101 and act62['t300Png'] is True and act62['t300Top'] >= 8 and act62['t300Bottom'] <= 712, f"Wave CCC Tricentennial300Hall failed: {act62}"

        # Waves CCCI + CCCII + CCCIII + CCCIV (304!) (ACT LXIII — ⚡ 256 [2^8 / 0x100!] LIVE SYSTEMS & 275 GIGA-WAVES · 63 ACTS · 104 MODES!)
        act63_fx = p.evaluate("""() => {
            AfflictionMeterCinema.previewSevere();
            HouseRitualCinema.apply();
            HouseRitualCinema.pulseRitual();
            BreachWeaponCinema.apply();
            BreachWeaponCinema.pulseArmory();
            return {
                amcSevere: !!document.getElementById('affliction-disp')?.classList.contains('amc-severe'),
                amcPreviews: AfflictionMeterCinema.stats.previews,
                hrcEnhanced: document.documentElement.classList.contains('hrc-enhanced'),
                hrcPulses: HouseRitualCinema.stats.pulses,
                bwcEnhanced: document.documentElement.classList.contains('bwc-enhanced'),
                bwcPulses: BreachWeaponCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act63_hub = p.evaluate("""() => {
            Vanguard256Systems.openModal();
            const pngUrl = Vanguard256Systems.exportPlaque(false);
            const sum = Vanguard256Systems.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v256Wave: sum.waveNumber,
                v256Acts: sum.acts,
                v256Waves: sum.gigaWaves,
                v256Tools: sum.tools,
                v256DomainSum: sum.domainSum,
                v256Power: sum.powerTag,
                v256PngUrl: pngUrl,
                v256Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v256Top: Math.round(r.top),
                v256Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave304-v256.png')
        if act63_hub.get('v256Png'):
            import base64
            b64 = act63_hub['v256PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave304-certificate.png').write_bytes(base64.b64decode(b64))
        act63_hub.pop('v256PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act63 = { **act63_fx, **act63_hub }
        print("WAVES CCCI-CCCIV (304!) ACT LXIII — ⚡ 256 SYSTEMS (2^8 / 0x100!) & 275 GIGA-WAVES (63 ACTS · 104 MODES!):", act63)
        assert act63['amcSevere'] is True and act63['amcPreviews'] >= 1 and act63['hrcEnhanced'] is True and act63['hrcPulses'] >= 1 and act63['bwcEnhanced'] is True and act63['bwcPulses'] >= 1, f"Wave CCCI-CCCIII Act LXIII engines failed: {act63}"
        assert act63['v256Wave'] == 304 and act63['v256Acts'] == 63 and act63['v256Waves'] == 275 and act63['v256Tools'] >= 256 and act63['v256DomainSum'] >= 256 and act63['v256Power'] == '2^8' and act63['v256Png'] is True and act63['v256Top'] >= 8 and act63['v256Bottom'] <= 712, f"Wave CCCIV Vanguard256Systems failed: {act63}"

        # Waves CCCV + CCCVI + CCCVII + CCCVIII (308!) (ACT LXIV — 👑 64 [2^6!] ACTS & 260 LIVE SYSTEMS · 279 WAVES · 107 MODES!)
        act64_fx = p.evaluate("""() => {
            RiposteChipCinema.previewRiposte();
            PartyRosterCinema.apply();
            PartyRosterCinema.pulseRoster();
            MapFooterCinema.apply();
            MapFooterCinema.pulseCartography();
            return {
                rccStance: !!document.getElementById('hero-box')?.classList.contains('rcc-stance'),
                rccPreviews: RiposteChipCinema.stats.previews,
                prcEnhanced: document.documentElement.classList.contains('prc-enhanced'),
                prcPulses: PartyRosterCinema.stats.pulses,
                mfcEnhanced: document.documentElement.classList.contains('mfc-enhanced'),
                mfcPulses: MapFooterCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act64_hub = p.evaluate("""() => {
            Vanguard260Hub.openModal();
            const pngUrl = Vanguard260Hub.exportPlaque(false);
            const sum = Vanguard260Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v260Wave: sum.waveNumber,
                v260Acts: sum.acts,
                v260Power: sum.powerActs,
                v260Waves: sum.gigaWaves,
                v260Tools: sum.tools,
                v260DomainSum: sum.domainSum,
                v260PngUrl: pngUrl,
                v260Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v260Top: Math.round(r.top),
                v260Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave308-v260.png')
        if act64_hub.get('v260Png'):
            import base64
            b64 = act64_hub['v260PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave308-certificate.png').write_bytes(base64.b64decode(b64))
        act64_hub.pop('v260PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act64 = { **act64_fx, **act64_hub }
        print("WAVES CCCV-CCCVIII (308!) ACT LXIV — 👑 64 ACTS (2^6!) & 260 SYSTEMS (279 WAVES · 107 MODES!):", act64)
        assert act64['rccStance'] is True and act64['rccPreviews'] >= 1 and act64['prcEnhanced'] is True and act64['prcPulses'] >= 1 and act64['mfcEnhanced'] is True and act64['mfcPulses'] >= 1, f"Wave CCCV-CCCVII Act LXIV engines failed: {act64}"
        assert act64['v260Wave'] == 308 and act64['v260Acts'] == 64 and act64['v260Power'] == '2^6' and act64['v260Waves'] == 279 and act64['v260Tools'] >= 260 and act64['v260DomainSum'] >= 260 and act64['v260Png'] is True and act64['v260Top'] >= 8 and act64['v260Bottom'] <= 712, f"Wave CCCVIII Vanguard260Hub failed: {act64}"

        # Waves CCCIX (280th!) + CCCX (310!) + CCCXI + CCCXII (312!) (ACT LXV — 💎 65-ACT STAR-SAPPHIRE JUBILEE & 13-EPOCH FINALE [I-XIII] · 283 WAVES · 264 SYSTEMS!)
        act65_fx = p.evaluate("""() => {
            TitleVolumeCinema.apply();
            TitleVolumeCinema.pulseTitleControls();
            HomecomingDialogCinema.apply();
            HomecomingDialogCinema.pulseHomecoming();
            PopoverActionCinema.apply();
            PopoverActionCinema.pulsePopover();
            return {
                tvcEnhanced: document.documentElement.classList.contains('tvc-enhanced'),
                tvcPulses: TitleVolumeCinema.stats.pulses,
                hdcEnhanced: document.documentElement.classList.contains('hdc-enhanced'),
                hdcPulses: HomecomingDialogCinema.stats.pulses,
                pacEnhanced: document.documentElement.classList.contains('pac-enhanced'),
                pacPulses: PopoverActionCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act65_hub = p.evaluate("""() => {
            Epoch13Finale65.openModal();
            const pngUrl = Epoch13Finale65.exportPlaque(false);
            const sum = Epoch13Finale65.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                j65Wave: sum.waveNumber,
                j65Acts: sum.acts,
                j65Epochs: sum.epochsSealed,
                j65Waves: sum.gigaWaves,
                j65Tools: sum.tools,
                j65DomainSum: sum.domainSum,
                j65Modes: sum.domains.modes,
                j65PngUrl: pngUrl,
                j65Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                j65Top: Math.round(r.top),
                j65Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave312-jubilee65.png')
        if act65_hub.get('j65Png'):
            import base64
            b64 = act65_hub['j65PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave312-certificate.png').write_bytes(base64.b64decode(b64))
        act65_hub.pop('j65PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act65 = { **act65_fx, **act65_hub }
        print("WAVES CCCIX-CCCXII (312!) ACT LXV — 💎 65-ACT JUBILEE & 13-EPOCH FINALE (I-XIII · 283 WAVES · 264 SYSTEMS · 110 MODES!):", act65)
        assert act65['tvcEnhanced'] is True and act65['tvcPulses'] >= 1 and act65['hdcEnhanced'] is True and act65['hdcPulses'] >= 1 and act65['pacEnhanced'] is True and act65['pacPulses'] >= 1, f"Wave CCCIX-CCCXI Act LXV engines failed: {act65}"
        assert act65['j65Wave'] == 312 and act65['j65Acts'] == 65 and act65['j65Epochs'] == 13 and act65['j65Waves'] == 283 and act65['j65Tools'] >= 264 and act65['j65DomainSum'] >= 264 and act65['j65Modes'] >= 110 and act65['j65Png'] is True and act65['j65Top'] >= 8 and act65['j65Bottom'] <= 712, f"Wave CCCXII Epoch13Finale65 failed: {act65}"

        # Waves CCCXIII + CCCXIV + CCCXV + CCCXVI (316!) (ACT LXVI — 🚀 EPOCH XIV LAUNCH · 70 PROG TOOLS · 287/300 GIGA-WAVES [95.7%!] · 268 SYSTEMS!)
        act66_fx = p.evaluate("""() => {
            DefeatEmbersCinema.apply();
            DefeatEmbersCinema.pulseDefeat();
            FameStatueCinema.apply();
            FameStatueCinema.pulsePedestal();
            EnemyIntentBadgeFx.previewMulti();
            return {
                decEnhanced: document.documentElement.classList.contains('dec-enhanced'),
                decPulses: DefeatEmbersCinema.stats.pulses,
                fscEnhanced: document.documentElement.classList.contains('fsc-enhanced'),
                fscPulses: FameStatueCinema.stats.pulses,
                eibMulti: !!document.getElementById('en-intent')?.classList.contains('eib-multi'),
                eibPreviews: EnemyIntentBadgeFx.stats.previews
            };
        }""")
        p.wait_for_timeout(120)

        act66_hub = p.evaluate("""() => {
            Epoch14Vanguard.openModal();
            const pngUrl = Epoch14Vanguard.exportPlaque(false);
            const sum = Epoch14Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e14Wave: sum.waveNumber,
                e14Acts: sum.acts,
                e14Waves: sum.gigaWaves,
                e14Tools: sum.tools,
                e14DomainSum: sum.domainSum,
                e14Prog: sum.domains.progression,
                e14PngUrl: pngUrl,
                e14Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e14Top: Math.round(r.top),
                e14Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave316-epoch14.png')
        if act66_hub.get('e14Png'):
            import base64
            b64 = act66_hub['e14PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave316-certificate.png').write_bytes(base64.b64decode(b64))
        act66_hub.pop('e14PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act66 = { **act66_fx, **act66_hub }
        print("WAVES CCCXIII-CCCXVI (316!) ACT LXVI — 🚀 EPOCH XIV LAUNCH (66 ACTS · 287/300 GIGA-WAVES · 70 PROG · 268 SYSTEMS!):", act66)
        assert act66['decEnhanced'] is True and act66['decPulses'] >= 1 and act66['fscEnhanced'] is True and act66['fscPulses'] >= 1 and act66['eibMulti'] is True and act66['eibPreviews'] >= 1, f"Wave CCCXIII-CCCXV Act LXVI engines failed: {act66}"
        assert act66['e14Wave'] == 316 and act66['e14Acts'] == 66 and act66['e14Waves'] == 287 and act66['e14Tools'] >= 268 and act66['e14DomainSum'] >= 268 and act66['e14Prog'] >= 70 and act66['e14Png'] is True and act66['e14Top'] >= 8 and act66['e14Bottom'] <= 712, f"Wave CCCXVI Epoch14Vanguard failed: {act66}"

        # Waves CCCXVII + CCCXVIII + CCCXIX (290th!) + CCCXX (320!!) (ACT LXVII — 🌟 291/300 GIGA-WAVES [97.0%] & 272 SYSTEMS · 67 ACTS!)
        act67_fx = p.evaluate("""() => {
            HeroStatusTagCinema.previewDanger();
            VictoryOverlayCinema.apply();
            VictoryOverlayCinema.pulseVictory();
            HouseFooterCinema.apply();
            HouseFooterCinema.pulseHearth();
            return {
                hstDanger: !!document.getElementById('hero-status-tag')?.classList.contains('hst-danger'),
                hstPreviews: HeroStatusTagCinema.stats.previews,
                vocEnhanced: document.documentElement.classList.contains('voc-enhanced'),
                vocPulses: VictoryOverlayCinema.stats.pulses,
                hfcEnhanced: document.documentElement.classList.contains('hfc-enhanced'),
                hfcPulses: HouseFooterCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act67_hub = p.evaluate("""() => {
            Epoch14Wave320Hall.openModal();
            const pngUrl = Epoch14Wave320Hall.exportPlaque(false);
            const sum = Epoch14Wave320Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w320Wave: sum.waveNumber,
                w320Acts: sum.acts,
                w320Waves: sum.gigaWaves,
                w320Rem: sum.remainingGigaWaves,
                w320Tools: sum.tools,
                w320DomainSum: sum.domainSum,
                w320PngUrl: pngUrl,
                w320Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w320Top: Math.round(r.top),
                w320Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave320-hall.png')
        if act67_hub.get('w320Png'):
            import base64
            b64 = act67_hub['w320PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave320-certificate.png').write_bytes(base64.b64decode(b64))
        act67_hub.pop('w320PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act67 = { **act67_fx, **act67_hub }
        print("WAVES CCCXVII-CCCXX (320!!) ACT LXVII — 🌟 291/300 GIGA-WAVES (97.0%!) & 272 SYSTEMS (67 ACTS!):", act67)
        assert act67['hstDanger'] is True and act67['hstPreviews'] >= 1 and act67['vocEnhanced'] is True and act67['vocPulses'] >= 1 and act67['hfcEnhanced'] is True and act67['hfcPulses'] >= 1, f"Wave CCCXVII-CCCXIX Act LXVII engines failed: {act67}"
        assert act67['w320Wave'] == 320 and act67['w320Acts'] == 67 and act67['w320Waves'] == 291 and act67['w320Rem'] == 9 and act67['w320Tools'] >= 272 and act67['w320DomainSum'] >= 272 and act67['w320Png'] is True and act67['w320Top'] >= 8 and act67['w320Bottom'] <= 712, f"Wave CCCXX Epoch14Wave320Hall failed: {act67}"

        # Waves CCCXXI + CCCXXII + CCCXXIII + CCCXXIV (324!) (ACT LXVIII — 🔥 295/300 GIGA-WAVES [98.3% — ONLY 5 TO 300!] & 276 SYSTEMS · 68 ACTS!)
        act68_fx = p.evaluate("""() => {
            EnemyNameplateCinema.previewBoss();
            HpBarSparkCinema.pulseHit();
            TouchPadCinema.apply();
            TouchPadCinema.pulseControls();
            return {
                encBoss: !!document.getElementById('en-name')?.classList.contains('enc-boss'),
                encPreviews: EnemyNameplateCinema.stats.previews,
                hbsEnhanced: document.documentElement.classList.contains('hbs-enhanced'),
                hbsPulses: HpBarSparkCinema.stats.pulses,
                tpcEnhanced: document.documentElement.classList.contains('tpc-enhanced'),
                tpcPulses: TouchPadCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act68_hub = p.evaluate("""() => {
            Epoch14Vanguard295.openModal();
            const pngUrl = Epoch14Vanguard295.exportPlaque(false);
            const sum = Epoch14Vanguard295.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v295Wave: sum.waveNumber,
                v295Acts: sum.acts,
                v295Waves: sum.gigaWaves,
                v295Rem: sum.remainingGigaWaves,
                v295Tools: sum.tools,
                v295DomainSum: sum.domainSum,
                v295PngUrl: pngUrl,
                v295Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v295Top: Math.round(r.top),
                v295Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave324-v295.png')
        if act68_hub.get('v295Png'):
            import base64
            b64 = act68_hub['v295PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave324-certificate.png').write_bytes(base64.b64decode(b64))
        act68_hub.pop('v295PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act68 = { **act68_fx, **act68_hub }
        print("WAVES CCCXXI-CCCXXIV (324!) ACT LXVIII — 🔥 295/300 GIGA-WAVES (98.3%!) & 276 SYSTEMS (68 ACTS · 119 MODES!):", act68)
        assert act68['encBoss'] is True and act68['encPreviews'] >= 1 and act68['hbsEnhanced'] is True and act68['hbsPulses'] >= 1 and act68['tpcEnhanced'] is True and act68['tpcPulses'] >= 1, f"Wave CCCXXI-CCCXXIII Act LXVIII engines failed: {act68}"
        assert act68['v295Wave'] == 324 and act68['v295Acts'] == 68 and act68['v295Waves'] == 295 and act68['v295Rem'] == 5 and act68['v295Tools'] >= 276 and act68['v295DomainSum'] >= 276 and act68['v295Png'] is True and act68['v295Top'] >= 8 and act68['v295Bottom'] <= 712, f"Wave CCCXXIV Epoch14Vanguard295 failed: {act68}"

        # Waves CCCXXV + CCCXXVI + CCCXXVII + CCCXXVIII (328!) (ACT LXIX — 👑 299/300 GIGA-WAVES [99.7% — ONLY 1 TO 300!!] & 280 SYSTEMS · 69 ACTS · 122 MODES!)
        act69_fx = p.evaluate("""() => {
            PileCounterCinema.previewReshuffle();
            StatusIconsCinema.apply();
            StatusIconsCinema.pulseStats();
            ResultScoreCinema.apply();
            ResultScoreCinema.pulseResult();
            return {
                pccReshuffle: !!document.getElementById('pile-draw')?.classList.contains('pcc-reshuffle'),
                pccDiscReady: !!document.getElementById('pile-disc')?.classList.contains('pcc-disc-ready'),
                pccPreviews: PileCounterCinema.stats.previews,
                sicEnhanced: document.documentElement.classList.contains('sic-enhanced'),
                sicPulses: StatusIconsCinema.stats.pulses,
                rscEnhanced: document.documentElement.classList.contains('rsc-enhanced'),
                rscPulses: ResultScoreCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act69_hub = p.evaluate("""() => {
            Vanguard280Hub.openModal();
            const pngUrl = Vanguard280Hub.exportPlaque(false);
            const sum = Vanguard280Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v280Wave: sum.waveNumber,
                v280Acts: sum.acts,
                v280Waves: sum.gigaWaves,
                v280Rem: sum.remainingGigaWaves,
                v280Tools: sum.tools,
                v280Modes: sum.domains.modes,
                v280DomainSum: sum.domainSum,
                v280PngUrl: pngUrl,
                v280Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v280Top: Math.round(r.top),
                v280Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave328-v280.png')
        if act69_hub.get('v280Png'):
            import base64
            b64 = act69_hub['v280PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave328-certificate.png').write_bytes(base64.b64decode(b64))
        act69_hub.pop('v280PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act69 = { **act69_fx, **act69_hub }
        print("WAVES CCCXXV-CCCXXVIII (328!) ACT LXIX — 👑 299/300 GIGA-WAVES (99.7%!) & 280 SYSTEMS (69 ACTS · 122 MODES!):", act69)
        assert act69['pccReshuffle'] is True and act69['pccDiscReady'] is True and act69['pccPreviews'] >= 1 and act69['sicEnhanced'] is True and act69['sicPulses'] >= 1 and act69['rscEnhanced'] is True and act69['rscPulses'] >= 1, f"Wave CCCXXV-CCCXXVII Act LXIX engines failed: {act69}"
        assert act69['v280Wave'] == 328 and act69['v280Acts'] == 69 and act69['v280Waves'] == 299 and act69['v280Rem'] == 1 and act69['v280Tools'] >= 280 and act69['v280Modes'] >= 122 and act69['v280DomainSum'] >= 280 and act69['v280Png'] is True and act69['v280Top'] >= 8 and act69['v280Bottom'] <= 712, f"Wave CCCXXVIII Vanguard280Hub failed: {act69}"

        # Waves CCCXXIX + CCCXXX + CCCXXXI + CCCXXXII (332!) (ACT LXX — 👑 300+ GIGA-WAVES [303!], 70 ACTS, 14/14 EPOCHS [I–XIV ✓] & 284 SYSTEMS [125 MODES!])
        act70_fx = p.evaluate("""() => {
            EndTurnCinema.previewReady();
            TacticalDockCinema.apply();
            TacticalDockCinema.pulseDock();
            RunChronicleCinema.apply();
            RunChronicleCinema.pulseChronicle();
            return {
                etcReady: !!document.getElementById('btn-end-turn')?.classList.contains('etc-ready'),
                etcPreviews: EndTurnCinema.stats.previews,
                tdcEnhanced: document.documentElement.classList.contains('tdc-enhanced'),
                tdcPulses: TacticalDockCinema.stats.pulses,
                rccEnhanced: document.documentElement.classList.contains('rcc-enhanced'),
                rccPulses: RunChronicleCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act70_hub = p.evaluate("""() => {
            Epoch14Finale70.openModal();
            const pngUrl = Epoch14Finale70.exportPlaque(false);
            const sum = Epoch14Finale70.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                f70Wave: sum.waveNumber,
                f70Acts: sum.acts,
                f70Epochs: sum.epochsSealed,
                f70Waves: sum.gigaWaves,
                f70Tools: sum.tools,
                f70Modes: sum.domains.modes,
                f70DomainSum: sum.domainSum,
                f70PngUrl: pngUrl,
                f70Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                f70Top: Math.round(r.top),
                f70Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave332-finale70.png')
        if act70_hub.get('f70Png'):
            import base64
            b64 = act70_hub['f70PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave332-certificate.png').write_bytes(base64.b64decode(b64))
        act70_hub.pop('f70PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act70 = { **act70_fx, **act70_hub }
        print("WAVES CCCXXIX-CCCXXXII (332!) ACT LXX — 👑 300+ GIGA-WAVES (303!), 70 ACTS, 14/14 EPOCHS (I-XIV ✓) & 284 SYSTEMS (125 MODES!):", act70)
        assert act70['etcReady'] is True and act70['etcPreviews'] >= 1 and act70['tdcEnhanced'] is True and act70['tdcPulses'] >= 1 and act70['rccEnhanced'] is True and act70['rccPulses'] >= 1, f"Wave CCCXXIX-CCCXXXI Act LXX engines failed: {act70}"
        assert act70['f70Wave'] == 332 and act70['f70Acts'] == 70 and act70['f70Epochs'] == 14 and act70['f70Waves'] == 303 and act70['f70Tools'] >= 284 and act70['f70Modes'] >= 125 and act70['f70DomainSum'] >= 284 and act70['f70Png'] is True and act70['f70Top'] >= 8 and act70['f70Bottom'] <= 712, f"Wave CCCXXXII Epoch14Finale70 failed: {act70}"

        # Waves CCCXXXIII + CCCXXXIV + CCCXXXV + CCCXXXVI (336!) (ACT LXXI — 🚀 EPOCH XV LAUNCH: 75 PROG, 288/300 SYSTEMS [96%!] & 307 GIGA-WAVES · 71 ACTS!)
        act71_fx = p.evaluate("""() => {
            TideModeCinema.apply();
            TideModeCinema.pulseModes();
            HeroWeaponCinema.previewAscended();
            MuseumGridCinema.apply();
            MuseumGridCinema.pulseMuseum();
            return {
                tmcEnhanced: document.documentElement.classList.contains('tmc-enhanced'),
                tmcPulses: TideModeCinema.stats.pulses,
                hwcAscended: !!document.getElementById('hero-weapon-label')?.classList.contains('hwc-ascended'),
                hwcPreviews: HeroWeaponCinema.stats.previews,
                mgcEnhanced: document.documentElement.classList.contains('mgc-enhanced'),
                mgcPulses: MuseumGridCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act71_hub = p.evaluate("""() => {
            Epoch15Vanguard.openModal();
            const pngUrl = Epoch15Vanguard.exportPlaque(false);
            const sum = Epoch15Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e15Wave: sum.waveNumber,
                e15Acts: sum.acts,
                e15Waves: sum.gigaWaves,
                e15Tools: sum.tools,
                e15Rem: sum.remainingTools,
                e15Prog: sum.domains.progression,
                e15Modes: sum.domains.modes,
                e15DomainSum: sum.domainSum,
                e15PngUrl: pngUrl,
                e15Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e15Top: Math.round(r.top),
                e15Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave336-e15v.png')
        if act71_hub.get('e15Png'):
            import base64
            b64 = act71_hub['e15PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave336-certificate.png').write_bytes(base64.b64decode(b64))
        act71_hub.pop('e15PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act71 = { **act71_fx, **act71_hub }
        print("WAVES CCCXXXIII-CCCXXXVI (336!) ACT LXXI — 🚀 EPOCH XV LAUNCH: 75 PROG, 288/300 SYSTEMS (96%!) & 307 GIGA-WAVES (71 ACTS · 128 MODES!):", act71)
        assert act71['tmcEnhanced'] is True and act71['tmcPulses'] >= 1 and act71['hwcAscended'] is True and act71['hwcPreviews'] >= 1 and act71['mgcEnhanced'] is True and act71['mgcPulses'] >= 1, f"Wave CCCXXXIII-CCCXXXV Act LXXI engines failed: {act71}"
        assert act71['e15Wave'] == 336 and act71['e15Acts'] == 71 and act71['e15Waves'] == 307 and act71['e15Tools'] >= 288 and act71['e15Rem'] <= 12 and act71['e15Prog'] >= 75 and act71['e15Modes'] >= 128 and act71['e15DomainSum'] >= 288 and act71['e15Png'] is True and act71['e15Top'] >= 8 and act71['e15Bottom'] <= 712, f"Wave CCCXXXVI Epoch15Vanguard failed: {act71}"

        # Waves CCCXXXVII + CCCXXXVIII + CCCXXXIX + CCCXL (340!!) (ACT LXXII — 🌟 292/300 SYSTEMS [97.3% — ONLY 8 LEFT!], 311 GIGA-WAVES [310+!] & 72 ACTS · 131 MODES!)
        act72_fx = p.evaluate("""() => {
            MapHeaderCinema.apply();
            MapHeaderCinema.pulseHeader();
            BreachProfileCinema.apply();
            BreachProfileCinema.pulseProfile();
            UnitAuraCinema.previewAuras();
            return {
                mhcEnhanced: document.documentElement.classList.contains('mhc-enhanced'),
                mhcPulses: MapHeaderCinema.stats.pulses,
                bpcEnhanced: document.documentElement.classList.contains('bpc-enhanced'),
                bpcPulses: BreachProfileCinema.stats.pulses,
                uacGuarded: !!document.getElementById('hero-sprite-wrap')?.classList.contains('uac-guarded'),
                uacBoss: !!document.getElementById('enemy-sprite-wrap')?.classList.contains('uac-boss-foe'),
                uacPreviews: UnitAuraCinema.stats.previews
            };
        }""")
        p.wait_for_timeout(120)

        act72_hub = p.evaluate("""() => {
            Epoch15Wave340Hall.openModal();
            const pngUrl = Epoch15Wave340Hall.exportPlaque(false);
            const sum = Epoch15Wave340Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w340Wave: sum.waveNumber,
                w340Acts: sum.acts,
                w340Waves: sum.gigaWaves,
                w340Tools: sum.tools,
                w340Rem: sum.remainingTools,
                w340Prog: sum.domains.progression,
                w340Modes: sum.domains.modes,
                w340DomainSum: sum.domainSum,
                w340PngUrl: pngUrl,
                w340Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w340Top: Math.round(r.top),
                w340Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave340-hall.png')
        if act72_hub.get('w340Png'):
            import base64
            b64 = act72_hub['w340PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave340-certificate.png').write_bytes(base64.b64decode(b64))
        act72_hub.pop('w340PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act72 = { **act72_fx, **act72_hub }
        print("WAVES CCCXXXVII-CCCXL (340!!) ACT LXXII — 🌟 292/300 SYSTEMS (97.3%!), 311 GIGA-WAVES & 72 ACTS (131 MODES!):", act72)
        assert act72['mhcEnhanced'] is True and act72['mhcPulses'] >= 1 and act72['bpcEnhanced'] is True and act72['bpcPulses'] >= 1 and act72['uacGuarded'] is True and act72['uacBoss'] is True and act72['uacPreviews'] >= 1, f"Wave CCCXXXVII-CCCXXXIX Act LXXII engines failed: {act72}"
        assert act72['w340Wave'] == 340 and act72['w340Acts'] == 72 and act72['w340Waves'] == 311 and act72['w340Tools'] >= 292 and act72['w340Rem'] <= 8 and act72['w340Prog'] >= 76 and act72['w340Modes'] >= 131 and act72['w340DomainSum'] >= 292 and act72['w340Png'] is True and act72['w340Top'] >= 8 and act72['w340Bottom'] <= 712, f"Wave CCCXL Epoch15Wave340Hall failed: {act72}"

        # Waves CCCXLI + CCCXLII + CCCXLIII + CCCXLIV (344!) (ACT LXXIII — 🔥 296/300 FINAL COUNTDOWN [98.7% — ONLY 4 LEFT!], 315 GIGA-WAVES & 73 ACTS · 134 MODES!)
        act73_fx = p.evaluate("""() => {
            DuelHudCinema.previewClimax();
            FameLedgerCinema.apply();
            FameLedgerCinema.pulseLedger();
            RoomBarCinema.apply();
            RoomBarCinema.pulseRooms();
            return {
                dhcClimax: !!document.getElementById('hud-turn')?.classList.contains('dhc-turn-climax'),
                dhcPreviews: DuelHudCinema.stats.previews,
                flcEnhanced: document.documentElement.classList.contains('flc-enhanced'),
                flcPulses: FameLedgerCinema.stats.pulses,
                rbcEnhanced: document.documentElement.classList.contains('rbc-enhanced'),
                rbcPulses: RoomBarCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act73_hub = p.evaluate("""() => {
            Epoch15Countdown296.openModal();
            const pngUrl = Epoch15Countdown296.exportPlaque(false);
            const sum = Epoch15Countdown296.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                c296Wave: sum.waveNumber,
                c296Acts: sum.acts,
                c296Waves: sum.gigaWaves,
                c296Tools: sum.tools,
                c296Rem: sum.remainingTools,
                c296Prog: sum.domains.progression,
                c296Modes: sum.domains.modes,
                c296DomainSum: sum.domainSum,
                c296PngUrl: pngUrl,
                c296Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                c296Top: Math.round(r.top),
                c296Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave344-c296.png')
        if act73_hub.get('c296Png'):
            import base64
            b64 = act73_hub['c296PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave344-certificate.png').write_bytes(base64.b64decode(b64))
        act73_hub.pop('c296PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act73 = { **act73_fx, **act73_hub }
        print("WAVES CCCXLI-CCCXLIV (344!) ACT LXXIII — 🔥 296/300 FINAL COUNTDOWN (98.7% — ONLY 4 LEFT!), 315 GIGA-WAVES & 73 ACTS (134 MODES!):", act73)
        assert act73['dhcClimax'] is True and act73['dhcPreviews'] >= 1 and act73['flcEnhanced'] is True and act73['flcPulses'] >= 1 and act73['rbcEnhanced'] is True and act73['rbcPulses'] >= 1, f"Wave CCCXLI-CCCXLIII Act LXXIII engines failed: {act73}"
        assert act73['c296Wave'] == 344 and act73['c296Acts'] == 73 and act73['c296Waves'] == 315 and act73['c296Tools'] >= 296 and act73['c296Rem'] <= 4 and act73['c296Prog'] >= 77 and act73['c296Modes'] >= 134 and act73['c296DomainSum'] >= 296 and act73['c296Png'] is True and act73['c296Top'] >= 8 and act73['c296Bottom'] <= 712, f"Wave CCCXLIV Epoch15Countdown296 failed: {act73}"

        # Waves CCCXLV + CCCXLVI + CCCXLVII + CCCXLVIII (348!) (ACT LXXIV — 👑 300/300 LIVE SYSTEMS CROWNED!! [100.0%], 319 GIGA-WAVES, 74 ACTS & 137 MODES!)
        act74_fx = p.evaluate("""() => {
            BattleBiomeCinema.apply();
            BattleBiomeCinema.previewScout();
            BattleLogBtnCinema.apply();
            BattleLogBtnCinema.pulseLogBtn();
            HouseSidebarCinema.apply();
            HouseSidebarCinema.pulseSidebar();
            return {
                bbcEnhanced: document.documentElement.classList.contains('bbc-enhanced'),
                bbcPulses: BattleBiomeCinema.stats.pulses,
                blbEnhanced: document.documentElement.classList.contains('blb-enhanced'),
                blbPulses: BattleLogBtnCinema.stats.pulses,
                hscEnhanced: document.documentElement.classList.contains('hsc-enhanced'),
                hscPulses: HouseSidebarCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act74_hub = p.evaluate("""() => {
            Tricentennial300SystemsCrown.openModal();
            const pngUrl = Tricentennial300SystemsCrown.exportPlaque(false);
            const sum = Tricentennial300SystemsCrown.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                t300Wave: sum.waveNumber,
                t300Acts: sum.acts,
                t300Waves: sum.gigaWaves,
                t300Tools: sum.tools,
                t300Prog: sum.domains.progression,
                t300Modes: sum.domains.modes,
                t300DomainSum: sum.domainSum,
                t300PngUrl: pngUrl,
                t300Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                t300Top: Math.round(r.top),
                t300Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave348-crown300.png')
        if act74_hub.get('t300Png'):
            import base64
            b64 = act74_hub['t300PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave348-certificate.png').write_bytes(base64.b64decode(b64))
        act74_hub.pop('t300PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act74 = { **act74_fx, **act74_hub }
        print("WAVES CCCXLV-CCCXLVIII (348!) ACT LXXIV — 👑 300/300 LIVE SYSTEMS CROWNED!! (319 GIGA-WAVES, 74 ACTS & 137 MODES!):", act74)
        assert act74['bbcEnhanced'] is True and act74['bbcPulses'] >= 1 and act74['blbEnhanced'] is True and act74['blbPulses'] >= 1 and act74['hscEnhanced'] is True and act74['hscPulses'] >= 1, f"Wave CCCXLV-CCCXLVII Act LXXIV engines failed: {act74}"
        assert act74['t300Wave'] == 348 and act74['t300Acts'] == 74 and act74['t300Waves'] == 319 and act74['t300Tools'] >= 300 and act74['t300Prog'] >= 78 and act74['t300Modes'] >= 137 and act74['t300DomainSum'] >= 300 and act74['t300Png'] is True and act74['t300Top'] >= 8 and act74['t300Bottom'] <= 712, f"Wave CCCXLVIII Tricentennial300SystemsCrown failed: {act74}"

        # Waves CCCXLIX + CCCL + CCCLI + CCCLII (352!) (ACT LXXV — 💎 75-ACT JUBILEE, 15/15 EPOCHS [I–XV ✓], 323 GIGA-WAVES & 304 SYSTEMS [140 MODES!])
        act75_fx = p.evaluate("""() => {
            TitleWordmarkCinema.apply();
            TitleWordmarkCinema.pulseWordmark();
            BattlePartyCinema.apply();
            BattlePartyCinema.pulseParty();
            MapBriefCinema.apply();
            MapBriefCinema.pulseBrief();
            return {
                twcEnhanced: document.documentElement.classList.contains('twc-enhanced'),
                twcPulses: TitleWordmarkCinema.stats.pulses,
                bpc2Enhanced: document.documentElement.classList.contains('bpc2-enhanced'),
                bpc2Pulses: BattlePartyCinema.stats.pulses,
                mbcEnhanced: document.documentElement.classList.contains('mbc-enhanced'),
                mbcPulses: MapBriefCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act75_hub = p.evaluate("""() => {
            Epoch15Finale75.openModal();
            const pngUrl = Epoch15Finale75.exportPlaque(false);
            const sum = Epoch15Finale75.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                f75Wave: sum.waveNumber,
                f75Acts: sum.acts,
                f75Epochs: sum.epochsSealed,
                f75Waves: sum.gigaWaves,
                f75Tools: sum.tools,
                f75Prog: sum.domains.progression,
                f75Modes: sum.domains.modes,
                f75DomainSum: sum.domainSum,
                f75PngUrl: pngUrl,
                f75Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                f75Top: Math.round(r.top),
                f75Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave352-finale75.png')
        if act75_hub.get('f75Png'):
            import base64
            b64 = act75_hub['f75PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave352-certificate.png').write_bytes(base64.b64decode(b64))
        act75_hub.pop('f75PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act75 = { **act75_fx, **act75_hub }
        print("WAVES CCCXLIX-CCCLII (352!) ACT LXXV — 💎 75-ACT JUBILEE, 15/15 EPOCHS (I-XV ✓), 323 GIGA-WAVES & 304 SYSTEMS (140 MODES!):", act75)
        assert act75['twcEnhanced'] is True and act75['twcPulses'] >= 1 and act75['bpc2Enhanced'] is True and act75['bpc2Pulses'] >= 1 and act75['mbcEnhanced'] is True and act75['mbcPulses'] >= 1, f"Wave CCCXLIX-CCCLI Act LXXV engines failed: {act75}"
        assert act75['f75Wave'] == 352 and act75['f75Acts'] == 75 and act75['f75Epochs'] == 15 and act75['f75Waves'] == 323 and act75['f75Tools'] >= 304 and act75['f75Prog'] >= 79 and act75['f75Modes'] >= 140 and act75['f75DomainSum'] >= 304 and act75['f75Png'] is True and act75['f75Top'] >= 8 and act75['f75Bottom'] <= 712, f"Wave CCCLII Epoch15Finale75 failed: {act75}"

        # Waves CCCLIII + CCCLIV + CCCLV + CCCLVI (356!) (ACT LXXVI — 🚀 EPOCH XVI LAUNCH: 80 PROG, 308 SYSTEMS, 327 GIGA-WAVES & 76 ACTS · 143 MODES!)
        act76_fx = p.evaluate("""() => {
            BreachAlchemyCinema.apply();
            BreachAlchemyCinema.pulseAlchemy();
            HouseStatsCinema.apply();
            HouseStatsCinema.pulseCounters();
            BristolNameCinema.previewZen();
            return {
                bacEnhanced: document.documentElement.classList.contains('bac-enhanced'),
                bacPulses: BreachAlchemyCinema.stats.pulses,
                hstcEnhanced: document.documentElement.classList.contains('hstc-enhanced'),
                hstcPulses: HouseStatsCinema.stats.pulses,
                bncZen: !!document.getElementById('bristol-name')?.classList.contains('bnc-zen'),
                bncPreviews: BristolNameCinema.stats.previews
            };
        }""")
        p.wait_for_timeout(120)

        act76_hub = p.evaluate("""() => {
            Epoch16Vanguard.openModal();
            const pngUrl = Epoch16Vanguard.exportPlaque(false);
            const sum = Epoch16Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e16Wave: sum.waveNumber,
                e16Acts: sum.acts,
                e16Waves: sum.gigaWaves,
                e16Tools: sum.tools,
                e16Prog: sum.domains.progression,
                e16Modes: sum.domains.modes,
                e16DomainSum: sum.domainSum,
                e16PngUrl: pngUrl,
                e16Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e16Top: Math.round(r.top),
                e16Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave356-e16v.png')
        if act76_hub.get('e16Png'):
            import base64
            b64 = act76_hub['e16PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave356-certificate.png').write_bytes(base64.b64decode(b64))
        act76_hub.pop('e16PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act76 = { **act76_fx, **act76_hub }
        print("WAVES CCCLIII-CCCLVI (356!) ACT LXXVI — 🚀 EPOCH XVI LAUNCH: 80 PROG, 308 SYSTEMS, 327 GIGA-WAVES & 76 ACTS (143 MODES!):", act76)
        assert act76['bacEnhanced'] is True and act76['bacPulses'] >= 1 and act76['hstcEnhanced'] is True and act76['hstcPulses'] >= 1 and act76['bncZen'] is True and act76['bncPreviews'] >= 1, f"Wave CCCLIII-CCCLV Act LXXVI engines failed: {act76}"
        assert act76['e16Wave'] == 356 and act76['e16Acts'] == 76 and act76['e16Waves'] == 327 and act76['e16Tools'] >= 308 and act76['e16Prog'] >= 80 and act76['e16Modes'] >= 143 and act76['e16DomainSum'] >= 308 and act76['e16Png'] is True and act76['e16Top'] >= 8 and act76['e16Bottom'] <= 712, f"Wave CCCLVI Epoch16Vanguard failed: {act76}"

        # Waves CCCLVII + CCCLVIII + CCCLIX + CCCLX (360°!!) (ACT LXXVII — 🌟 WAVE 360° FULL CIRCLE, 312/320 SYSTEMS [97.5%!], 331 GIGA-WAVES [330+!] & 77 ACTS · 146 MODES!)
        act77_fx = p.evaluate("""() => {
            BristolBadgeCinema.apply();
            BristolBadgeCinema.pulseBadge();
            InteractHudCinema.apply();
            InteractHudCinema.pulseInteract();
            ModalHeaderCinema.apply();
            ModalHeaderCinema.pulseHeader();
            return {
                bbc2Enhanced: document.documentElement.classList.contains('bbc2-enhanced'),
                bbc2Pulses: BristolBadgeCinema.stats.pulses,
                ihcEnhanced: document.documentElement.classList.contains('ihc-enhanced'),
                ihcPulses: InteractHudCinema.stats.pulses,
                mhc2Enhanced: document.documentElement.classList.contains('mhc2-enhanced'),
                mhc2Pulses: ModalHeaderCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act77_hub = p.evaluate("""() => {
            Epoch16Wave360Hall.openModal();
            const pngUrl = Epoch16Wave360Hall.exportPlaque(false);
            const sum = Epoch16Wave360Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w360Wave: sum.waveNumber,
                w360Acts: sum.acts,
                w360Waves: sum.gigaWaves,
                w360Tools: sum.tools,
                w360Rem: sum.remainingTools,
                w360Prog: sum.domains.progression,
                w360Modes: sum.domains.modes,
                w360DomainSum: sum.domainSum,
                w360PngUrl: pngUrl,
                w360Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w360Top: Math.round(r.top),
                w360Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave360-hall.png')
        if act77_hub.get('w360Png'):
            import base64
            b64 = act77_hub['w360PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave360-certificate.png').write_bytes(base64.b64decode(b64))
        act77_hub.pop('w360PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act77 = { **act77_fx, **act77_hub }
        print("WAVES CCCLVII-CCCLX (360°!!) ACT LXXVII — 🌟 WAVE 360° FULL CIRCLE, 312/320 SYSTEMS (97.5%!), 331 GIGA-WAVES & 77 ACTS (146 MODES!):", act77)
        assert act77['bbc2Enhanced'] is True and act77['bbc2Pulses'] >= 1 and act77['ihcEnhanced'] is True and act77['ihcPulses'] >= 1 and act77['mhc2Enhanced'] is True and act77['mhc2Pulses'] >= 1, f"Wave CCCLVII-CCCLIX Act LXXVII engines failed: {act77}"
        assert act77['w360Wave'] == 360 and act77['w360Acts'] == 77 and act77['w360Waves'] == 331 and act77['w360Tools'] >= 312 and act77['w360Rem'] <= 8 and act77['w360Prog'] >= 81 and act77['w360Modes'] >= 146 and act77['w360DomainSum'] >= 312 and act77['w360Png'] is True and act77['w360Top'] >= 8 and act77['w360Bottom'] <= 712, f"Wave CCCLX Epoch16Wave360Hall failed: {act77}"

        # Waves CCCLXI + CCCLXII + CCCLXIII + CCCLXIV (364!) (ACT LXXVIII — 🔥 316/320 SYSTEMS [98.8% — ONLY 4 TO 320!], 335 GIGA-WAVES, 149 MODES [1 TO 150!] & 78 ACTS!)
        act78_fx = p.evaluate("""() => {
            BristolMarkerCinema.apply();
            BristolMarkerCinema.pulseMarker();
            PressureBarCinema.apply();
            PressureBarCinema.pulsePressure();
            HouseHeadingCinema.apply();
            HouseHeadingCinema.pulseHeading();
            return {
                bmcEnhanced: document.documentElement.classList.contains('bmc-enhanced'),
                bmcPulses: BristolMarkerCinema.stats.pulses,
                pbcEnhanced: document.documentElement.classList.contains('pbc-enhanced'),
                pbcPulses: PressureBarCinema.stats.pulses,
                hhcEnhanced: document.documentElement.classList.contains('hhc-enhanced'),
                hhcPulses: HouseHeadingCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act78_hub = p.evaluate("""() => {
            Epoch16Countdown316.openModal();
            const pngUrl = Epoch16Countdown316.exportPlaque(false);
            const sum = Epoch16Countdown316.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                c316Wave: sum.waveNumber,
                c316Acts: sum.acts,
                c316Waves: sum.gigaWaves,
                c316Tools: sum.tools,
                c316Rem: sum.remainingTools,
                c316Prog: sum.domains.progression,
                c316Modes: sum.domains.modes,
                c316DomainSum: sum.domainSum,
                c316PngUrl: pngUrl,
                c316Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                c316Top: Math.round(r.top),
                c316Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave364-c316.png')
        if act78_hub.get('c316Png'):
            import base64
            b64 = act78_hub['c316PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave364-certificate.png').write_bytes(base64.b64decode(b64))
        act78_hub.pop('c316PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act78 = { **act78_fx, **act78_hub }
        print("WAVES CCCLXI-CCCLXIV (364!) ACT LXXVIII — 🔥 316/320 SYSTEMS (98.8%!), 335 GIGA-WAVES, 149 MODES & 78 ACTS:", act78)
        assert act78['bmcEnhanced'] is True and act78['bmcPulses'] >= 1 and act78['pbcEnhanced'] is True and act78['pbcPulses'] >= 1 and act78['hhcEnhanced'] is True and act78['hhcPulses'] >= 1, f"Wave CCCLXI-CCCLXIII Act LXXVIII engines failed: {act78}"
        assert act78['c316Wave'] == 364 and act78['c316Acts'] == 78 and act78['c316Waves'] == 335 and act78['c316Tools'] >= 316 and act78['c316Rem'] <= 4 and act78['c316Prog'] >= 82 and act78['c316Modes'] >= 149 and act78['c316DomainSum'] >= 316 and act78['c316Png'] is True and act78['c316Top'] >= 8 and act78['c316Bottom'] <= 712, f"Wave CCCLXIV Epoch16Countdown316 failed: {act78}"

        # Waves CCCLXV + CCCLXVI + CCCLXVII + CCCLXVIII (368!) (ACT LXXIX — 👑 320/320 LIVE SYSTEMS CROWN & 150+ MODES [152!] · 339 GIGA-WAVES · 79 ACTS!)
        act79_fx = p.evaluate("""() => {
            PopoverCtaCinema.apply();
            PopoverCtaCinema.pulseCta();
            BreachSquadCinema.apply();
            BreachSquadCinema.pulseSquad();
            FighterChipsCinema.apply();
            FighterChipsCinema.pulseChips();
            return {
                pcc2Enhanced: document.documentElement.classList.contains('pcc2-enhanced'),
                pcc2Pulses: PopoverCtaCinema.stats.pulses,
                bscEnhanced: document.documentElement.classList.contains('bsc-enhanced'),
                bscPulses: BreachSquadCinema.stats.pulses,
                fccEnhanced: document.documentElement.classList.contains('fcc-enhanced'),
                fccPulses: FighterChipsCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act79_hub = p.evaluate("""() => {
            Vanguard320Hub.openModal();
            const pngUrl = Vanguard320Hub.exportPlaque(false);
            const sum = Vanguard320Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v320Wave: sum.waveNumber,
                v320Acts: sum.acts,
                v320Waves: sum.gigaWaves,
                v320Tools: sum.tools,
                v320Pct: sum.pctTo320Tools,
                v320Prog: sum.domains.progression,
                v320Modes: sum.domains.modes,
                v320DomainSum: sum.domainSum,
                v320PngUrl: pngUrl,
                v320Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v320Top: Math.round(r.top),
                v320Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave368-v320.png')
        if act79_hub.get('v320Png'):
            import base64
            b64 = act79_hub['v320PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave368-certificate.png').write_bytes(base64.b64decode(b64))
        act79_hub.pop('v320PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act79 = { **act79_fx, **act79_hub }
        print("WAVES CCCLXV-CCCLXVIII (368!) ACT LXXIX — 👑 320/320 SYSTEMS CROWN (100%!), 152 MODES, 339 GIGA-WAVES & 79 ACTS:", act79)
        assert act79['pcc2Enhanced'] is True and act79['pcc2Pulses'] >= 1 and act79['bscEnhanced'] is True and act79['bscPulses'] >= 1 and act79['fccEnhanced'] is True and act79['fccPulses'] >= 1, f"Wave CCCLXV-CCCLXVII Act LXXIX engines failed: {act79}"
        assert act79['v320Wave'] == 368 and act79['v320Acts'] == 79 and act79['v320Waves'] == 339 and act79['v320Tools'] >= 320 and act79['v320Pct'] == 100 and act79['v320Prog'] >= 83 and act79['v320Modes'] >= 152 and act79['v320DomainSum'] >= 320 and act79['v320Png'] is True and act79['v320Top'] >= 8 and act79['v320Bottom'] <= 712, f"Wave CCCLXVIII Vanguard320Hub failed: {act79}"

        # Waves CCCLXIX + CCCLXX + CCCLXXI + CCCLXXII (372!) (ACT LXXX — 💎 80-ACT EMERALD-DIAMOND JUBILEE & 16-EPOCH GRAND FINALE [I–XVI ✓] · 343 GIGA-WAVES · 324 SYSTEMS [155 MODES!]!)
        act80_fx = p.evaluate("""() => {
            CorridorHeaderCinema.apply();
            CorridorHeaderCinema.pulseCorridor();
            HouseProgressCinema.apply();
            HouseProgressCinema.pulseProgress();
            StressReadoutCinema.apply();
            StressReadoutCinema.pulseStress();
            return {
                chcEnhanced: document.documentElement.classList.contains('chc-enhanced'),
                chcPulses: CorridorHeaderCinema.stats.pulses,
                hpcEnhanced: document.documentElement.classList.contains('hpc-enhanced'),
                hpcPulses: HouseProgressCinema.stats.pulses,
                src2Enhanced: document.documentElement.classList.contains('src2-enhanced'),
                src2Pulses: StressReadoutCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act80_hub = p.evaluate("""() => {
            Epoch16Finale80.openModal();
            const pngUrl = Epoch16Finale80.exportPlaque(false);
            const sum = Epoch16Finale80.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e16f80Wave: sum.waveNumber,
                e16f80Acts: sum.acts,
                e16f80Epochs: sum.epochsSealed,
                e16f80Waves: sum.gigaWaves,
                e16f80Tools: sum.tools,
                e16f80Prog: sum.domains.progression,
                e16f80Modes: sum.domains.modes,
                e16f80DomainSum: sum.domainSum,
                e16f80PngUrl: pngUrl,
                e16f80Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e16f80Top: Math.round(r.top),
                e16f80Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave372-e16f80.png')
        if act80_hub.get('e16f80Png'):
            import base64
            b64 = act80_hub['e16f80PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave372-certificate.png').write_bytes(base64.b64decode(b64))
        act80_hub.pop('e16f80PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act80 = { **act80_fx, **act80_hub }
        print("WAVES CCCLXIX-CCCLXXII (372!) ACT LXXX — 💎 80-ACT JUBILEE, 16/16 EPOCHS (I-XVI), 343 GIGA-WAVES & 324 SYSTEMS (155 MODES!):", act80)
        assert act80['chcEnhanced'] is True and act80['chcPulses'] >= 1 and act80['hpcEnhanced'] is True and act80['hpcPulses'] >= 1 and act80['src2Enhanced'] is True and act80['src2Pulses'] >= 1, f"Wave CCCLXIX-CCCLXXI Act LXXX engines failed: {act80}"
        assert act80['e16f80Wave'] == 372 and act80['e16f80Acts'] == 80 and act80['e16f80Epochs'] == 16 and act80['e16f80Waves'] == 343 and act80['e16f80Tools'] >= 324 and act80['e16f80Prog'] >= 84 and act80['e16f80Modes'] >= 155 and act80['e16f80DomainSum'] >= 324 and act80['e16f80Png'] is True and act80['e16f80Top'] >= 8 and act80['e16f80Bottom'] <= 712, f"Wave CCCLXXII Epoch16Finale80 failed: {act80}"

        # Waves CCCLXXIII + CCCLXXIV + CCCLXXV + CCCLXXVI (376!) (ACT LXXXI — 🚀 EPOCH XVII LAUNCH · 81 ACTS [9²!] · 85 PROG · 347/350 GIGA-WAVES [99.1%!] · 328 SYSTEMS [158 MODES!]!)
        act81_fx = p.evaluate("""() => {
            HousePartyBtnCinema.apply();
            HousePartyBtnCinema.pulsePartyBtn();
            FamePlateCinema.apply();
            FamePlateCinema.pulsePlate();
            CombatStageRimCinema.apply();
            CombatStageRimCinema.pulseStageRim();
            return {
                hpbcEnhanced: document.documentElement.classList.contains('hpbc-enhanced'),
                hpbcPulses: HousePartyBtnCinema.stats.pulses,
                fpcEnhanced: document.documentElement.classList.contains('fpc-enhanced'),
                fpcPulses: FamePlateCinema.stats.pulses,
                csrcEnhanced: document.documentElement.classList.contains('csrc-enhanced'),
                csrcPulses: CombatStageRimCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act81_hub = p.evaluate("""() => {
            Epoch17Vanguard.openModal();
            const pngUrl = Epoch17Vanguard.exportPlaque(false);
            const sum = Epoch17Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e17vWave: sum.waveNumber,
                e17vActs: sum.acts,
                e17vWaves: sum.gigaWaves,
                e17vRem: sum.remainingWaves,
                e17vTools: sum.tools,
                e17vProg: sum.domains.progression,
                e17vModes: sum.domains.modes,
                e17vDomainSum: sum.domainSum,
                e17vPngUrl: pngUrl,
                e17vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e17vTop: Math.round(r.top),
                e17vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave376-e17v.png')
        if act81_hub.get('e17vPng'):
            import base64
            b64 = act81_hub['e17vPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave376-certificate.png').write_bytes(base64.b64decode(b64))
        act81_hub.pop('e17vPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act81 = { **act81_fx, **act81_hub }
        print("WAVES CCCLXXIII-CCCLXXVI (376!) ACT LXXXI — 🚀 EPOCH XVII LAUNCH, 81 ACTS (9²), 85 PROG, 347/350 WAVES & 328 SYSTEMS (158 MODES!):", act81)
        assert act81['hpbcEnhanced'] is True and act81['hpbcPulses'] >= 1 and act81['fpcEnhanced'] is True and act81['fpcPulses'] >= 1 and act81['csrcEnhanced'] is True and act81['csrcPulses'] >= 1, f"Wave CCCLXXIII-CCCLXXV Act LXXXI engines failed: {act81}"
        assert act81['e17vWave'] == 376 and act81['e17vActs'] == 81 and act81['e17vWaves'] == 347 and act81['e17vRem'] == 3 and act81['e17vTools'] >= 328 and act81['e17vProg'] >= 85 and act81['e17vModes'] >= 158 and act81['e17vDomainSum'] >= 328 and act81['e17vPng'] is True and act81['e17vTop'] >= 8 and act81['e17vBottom'] <= 712, f"Wave CCCLXXVI Epoch17Vanguard failed: {act81}"

        # Waves CCCLXXVII + CCCLXXVIII + CCCLXXIX + CCCLXXX (380!) (ACT LXXXII — 🏆 350+ GIGA-WAVES MONUMENT [351!] · WAVE 380 · 82 ACTS · 332 SYSTEMS [161 MODES!]!)
        act82_fx = p.evaluate("""() => {
            BreachHeadingCinema.apply();
            BreachHeadingCinema.pulseHeading();
            MapStatusCinema.apply();
            MapStatusCinema.pulseStatus();
            BattleFlushBtnCinema.apply();
            BattleFlushBtnCinema.pulseFlush();
            return {
                bhcEnhanced: document.documentElement.classList.contains('bhc-enhanced'),
                bhcPulses: BreachHeadingCinema.stats.pulses,
                mscEnhanced: document.documentElement.classList.contains('msc-enhanced'),
                mscPulses: MapStatusCinema.stats.pulses,
                bfbcEnhanced: document.documentElement.classList.contains('bfbc-enhanced'),
                bfbcPulses: BattleFlushBtnCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act82_hub = p.evaluate("""() => {
            Epoch17Wave350Monument.openModal();
            const pngUrl = Epoch17Wave350Monument.exportPlaque(false);
            const sum = Epoch17Wave350Monument.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                w350Wave: sum.waveNumber,
                w350Acts: sum.acts,
                w350Waves: sum.gigaWaves,
                w350Tools: sum.tools,
                w350Prog: sum.domains.progression,
                w350Modes: sum.domains.modes,
                w350DomainSum: sum.domainSum,
                w350PngUrl: pngUrl,
                w350Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                w350Top: Math.round(r.top),
                w350Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave380-w350.png')
        if act82_hub.get('w350Png'):
            import base64
            b64 = act82_hub['w350PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave380-certificate.png').write_bytes(base64.b64decode(b64))
        act82_hub.pop('w350PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act82 = { **act82_fx, **act82_hub }
        print("WAVES CCCLXXVII-CCCLXXX (380!) ACT LXXXII — 🏆 350+ GIGA-WAVES (351!), WAVE 380, 82 ACTS & 332 SYSTEMS (161 MODES!):", act82)
        assert act82['bhcEnhanced'] is True and act82['bhcPulses'] >= 1 and act82['mscEnhanced'] is True and act82['mscPulses'] >= 1 and act82['bfbcEnhanced'] is True and act82['bfbcPulses'] >= 1, f"Wave CCCLXXVII-CCCLXXIX Act LXXXII engines failed: {act82}"
        assert act82['w350Wave'] == 380 and act82['w350Acts'] == 82 and act82['w350Waves'] == 351 and act82['w350Tools'] >= 332 and act82['w350Prog'] >= 86 and act82['w350Modes'] >= 161 and act82['w350DomainSum'] >= 332 and act82['w350Png'] is True and act82['w350Top'] >= 8 and act82['w350Bottom'] <= 712, f"Wave CCCLXXX Epoch17Wave350Monument failed: {act82}"

        # Waves CCCLXXXI + CCCLXXXII + CCCLXXXIII + CCCLXXXIV (384!) (ACT LXXXIII — 🔥 336/340 SYSTEMS COUNTDOWN [98.8% — ONLY 4 LEFT!] · 355 GIGA-WAVES · 164 MODES · 83 ACTS!)
        act83_fx = p.evaluate("""() => {
            ResultBtnsCinema.apply();
            ResultBtnsCinema.pulseResultBtns();
            HouseKeysHintCinema.apply();
            HouseKeysHintCinema.pulseHouseKeys();
            FightIntroBannerCinema.apply();
            FightIntroBannerCinema.pulseIntro();
            return {
                rbcEnhanced: document.documentElement.classList.contains('rbc-enhanced'),
                rbcPulses: ResultBtnsCinema.stats.pulses,
                hkhcEnhanced: document.documentElement.classList.contains('hkhc-enhanced'),
                hkhcPulses: HouseKeysHintCinema.stats.pulses,
                fibcEnhanced: document.documentElement.classList.contains('fibc-enhanced'),
                fibcPulses: FightIntroBannerCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act83_hub = p.evaluate("""() => {
            Epoch17Countdown336.openModal();
            const pngUrl = Epoch17Countdown336.exportPlaque(false);
            const sum = Epoch17Countdown336.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                c336Wave: sum.waveNumber,
                c336Acts: sum.acts,
                c336Waves: sum.gigaWaves,
                c336Tools: sum.tools,
                c336Rem: sum.remainingTools,
                c336Prog: sum.domains.progression,
                c336Modes: sum.domains.modes,
                c336DomainSum: sum.domainSum,
                c336PngUrl: pngUrl,
                c336Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                c336Top: Math.round(r.top),
                c336Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave384-c336.png')
        if act83_hub.get('c336Png'):
            import base64
            b64 = act83_hub['c336PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave384-certificate.png').write_bytes(base64.b64decode(b64))
        act83_hub.pop('c336PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act83 = { **act83_fx, **act83_hub }
        print("WAVES CCCLXXXI-CCCLXXXIV (384!) ACT LXXXIII — 🔥 336/340 SYSTEMS (98.8%!), 355 GIGA-WAVES, 164 MODES & 83 ACTS:", act83)
        assert act83['rbcEnhanced'] is True and act83['rbcPulses'] >= 1 and act83['hkhcEnhanced'] is True and act83['hkhcPulses'] >= 1 and act83['fibcEnhanced'] is True and act83['fibcPulses'] >= 1, f"Wave CCCLXXXI-CCCLXXXIII Act LXXXIII engines failed: {act83}"
        assert act83['c336Wave'] == 384 and act83['c336Acts'] == 83 and act83['c336Waves'] == 355 and act83['c336Tools'] >= 336 and act83['c336Rem'] <= 4 and act83['c336Prog'] >= 87 and act83['c336Modes'] >= 164 and act83['c336DomainSum'] >= 336 and act83['c336Png'] is True and act83['c336Top'] >= 8 and act83['c336Bottom'] <= 712, f"Wave CCCLXXXIV Epoch17Countdown336 failed: {act83}"

        # Waves CCCLXXXV + CCCLXXXVI + CCCLXXXVII + CCCLXXXVIII (388!) (ACT LXXXIV — 👑 340/340 LIVE SYSTEMS CROWN [100%!] · 359/360 GIGA-WAVES [ONLY 1 TO 360°!] · 167 MODES · 84 ACTS!)
        act84_fx = p.evaluate("""() => {
            CorridorOmenCinema.apply();
            CorridorOmenCinema.pulseOmen();
            BreachChoiceHeadCinema.apply();
            BreachChoiceHeadCinema.pulseChoiceHead();
            BattleStageBeamCinema.apply();
            BattleStageBeamCinema.pulseBeam();
            return {
                cocEnhanced: document.documentElement.classList.contains('coc-enhanced'),
                cocPulses: CorridorOmenCinema.stats.pulses,
                bchcEnhanced: document.documentElement.classList.contains('bchc-enhanced'),
                bchcPulses: BreachChoiceHeadCinema.stats.pulses,
                bsbcEnhanced: document.documentElement.classList.contains('bsbc-enhanced'),
                bsbcPulses: BattleStageBeamCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act84_hub = p.evaluate("""() => {
            Vanguard340Hub.openModal();
            const pngUrl = Vanguard340Hub.exportPlaque(false);
            const sum = Vanguard340Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v340Wave: sum.waveNumber,
                v340Acts: sum.acts,
                v340Waves: sum.gigaWaves,
                v340Tools: sum.tools,
                v340Pct: sum.pctTo340Tools,
                v340Prog: sum.domains.progression,
                v340Modes: sum.domains.modes,
                v340DomainSum: sum.domainSum,
                v340PngUrl: pngUrl,
                v340Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v340Top: Math.round(r.top),
                v340Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave388-v340.png')
        if act84_hub.get('v340Png'):
            import base64
            b64 = act84_hub['v340PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave388-certificate.png').write_bytes(base64.b64decode(b64))
        act84_hub.pop('v340PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act84 = { **act84_fx, **act84_hub }
        print("WAVES CCCLXXXV-CCCLXXXVIII (388!) ACT LXXXIV — 👑 340/340 SYSTEMS CROWN (100%!), 359/360 GIGA-WAVES, 167 MODES & 84 ACTS:", act84)
        assert act84['cocEnhanced'] is True and act84['cocPulses'] >= 1 and act84['bchcEnhanced'] is True and act84['bchcPulses'] >= 1 and act84['bsbcEnhanced'] is True and act84['bsbcPulses'] >= 1, f"Wave CCCLXXXV-CCCLXXXVII Act LXXXIV engines failed: {act84}"
        assert act84['v340Wave'] == 388 and act84['v340Acts'] == 84 and act84['v340Waves'] == 359 and act84['v340Tools'] >= 340 and act84['v340Pct'] == 100 and act84['v340Prog'] >= 88 and act84['v340Modes'] >= 167 and act84['v340DomainSum'] >= 340 and act84['v340Png'] is True and act84['v340Top'] >= 8 and act84['v340Bottom'] <= 712, f"Wave CCCLXXXVIII Vanguard340Hub failed: {act84}"

        # Waves CCCLXXXIX + CCCXC + CCCXCI + CCCXCII (392!) (ACT LXXXV — 💎 85-ACT TITANIUM-GOLD JUBILEE & 17-EPOCH GRAND FINALE [I–XVII ✓] · 363 GIGA-WAVES [360°+!] · 344 SYSTEMS [170 MODES!]!)
        act85_fx = p.evaluate("""() => {
            BattleTagInCinema.apply();
            BattleTagInCinema.pulseRails();
            FameBookCinema.apply();
            FameBookCinema.pulseBook();
            HouseRitualBtnCinema.apply();
            HouseRitualBtnCinema.pulseRitualBtn();
            return {
                bticEnhanced: document.documentElement.classList.contains('btic-enhanced'),
                bticPulses: BattleTagInCinema.stats.pulses,
                fbcEnhanced: document.documentElement.classList.contains('fbc-enhanced'),
                fbcPulses: FameBookCinema.stats.pulses,
                hrbcEnhanced: document.documentElement.classList.contains('hrbc-enhanced'),
                hrbcPulses: HouseRitualBtnCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act85_hub = p.evaluate("""() => {
            Epoch17Finale85.openModal();
            const pngUrl = Epoch17Finale85.exportPlaque(false);
            const sum = Epoch17Finale85.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e17f85Wave: sum.waveNumber,
                e17f85Acts: sum.acts,
                e17f85Epochs: sum.epochsSealed,
                e17f85Waves: sum.gigaWaves,
                e17f85Tools: sum.tools,
                e17f85Prog: sum.domains.progression,
                e17f85Modes: sum.domains.modes,
                e17f85DomainSum: sum.domainSum,
                e17f85PngUrl: pngUrl,
                e17f85Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e17f85Top: Math.round(r.top),
                e17f85Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave392-e17f85.png')
        if act85_hub.get('e17f85Png'):
            import base64
            b64 = act85_hub['e17f85PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave392-certificate.png').write_bytes(base64.b64decode(b64))
        act85_hub.pop('e17f85PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act85 = { **act85_fx, **act85_hub }
        print("WAVES CCCLXXXIX-CCCXCII (392!) ACT LXXXV — 💎 85-ACT JUBILEE, 17/17 EPOCHS (I-XVII), 363 GIGA-WAVES (360°+!) & 344 SYSTEMS (170 MODES!):", act85)
        assert act85['bticEnhanced'] is True and act85['bticPulses'] >= 1 and act85['fbcEnhanced'] is True and act85['fbcPulses'] >= 1 and act85['hrbcEnhanced'] is True and act85['hrbcPulses'] >= 1, f"Wave CCCLXXXIX-CCCXCI Act LXXXV engines failed: {act85}"
        assert act85['e17f85Wave'] == 392 and act85['e17f85Acts'] == 85 and act85['e17f85Epochs'] == 17 and act85['e17f85Waves'] == 363 and act85['e17f85Tools'] >= 344 and act85['e17f85Prog'] >= 89 and act85['e17f85Modes'] >= 170 and act85['e17f85DomainSum'] >= 344 and act85['e17f85Png'] is True and act85['e17f85Top'] >= 8 and act85['e17f85Bottom'] <= 712, f"Wave CCCXCII Epoch17Finale85 failed: {act85}"

        # Waves CCCXCIII + CCCXCIV + CCCXCV + CCCXCVI (396/400!) (ACT LXXXVI — 🚀 EPOCH XVIII LAUNCH · 90 PROG · 348/350 SYSTEMS [99.4%!] · 367 GIGA-WAVES · 86 ACTS · 173 MODES!)
        act86_fx = p.evaluate("""() => {
            CorridorDashBtnCinema.apply();
            CorridorDashBtnCinema.pulseDash();
            FameDetailCinema.apply();
            FameDetailCinema.pulseDetail();
            BattleCompanionDockCinema.apply();
            BattleCompanionDockCinema.pulseDock();
            return {
                cdbcEnhanced: document.documentElement.classList.contains('cdbc-enhanced'),
                cdbcPulses: CorridorDashBtnCinema.stats.pulses,
                fdcEnhanced: document.documentElement.classList.contains('fdc-enhanced'),
                fdcPulses: FameDetailCinema.stats.pulses,
                bcdcEnhanced: document.documentElement.classList.contains('bcdc-enhanced'),
                bcdcPulses: BattleCompanionDockCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act86_hub = p.evaluate("""() => {
            Epoch18Vanguard.openModal();
            const pngUrl = Epoch18Vanguard.exportPlaque(false);
            const sum = Epoch18Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e18vWave: sum.waveNumber,
                e18vActs: sum.acts,
                e18vWaves: sum.gigaWaves,
                e18vTools: sum.tools,
                e18vRem: sum.remainingTools,
                e18vProg: sum.domains.progression,
                e18vModes: sum.domains.modes,
                e18vDomainSum: sum.domainSum,
                e18vPngUrl: pngUrl,
                e18vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e18vTop: Math.round(r.top),
                e18vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave396-e18v.png')
        if act86_hub.get('e18vPng'):
            import base64
            b64 = act86_hub['e18vPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave396-certificate.png').write_bytes(base64.b64decode(b64))
        act86_hub.pop('e18vPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act86 = { **act86_fx, **act86_hub }
        print("WAVES CCCXCIII-CCCXCVI (396/400!) ACT LXXXVI — 🚀 EPOCH XVIII LAUNCH, 90 PROG, 348/350 SYSTEMS, 367 WAVES & 86 ACTS:", act86)
        assert act86['cdbcEnhanced'] is True and act86['cdbcPulses'] >= 1 and act86['fdcEnhanced'] is True and act86['fdcPulses'] >= 1 and act86['bcdcEnhanced'] is True and act86['bcdcPulses'] >= 1, f"Wave CCCXCIII-CCCXCV Act LXXXVI engines failed: {act86}"
        assert act86['e18vWave'] == 396 and act86['e18vActs'] == 86 and act86['e18vWaves'] == 367 and act86['e18vTools'] >= 348 and act86['e18vRem'] <= 2 and act86['e18vProg'] >= 90 and act86['e18vModes'] >= 173 and act86['e18vDomainSum'] >= 348 and act86['e18vPng'] is True and act86['e18vTop'] >= 8 and act86['e18vBottom'] <= 712, f"Wave CCCXCVI Epoch18Vanguard failed: {act86}"

        # Waves CCCXCVII + CCCXCVIII + CCCXCIX + CD (400!!) (ACT LXXXVII — 🏆 WAVE 400 QUADRICENTENNIAL MONUMENT · 352 LIVE SYSTEMS [350+!] · 371 GIGA-WAVES · 87 ACTS · 176 MODES [175+!]!)
        act87_fx = p.evaluate("""() => {
            BreachLedgerCinema.apply();
            BreachLedgerCinema.pulseLedger();
            HouseCardsCinema.apply();
            HouseCardsCinema.pulseCards();
            CombatArenaFrameCinema.apply();
            CombatArenaFrameCinema.pulseArena();
            return {
                blcEnhanced: document.documentElement.classList.contains('blc-enhanced'),
                blcPulses: BreachLedgerCinema.stats.pulses,
                hccEnhanced: document.documentElement.classList.contains('hcc-enhanced'),
                hccPulses: HouseCardsCinema.stats.pulses,
                cafcEnhanced: document.documentElement.classList.contains('cafc-enhanced'),
                cafcPulses: CombatArenaFrameCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act87_hub = p.evaluate("""() => {
            Quadricentennial400Hall.openModal();
            const pngUrl = Quadricentennial400Hall.exportPlaque(false);
            const sum = Quadricentennial400Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                q400Wave: sum.waveNumber,
                q400Acts: sum.acts,
                q400Waves: sum.gigaWaves,
                q400Tools: sum.tools,
                q400Prog: sum.domains.progression,
                q400Modes: sum.domains.modes,
                q400DomainSum: sum.domainSum,
                q400PngUrl: pngUrl,
                q400Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                q400Top: Math.round(r.top),
                q400Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave400-q400.png')
        if act87_hub.get('q400Png'):
            import base64
            b64 = act87_hub['q400PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave400-certificate.png').write_bytes(base64.b64decode(b64))
        act87_hub.pop('q400PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act87 = { **act87_fx, **act87_hub }
        print("WAVES CCCXCVII-CD (400!!) ACT LXXXVII — 🏆 QUADRICENTENNIAL MONUMENT, 352 SYSTEMS (350+!), 371 GIGA-WAVES, 176 MODES & 87 ACTS:", act87)
        assert act87['blcEnhanced'] is True and act87['blcPulses'] >= 1 and act87['hccEnhanced'] is True and act87['hccPulses'] >= 1 and act87['cafcEnhanced'] is True and act87['cafcPulses'] >= 1, f"Wave CCCXCVII-CCCXCIX Act LXXXVII engines failed: {act87}"
        assert act87['q400Wave'] == 400 and act87['q400Acts'] == 87 and act87['q400Waves'] == 371 and act87['q400Tools'] >= 352 and act87['q400Prog'] >= 91 and act87['q400Modes'] >= 176 and act87['q400DomainSum'] >= 352 and act87['q400Png'] is True and act87['q400Top'] >= 8 and act87['q400Bottom'] <= 712, f"Wave CD Quadricentennial400Hall failed: {act87}"

        # Waves CDI + CDII + CDIII + CDIV (404!) (ACT LXXXVIII — 🔥 356/360 SYSTEMS COUNTDOWN [98.9%!] · 375 GIGA-WAVES [3/4 TO 500!] · 88 ACTS · 179 MODES [1 TO 180!]!)
        act88_fx = p.evaluate("""() => {
            TitleGhostBtnsCinema.apply();
            TitleGhostBtnsCinema.pulseTitleBtns();
            CorridorViewportCinema.apply();
            CorridorViewportCinema.pulseViewport();
            CombatVitalsRailCinema.apply();
            CombatVitalsRailCinema.pulseVitalsRail();
            return {
                tgbcEnhanced: document.documentElement.classList.contains('tgbc-enhanced'),
                tgbcPulses: TitleGhostBtnsCinema.stats.pulses,
                cvcEnhanced: document.documentElement.classList.contains('cvc-enhanced'),
                cvcPulses: CorridorViewportCinema.stats.pulses,
                cvrcEnhanced: document.documentElement.classList.contains('cvrc-enhanced'),
                cvrcPulses: CombatVitalsRailCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act88_hub = p.evaluate("""() => {
            Epoch18Countdown356.openModal();
            const pngUrl = Epoch18Countdown356.exportPlaque(false);
            const sum = Epoch18Countdown356.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e18cWave: sum.waveNumber,
                e18cActs: sum.acts,
                e18cWaves: sum.gigaWaves,
                e18cTools: sum.tools,
                e18cRem: sum.remainingTools,
                e18cProg: sum.domains.progression,
                e18cModes: sum.domains.modes,
                e18cDomainSum: sum.domainSum,
                e18cPngUrl: pngUrl,
                e18cPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e18cTop: Math.round(r.top),
                e18cBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave404-e18c.png')
        if act88_hub.get('e18cPng'):
            import base64
            b64 = act88_hub['e18cPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave404-certificate.png').write_bytes(base64.b64decode(b64))
        act88_hub.pop('e18cPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act88 = { **act88_fx, **act88_hub }
        print("WAVES CDI-CDIV (404!) ACT LXXXVIII — 🔥 356/360 SYSTEMS (98.9%!), 375 GIGA-WAVES (3/4 TO 500!), 179 MODES & 88 ACTS:", act88)
        assert act88['tgbcEnhanced'] is True and act88['tgbcPulses'] >= 1 and act88['cvcEnhanced'] is True and act88['cvcPulses'] >= 1 and act88['cvrcEnhanced'] is True and act88['cvrcPulses'] >= 1, f"Wave CDI-CDIII Act LXXXVIII engines failed: {act88}"
        assert act88['e18cWave'] == 404 and act88['e18cActs'] == 88 and act88['e18cWaves'] == 375 and act88['e18cTools'] >= 356 and act88['e18cRem'] <= 4 and act88['e18cProg'] >= 92 and act88['e18cModes'] >= 179 and act88['e18cDomainSum'] >= 356 and act88['e18cPng'] is True and act88['e18cTop'] >= 8 and act88['e18cBottom'] <= 712, f"Wave CDIV Epoch18Countdown356 failed: {act88}"

        # Waves CDV + CDVI + CDVII + CDVIII (408!) (ACT LXXXIX — 👑 360/360 FULL-CIRCLE SYSTEMS CROWN [100%!] · 182 MODES [180+!] · 379 GIGA-WAVES [1 TO 380!] · 89 ACTS [1 TO 90!]!)
        act89_fx = p.evaluate("""() => {
            MapNodesFrameCinema.apply();
            MapNodesFrameCinema.pulseMapNodes();
            HouseSceneFrameCinema.apply();
            HouseSceneFrameCinema.pulseHouseScene();
            CombatVictoryLootCinema.apply();
            CombatVictoryLootCinema.pulseVictoryLoot();
            return {
                mnfcEnhanced: document.documentElement.classList.contains('mnfc-enhanced'),
                mnfcPulses: MapNodesFrameCinema.stats.pulses,
                hsfcEnhanced: document.documentElement.classList.contains('hsfc-enhanced'),
                hsfcPulses: HouseSceneFrameCinema.stats.pulses,
                cvlcEnhanced: document.documentElement.classList.contains('cvlc-enhanced'),
                cvlcPulses: CombatVictoryLootCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act89_hub = p.evaluate("""() => {
            Vanguard360Hub.openModal();
            const pngUrl = Vanguard360Hub.exportPlaque(false);
            const sum = Vanguard360Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v360Wave: sum.waveNumber,
                v360Acts: sum.acts,
                v360Waves: sum.gigaWaves,
                v360Tools: sum.tools,
                v360Prog: sum.domains.progression,
                v360Modes: sum.domains.modes,
                v360DomainSum: sum.domainSum,
                v360PngUrl: pngUrl,
                v360Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v360Top: Math.round(r.top),
                v360Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave408-v360.png')
        if act89_hub.get('v360Png'):
            import base64
            b64 = act89_hub['v360PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave408-certificate.png').write_bytes(base64.b64decode(b64))
        act89_hub.pop('v360PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act89 = { **act89_fx, **act89_hub }
        print("WAVES CDV-CDVIII (408!) ACT LXXXIX — 👑 360/360 SYSTEMS CROWN (100%!), 182 MODES (180+!), 379 GIGA-WAVES & 89 ACTS:", act89)
        assert act89['mnfcEnhanced'] is True and act89['mnfcPulses'] >= 1 and act89['hsfcEnhanced'] is True and act89['hsfcPulses'] >= 1 and act89['cvlcEnhanced'] is True and act89['cvlcPulses'] >= 1, f"Wave CDV-CDVII Act LXXXIX engines failed: {act89}"
        assert act89['v360Wave'] == 408 and act89['v360Acts'] == 89 and act89['v360Waves'] == 379 and act89['v360Tools'] >= 360 and act89['v360Prog'] >= 93 and act89['v360Modes'] >= 182 and act89['v360DomainSum'] >= 360 and act89['v360Png'] is True and act89['v360Top'] >= 8 and act89['v360Bottom'] <= 712, f"Wave CDVIII Vanguard360Hub failed: {act89}"

        # Waves CDIX + CDX + CDXI + CDXII (412!) (ACT XC — 💎 90-ACT JUBILEE & 18/18 EPOCHS [I-XVIII ✓] · 383 GIGA-WAVES [380+!] · 364 SYSTEMS [185 MODES!]!)
        act90_fx = p.evaluate("""() => {
            CombatEndgameRailCinema.apply();
            CombatEndgameRailCinema.pulseEndgameRail();
            BreachWeaponsGridCinema.apply();
            BreachWeaponsGridCinema.pulseWeaponsGrid();
            ResultWrapPlaqueCinema.apply();
            ResultWrapPlaqueCinema.pulseResultPlaque();
            return {
                cercEnhanced: document.documentElement.classList.contains('cerc-enhanced'),
                cercPulses: CombatEndgameRailCinema.stats.pulses,
                bwgcEnhanced: document.documentElement.classList.contains('bwgc-enhanced'),
                bwgcPulses: BreachWeaponsGridCinema.stats.pulses,
                rwpcEnhanced: document.documentElement.classList.contains('rwpc-enhanced'),
                rwpcPulses: ResultWrapPlaqueCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act90_hub = p.evaluate("""() => {
            Epoch18Finale90.openModal();
            const pngUrl = Epoch18Finale90.exportPlaque(false);
            const sum = Epoch18Finale90.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e18f90Wave: sum.waveNumber,
                e18f90Acts: sum.acts,
                e18f90Epochs: sum.epochsSealed,
                e18f90Waves: sum.gigaWaves,
                e18f90Tools: sum.tools,
                e18f90Prog: sum.domains.progression,
                e18f90Modes: sum.domains.modes,
                e18f90DomainSum: sum.domainSum,
                e18f90PngUrl: pngUrl,
                e18f90Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e18f90Top: Math.round(r.top),
                e18f90Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave412-e18f90.png')
        if act90_hub.get('e18f90Png'):
            import base64
            b64 = act90_hub['e18f90PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave412-certificate.png').write_bytes(base64.b64decode(b64))
        act90_hub.pop('e18f90PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act90 = { **act90_fx, **act90_hub }
        print("WAVES CDIX-CDXII (412!) ACT XC — 💎 90-ACT JUBILEE, 18/18 EPOCHS (I-XVIII), 383 GIGA-WAVES (380+!) & 364 SYSTEMS (185 MODES!):", act90)
        assert act90['cercEnhanced'] is True and act90['cercPulses'] >= 1 and act90['bwgcEnhanced'] is True and act90['bwgcPulses'] >= 1 and act90['rwpcEnhanced'] is True and act90['rwpcPulses'] >= 1, f"Wave CDIX-CDXI Act XC engines failed: {act90}"
        assert act90['e18f90Wave'] == 412 and act90['e18f90Acts'] == 90 and act90['e18f90Epochs'] == 18 and act90['e18f90Waves'] == 383 and act90['e18f90Tools'] >= 364 and act90['e18f90Prog'] >= 94 and act90['e18f90Modes'] >= 185 and act90['e18f90DomainSum'] >= 364 and act90['e18f90Png'] is True and act90['e18f90Top'] >= 8 and act90['e18f90Bottom'] <= 712, f"Wave CDXII Epoch18Finale90 failed: {act90}"

        # Waves CDXIII + CDXIV + CDXV + CDXVI (416!) (ACT XCI — 🚀 EPOCH XIX LAUNCH · 95 PROG · 368/380 SYSTEMS [96.8%!] · 387/400 WAVES · 91 ACTS · 188 MODES!)
        act91_fx = p.evaluate("""() => {
            HomecomingSealCinema.apply();
            HomecomingSealCinema.pulseHomecomingSeal();
            CorridorWorldRailCinema.apply();
            CorridorWorldRailCinema.pulseCorridorRail();
            CombatUltimateLiveCinema.apply();
            CombatUltimateLiveCinema.pulseUltimateStage();
            return {
                hoscEnhanced: document.documentElement.classList.contains('hosc-enhanced'),
                hoscPulses: HomecomingSealCinema.stats.pulses,
                cwrcEnhanced: document.documentElement.classList.contains('cwrc-enhanced'),
                cwrcPulses: CorridorWorldRailCinema.stats.pulses,
                culcEnhanced: document.documentElement.classList.contains('culc-enhanced'),
                culcPulses: CombatUltimateLiveCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act91_hub = p.evaluate("""() => {
            Epoch19Vanguard.openModal();
            const pngUrl = Epoch19Vanguard.exportPlaque(false);
            const sum = Epoch19Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e19vWave: sum.waveNumber,
                e19vActs: sum.acts,
                e19vWaves: sum.gigaWaves,
                e19vTools: sum.tools,
                e19vRem: sum.remainingTools,
                e19vProg: sum.domains.progression,
                e19vModes: sum.domains.modes,
                e19vDomainSum: sum.domainSum,
                e19vPngUrl: pngUrl,
                e19vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e19vTop: Math.round(r.top),
                e19vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave416-e19v.png')
        if act91_hub.get('e19vPng'):
            import base64
            b64 = act91_hub['e19vPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave416-certificate.png').write_bytes(base64.b64decode(b64))
        act91_hub.pop('e19vPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act91 = { **act91_fx, **act91_hub }
        print("WAVES CDXIII-CDXVI (416!) ACT XCI — 🚀 EPOCH XIX LAUNCH, 95 PROG, 368/380 SYSTEMS, 387 WAVES & 91 ACTS:", act91)
        assert act91['hoscEnhanced'] is True and act91['hoscPulses'] >= 1 and act91['cwrcEnhanced'] is True and act91['cwrcPulses'] >= 1 and act91['culcEnhanced'] is True and act91['culcPulses'] >= 1, f"Wave CDXIII-CDXV Act XCI engines failed: {act91}"
        assert act91['e19vWave'] == 416 and act91['e19vActs'] == 91 and act91['e19vWaves'] == 387 and act91['e19vTools'] >= 368 and act91['e19vRem'] <= 12 and act91['e19vProg'] >= 95 and act91['e19vModes'] >= 188 and act91['e19vDomainSum'] >= 368 and act91['e19vPng'] is True and act91['e19vTop'] >= 8 and act91['e19vBottom'] <= 712, f"Wave CDXVI Epoch19Vanguard failed: {act91}"

        # Waves CDXVII + CDXVIII + CDXIX + CDXX (420!) (ACT XCII — 🌟 WAVE 420 [CDXX!] · 391/400 GIGA-WAVES [ONLY 9 LEFT!] · 372/380 SYSTEMS · 191 MODES [190+!] · 92 ACTS!)
        act92_fx = p.evaluate("""() => {
            FameStageEyeCinema.apply();
            FameStageEyeCinema.pulseFameStage();
            DefeatScreenHaloCinema.apply();
            DefeatScreenHaloCinema.pulseDefeatHalo();
            CombatSpriteStageCinema.apply();
            CombatSpriteStageCinema.pulseSpriteStage();
            return {
                fsecEnhanced: document.documentElement.classList.contains('fsec-enhanced'),
                fsecPulses: FameStageEyeCinema.stats.pulses,
                dshcEnhanced: document.documentElement.classList.contains('dshc-enhanced'),
                dshcPulses: DefeatScreenHaloCinema.stats.pulses,
                csscEnhanced: document.documentElement.classList.contains('cssc-enhanced'),
                csscPulses: CombatSpriteStageCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act92_hub = p.evaluate("""() => {
            Epoch19Wave420Hall.openModal();
            const pngUrl = Epoch19Wave420Hall.exportPlaque(false);
            const sum = Epoch19Wave420Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e19w420Wave: sum.waveNumber,
                e19w420Acts: sum.acts,
                e19w420Waves: sum.gigaWaves,
                e19w420Tools: sum.tools,
                e19w420Prog: sum.domains.progression,
                e19w420Modes: sum.domains.modes,
                e19w420DomainSum: sum.domainSum,
                e19w420PngUrl: pngUrl,
                e19w420Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e19w420Top: Math.round(r.top),
                e19w420Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave420-e19w420.png')
        if act92_hub.get('e19w420Png'):
            import base64
            b64 = act92_hub['e19w420PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave420-certificate.png').write_bytes(base64.b64decode(b64))
        act92_hub.pop('e19w420PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act92 = { **act92_fx, **act92_hub }
        print("WAVES CDXVII-CDXX (420!) ACT XCII — 🌟 WAVE 420, 391/400 WAVES (ONLY 9 LEFT!), 372 SYSTEMS, 191 MODES & 92 ACTS:", act92)
        assert act92['fsecEnhanced'] is True and act92['fsecPulses'] >= 1 and act92['dshcEnhanced'] is True and act92['dshcPulses'] >= 1 and act92['csscEnhanced'] is True and act92['csscPulses'] >= 1, f"Wave CDXVII-CDXIX Act XCII engines failed: {act92}"
        assert act92['e19w420Wave'] == 420 and act92['e19w420Acts'] == 92 and act92['e19w420Waves'] == 391 and act92['e19w420Tools'] >= 372 and act92['e19w420Prog'] >= 96 and act92['e19w420Modes'] >= 191 and act92['e19w420DomainSum'] >= 372 and act92['e19w420Png'] is True and act92['e19w420Top'] >= 8 and act92['e19w420Bottom'] <= 712, f"Wave CDXX Epoch19Wave420Hall failed: {act92}"

        # Waves CDXXI + CDXXII + CDXXIII + CDXXIV (424!) (ACT XCIII — 🔥 395/400 WAVES [ONLY 5 LEFT!] · 376/380 SYSTEMS [ONLY 4 LEFT!] · 194 MODES · 93 ACTS!)
        act93_fx = p.evaluate("""() => {
            TitleContentAuraCinema.apply();
            TitleContentAuraCinema.pulseTitleContent();
            MapRouteSvgCinema.apply();
            MapRouteSvgCinema.pulseMapSvg();
            CombatActionRailCinema.apply();
            CombatActionRailCinema.pulseActionRail();
            return {
                tcacEnhanced: document.documentElement.classList.contains('tcac-enhanced'),
                tcacPulses: TitleContentAuraCinema.stats.pulses,
                mrscEnhanced: document.documentElement.classList.contains('mrsc-enhanced'),
                mrscPulses: MapRouteSvgCinema.stats.pulses,
                carcEnhanced: document.documentElement.classList.contains('carc-enhanced'),
                carcPulses: CombatActionRailCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act93_hub = p.evaluate("""() => {
            Epoch19Countdown395.openModal();
            const pngUrl = Epoch19Countdown395.exportPlaque(false);
            const sum = Epoch19Countdown395.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e19c395Wave: sum.waveNumber,
                e19c395Acts: sum.acts,
                e19c395Waves: sum.gigaWaves,
                e19c395Tools: sum.tools,
                e19c395Rem: sum.remainingTools,
                e19c395Prog: sum.domains.progression,
                e19c395Modes: sum.domains.modes,
                e19c395DomainSum: sum.domainSum,
                e19c395PngUrl: pngUrl,
                e19c395Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e19c395Top: Math.round(r.top),
                e19c395Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave424-e19c395.png')
        if act93_hub.get('e19c395Png'):
            import base64
            b64 = act93_hub['e19c395PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave424-certificate.png').write_bytes(base64.b64decode(b64))
        act93_hub.pop('e19c395PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act93 = { **act93_fx, **act93_hub }
        print("WAVES CDXXI-CDXXIV (424!) ACT XCIII — 🔥 395/400 WAVES (ONLY 5 LEFT!), 376/380 SYSTEMS (ONLY 4 LEFT!), 194 MODES & 93 ACTS:", act93)
        assert act93['tcacEnhanced'] is True and act93['tcacPulses'] >= 1 and act93['mrscEnhanced'] is True and act93['mrscPulses'] >= 1 and act93['carcEnhanced'] is True and act93['carcPulses'] >= 1, f"Wave CDXXI-CDXXIII Act XCIII engines failed: {act93}"
        assert act93['e19c395Wave'] == 424 and act93['e19c395Acts'] == 93 and act93['e19c395Waves'] == 395 and act93['e19c395Tools'] >= 376 and act93['e19c395Rem'] <= 4 and act93['e19c395Prog'] >= 97 and act93['e19c395Modes'] >= 194 and act93['e19c395DomainSum'] >= 376 and act93['e19c395Png'] is True and act93['e19c395Top'] >= 8 and act93['e19c395Bottom'] <= 712, f"Wave CDXXIV Epoch19Countdown395 failed: {act93}"

        # Waves CDXXV + CDXXVI + CDXXVII + CDXXVIII (428!) (ACT XCIV — 👑 380/380 SYSTEMS CROWN [100%!] · 399/400 WAVES [ONLY 1 LEFT!] · 197 MODES · 94 ACTS!)
        act94_fx = p.evaluate("""() => {
            CorridorParallaxCinema.apply();
            CorridorParallaxCinema.pulseParallax();
            HouseFloorAuraCinema.apply();
            HouseFloorAuraCinema.pulseHouseAura();
            CombatStageParallaxCinema.apply();
            CombatStageParallaxCinema.pulseStageDepth();
            return {
                cpxcEnhanced: document.documentElement.classList.contains('cpxc-enhanced'),
                cpxcPulses: CorridorParallaxCinema.stats.pulses,
                hfacEnhanced: document.documentElement.classList.contains('hfac-enhanced'),
                hfacPulses: HouseFloorAuraCinema.stats.pulses,
                cspcEnhanced: document.documentElement.classList.contains('cspc-enhanced'),
                cspcPulses: CombatStageParallaxCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act94_hub = p.evaluate("""() => {
            Vanguard380Hub.openModal();
            const pngUrl = Vanguard380Hub.exportPlaque(false);
            const sum = Vanguard380Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v380Wave: sum.waveNumber,
                v380Acts: sum.acts,
                v380Waves: sum.gigaWaves,
                v380Tools: sum.tools,
                v380Prog: sum.domains.progression,
                v380Modes: sum.domains.modes,
                v380DomainSum: sum.domainSum,
                v380PngUrl: pngUrl,
                v380Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v380Top: Math.round(r.top),
                v380Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave428-v380.png')
        if act94_hub.get('v380Png'):
            import base64
            b64 = act94_hub['v380PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave428-certificate.png').write_bytes(base64.b64decode(b64))
        act94_hub.pop('v380PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act94 = { **act94_fx, **act94_hub }
        print("WAVES CDXXV-CDXXVIII (428!) ACT XCIV — 👑 380/380 SYSTEMS CROWN (100%!), 399/400 WAVES (ONLY 1 LEFT!), 197 MODES & 94 ACTS:", act94)
        assert act94['cpxcEnhanced'] is True and act94['cpxcPulses'] >= 1 and act94['hfacEnhanced'] is True and act94['hfacPulses'] >= 1 and act94['cspcEnhanced'] is True and act94['cspcPulses'] >= 1, f"Wave CDXXV-CDXXVII Act XCIV engines failed: {act94}"
        assert act94['v380Wave'] == 428 and act94['v380Acts'] == 94 and act94['v380Waves'] == 399 and act94['v380Tools'] >= 380 and act94['v380Prog'] >= 98 and act94['v380Modes'] >= 197 and act94['v380DomainSum'] >= 380 and act94['v380Png'] is True and act94['v380Top'] >= 8 and act94['v380Bottom'] <= 712, f"Wave CDXXVIII Vanguard380Hub failed: {act94}"

        # Waves CDXXIX + CDXXX + CDXXXI + CDXXXII (432!) (ACT XCV — 💎 95-ACT JUBILEE & 19/19 EPOCHS [I-XIX ✓] · 403 GIGA-WAVES [400+!] · 200 MODES · 384 SYSTEMS!)
        act95_fx = p.evaluate("""() => {
            CombatQuadCentennialCinema.apply();
            CombatQuadCentennialCinema.pulseQuadCentennial();
            BreachLineupCinema.apply();
            BreachLineupCinema.pulseBreachLineup();
            HouseDeckPreviewCinema.apply();
            HouseDeckPreviewCinema.pulseDeckPreview();
            return {
                cqccEnhanced: document.documentElement.classList.contains('cqcc-enhanced'),
                cqccPulses: CombatQuadCentennialCinema.stats.pulses,
                blucEnhanced: document.documentElement.classList.contains('bluc-enhanced'),
                blucPulses: BreachLineupCinema.stats.pulses,
                hdpcEnhanced: document.documentElement.classList.contains('hdpc-enhanced'),
                hdpcPulses: HouseDeckPreviewCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act95_hub = p.evaluate("""() => {
            Epoch19Finale95.openModal();
            const pngUrl = Epoch19Finale95.exportPlaque(false);
            const sum = Epoch19Finale95.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e19f95Wave: sum.waveNumber,
                e19f95Acts: sum.acts,
                e19f95Epochs: sum.epochsSealed,
                e19f95Waves: sum.gigaWaves,
                e19f95Tools: sum.tools,
                e19f95Prog: sum.domains.progression,
                e19f95Modes: sum.domains.modes,
                e19f95DomainSum: sum.domainSum,
                e19f95PngUrl: pngUrl,
                e19f95Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e19f95Top: Math.round(r.top),
                e19f95Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave432-e19f95.png')
        if act95_hub.get('e19f95Png'):
            import base64
            b64 = act95_hub['e19f95PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave432-certificate.png').write_bytes(base64.b64decode(b64))
        act95_hub.pop('e19f95PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act95 = { **act95_fx, **act95_hub }
        print("WAVES CDXXIX-CDXXXII (432!) ACT XCV — 💎 95-ACT JUBILEE, 19/19 EPOCHS (I-XIX), 400+ GIGA-WAVES (403!), 200 MODES & 384 SYSTEMS:", act95)
        assert act95['cqccEnhanced'] is True and act95['cqccPulses'] >= 1 and act95['blucEnhanced'] is True and act95['blucPulses'] >= 1 and act95['hdpcEnhanced'] is True and act95['hdpcPulses'] >= 1, f"Wave CDXXIX-CDXXXI Act XCV engines failed: {act95}"
        assert act95['e19f95Wave'] == 432 and act95['e19f95Acts'] == 95 and act95['e19f95Epochs'] == 19 and act95['e19f95Waves'] == 403 and act95['e19f95Tools'] >= 384 and act95['e19f95Prog'] >= 99 and act95['e19f95Modes'] >= 200 and act95['e19f95DomainSum'] >= 384 and act95['e19f95Png'] is True and act95['e19f95Top'] >= 8 and act95['e19f95Bottom'] <= 712, f"Wave CDXXXII Epoch19Finale95 failed: {act95}"

        # Waves CDXXXIII + CDXXXIV + CDXXXV + CDXXXVI (436!) (ACT XCVI — 🚀 EPOCH XX LAUNCH · 100 PROG CROWNED! · 388/400 SYSTEMS [97.0%!] · 407 WAVES · 96 ACTS [4 TO ACT C!] · 203 MODES!)
        act96_fx = p.evaluate("""() => {
            TitleSublineCinema.apply();
            TitleSublineCinema.pulseTitleSubline();
            CorridorThroneGlowCinema.apply();
            CorridorThroneGlowCinema.pulseThroneGlow();
            CombatBristolSegCinema.apply();
            CombatBristolSegCinema.pulseBristolSegs();
            return {
                tslcEnhanced: document.documentElement.classList.contains('tslc-enhanced'),
                tslcPulses: TitleSublineCinema.stats.pulses,
                ctgcEnhanced: document.documentElement.classList.contains('ctgc-enhanced'),
                ctgcPulses: CorridorThroneGlowCinema.stats.pulses,
                cbscEnhanced: document.documentElement.classList.contains('cbsc-enhanced'),
                cbscPulses: CombatBristolSegCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act96_hub = p.evaluate("""() => {
            Epoch20Vanguard.openModal();
            const pngUrl = Epoch20Vanguard.exportPlaque(false);
            const sum = Epoch20Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e20vWave: sum.waveNumber,
                e20vActs: sum.acts,
                e20vWaves: sum.gigaWaves,
                e20vTools: sum.tools,
                e20vRem: sum.remainingTools,
                e20vProg: sum.domains.progression,
                e20vModes: sum.domains.modes,
                e20vDomainSum: sum.domainSum,
                e20vPngUrl: pngUrl,
                e20vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e20vTop: Math.round(r.top),
                e20vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave436-e20v.png')
        if act96_hub.get('e20vPng'):
            import base64
            b64 = act96_hub['e20vPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave436-certificate.png').write_bytes(base64.b64decode(b64))
        act96_hub.pop('e20vPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act96 = { **act96_fx, **act96_hub }
        print("WAVES CDXXXIII-CDXXXVI (436!) ACT XCVI — 🚀 EPOCH XX LAUNCH, 100 PROG CROWNED, 388/400 SYSTEMS, 407 WAVES & 96 ACTS:", act96)
        assert act96['tslcEnhanced'] is True and act96['tslcPulses'] >= 1 and act96['ctgcEnhanced'] is True and act96['ctgcPulses'] >= 1 and act96['cbscEnhanced'] is True and act96['cbscPulses'] >= 1, f"Wave CDXXXIII-CDXXXV Act XCVI engines failed: {act96}"
        assert act96['e20vWave'] == 436 and act96['e20vActs'] == 96 and act96['e20vWaves'] == 407 and act96['e20vTools'] >= 388 and act96['e20vRem'] <= 12 and act96['e20vProg'] >= 100 and act96['e20vModes'] >= 203 and act96['e20vDomainSum'] >= 388 and act96['e20vPng'] is True and act96['e20vTop'] >= 8 and act96['e20vBottom'] <= 712, f"Wave CDXXXVI Epoch20Vanguard failed: {act96}"

        # Waves CDXXXVII + CDXXXVIII + CDXXXIX + CDXL (440!) (ACT XCVII — 🌟 WAVE 440 · 392/400 SYSTEMS [98.0%!] · 411 WAVES · 97 ACTS [3 TO ACT C!] · 206 MODES · 200/200 QA!)
        act97_fx = p.evaluate("""() => {
            HouseExteriorCinema.apply();
            HouseExteriorCinema.pulseHouseExterior();
            BreachArchetypeCinema.apply();
            BreachArchetypeCinema.pulseBreachArchetype();
            CombatPileChipsCinema.apply();
            CombatPileChipsCinema.pulsePileChips();
            return {
                hexcEnhanced: document.documentElement.classList.contains('hexc-enhanced'),
                hexcPulses: HouseExteriorCinema.stats.pulses,
                barcEnhanced: document.documentElement.classList.contains('barc-enhanced'),
                barcPulses: BreachArchetypeCinema.stats.pulses,
                cpccEnhanced: document.documentElement.classList.contains('cpcc-enhanced'),
                cpccPulses: CombatPileChipsCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act97_hub = p.evaluate("""() => {
            Epoch20Wave440Hall.openModal();
            const pngUrl = Epoch20Wave440Hall.exportPlaque(false);
            const sum = Epoch20Wave440Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e20wWave: sum.waveNumber,
                e20wActs: sum.acts,
                e20wWaves: sum.gigaWaves,
                e20wTools: sum.tools,
                e20wRem: sum.remainingTools,
                e20wProg: sum.domains.progression,
                e20wModes: sum.domains.modes,
                e20wDomainSum: sum.domainSum,
                e20wQa: sum.qaPasses,
                e20wPngUrl: pngUrl,
                e20wPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e20wTop: Math.round(r.top),
                e20wBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave440-e20w440.png')
        if act97_hub.get('e20wPng'):
            import base64
            b64 = act97_hub['e20wPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave440-certificate.png').write_bytes(base64.b64decode(b64))
        act97_hub.pop('e20wPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act97 = { **act97_fx, **act97_hub }
        print("WAVES CDXXXVII-CDXL (440!) ACT XCVII — 🌟 WAVE 440, 392/400 SYSTEMS (98.0%!), 411 WAVES, 97 ACTS & 200/200 QA:", act97)
        assert act97['hexcEnhanced'] is True and act97['hexcPulses'] >= 1 and act97['barcEnhanced'] is True and act97['barcPulses'] >= 1 and act97['cpccEnhanced'] is True and act97['cpccPulses'] >= 1, f"Wave CDXXXVII-CDXXXIX Act XCVII engines failed: {act97}"
        assert act97['e20wWave'] == 440 and act97['e20wActs'] == 97 and act97['e20wWaves'] == 411 and act97['e20wTools'] >= 392 and act97['e20wRem'] <= 8 and act97['e20wProg'] >= 101 and act97['e20wModes'] >= 206 and act97['e20wDomainSum'] >= 392 and act97['e20wQa'] == 200 and act97['e20wPng'] is True and act97['e20wTop'] >= 8 and act97['e20wBottom'] <= 712, f"Wave CDXL Epoch20Wave440Hall failed: {act97}"

        # Waves CDXLI + CDXLII + CDXLIII + CDXLIV (444!) (ACT XCVIII — 🔥 396/400 SYSTEMS [99.0%!] · 415 WAVES · 98 ACTS [2 TO ACT C!] · 209 MODES · 205/205 QA!)
        act98_fx = p.evaluate("""() => {
            MapBestiaryBtnsCinema.apply();
            MapBestiaryBtnsCinema.pulseMapBestiary();
            CorridorBgLayersCinema.apply();
            CorridorBgLayersCinema.pulseCorridorLayers();
            CombatEndBtnCinema.apply();
            CombatEndBtnCinema.pulseEndBtn();
            return {
                mbbcEnhanced: document.documentElement.classList.contains('mbbc-enhanced'),
                mbbcPulses: MapBestiaryBtnsCinema.stats.pulses,
                cblcEnhanced: document.documentElement.classList.contains('cblc-enhanced'),
                cblcPulses: CorridorBgLayersCinema.stats.pulses,
                cebcEnhanced: document.documentElement.classList.contains('cebc-enhanced'),
                cebcPulses: CombatEndBtnCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act98_hub = p.evaluate("""() => {
            Epoch20Countdown396.openModal();
            const pngUrl = Epoch20Countdown396.exportPlaque(false);
            const sum = Epoch20Countdown396.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e20cWave: sum.waveNumber,
                e20cActs: sum.acts,
                e20cWaves: sum.gigaWaves,
                e20cTools: sum.tools,
                e20cRem: sum.remainingTools,
                e20cProg: sum.domains.progression,
                e20cModes: sum.domains.modes,
                e20cDomainSum: sum.domainSum,
                e20cQa: sum.qaPasses,
                e20cPngUrl: pngUrl,
                e20cPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e20cTop: Math.round(r.top),
                e20cBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave444-e20c396.png')
        if act98_hub.get('e20cPng'):
            import base64
            b64 = act98_hub['e20cPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave444-certificate.png').write_bytes(base64.b64decode(b64))
        act98_hub.pop('e20cPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act98 = { **act98_fx, **act98_hub }
        print("WAVES CDXLI-CDXLIV (444!) ACT XCVIII — 🔥 396/400 SYSTEMS (99.0%!), 415 WAVES, 98 ACTS & 205/205 QA:", act98)
        assert act98['mbbcEnhanced'] is True and act98['mbbcPulses'] >= 1 and act98['cblcEnhanced'] is True and act98['cblcPulses'] >= 1 and act98['cebcEnhanced'] is True and act98['cebcPulses'] >= 1, f"Wave CDXLI-CDXLIII Act XCVIII engines failed: {act98}"
        assert act98['e20cWave'] == 444 and act98['e20cActs'] == 98 and act98['e20cWaves'] == 415 and act98['e20cTools'] >= 396 and act98['e20cRem'] <= 4 and act98['e20cProg'] >= 102 and act98['e20cModes'] >= 209 and act98['e20cDomainSum'] >= 396 and act98['e20cQa'] == 205 and act98['e20cPng'] is True and act98['e20cTop'] >= 8 and act98['e20cBottom'] <= 712, f"Wave CDXLIV Epoch20Countdown396 failed: {act98}"

        # Waves CDXLV + CDXLVI + CDXLVII + CDXLVIII (448!) (ACT XCIX — 👑 400/400 SYSTEMS CROWN [100%!] · 419 WAVES [1 TO 420!] · 99 ACTS [1 TO ACT C!] · 212 MODES · 210/210 QA!)
        act99_fx = p.evaluate("""() => {
            FameMuseumBountyCinema.apply();
            FameMuseumBountyCinema.pulseFameMuseum();
            ResultChronicleStopsCinema.apply();
            ResultChronicleStopsCinema.pulseChronicleStops();
            CombatMidRailCinema.apply();
            CombatMidRailCinema.pulseMidRail();
            return {
                fmbcEnhanced: document.documentElement.classList.contains('fmbc-enhanced'),
                fmbcPulses: FameMuseumBountyCinema.stats.pulses,
                rcscEnhanced: document.documentElement.classList.contains('rcsc-enhanced'),
                rcscPulses: ResultChronicleStopsCinema.stats.pulses,
                cmrcEnhanced: document.documentElement.classList.contains('cmrc-enhanced'),
                cmrcPulses: CombatMidRailCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act99_hub = p.evaluate("""() => {
            Vanguard400Hub.openModal();
            const pngUrl = Vanguard400Hub.exportPlaque(false);
            const sum = Vanguard400Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v400Wave: sum.waveNumber,
                v400Acts: sum.acts,
                v400Waves: sum.gigaWaves,
                v400Tools: sum.tools,
                v400Rem: sum.remainingTools,
                v400Prog: sum.domains.progression,
                v400Modes: sum.domains.modes,
                v400DomainSum: sum.domainSum,
                v400Qa: sum.qaPasses,
                v400PngUrl: pngUrl,
                v400Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v400Top: Math.round(r.top),
                v400Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave448-v400.png')
        if act99_hub.get('v400Png'):
            import base64
            b64 = act99_hub['v400PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave448-certificate.png').write_bytes(base64.b64decode(b64))
        act99_hub.pop('v400PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act99 = { **act99_fx, **act99_hub }
        print("WAVES CDXLV-CDXLVIII (448!) ACT XCIX — 👑 400/400 SYSTEMS CROWN (100%!), 419 WAVES, 99 ACTS & 210/210 QA:", act99)
        assert act99['fmbcEnhanced'] is True and act99['fmbcPulses'] >= 1 and act99['rcscEnhanced'] is True and act99['rcscPulses'] >= 1 and act99['cmrcEnhanced'] is True and act99['cmrcPulses'] >= 1, f"Wave CDXLV-CDXLVII Act XCIX engines failed: {act99}"
        assert act99['v400Wave'] == 448 and act99['v400Acts'] == 99 and act99['v400Waves'] == 419 and act99['v400Tools'] >= 400 and act99['v400Rem'] == 0 and act99['v400Prog'] >= 103 and act99['v400Modes'] >= 212 and act99['v400DomainSum'] >= 400 and act99['v400Qa'] == 210 and act99['v400Png'] is True and act99['v400Top'] >= 8 and act99['v400Bottom'] <= 712, f"Wave CDXLVIII Vanguard400Hub failed: {act99}"

        # Waves CDXLIX + CDL + CDLI + CDLII (452!) (ACT C — 💎 100-ACT GRAND CENTENNIAL FINALE · 20/20 EPOCHS [I-XX ✓] · 423 WAVES [420+!] · 404 SYSTEMS [215 MODES!] · 215/215 QA!)
        act100_fx = p.evaluate("""() => {
            CombatCentennialSealCinema.apply();
            CombatCentennialSealCinema.pulseCentennialSeal();
            HouseRitualCopyCinema.apply();
            HouseRitualCopyCinema.pulseRitualCopy();
            BreachChoicePanelCinema.apply();
            BreachChoicePanelCinema.pulseBreachChoice();
            return {
                ccscEnhanced: document.documentElement.classList.contains('ccsc-enhanced'),
                ccscPulses: CombatCentennialSealCinema.stats.pulses,
                hrccEnhanced: document.documentElement.classList.contains('hrcc-enhanced'),
                hrccPulses: HouseRitualCopyCinema.stats.pulses,
                bcpcEnhanced: document.documentElement.classList.contains('bcpc-enhanced'),
                bcpcPulses: BreachChoicePanelCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act100_hub = p.evaluate("""() => {
            Epoch20Finale100.openModal();
            const pngUrl = Epoch20Finale100.exportPlaque(false);
            const sum = Epoch20Finale100.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            const eps = [...pop.querySelectorAll('.e20f100-epochs .ep')].map(el => Math.round(el.getBoundingClientRect().top));
            const epRowSpread = eps.length ? (Math.max(...eps) - Math.min(...eps)) : 999;
            return {
                e20f100Wave: sum.waveNumber,
                e20f100Acts: sum.acts,
                e20f100Epochs: sum.epochsSealed,
                e20f100Waves: sum.gigaWaves,
                e20f100Tools: sum.tools,
                e20f100Prog: sum.domains.progression,
                e20f100Modes: sum.domains.modes,
                e20f100DomainSum: sum.domainSum,
                e20f100Qa: sum.qaPasses,
                epCount: eps.length,
                epRowSpread,
                e20f100PngUrl: pngUrl,
                e20f100Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e20f100Top: Math.round(r.top),
                e20f100Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave452-e20f100.png')
        if act100_hub.get('e20f100Png'):
            import base64
            b64 = act100_hub['e20f100PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave452-certificate.png').write_bytes(base64.b64decode(b64))
        act100_hub.pop('e20f100PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act100 = { **act100_fx, **act100_hub }
        print("WAVES CDXLIX-CDLII (452!) ACT C — 💎 100-ACT GRAND CENTENNIAL, 20/20 EPOCHS (I-XX), 423 WAVES, 404 SYSTEMS & 215/215 QA:", act100)
        assert act100['ccscEnhanced'] is True and act100['ccscPulses'] >= 1 and act100['hrccEnhanced'] is True and act100['hrccPulses'] >= 1 and act100['bcpcEnhanced'] is True and act100['bcpcPulses'] >= 1, f"Wave CDXLIX-CDLI Act C engines failed: {act100}"
        assert act100['e20f100Wave'] == 452 and act100['e20f100Acts'] == 100 and act100['e20f100Epochs'] == 20 and act100['e20f100Waves'] == 423 and act100['e20f100Tools'] >= 404 and act100['e20f100Prog'] >= 104 and act100['e20f100Modes'] >= 215 and act100['e20f100DomainSum'] >= 404 and act100['e20f100Qa'] == 215 and act100['epCount'] == 20 and act100['epRowSpread'] <= 6 and act100['e20f100Png'] is True and act100['e20f100Top'] >= 8 and act100['e20f100Bottom'] <= 712, f"Wave CDLII Epoch20Finale100 failed: {act100}"

        # Waves CDLIII + CDLIV + CDLV + CDLVI (456!) (SEASON III · ACT CI [101!] — 🚀 EPOCH XXI LAUNCH · 105 PROG · 408/420 SYSTEMS [97.1%!] · 427 WAVES · 218 MODES · 220/220 QA!)
        act101_fx = p.evaluate("""() => {
            TitleThroneBtnCinema.apply();
            TitleThroneBtnCinema.pulseTitleThrone();
            HouseHudActsCinema.apply();
            HouseHudActsCinema.pulseHouseHud();
            CombatDuelBtnCinema.apply();
            CombatDuelBtnCinema.pulseDuelBtn();
            return {
                ttbcEnhanced: document.documentElement.classList.contains('ttbc-enhanced'),
                ttbcPulses: TitleThroneBtnCinema.stats.pulses,
                hhacEnhanced: document.documentElement.classList.contains('hhac-enhanced'),
                hhacPulses: HouseHudActsCinema.stats.pulses,
                cdbcEnhanced: document.documentElement.classList.contains('cdbc-enhanced'),
                cdbcPulses: CombatDuelBtnCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act101_hub = p.evaluate("""() => {
            Epoch21Season3Vanguard.openModal();
            const pngUrl = Epoch21Season3Vanguard.exportPlaque(false);
            const sum = Epoch21Season3Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e21vWave: sum.waveNumber,
                e21vActs: sum.acts,
                e21vSeason: sum.season,
                e21vWaves: sum.gigaWaves,
                e21vTools: sum.tools,
                e21vRem: sum.remainingTools,
                e21vProg: sum.domains.progression,
                e21vModes: sum.domains.modes,
                e21vDomainSum: sum.domainSum,
                e21vQa: sum.qaPasses,
                e21vPngUrl: pngUrl,
                e21vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e21vTop: Math.round(r.top),
                e21vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave456-e21v.png')
        if act101_hub.get('e21vPng'):
            import base64
            b64 = act101_hub['e21vPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave456-certificate.png').write_bytes(base64.b64decode(b64))
        act101_hub.pop('e21vPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act101 = { **act101_fx, **act101_hub }
        print("WAVES CDLIII-CDLVI (456!) SEASON III ACT CI — 🚀 EPOCH XXI LAUNCH, 105 PROG, 408/420 SYSTEMS, 427 WAVES & 220/220 QA:", act101)
        assert act101['ttbcEnhanced'] is True and act101['ttbcPulses'] >= 1 and act101['hhacEnhanced'] is True and act101['hhacPulses'] >= 1 and act101['cdbcEnhanced'] is True and act101['cdbcPulses'] >= 1, f"Wave CDLIII-CDLV Act CI engines failed: {act101}"
        assert act101['e21vWave'] == 456 and act101['e21vActs'] == 101 and act101['e21vSeason'] == 3 and act101['e21vWaves'] == 427 and act101['e21vTools'] >= 408 and act101['e21vRem'] <= 12 and act101['e21vProg'] >= 105 and act101['e21vModes'] >= 218 and act101['e21vDomainSum'] >= 408 and act101['e21vQa'] == 220 and act101['e21vPng'] is True and act101['e21vTop'] >= 8 and act101['e21vBottom'] <= 712, f"Wave CDLVI Epoch21Season3Vanguard failed: {act101}"

        # Waves CDLVII + CDLVIII + CDLIX + CDLX (460!) (SEASON III · ACT CII [102!] — 🌟 WAVE 460 · 430+ GIGA-WAVES [431!] · 220+ MODES [221!] · 412/420 SYSTEMS [98.1%!] · 225/225 QA!)
        act102_fx = p.evaluate("""() => {
            CorridorHdrTitleCinema.apply();
            CorridorHdrTitleCinema.pulseCorridorTitle();
            BreachHeroPanelCinema.apply();
            BreachHeroPanelCinema.pulseBreachHero();
            CombatChipBlkCinema.apply();
            CombatChipBlkCinema.pulseChipBlk();
            return {
                chtcEnhanced: document.documentElement.classList.contains('chtc-enhanced'),
                chtcPulses: CorridorHdrTitleCinema.stats.pulses,
                bhpcEnhanced: document.documentElement.classList.contains('bhpc-enhanced'),
                bhpcPulses: BreachHeroPanelCinema.stats.pulses,
                ccbcEnhanced: document.documentElement.classList.contains('ccbc-enhanced'),
                ccbcPulses: CombatChipBlkCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act102_hub = p.evaluate("""() => {
            Epoch21Wave460Hall.openModal();
            const pngUrl = Epoch21Wave460Hall.exportPlaque(false);
            const sum = Epoch21Wave460Hall.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e21wWave: sum.waveNumber,
                e21wActs: sum.acts,
                e21wSeason: sum.season,
                e21wWaves: sum.gigaWaves,
                e21wTools: sum.tools,
                e21wRem: sum.remainingTools,
                e21wProg: sum.domains.progression,
                e21wModes: sum.domains.modes,
                e21wDomainSum: sum.domainSum,
                e21wQa: sum.qaPasses,
                e21wPngUrl: pngUrl,
                e21wPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e21wTop: Math.round(r.top),
                e21wBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave460-e21w460.png')
        if act102_hub.get('e21wPng'):
            import base64
            b64 = act102_hub['e21wPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave460-certificate.png').write_bytes(base64.b64decode(b64))
        act102_hub.pop('e21wPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act102 = { **act102_fx, **act102_hub }
        print("WAVES CDLVII-CDLX (460!) SEASON III ACT CII — 🌟 WAVE 460, 412/420 SYSTEMS, 431 WAVES, 221 MODES & 225/225 QA:", act102)
        assert act102['chtcEnhanced'] is True and act102['chtcPulses'] >= 1 and act102['bhpcEnhanced'] is True and act102['bhpcPulses'] >= 1 and act102['ccbcEnhanced'] is True and act102['ccbcPulses'] >= 1, f"Wave CDLVII-CDLIX Act CII engines failed: {act102}"
        assert act102['e21wWave'] == 460 and act102['e21wActs'] == 102 and act102['e21wSeason'] == 3 and act102['e21wWaves'] == 431 and act102['e21wTools'] >= 412 and act102['e21wRem'] <= 8 and act102['e21wProg'] >= 106 and act102['e21wModes'] >= 221 and act102['e21wDomainSum'] >= 412 and act102['e21wQa'] == 225 and act102['e21wPng'] is True and act102['e21wTop'] >= 8 and act102['e21wBottom'] <= 712, f"Wave CDLX Epoch21Wave460Hall failed: {act102}"

        # Waves CDLXI + CDLXII + CDLXIII + CDLXIV (464!) (SEASON III · ACT CIII [103!] — 🔥 416/420 SYSTEMS [99.0%!] · 435 WAVES · 224 MODES · 230/230 QA!)
        act103_fx = p.evaluate("""() => {
            FameSquadPlateCinema.apply();
            FameSquadPlateCinema.pulseFameSquad();
            ResultStatsEyeCinema.apply();
            ResultStatsEyeCinema.pulseResultStats();
            CombatAscCueCinema.apply();
            CombatAscCueCinema.pulseAscCue();
            return {
                fspcEnhanced: document.documentElement.classList.contains('fspc-enhanced'),
                fspcPulses: FameSquadPlateCinema.stats.pulses,
                rsecEnhanced: document.documentElement.classList.contains('rsec-enhanced'),
                rsecPulses: ResultStatsEyeCinema.stats.pulses,
                caccEnhanced: document.documentElement.classList.contains('cacc-enhanced'),
                caccPulses: CombatAscCueCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act103_hub = p.evaluate("""() => {
            Epoch21Countdown416.openModal();
            const pngUrl = Epoch21Countdown416.exportPlaque(false);
            const sum = Epoch21Countdown416.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                e21cWave: sum.waveNumber,
                e21cActs: sum.acts,
                e21cSeason: sum.season,
                e21cWaves: sum.gigaWaves,
                e21cTools: sum.tools,
                e21cRem: sum.remainingTools,
                e21cProg: sum.domains.progression,
                e21cModes: sum.domains.modes,
                e21cDomainSum: sum.domainSum,
                e21cQa: sum.qaPasses,
                e21cPngUrl: pngUrl,
                e21cPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e21cTop: Math.round(r.top),
                e21cBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave464-e21c416.png')
        if act103_hub.get('e21cPng'):
            import base64
            b64 = act103_hub['e21cPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave464-certificate.png').write_bytes(base64.b64decode(b64))
        act103_hub.pop('e21cPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act103 = { **act103_fx, **act103_hub }
        print("WAVES CDLXI-CDLXIV (464!) SEASON III ACT CIII — 🔥 416/420 SYSTEMS (99.0%!), 435 WAVES, 224 MODES & 230/230 QA:", act103)
        assert act103['fspcEnhanced'] is True and act103['fspcPulses'] >= 1 and act103['rsecEnhanced'] is True and act103['rsecPulses'] >= 1 and act103['caccEnhanced'] is True and act103['caccPulses'] >= 1, f"Wave CDLXI-CDLXIII Act CIII engines failed: {act103}"
        assert act103['e21cWave'] == 464 and act103['e21cActs'] == 103 and act103['e21cSeason'] == 3 and act103['e21cWaves'] == 435 and act103['e21cTools'] >= 416 and act103['e21cRem'] <= 4 and act103['e21cProg'] >= 107 and act103['e21cModes'] >= 224 and act103['e21cDomainSum'] >= 416 and act103['e21cQa'] == 230 and act103['e21cPng'] is True and act103['e21cTop'] >= 8 and act103['e21cBottom'] <= 712, f"Wave CDLXIV Epoch21Countdown416 failed: {act103}"

        # Waves CDLXV + CDLXVI + CDLXVII + CDLXVIII (468!) (SEASON III · ACT CIV [104!] — 👑 420/420 SYSTEMS CROWN [100%!] · 439 WAVES [1 TO 440!] · 227 MODES · 235/235 QA!)
        act104_fx = p.evaluate("""() => {
            HouseStatLabelsCinema.apply();
            HouseStatLabelsCinema.pulseHouseLabels();
            MapFooterHintCinema.apply();
            MapFooterHintCinema.pulseMapHint();
            CombatPrValCinema.apply();
            CombatPrValCinema.pulsePrVal();
            return {
                hslcEnhanced: document.documentElement.classList.contains('hslc-enhanced'),
                hslcPulses: HouseStatLabelsCinema.stats.pulses,
                mfhcEnhanced: document.documentElement.classList.contains('mfhc-enhanced'),
                mfhcPulses: MapFooterHintCinema.stats.pulses,
                cpvcEnhanced: document.documentElement.classList.contains('cpvc-enhanced'),
                cpvcPulses: CombatPrValCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act104_hub = p.evaluate("""() => {
            Vanguard420Hub.openModal();
            const pngUrl = Vanguard420Hub.exportPlaque(false);
            const sum = Vanguard420Hub.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            return {
                v420Wave: sum.waveNumber,
                v420Acts: sum.acts,
                v420Season: sum.season,
                v420Waves: sum.gigaWaves,
                v420Tools: sum.tools,
                v420Rem: sum.remainingTools,
                v420Prog: sum.domains.progression,
                v420Modes: sum.domains.modes,
                v420DomainSum: sum.domainSum,
                v420Qa: sum.qaPasses,
                v420PngUrl: pngUrl,
                v420Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                v420Top: Math.round(r.top),
                v420Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave468-v420.png')
        if act104_hub.get('v420Png'):
            import base64
            b64 = act104_hub['v420PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave468-certificate.png').write_bytes(base64.b64decode(b64))
        act104_hub.pop('v420PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act104 = { **act104_fx, **act104_hub }
        print("WAVES CDLXV-CDLXVIII (468!) SEASON III ACT CIV — 👑 420/420 SYSTEMS CROWN (100%!), 439 WAVES, 227 MODES & 235/235 QA:", act104)
        assert act104['hslcEnhanced'] is True and act104['hslcPulses'] >= 1 and act104['mfhcEnhanced'] is True and act104['mfhcPulses'] >= 1 and act104['cpvcEnhanced'] is True and act104['cpvcPulses'] >= 1, f"Wave CDLXV-CDLXVII Act CIV engines failed: {act104}"
        assert act104['v420Wave'] == 468 and act104['v420Acts'] == 104 and act104['v420Season'] == 3 and act104['v420Waves'] == 439 and act104['v420Tools'] >= 420 and act104['v420Rem'] == 0 and act104['v420Prog'] >= 108 and act104['v420Modes'] >= 227 and act104['v420DomainSum'] >= 420 and act104['v420Qa'] == 235 and act104['v420Png'] is True and act104['v420Top'] >= 8 and act104['v420Bottom'] <= 712, f"Wave CDLXVIII Vanguard420Hub failed: {act104}"

        # Waves CDLXIX + CDLXX + CDLXXI + CDLXXII (472!) (SEASON III · ACT CV [105!] — 💎 105-ACT JUBILEE · 21/21 EPOCHS [I-XXI ✓] · 443 WAVES [440+!] · 424 SYSTEMS [230 MODES!] · 240/240 QA!)
        act105_fx = p.evaluate("""() => {
            CombatStageBeamCinema.apply();
            CombatStageBeamCinema.pulseStageBeam();
            CorridorThroneArchCinema.apply();
            CorridorThroneArchCinema.pulseCorridorArch();
            HouseFloorBadgeCinema.apply();
            HouseFloorBadgeCinema.pulseFloorBadge();
            return {
                csbcEnhanced: document.documentElement.classList.contains('csbc-enhanced'),
                csbcPulses: CombatStageBeamCinema.stats.pulses,
                ctacEnhanced: document.documentElement.classList.contains('ctac-enhanced'),
                ctacPulses: CorridorThroneArchCinema.stats.pulses,
                hfbcEnhanced: document.documentElement.classList.contains('hfbc-enhanced'),
                hfbcPulses: HouseFloorBadgeCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act105_hub = p.evaluate("""() => {
            Epoch21Finale105.openModal();
            const pngUrl = Epoch21Finale105.exportPlaque(false);
            const sum = Epoch21Finale105.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            const eps = [...pop.querySelectorAll('.e21f105-epochs .ep')].map(el => Math.round(el.getBoundingClientRect().top));
            const epRowSpread = eps.length ? (Math.max(...eps) - Math.min(...eps)) : 999;
            return {
                e21f105Wave: sum.waveNumber,
                e21f105Acts: sum.acts,
                e21f105Season: sum.season,
                e21f105Epochs: sum.epochsSealed,
                e21f105Waves: sum.gigaWaves,
                e21f105Tools: sum.tools,
                e21f105Prog: sum.domains.progression,
                e21f105Modes: sum.domains.modes,
                e21f105DomainSum: sum.domainSum,
                e21f105Qa: sum.qaPasses,
                epCount: eps.length,
                epRowSpread,
                e21f105PngUrl: pngUrl,
                e21f105Png: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e21f105Top: Math.round(r.top),
                e21f105Bottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave472-e21f105.png')
        if act105_hub.get('e21f105Png'):
            import base64
            b64 = act105_hub['e21f105PngUrl'].split(',', 1)[1]
            (OUT / 'va-wave472-certificate.png').write_bytes(base64.b64decode(b64))
        act105_hub.pop('e21f105PngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act105 = { **act105_fx, **act105_hub }
        print("WAVES CDLXIX-CDLXXII (472!) SEASON III ACT CV — 💎 105-ACT JUBILEE, 21/21 EPOCHS (I-XXI), 443 WAVES, 424 SYSTEMS & 240/240 QA:", act105)
        assert act105['csbcEnhanced'] is True and act105['csbcPulses'] >= 1 and act105['ctacEnhanced'] is True and act105['ctacPulses'] >= 1 and act105['hfbcEnhanced'] is True and act105['hfbcPulses'] >= 1, f"Wave CDLXIX-CDLXXI Act CV engines failed: {act105}"
        assert act105['e21f105Wave'] == 472 and act105['e21f105Acts'] == 105 and act105['e21f105Season'] == 3 and act105['e21f105Epochs'] == 21 and act105['e21f105Waves'] == 443 and act105['e21f105Tools'] >= 424 and act105['e21f105Prog'] >= 109 and act105['e21f105Modes'] >= 230 and act105['e21f105DomainSum'] >= 424 and act105['e21f105Qa'] == 240 and act105['epCount'] == 21 and act105['epRowSpread'] <= 6 and act105['e21f105Png'] is True and act105['e21f105Top'] >= 8 and act105['e21f105Bottom'] <= 712, f"Wave CDLXXII Epoch21Finale105 failed: {act105}"

        # Waves CDLXXIII + CDLXXIV + CDLXXV + CDLXXVI (476!) (SEASON III · EPOCH XXII LAUNCH · ACT CVI [106!] — 🚀 447/450 WAVES [99.3% · 3 LEFT!] · 110 PROG · 428/440 SYSTEMS · 245/245 QA!)
        act106_fx = p.evaluate("""() => {
            BreachTitleFlavCinema.apply();
            BreachTitleFlavCinema.pulseBreachTitle();
            FameMuseumNoteCinema.apply();
            FameMuseumNoteCinema.pulseMuseumNote();
            CombatStageSigilCinema.apply();
            CombatStageSigilCinema.pulseStageSigil();
            return {
                btfcEnhanced: document.documentElement.classList.contains('btfc-enhanced'),
                btfcPulses: BreachTitleFlavCinema.stats.pulses,
                fmncEnhanced: document.documentElement.classList.contains('fmnc-enhanced'),
                fmncPulses: FameMuseumNoteCinema.stats.pulses,
                csgcEnhanced: document.documentElement.classList.contains('csgc-enhanced'),
                csgcPulses: CombatStageSigilCinema.stats.pulses
            };
        }""")
        p.wait_for_timeout(120)

        act106_hub = p.evaluate("""() => {
            Epoch22Vanguard.openModal();
            const pngUrl = Epoch22Vanguard.exportPlaque(false);
            const sum = Epoch22Vanguard.summary();
            const pop = document.getElementById('game-popover');
            const r = pop.getBoundingClientRect();
            const pills = [...pop.querySelectorAll('.e22v-pills .e22v-pill')].map(el => Math.round(el.getBoundingClientRect().top));
            const pillRowSpread = pills.length ? (Math.max(...pills) - Math.min(...pills)) : 999;
            return {
                e22vWave: sum.waveNumber,
                e22vActs: sum.acts,
                e22vSeason: sum.season,
                e22vWaves: sum.gigaWaves,
                e22vRemWaves: sum.remainingWaves,
                e22vTools: sum.tools,
                e22vRemTools: sum.remainingTools,
                e22vProg: sum.domains.progression,
                e22vModes: sum.domains.modes,
                e22vDomainSum: sum.domainSum,
                e22vQa: sum.qaPasses,
                pillCount: pills.length,
                pillRowSpread,
                e22vPngUrl: pngUrl,
                e22vPng: typeof pngUrl === 'string' && pngUrl.startsWith('data:image/png;base64,') && pngUrl.length > 8000,
                e22vTop: Math.round(r.top),
                e22vBottom: Math.round(r.bottom)
            };
        }""")
        p.wait_for_timeout(180)
        p.screenshot(path=OUT / 'va-wave476-e22v.png')
        if act106_hub.get('e22vPng'):
            import base64
            b64 = act106_hub['e22vPngUrl'].split(',', 1)[1]
            (OUT / 'va-wave476-certificate.png').write_bytes(base64.b64decode(b64))
        act106_hub.pop('e22vPngUrl', None)
        p.evaluate("""() => { document.getElementById('game-popover')?.hidePopover?.(); }""")

        act106 = { **act106_fx, **act106_hub }
        print("WAVES CDLXXIII-CDLXXVI (476!) SEASON III EPOCH XXII ACT CVI — 🚀 447/450 WAVES (99.3%), 110 PROG, 428/440 SYSTEMS & 245/245 QA:", act106)
        assert act106['btfcEnhanced'] is True and act106['btfcPulses'] >= 1 and act106['fmncEnhanced'] is True and act106['fmncPulses'] >= 1 and act106['csgcEnhanced'] is True and act106['csgcPulses'] >= 1, f"Wave CDLXXIII-CDLXXV Act CVI engines failed: {act106}"
        assert act106['e22vWave'] == 476 and act106['e22vActs'] == 106 and act106['e22vSeason'] == 3 and act106['e22vWaves'] == 447 and act106['e22vRemWaves'] == 3 and act106['e22vTools'] == 428 and act106['e22vRemTools'] == 12 and act106['e22vProg'] == 110 and act106['e22vModes'] == 233 and act106['e22vDomainSum'] == 428 and act106['e22vQa'] == 245 and act106['pillCount'] == 3 and act106['pillRowSpread'] <= 4 and act106['e22vPng'] is True and act106['e22vTop'] >= 8 and act106['e22vBottom'] <= 712, f"Wave CDLXXVI Epoch22Vanguard failed: {act106}"

        ctx.close()

    if errors:
        print("ERRORS:", errors)
        sys.exit(1)
    print("DIFFICULTY_CHECK_PASS: Normal lethal curve, Pro Hard 90-95% challenge, 6 Throne Perks & 5 Nightmare Trials verified with 0 errors!")

if __name__ == '__main__':
    run_test()
