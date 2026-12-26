// The Ninth Stall. Only save at stable boundaries, never mid-animation or mid-turn.
const Journey = {
    key: 'pq_route_v1',
    golden(arch){
        const cards=['grease_bomb','double_flush','rage_strike'];
        if(arch?.tag==='ROCK SOLID')cards.push('colonic_slam');
        return {id:'w_secret',name:'The Golden Plunger',shortName:'GOLDEN',role:'Royal · counterattack',
            desc:'Crowned in the sacred flush.',passive:'First attack each turn grants +3 Block.',
            perk:{type:'attackBlock',value:3},visualSheet:'assets/sprites/gold-hero.webp',
            visualGlow:'rgba(255,215,100,.87)',cards};
    },
    weapons(cName, arch) {
        const choices = [
            { id: 'w_b1', name: 'Rusty Plunger', shortName: 'PLUNGER', role: 'Balanced · reliable opener', desc: 'Straightforward hits reward a sturdy follow-through.', passive: 'First attack each turn grants +2 Block.', perk: { type: 'attackBlock', value: 2 }, visualSheet: 'assets/sprites/hero_cat_adventurer_frames.webp', visualGlow: 'rgba(255, 94, 82, .68)', cards: ['basic_punch', 'guard_up', 'visual_analysis'] },
            { id: 'w_b2', name: 'Toilet Brush', shortName: 'BRUSH', role: 'Precision · fast pressure', desc: 'Quick strikes reward an aggressive opening.', passive: 'First attack card each turn adds +2 damage to its first hit.', perk: { type: 'attackDamage', value: 2 }, visualSheet: 'assets/sprites/hero_weapon_toilet_brush_frames.webp', visualGlow: 'rgba(125, 233, 255, .72)', cards: ['precision', 'guard_up', 'jitter_strike'] },
            { id: 'w_b3', name: 'Bidet Hose', shortName: 'BIDET', role: 'Control · recovery', desc: 'Cleanse pressure and steady yourself mid-fight.', passive: 'First Skill or Block card each turn removes 1 Stress.', perk: { type: 'skillStress', value: 1 }, visualSheet: 'assets/sprites/hero_weapon_bidet_hose_frames.webp', visualGlow: 'rgba(69, 224, 235, .74)', cards: ['cleanse', 'guard_up', 'comfort'] },
            { id: 'w_b4', name: 'Toxic Waste', shortName: 'TOXIC', role: 'Status · setup', desc: 'Poison, weaken, then cash in on a long fight.', passive: 'First attack each turn applies 1 Poison.', perk: { type: 'attackPoison', value: 1 }, visualSheet: 'assets/sprites/hero_weapon_toxic_waste_frames.webp', visualGlow: 'rgba(103, 244, 104, .72)', cards: ['poison_dart', 'weakening_blow', 'flex', 'vuln_strike', 'guard_up', 'primal_scream'] }
        ];
        if (cName === 'Legendary Hedonist') {
            choices[2] = { id: 'w_leg1', name: 'Rose Petal Wand', shortName: 'ROSE WAND', role: 'Secret · sustain & draw', desc: 'A rare bliss build with recovery and extra cards.', passive: 'First Skill or Block card each turn restores 1 HP, or +1 Block at full HP.', perk: { type: 'skillHeal', value: 1 }, visualSheet: 'assets/sprites/hero_weapon_rose_petal_wand_frames.webp', visualGlow: 'rgba(255, 145, 205, .76)', cards: ['warmth', 'comfort', 'sugar_rush'] };
        }
        if (cName === 'Doom Binger') {
            choices[2] = { id: 'w_leg2', name: 'The Golden Dorito', shortName: 'DORITO', role: 'Secret · spicy burst', desc: 'A high-impact snack build with volatile damage.', passive: 'First attack card each turn adds +3 damage to its first hit.', perk: { type: 'attackDamage', value: 3 }, visualSheet: 'assets/sprites/hero_weapon_golden_dorito_frames.webp', visualGlow: 'rgba(255, 195, 66, .78)', cards: ['grease_bomb', 'hot_sauce', 'spicy'] };
        }

        if (typeof WeaponEvolution !== 'undefined' && Array.isArray(WeaponEvolution.EXTRA_WEAPONS)) {
            WeaponEvolution.EXTRA_WEAPONS.forEach(w => choices.push({ ...w, cards: w.cards.slice() }));
        }
        if (arch?.tag === 'ROCK SOLID') {
            choices.forEach(w => w.cards.push('colonic_slam'));
        }
        return choices;
    },
    tile(id) {
        if(Legacy.line(id))return `<span class="hush-token bath-token" aria-hidden="true" style="background-image:url('${Legacy.line(id).sprite}')"></span>`;
        if (id === 'n14') return `<span class="hush-token bath-token" aria-hidden="true" style="background-image:url('${Palace.lord.sprite}')"></span>`;
        if (id === 'n11') return `<span class="hush-token bath-token" aria-hidden="true" style="background-image:url('${Baths.find(S._bathId)?.sprite || Baths.rivals[0].sprite}')"></span>`;
        if (id === 'n10') return '<span class="hush-token" aria-hidden="true"></span>';
        const index = [0,1,2,3,4,5,6,4,7,8][Number(id.slice(1))];
        return `<span class="route-art" aria-hidden="true" style="background-position:${index % 3 * 50}% ${Math.floor(index / 3) * 50}%"></span>`;
    },
    omen(ent) {
        if (ent.type === 'enemy') return Journey.tile(S.mapCurrent || 'n0');
        if (ent.type === 'treasure') return Journey.tile('n1');
        return '<img alt="" src="assets/sprites/gate-open.webp">';
    },
    begin() {
        try { S._slotContent = localStorage.getItem(this.key); } catch { S._slotContent = null; }
    },
    numbers: ['maxEnergy','maxDraw','stressDrain','bonusDraw','heroLevel','heroXp','heroXpNext','stress','atp',
        'enemyAttackBonus','totalDmg','floorsCleared','bristol','ascensionLevel','_cacheOpeningEnergy',
        '_fightVictoryCount','_royalSealsEarned','_throneStressRelief','cardsPlayed'],
    encode() {
        const corridor = S.screen === 'corridor';
        return JSON.stringify({
            version: 1, stamp: Date.now(), corridor,
            numbers: Object.fromEntries(this.numbers.map(k => [k, S[k] ?? 0])),
            bath: S._bathId || null, mapCurrent: S.mapCurrent, mapCleared: S.mapCleared, hero: S.hero,
            deck: S.deck, hand: S.hand, discard: S.discard, nextId,
            foods: S.foods, lifestyles: S.lifestyles, charms: S.charms, boons: S.boons,
            afflictions: S.afflictions, heroMasteries: S.heroMasteries, heroClass: S.heroClass,
            members: S.companions.map(c => c.id), weapon: S.weapon, diet: S.dietaryArchetype.tag,
            difficulty:S.difficulty, victories:S.victories, trial:S.trial, heirloom:S.heirloom, visits:S.visits, throne: S._throneLevels, applied: !!S._throneApplied, extraLife: !!S._lastPly,
            supplies: S.supplies || null, allyVitals: S.allyVitals || null, puzzleKey: !!S._runPuzzleKey, endlessLoop: Math.max(1, Number(S.endlessLoop) || 1), runSeed: S.runSeed || null, weaponEvo: S.weaponEvo || null, fusedRelics: Array.isArray(S.fusedRelics) ? S.fusedRelics.slice() : [],
            rift: S._riftEventChoices?.n2 || [],
            room: corridor ? {
                name: S._corridorIsBoss ? 'The Mega Cat' : S._corridorEnemy.name, x: charX,
                bookmark: S._bookmark || null,
                objects: S.corrEnts.map(({id,x,active}) => ({id,x,active}))
            } : null
        });
    },
    decode(raw) {
        if (!raw) return null;
        const v = JSON.parse(raw);
        const check = valid => { if (!valid) throw Error('Invalid run checkpoint'); };
        const range = (n, lo = 0, hi = 10000000) => Number.isFinite(n) && n >= lo && n <= hi;
        const choices = (arr, allowed, limit = 100) => {
            check(Array.isArray(arr) && arr.length <= limit && arr.every(item => allowed.includes(item)));
            return arr;
        };
        check(v?.version === 1 && range(v.stamp, 1, 1e15));
        const s = newState();
        for (const k of this.numbers) {
            check(range(v.numbers[k]));
            s[k] = v.numbers[k];
        }
        check(s.ascensionLevel <= ASCENSION_MAX && Number.isInteger(s.ascensionLevel));
        // A missing difficulty denotes an older save. Keep that run on its exact rules.
        if(v.difficulty!==undefined){
            check(typeof v.difficulty==='string' && Object.hasOwn(Tide.modes,v.difficulty) && s.ascensionLevel===0);
            s.difficulty=v.difficulty;
        }
        // Older checkpoints predate the Midnight Line and must retain their exact balance.
        for(const [key,limit] of [['victories',999999],['trial',2],['heirloom',3]]){
            s[key]=v[key]===undefined?0:v[key];
            check(Number.isSafeInteger(s[key]) && range(s[key],0,limit));
        }
        check(s.heirloom<=s.victories && s.trial<=s.victories);
        for (const k of ['hp','maxHp','vit','str','int','agi']) {
            check(range(v.hero[k], -100, 100000));
            s.hero[k] = v.hero[k];
        }
        check(s.hero.hp > 0 && s.hero.hp <= s.hero.maxHp);
        for (const key of Object.keys(s.hero.buffs)) {
            check(range(v.hero.buffs[key]));
            s.hero.buffs[key] = v.hero.buffs[key];
        }
        const ids = new Set();
        for (const pile of ['deck','hand','discard']) {
            check(Array.isArray(v[pile]) && v[pile].length <= 128);
            s[pile] = v[pile].map(item => {
                const {id,cid,upgraded,masteryUses,boonInfused,rune} = item;
                check(typeof cid === 'string' && Object.hasOwn(CARDS, cid) && typeof id === 'string' &&
                    /^c\d{1,8}$/.test(id) && Number(id.slice(1)) < v.nextId && !ids.has(id));
                ids.add(id);
                const card = {id,cid};
                if (upgraded === true) card.upgraded = true;
                if (range(masteryUses)) card.masteryUses = masteryUses;
                if (boonInfused === 'sacred_ink') card.boonInfused = boonInfused;
                if (['ember','venom','aegis','surge','pierce','siphon'].includes(rune)) card.rune = rune;
                return card;
            });
        }
        check(ids.size && Number.isSafeInteger(v.nextId) && range(v.nextId) && s.hand.length <= 10);
        const allFoods = [...FOOD_LIST, 'Ghost Jerky', 'Bone Broth', 'Sludge Espresso', 'Midnight Moonshine'];
        s.foods = choices(v.foods, allFoods, 3);
        s.lifestyles = choices(v.lifestyles, EVENTS.map((_,i)=>i), EVENTS.length);
        s.afflictions = choices(v.afflictions, ['Chronic Pooper','Gut Ache','Dorito Craving','Hallucinations']);
        s.heroMasteries = choices(v.heroMasteries, [...RUN_MASTERY_OPTIONS, ...PARTY_MASTERY_OPTIONS].map(m=>m.id));
        s.charms = choices(v.charms, Object.keys(RUN_CHARMS));
        s.boons = choices(v.boons, Object.keys(RUN_BOONS), 3);
        s.companions = choices(v.members, Object.keys(COMPANIONS), 2).map(id => COMPANIONS[id]);
        check(new Set(s.companions).size === s.companions.length);
        s._partyChosen = true;
        check(typeof v.heroClass === 'string' && /^[A-Za-z ]{1,40}$/.test(v.heroClass));
        s.heroClass = v.heroClass;
        check(typeof v.diet === 'string' && v.diet.length <= 32);
        s.dietaryArchetype = {tag:v.diet};
        if (v.supplies && typeof v.supplies === 'object') s.supplies = { ...v.supplies };
        if (v.allyVitals && typeof v.allyVitals === 'object') s.allyVitals = JSON.parse(JSON.stringify(v.allyVitals));
        if (v.weaponEvo && typeof v.weaponEvo === 'object') s.weaponEvo = { tier: Math.max(1, Math.min(3, Number(v.weaponEvo.tier) || 1)), pts: Math.max(0, Number(v.weaponEvo.pts) || 0) };
        if (Array.isArray(v.fusedRelics)) s.fusedRelics = v.fusedRelics.filter(id => ['abyssal_crown', 'plague_furnace', 'vampiric_plunger', 'chronos_cistern'].includes(id));
        if (v.puzzleKey === true) s._runPuzzleKey = true;
        s.endlessLoop = Number.isInteger(v.endlessLoop) && v.endlessLoop >= 1 && v.endlessLoop <= 99 ? v.endlessLoop : 1;
        s.runSeed = typeof v.runSeed === 'string' && /^[A-Za-z0-9_-]{1,24}$/.test(v.runSeed) ? v.runSeed : '';
        s._weaponChoices = this.weapons(s.heroClass, s.dietaryArchetype);
        if (v.weapon === 'w_secret') s._weaponChoices[2] = this.golden(s.dietaryArchetype);
        check(s._weaponChoices.some(w=>w.id === v.weapon));
        s.weapon = v.weapon;
        s._weaponPicked = true;
        s._throneLevels = normalizeThroneMeta({levels:v.throne}).levels;
        s._throneApplied = v.applied === true;
        const nodes = MAP_DEF.map(n=>n.id);
        s.mapCleared = choices(v.mapCleared, nodes, nodes.length);
        check(!s.mapCleared.includes('n9') && new Set(s.mapCleared).size === s.mapCleared.length);
        check(v.mapCurrent === null || nodes.includes(v.mapCurrent));
        s.mapCurrent = v.mapCurrent;
        const trains=new Set([...s.mapCleared,s.mapCurrent].filter(id=>Legacy.line(id)));
        check(trains.size<=1 && [...trains].every(id=>Legacy.line(id).wins<=s.victories));
        if(s.mapCleared.includes('n11') || (v.corridor && s.mapCurrent==='n11')){
            check(!!Baths.find(v.bath));
            s._bathId=v.bath;
        }else check(v.bath==null);
        s._lastPly = v.extraLife === true && (s.mapCleared.includes('n10') ||
            (s.mapCurrent==='n10' && v.corridor && v.room.objects.some(ent=>ent.id==='e1' && !ent.active)));
        if (v.rift.length) s._riftEventChoices.n2 = choices(v.rift, RIFT_EVENT_REWARDS.map(r=>r.id), 4);
        if (v.corridor) {
            const node = MAP_DEF.find(n => n.id === s.mapCurrent);
            check(['fight','elite','boss'].includes(node?.type) && !s.mapCleared.includes(s.mapCurrent));
            const room = v.room;
            const enemy = ENEMIES.find(e=>e.name === room?.name);
            check(enemy && (enemy.name === 'The Mega Cat') === (node.type === 'boss') &&
                (enemy === Palace.lord) === (node.id === 'n14') &&
                (node.id==='n11' ? enemy===Baths.find(s._bathId) : !enemy.steam) &&
                (Legacy.line(node.id) ? enemy===Legacy.line(node.id) : !enemy.line) &&
                (enemy.name === 'The Hush') === (node.id === 'n10') && range(room.x,2,295));
            const kind = node.type === 'boss' ? 'boss' : 'e1';
            const pieces = {
                [kind]: {type:'enemy',name:enemy.name,em:enemy.em},
                t1: {type:'treasure',name:'Sacred Supply Cache',em:'🧻'},
                door: {type:'door',name:'Exit',em:'🚪'}
            };
            const list = choices(room.objects.map(i=>i.id), Object.keys(pieces),3);
            check(list.includes(kind) && new Set(list).size === list.length &&
                (kind === 'boss' ? list.length === 1 : list.includes('door')));
            const objects = room.objects.map(({id,x,active})=>{
                check(range(x,2,295) && typeof active === 'boolean' && (id !== 'door' || active));
                return {id,x,active,...pieces[id]};
            });
            s._resumeRoom = {x:room.x,enemy,objects};
            // Old rooms have no bookmark. Only a card actually offered here can be reserved.
            if(room.bookmark!=null) {
                check(Margot.eligible({mapCurrent:node.id,corrEnts:objects}) &&
                      Margot.offers(s.deck).some(it=>it.id===room.bookmark));
                s._bookmark=room.bookmark;
            }
        }
        s.visits=RunChronicle.restore(v.visits);
        s._slotContent = raw;
        return {state:s, next:v.nextId, saved:v.stamp};
    },
    read() {
        try { return this.decode(localStorage.getItem(this.key)); } catch { return null; }
    },
    save() {
        if (!S.weapon || !['map','corridor'].includes(S.screen) || S.hero.hp <= 0 || S._royalSealsSettled) return false;
        const button = document.getElementById('save-return');
        try {
            // A stale tab must never overwrite another run or resurrect a finished one.
            if (localStorage.getItem(this.key) !== S._slotContent) {
                button.textContent = 'Other tab saved';
                return false;
            }
            const raw = this.encode();
            this.decode(raw);
            localStorage.setItem(this.key, raw);
            S._slotContent = raw;
            button.textContent = 'Saved · Title';
            return true;
        } catch {
            button.textContent = 'Save unavailable';
            return false;
        }
    },
    finish() {
        try {
            if (S._slotContent && S._slotContent === localStorage.getItem(this.key)) localStorage.removeItem(this.key);
        } catch {}
        S._slotContent = null;
    },
    refreshTitle() {
        Tide.title();
        const slot = this.read();
        const resume = document.getElementById('continue-run');
        const start = document.getElementById('btn-start');
        resume.hidden = !slot;
        start.textContent = slot ? 'New journey' : 'Enter the cottage   →';
        if (!slot) { resume.replaceChildren(); return; }
        const run = slot.state;
        const room = run._resumeRoom;
        const spot = room ? (room.objects.some(o=>o.type==='enemy' && o.active) ? room.enemy.name : 'Exit passage') :
            (run.mapCleared.length ? run.mapCleared.length + ' paths cleared' : 'Dungeon entrance');
        const weapon = run._weaponChoices.find(w=>w.id === run.weapon);
        resume.innerHTML = `<span class="party-lineup">${G.lineupArt(run.companions, weapon)}</span><span class="resume-copy">
            <small>Continue · Level ${run.heroLevel} · ${Tide.name(run)}</small><strong>${spot}</strong>
            <span>${run.hero.hp}/${run.hero.maxHp} HP · ${run.atp} ATP · ${weapon.shortName}</span></span><b>›</b>`;
    },
    requestNew() {
        if (!this.read()) { G.startHouse(); return; }
        G.popShow('Start a new journey?', '<p>Your saved descent will be replaced when you choose a new weapon. Your throne upgrades and records stay yours.</p><button class="pop-btn" onclick="G.popOk()">Keep my run</button><button class="pop-btn" onclick="G.popOk(); G.startHouse()">New journey</button>',null,'Cancel');
    },
    resume() {
        const slot = this.read();
        if (!slot) { this.refreshTitle(); return; }
        try { SFX.init(); } catch {}
        S = slot.state;
        window.S = S;
        nextId = slot.next;
        G.applyHeroWeaponArt();
        if (S._resumeRoom) G.startCorridor(S.mapCurrent === 'n9');
        else G.showMap();
    },
    park() {
        if (S.screen !== 'map') return;
        if (this.save()) G.show('title');
        else G.popShow('Keep this tab open', 'Storage is unavailable or another tab has saved a different run. Your current party can keep playing here.', null, 'Stay on map');
    }
};
window.addEventListener('storage', e => {
    if ((e.key === Journey.key || e.key === null) && S.screen === 'title') Journey.refreshTitle();
});
