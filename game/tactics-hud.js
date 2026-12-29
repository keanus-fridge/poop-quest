// Live Tactical Card Badges (LETHAL / PARRY / BOND / BREAKER),
// Per-Fight & Full-Run Tactical Efficiency Grade + S/S+ ATP Bonus,
// Reactive Boss & Enemy JRPG Banter Bubbles, and Low-HP Danger Pulse.
const TacticsHUD = {
    fight: null,
    _banterTimer: 0,
    _allyBanterTimer: 0,
    stats: { scans: 0, badgesShown: 0, banterShown: 0, allyBanterShown: 0, lastGrade: null, lastPct: null, bonusAtp: 0 },

    // Wave XXV: 7/7 Gritty Bathroom-Badass Companion Combat Banter!
    allyLines: {
        'Stray Cat': {
            ink: '#ffb468',
            intercept: ['Nice save, Boss—keep that plunger up!', 'Heh, almost ruined my good eyepatch!'],
            tagIn: ['My turn! Watch how a real alley brawler cuts!', 'Stepping in hot—let’s crack some porcelain!'],
            revive: ['Nine lives ain’t done yet! Let’s finish this!', 'Ugh… Phoenix Plunger tastes like battery acid. I’m UP!'],
            phase2: ['Oh great, it evolved. Good thing I brought backup claws!']
        },
        'Solara': {
            ink: '#c88cff',
            intercept: ['Clean intercept! Cosmic debt logged, Boss.', 'You just saved my duck AND my staff—respect!'],
            tagIn: ['Astral TP-Staff charged—watch the starlight drop!', 'Tagging in! Let’s fry their armor from orbit!'],
            revive: ['Not even the abyssal drain keeps an Astral Fox down!', 'Back from the void—now they pay with interest!'],
            phase2: ['Massive mana spike! Guard up before its Phase II hits!']
        },
        'Bramble': {
            ink: '#7ef8b0',
            intercept: ['Toilet-seat shield held! Solid cover, Chief!', 'Ha! They hit nothing but porcelain steel!'],
            tagIn: ['Plunger mace swinging—stand back and watch!', 'Rootwall locked and loaded! Hit me, coward!'],
            revive: ['Still standing! Takes more than that to crack my seat!', 'Back on my paws—who wants a plunger to the jaw?!'],
            phase2: ['Big transformation, bigger target! Bring it on!']
        },
        'Volt': {
            ink: '#66e4ff',
            intercept: ['Shock-absorber online! Good block, Captain!', 'Almost fried my goggles—thanks for the guard!'],
            tagIn: ['Bidet Arc Cannon primed—fry ’em crispy!', 'Zero-cost thunder incoming! Clear the splash zone!'],
            revive: ['Jump-started and overcharged! Let’s light ’em up!', 'Circuit restored—100% lethal voltage!'],
            phase2: ['Reading off-the-charts voltage—brace for Phase II!']
        },
        'Pip': {
            ink: '#78e6d8',
            intercept: ['Whew! Almost dented my tidekeeper rig—nice catch!', 'Clean block! That kept my powder dry!'],
            tagIn: ['Spin cycle engaged—time to scrub this floor!', 'Tagging in hot! Let’s wash their buffs away!'],
            revive: ['Shaken, not flushed! Back in the fight!', 'Phoenix Plunger hits like double espresso—I’m ready!'],
            phase2: ['Uh-oh, Phase II pressure surge! Keep those shields up!']
        },
        'Grit': {
            ink: '#ff9658',
            intercept: ['Hah! Barely scratched my iron tusk—solid guard!', 'Good cover! Now let me gore ’em right back!'],
            tagIn: ['Iron Boar charging through—outta the way!', 'Time to smash some porcelain teeth!'],
            revive: ['Back on my hooves! Somebody’s getting gored!', 'You thought I was down?! That just made me mad!'],
            phase2: ['Let it roar! Bigger tusks just snap louder!']
        },
        'Vex': {
            ink: '#a6f070',
            intercept: ['Heh. Didn’t even smudge my plague mask. Nice block.', 'Smooth intercept, Boss—my turn to poison ’em.'],
            tagIn: ['Fresh venom on the house—enjoy the rot!', 'Crow’s turn. Let’s watch ’em melt!'],
            revive: ['Death rejected my paperwork. Back to work!', 'Revived and vicious—time to double the toxin!'],
            phase2: ['Fascinating mutation… let’s see how it handles venom!']
        },
        'Tank': {
            ink: '#62e07c',
            intercept: ['CLANK! Barely dented my sewer-plate scales, Boss!', 'Solid shield wall—my jaw’s up next!'],
            tagIn: ['Sapper croc incoming! Watch me bite their armor in half!', 'Iron Jaw Clamp locked—crunch time!'],
            revive: ['You can’t flush a crocodile! Back on my claws!', 'Rusted, busted, and STILL standing—who’s next?!'],
            phase2: ['Bigger shell just means louder crunching!']
        },
        'Nyx': {
            ink: '#d29cff',
            intercept: ['Silent save, Captain. Not a tear in my TP-silk cloak.', 'Clean deflection—I’ll repay them in poison.'],
            tagIn: ['From the shadows of the drain—Bleach Veil Strike!', 'Blink and you’ll miss the twin daggers.'],
            revive: ['Moths always return to the lantern… with sharper blades.', 'Back from the dark—time to finish the cut!'],
            phase2: ['Phase II aura detected—aim straight for the cracks!']
        }
    },

    loopProfile(loopN) {
        const n = Math.max(1, Number(loopN) || 1);
        if (n <= 1) return null;
        const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n - 1] || String(n);
        if (n === 2) {
            return {
                loop: n, roman, icon: '🔥', short: `🔥 LOOP ${roman} · OVERPRESSURE`,
                name: 'Overpressure Pipes', bonusAtp: 15, bossP2Str: 0, startStr: 0,
                desc: 'Loop II Curse (Overpressure Pipes): Foes +35% HP, +3 ATK, +4 Armor · Earn +15 Bonus ATP/win & +50% Score!'
            };
        }
        if (n === 3) {
            return {
                loop: n, roman, icon: '⚡', short: `⚡ LOOP ${roman} · CURSED`,
                name: 'Cursed Porcelain', bonusAtp: 25, bossP2Str: 1, startStr: 0,
                desc: 'Loop III Curse (Cursed Porcelain): Foes +70% HP, +6 ATK, +8 Armor · Boss Phase II gains +1 extra STR · Earn +25 Bonus ATP/win & +100% Score!'
            };
        }
        return {
            loop: n, roman, icon: '👑', short: `👑 LOOP ${roman} · ETERNITY`,
            name: 'Throne of Eternity', bonusAtp: 35, bossP2Str: 1, startStr: n - 3,
            desc: `Loop ${roman} Curse (Throne of Eternity): Foes +${(n - 1) * 35}% HP, +${(n - 1) * 3} ATK, +${(n - 1) * 4} Armor & +${n - 3} Starting STR · Earn +35 Bonus ATP/win!`
        };
    },

    lines: {
        'Cat Ninja': {
            ink: '#ff6470',
            intro: ['Twin plungers drawn. Let’s see if you actually read your hand.', 'Hope you brought Block—my slash doesn’t miss.'],
            parry: ['Impossible—you parried BOTH plungers?!', 'Tch! Clean guard… I won’t underestimate you again!'],
            bigHit: ['Gah! Watch the scarf, rookie!', 'Okay, that combo actually stung!'],
            lowHp: ['Not bad… now face the shadow of the stall!', 'My ninja pride refuses to get flushed!'],
            phase2: ['Crimson Shogun awakened! Taste flaming twin tonfas!']
        },
        'Goldie the Unflushable': {
            ink: '#ffd066',
            intro: ['You told the kids I went to a farm. I bought the farm.', 'Bow before royal fins—or taste The Great Flush!'],
            parry: ['You dare deflect imperial porcelain?!', 'Splendid footwork, land-dweller!'],
            bigHit: ['My golden scales! How uncouth!', 'A worthy strike against the Koi Throne!'],
            lowHp: ['The Koi Palace shall NEVER drain!', 'Guards! Bring the deluxe fish flakes!'],
            phase2: ['CROWNED LEVIATHAN! Drown beneath the Imperial Tide!'],
            pardon: ['A Crown Fusion?! …Magnificent. Have a royal snack instead.']
        },
        'The Mega Cat': {
            ink: '#ff5248',
            intro: ['Kneel before the Porcelain Monarch! Every card counts here.', 'A challenger on MY throne? Let’s test your efficiency!'],
            parry: ['HISS! Stop blocking my royal magnificence!', 'Insolent furball—how dare you parry the King!'],
            bigHit: ['MRROW!! That dented my crown!', 'Guards! Who taught this peasant real combos?!'],
            lowHp: ['Impossible! The Royal Throne does NOT yield!', 'You’ll have to pry this toilet from my cold paws!'],
            phase2: ['Enough warm-ups! BRING ME THE DOWNSTAIRS THRONE!!']
        },
        'Hydradrain, Triple-Headed Sewer Dragon': {
            ink: '#7cf0ff',
            intro: ['THREE HEADS. THREE PLUMBING NIGHTMARES. ONE FLUSH!', 'Steam, Spice, and Venom answer the Abyssal Main!'],
            parry: ['Impossible! You blocked ALL three necks at once?!', 'Even my porcelain scales are impressed!'],
            bigHit: ['GRRAAAH!! That chipped my bidet manifold!', 'Careful, mortal—you’re waking Phase II!'],
            lowHp: ['DARK POLYMERIZATION—RISE, MY DRAIN WHELP!!', 'NONE SHALL FLUSH THE HYDRA OF THE DEEP!!'],
            phase2: ['TRIPLE-HEADED POLYMERIZATION!! BEHOLD THE ABYSS!!']
        },
        'Arch-Plumber Morvex, Dark Cistern Sorcerer': {
            ink: '#c68eff',
            intro: ['You dare step into my Dark Cistern without a plunger warranty?', 'Two traps set, one forbidden drain, zero mercy.'],
            parry: ['Hmph. Decent ward work for a surface dweller.', 'Your Porcelain Aegis delays the inevitable!'],
            bigHit: ['GAH! Mind the gilded brush robes!', 'Who gave you permission to hit that hard?!'],
            lowHp: ['DARK CISTERN POLYMERIZATION—RISE, ARCANE GARGOYLE!!', 'BEHOLD THE FORBIDDEN DRAIN ECLIPSE!!'],
            phase2: ['FOOL! I HAVE ONLY BEGUN TO UNCLOG MY TRUE POWER!!']
        },
        'Obelusk, Iron Porcelain Titan': {
            ink: '#7cf0ff',
            intro: ['GROUND TREMBLING. PRESSURE MAXIMUM. OBELUSK ONLINE.', 'CAST-IRON FISTS AND SACRED PORCELAIN AWAIT!'],
            parry: ['A SURFACE DWELLER STOPPED A 12-TON PISTON?!', 'IMPRESSIVE GUARD. INCREASING PSI.'],
            bigHit: ['CRACK DETECTED IN PORCELAIN CHASSIS!!', 'OVERPRESSURE WARNING—ENGAGING STEAM CORE!'],
            lowHp: ['FIST OF SACRED PLUMBING—MAXIMUM OUTPUT!!', 'CAST-IRON GOLEM, DEPLOY TO MY FLANK!!'],
            phase2: ['TORMENTOR STEAM OVERDRIVE ENGAGED!!']
        },
        'Cistern Warden': {
            ink: '#ffbe55',
            intro: ['Pressure climbing. Brace when the faultline hums.', 'Stone shell sealed. Show me your best break.'],
            parry: ['My faultline… deflected?! Impressive.', 'Solid armor, little cat!'],
            bigHit: ['Cracks in the cistern wall!', 'Heavy impact—recalibrating shell!'],
            lowHp: ['Pressure critical! Hold the pipes!'],
            phase2: ['Boiler valves REDLINE! Iron Juggernaut engaged!']
        },
        'Mireglass Oracle': {
            ink: '#d08aff',
            intro: ['I saw your deck draw before you shuffled it.', 'Step into the mirror haze—every weakness reflects twice.'],
            parry: ['You shattered my refraction?! Unforeseen…', 'A clean guard breaks the prophecy!'],
            bigHit: ['My stained glass! How reckless!', 'The prism fractures—adjusting fate!'],
            lowHp: ['The mirror cracks… yet six wings still burn!'],
            phase2: ['ASTRAL WEAVER UNVEILED! Gaze into the shattered vanity!']
        },
        'Sump Leviathan': {
            ink: '#56e8ff',
            intro: ['Riptide strips weak shields. Anchor your guard or sink.', 'The deep drain claims careless decks!'],
            parry: ['You rode the Riptide untouched?!', 'Steady paws against the tide!'],
            bigHit: ['ROAR! The waters boil!', 'Sharp strike through the scales!'],
            lowHp: ['The abyss will not be silenced!'],
            phase2: ['THREE HEADS RISE FROM THE SUMP! Behold the Abyssal Hydra!']
        },
        'Porcelain Paladin': {
            ink: '#ffe072',
            intro: ['By the Sacred Seat, your build shall be judged!', 'Raise your plunger—let us test your resolve!'],
            parry: ['A righteous guard! Worthy of the Porcelain Order!', 'Hmph—clean steel meets clean porcelain!'],
            bigHit: ['By the cistern! You cracked my pauldrons!', 'A heavy blow against the light!'],
            lowHp: ['Even cracked porcelain shines brighter in gold!'],
            phase2: ['KINTSUGI ASCENSION! Radiant Crusader wings unfurl!']
        },
        'Suds Colossus': {
            ink: '#ff8a40',
            intro: ['Full Rinse scrubs cheap tricks clean off my hull.', 'Step into the boiler room—let’s turn up the steam!'],
            parry: ['Clang!! Your guard held against the suds hammer?!', 'Solid brace, tiny brawler!'],
            bigHit: ['BOILER DENTED! Venting excess foam!', 'Whoa—that shook my rivets!'],
            lowHp: ['Pressure peaking! Going full molten core!'],
            phase2: ['MOLTEN TITAN ONLINE! Both hammers at boiling point!']
        },
        'Three-Ply Trickster': {
            ink: '#e5c78f',
            intro: ['Three plies of chaos, zero mercy! Hope you packed cheap cards!', 'Ribbon Snare ready—care to pay double for that hand?'],
            parry: ['Hey! Nobody parries my quilted flurry!', 'No fair—you folded my favorite trick!'],
            bigHit: ['Ow! Watch the perforation lines!', 'Hey, that tore two whole sheets!'],
            lowHp: ['Unspooling fast… time to show my cursed core!'],
            phase2: ['PHANTOM JESTER! Welcome to the final unspooling!']
        },
        'Admiral Quack': {
            ink: '#ff9a48',
            intro: ['All hands to the tub! Prepare for a brass broadside!', 'Think you can sink the Bathhouse Fleet, deckhand?'],
            parry: ['Blimey! They bounced my plunger volley!', 'Hold steady—this cat knows naval defense!'],
            bigHit: ['Hull breach on the starboard rubber!', 'Quack!! My brass monocle!'],
            lowHp: ['Abandon duck—engage the Porcelain Walker!'],
            phase2: ['IRONCLAD MK II DEPLOYED! Full steam broadside!']
        },
        'Madame Mousse': {
            ink: '#ff88d4',
            intro: ['Darling, that deck is dreadfully under-exfoliated.', 'Mind the scalding foam—it ruins cheap fur.'],
            parry: ['Oh my! Such immaculate defensive poise!', 'Splendid guard, little rogue—encore!'],
            bigHit: ['How rude! You smudged my war-crown!', 'Agh! That splashed my silk cloak!'],
            lowHp: ['You’ve ruined the spa day—now face the War Empress!'],
            phase2: ['WAR EMPRESS IGNITED! Taste plasma-heated mousse!']
        },
        'Count Lintula': {
            ink: '#c884ff',
            intro: ['Ah… fresh static in the laundry air. Delicious.', 'Your shields cling like dryer sheets—let me shred them!'],
            parry: ['Hiss! Grounded against my static shock?!', 'Clever little mortal—you discharged my curse!'],
            bigHit: ['Curse you! My velvet cape!', 'A sharp strike through the lint cloud!'],
            lowHp: ['You awaken the ancient beast of the spin cycle!'],
            phase2: ['NOSFERATU OF THE DRYER! Drown in blood-static!']
        },
        'Inspector Rinse': {
            ink: '#ffaa58',
            intro: ['Tickets, please! Unbalanced decks pay the surcharge!', 'All aboard the Midnight Line—next stop, defeat!'],
            parry: ['Ticket punched—clean parry verified!', 'Hmph! Properly stamped defense!'],
            bigHit: ['Watch the conductor’s brass armor!', 'Schedule delayed—rerouting power!'],
            lowHp: ['Final warning—switching engine to Overclock!'],
            phase2: ['OVERCLOCKED LOCOMOTIVE! Twin TP-Gatlings spinning hot!']
        },
        'Duchess Downpour': {
            ink: '#56dcff',
            intro: ['Care for a torrential rinse, little land-rat?', 'My quad showerheads wash away careless squads!'],
            parry: ['Impeccable umbrella work! Not a drop got through!', 'You weathered the squall—how thrilling!'],
            bigHit: ['Heavens! You chipped my porcelain halo!', 'Bold strike against the Monsoon Duchess!'],
            lowHp: ['The barometer plunges… unleash the Storm Kraken!'],
            phase2: ['STORM KRAKEN AWAKENED! Four hydro-cannons at full flood!']
        },
        'The Hush': {
            ink: '#c48eff',
            intro: ['Silence falls on the Ninth Stall. Summon or perish.', 'One wasted Energy and the Eclipse takes you.'],
            parry: ['Even silence bends to a perfect guard…'],
            bigHit: ['A loud strike in my quiet hall!'],
            lowHp: ['No… the curtain cannot close on me!'],
            phase2: ['ABYSSAL ECLIPSE! Six arms seal the Ninth Stall forever!']
        },
        'Gut Goblin': {
            ink: '#8be068',
            intro: ['Heh-heh! Nice Energy bar—be a shame if I pickpocketed it!', 'One whiff of Toot Cloud and you’ll forget how to block!'],
            parry: ['Gah! Quit blocking my greasy shiv!', 'Hey! That guard ruined my snack break!'],
            bigHit: ['Yowch!! Right in the goblin spleen!', 'Whoa—who gave the housecat real combos?!'],
            lowHp: ['Time for emergency goblin snacks—don’t touch me!']
        },
        'Sludge Slug': {
            ink: '#7ee69e',
            intro: ['*SQUELCH* …Try cracking fifteen layers of pure drain slime.', 'Slow and heavy wins the bowel, little whisker!'],
            parry: ['*GLORP?!* You actually bounced my Sludge Slam?!', 'Tough shield for such tiny paws…'],
            bigHit: ['*SPLAT!* My premium slime coat!', 'Grrgh—that pierced straight through the muck!'],
            lowHp: ['*BUBBLE!* Melting… too much firepower!']
        },
        'Tummy Troll': {
            ink: '#ffb468',
            intro: ['RUMBLE!! Your gut’s gonna hit 15 Stress before Turn 3!', 'Troll smash! Troll make next card hurt your belly!'],
            parry: ['HUH?! Little cat stopped big club?!', 'No fair! Club supposed to flatten!'],
            bigHit: ['OOOF!! Right in the midnight taco!', 'Ow! Troll not like sharp cards!'],
            lowHp: ['Tummy Troll getting heartburn… GRAAAH!']
        },
        'Bloat Spirit': {
            ink: '#86d4ff',
            intro: ['Oooooh… hand over that Energy before the Parade begins!', 'Floaty, gassy, and ready to drain your whole turn!'],
            parry: ['Whaaa—my Poltergeist Parade bounced right off?!', 'Solid Block… you’re no ordinary furball!'],
            bigHit: ['*PFFFT!* You deflated my ectoplasm!', 'Agh! Too much pressure!'],
            lowHp: ['Dissipating… one more hit and I’m flushed!']
        },
        'Cramp Demon': {
            ink: '#ff6678',
            intro: ['Lockup first—then Knot Strike tears through Vulnerable hide!', 'Hope you packed a Cleanse, mortal… I hit 50% harder!'],
            parry: ['CURSES! Even through Lockup you parried me?!', 'Impossible! My Knot Strike never misses!'],
            bigHit: ['ARGH! That broke my demon posture!', 'Bold strike—you’ll pay for that sting!'],
            lowHp: ['My grip is slipping… burn it all down!']
        },
        'Pip the Piper': {
            ink: '#78e6d8',
            intro: ['Three notes on the porcelain flute—hit me thrice to silence the solo!', 'Care to dance to the Lower Pipes concerto?'],
            parry: ['Bravo! You parried the finale right on beat!', 'Clean guard—tough crowd down here!'],
            bigHit: ['Squeak!! Watch the reed, you dropped a note!', 'Oof! That threw off my whole tempo!'],
            lowHp: ['Encore cancelled… packing up the flute!']
        },
        default: {
            ink: '#ffb468',
            intro: ['Hope you planned your turn—no free rides down here!', 'Show me what that deck can really do!'],
            parry: ['Whoa—completely blocked?!', 'Hey! That was supposed to hurt!'],
            bigHit: ['Ouch!! Okay, nice combo!', 'Whoa, watch where you aim that card!'],
            lowHp: ['Wait—can we call a timeout?!', 'Hanging on by a single ply!']
        }
    },

    clearBanter() {
        clearTimeout(this._banterTimer);
        clearTimeout(this._allyBanterTimer);
        this._banterTimer = 0;
        this._allyBanterTimer = 0;
        document.querySelectorAll('#s-fight .th-banter').forEach(n => n.remove());
    },

    allyBanter(ally, kind = 'intercept') {
        if (typeof Director !== 'undefined' && Director.reduced()) return false;
        if (S.screen !== 'fight' || S._spin || S._finished || !ally) return false;
        const arena = document.querySelector('#s-fight .f-arena');
        if (!arena) return false;
        const name = typeof ally === 'string' ? ally : (ally.name || 'Ally');
        const pack = this.allyLines[name] || this.allyLines['Stray Cat'];
        const pool = pack?.[kind];
        if (!pool?.length) return false;
        const text = pool[Math.floor(Math.random() * pool.length)];

        clearTimeout(this._allyBanterTimer);
        document.querySelectorAll('#s-fight .th-banter.is-ally').forEach(n => n.remove());
        this.stats.allyBanterShown = (this.stats.allyBanterShown || 0) + 1;
        const el = document.createElement('aside');
        el.className = 'th-banter is-ally';
        el.setAttribute('aria-hidden', 'true');
        el.style.setProperty('--th-ink', pack.ink || '#7ef8c0');
        el.innerHTML = `<small>★ ${name}</small><q>“${text}”</q>`;
        arena.append(el);
        const dur = 2400;
        el.animate([
            { opacity: 0, transform: 'translateY(10px) scale(.88)', easing: 'cubic-bezier(.16,.88,.26,1)' },
            { offset: .12, opacity: 1, transform: 'translateY(0) scale(1.03)' },
            { offset: .84, opacity: 1, transform: 'translateY(0) scale(1)', easing: 'ease-in' },
            { opacity: 0, transform: 'translateY(-8px) scale(.96)' }
        ], { duration: dur, easing: 'linear', fill: 'forwards' });
        this._allyBanterTimer = setTimeout(() => el.remove(), dur + 40);
        return true;
    },

    banter(kind = 'intro') {
        if (typeof Director !== 'undefined' && Director.reduced()) return;
        if (S.screen !== 'fight' || S._spin || S._finished || !S.enemy) return;
        const arena = document.querySelector('#s-fight .f-arena');
        if (!arena) return;
        if (kind === 'lowHp' && this.fight?.lowBantered) return;
        if (kind === 'bigHit' && this.fight && (performance.now() - (this.fight.lastBigBanter || 0) < 3500)) return;

        const name = S.enemy.name || 'Foe';
        const pack = this.lines[name] || this.lines.default;
        const pool = pack[kind] || this.lines.default[kind];
        if (!pool?.length) return;
        const text = pool[Math.floor(Math.random() * pool.length)];

        if (kind === 'lowHp' && this.fight) this.fight.lowBantered = true;
        if (kind === 'bigHit' && this.fight) this.fight.lastBigBanter = performance.now();

        this.clearBanter();
        this.stats.banterShown++;
        const el = document.createElement('aside');
        el.className = 'th-banter';
        el.setAttribute('aria-hidden', 'true');
        el.style.setProperty('--th-ink', pack.ink || '#ffb468');
        el.innerHTML = `<small>${name}</small><q>“${text}”</q>`;
        arena.append(el);
        const dur = kind === 'phase2' || kind === 'pardon' ? 2900 : 2350;
        el.animate([
            { opacity: 0, transform: 'translateY(10px) scale(.88)', easing: 'cubic-bezier(.16,.88,.26,1)' },
            { offset: .12, opacity: 1, transform: 'translateY(0) scale(1.03)' },
            { offset: .84, opacity: 1, transform: 'translateY(0) scale(1)', easing: 'ease-in' },
            { opacity: 0, transform: 'translateY(-8px) scale(.96)' }
        ], { duration: dur, easing: 'linear', fill: 'forwards' });
        this._banterTimer = setTimeout(() => el.remove(), dur + 40);
    },

    onFightStart() {
        this.clearBanter();
        this.fight = {
            startHp: S.hero?.hp || 15,
            maxHp: S.hero?.maxHp || 15,
            wastedEnergy: 0,
            turns: 0,
            parries: 0,
            bonds: 0,
            overdrives: 0,
            intercepts: 0,
            lowBantered: false,
            lastBigBanter: 0
        };
        this.syncDanger();
        if (!S._spin) {
            setTimeout(() => {
                if (S.screen === 'fight' && S.turn === 1 && !S._finished && S.enemy?.hp > 0) this.banter('intro');
            }, 950);
        }
    },

    onTurnEnd() {
        if (!this.fight || S._spin) return;
        this.fight.turns++;
        const leftover = Math.max(0, Number(S.energy) || 0);
        if (leftover > 0 && Array.isArray(S.hand)) {
            const hadPlayable = S.hand.some(inst => {
                const c = cardDataForInstance(inst);
                return c && G.handCost(inst, c) <= leftover;
            });
            if (hadPlayable) this.fight.wastedEnergy += leftover;
        }
        if (S._bondUsed) this.fight.bonds++;
        if (S.pounceUsedThisTurn || S.duel?.used || S.duel?.crowned) this.fight.overdrives++;
    },

    onParry() {
        if (this.fight) this.fight.parries++;
        if (typeof Progression !== 'undefined' && Progression.hasMutator?.('iron_counter') && S.hero) {
            const heal = Math.min(3, Math.max(0, S.hero.maxHp - S.hero.hp));
            if (heal) S.hero.hp += heal;
            S.pounceCharge = Math.min(4, (S.pounceCharge || 0) + 1);
            G.addLog(`🛡 Iron Counter Mutator: Parry restored +${heal} HP & +1 Limit Charge!`, 'heal');
        }
        this.banter('parry');
        if (typeof ImpactPhysics !== 'undefined') ImpactPhysics.onParry();
        if (typeof CharmSynergies !== 'undefined') CharmSynergies.onParry(S);
        if (typeof CompanionTrees !== 'undefined') CompanionTrees.onParry(S);
        if (typeof WeaponEvolution !== 'undefined') WeaponEvolution.gainMastery(1, 'Perfect Parry', S);
        if (typeof UXPolish !== 'undefined') UXPolish.rumble('parry');
        if (typeof TurnReplay !== 'undefined') TurnReplay.record('parry', '🛡 Perfect Parry!', 'Full incoming damage negated & Riposte armed!', S);
        if (typeof BountyBoard !== 'undefined') BountyBoard.onEvent('parry', 1, S);
    },

    syncDanger() {
        const fightEl = document.getElementById('s-fight');
        if (!fightEl) return;
        const low = S.screen === 'fight' && !S._finished && S.hero && S.hero.hp > 0 && S.hero.maxHp > 0 && (S.hero.hp / S.hero.maxHp) <= 0.35;
        fightEl.classList.toggle('th-low-hp', !!low);
    },

    // Scan playable cards in hand via Folio.predict and stamp LETHAL! / PARRY! / BOND! / BREAKER pills
    scanHand() {
        this.syncDanger();
        if (S.screen !== 'fight' || S._turnEnding || S._ultimateAnimating || S._finished || !S.enemy || S.enemy.hp <= 0) return;
        if (typeof Folio === 'undefined' || !Array.isArray(S.hand)) return;
        const ha = document.getElementById('hand-area');
        if (!ha) return;
        ha.dataset.handSize = S.hand.length >= 8 ? 'wide' : 'normal';
        this.stats.scans++;
        let count = 0;

        const cards = [...ha.children];
        for (let i = 0; i < cards.length && i < S.hand.length; i++) {
            const el = cards[i];
            el.querySelector('.th-pill')?.remove();
            if (el.classList.contains('unafford')) continue;
            const inst = S.hand[i];
            if (!inst) continue;
            const card = cardDataForInstance(inst);
            if (!card) continue;
            const cost = G.handCost(inst, card);
            if (cost > S.energy) continue;

            let p;
            try { p = Folio.predict(inst, card, cost); } catch { continue; }
            if (!p) continue;

            let kind = null, label = null;
            if (p.rolls.every(r => r.down)) {
                kind = 'lethal'; label = 'LETHAL!';
            } else if (p.rolls.every(r => r.parry)) {
                kind = 'parry'; label = 'PARRY!';
            } else if (p.bond) {
                kind = 'bond'; label = 'BOND!';
            } else if ((S.enemy.block || 0) > 0 && p.range('shield') !== '0') {
                kind = 'breaker'; label = 'BREAKER';
            }

            if (kind) {
                const pill = document.createElement('span');
                pill.className = `th-pill th-pill-${kind}`;
                pill.textContent = label;
                pill.setAttribute('aria-hidden', 'true');
                el.append(pill);
                count++;
            }
        }
        this.stats.badgesShown = count;
    },

    rankFromPct(pct) {
        const rank = pct >= 95 ? 'S+' : pct >= 88 ? 'S' : pct >= 78 ? 'A' : pct >= 66 ? 'B' : 'C';
        const ink = rank === 'S+' ? '#ffe066' : rank === 'S' ? '#7ef8c0' : rank === 'A' ? '#7ce4ff' : rank === 'B' ? '#ffb868' : '#ff848c';
        return { rank, ink };
    },

    computeGrade() {
        const f = this.fight || { startHp: S.hero?.hp || 15, maxHp: S.hero?.maxHp || 15, wastedEnergy: 0, turns: S.turn || 1, parries: 0, bonds: 0, overdrives: 0 };
        const hpLost = Math.max(0, f.startHp - (S.hero?.hp || 0));
        const hpLossRatio = hpLost / Math.max(1, f.maxHp);
        let pct = 92;
        pct -= Math.round(hpLossRatio * 48);
        pct -= f.wastedEnergy * 6;
        pct += Math.min(12, f.parries * 6);
        pct += Math.min(8, (f.bonds + (S._bondUsed ? 1 : 0)) * 3);
        pct += Math.min(6, (f.overdrives + (S.pounceUsedThisTurn || S.duel?.used ? 1 : 0)) * 3);
        if (S.turn <= 2) pct += 4;
        if (hpLost === 0) pct += 6;
        pct = Math.max(45, Math.min(100, pct));

        const { rank, ink } = this.rankFromPct(pct);
        const bonusAtp = rank === 'S+' ? 12 : rank === 'S' ? 6 : 0;
        const tags = [
            hpLost === 0 ? 'Flawless No-Damage' : `−${hpLost} HP taken`,
            f.parries ? `${f.parries} Parry${f.parries > 1 ? 's' : ''}` : null,
            f.wastedEnergy === 0 ? '0 wasted Energy' : `${f.wastedEnergy} wasted Energy`,
            `${S.turn} turn${S.turn === 1 ? '' : 's'}`
        ].filter(Boolean);
        return { rank, pct, ink, bonusAtp, parries: f.parries, flawless: hpLost === 0, summary: tags.join(' · ') };
    },

    onVictory(lootCont) {
        this.clearBanter();
        if (!lootCont || S._spin) return;
        document.getElementById('s-fight')?.classList.remove('th-low-hp');
        const g = this.computeGrade();
        this.stats.lastGrade = g.rank;
        this.stats.lastPct = g.pct;

        // Reward S+ / S tactical efficiency + Endless Loop II/III+ Curse Bonus ATP!
        const lp = this.loopProfile(S.endlessLoop);
        const loopAtp = lp ? lp.bonusAtp : 0;
        if (g.bonusAtp > 0) {
            S.atp = (S.atp || 0) + g.bonusAtp;
            this.stats.bonusAtp += g.bonusAtp;
            G.addLog(`🏆 Rank ${g.rank} Efficiency Bonus: +${g.bonusAtp} ATP!`, 'heal');
        }
        if (loopAtp > 0) {
            S.atp = (S.atp || 0) + loopAtp;
            this.stats.bonusAtp += loopAtp;
            G.addLog(`${lp.icon} Loop ${lp.roman} (${lp.name}) Bounty: +${loopAtp} ATP!`, 'heal');
        }

        // Record into the Run Tactical Ledger for the End-of-Run Report Card
        S._runTactics = S._runTactics || { fights: 0, pctSum: 0, parries: 0, flawless: 0, sRanks: 0 };
        S._runTactics.fights++;
        S._runTactics.pctSum += g.pct;
        S._runTactics.parries += g.parries;
        if (g.flawless) S._runTactics.flawless++;
        if (g.rank === 'S+' || g.rank === 'S') S._runTactics.sRanks++;

        const bonusChip = g.bonusAtp ? `<span class="th-bonus-chip">+${g.bonusAtp} ATP ${g.rank} BONUS</span>` : '';
        const loopChip = loopAtp ? `<span class="th-bonus-chip">+${loopAtp} ATP LOOP ${lp.roman}</span>` : '';
        const el = document.createElement('div');
        el.className = 'th-grade-banner';
        el.style.setProperty('--th-ink', g.ink);
        el.innerHTML = `<span class="th-grade-seal" aria-hidden="true">${g.rank}</span>` +
            `<span class="th-grade-meta"><strong>Tactical Efficiency · ${g.pct}%${bonusChip}${loopChip}</strong><small>${g.summary}</small></span>`;
        lootCont.prepend(el);
        SFX.victoryFanfare?.(g.rank);
    },

    onResult() {
        const statsEl = document.getElementById('res-stats');
        if (!statsEl) return;
        const parent = statsEl.parentElement;
        parent?.querySelector('.th-run-report')?.remove();
        parent?.querySelector('.th-autopsy')?.remove();

        const rt = S._runTactics;
        if (rt && rt.fights > 0) {
            const avg = Math.round(rt.pctSum / rt.fights);
            const { rank, ink } = this.rankFromPct(avg);
            const card = document.createElement('div');
            card.className = 'th-grade-banner th-run-report';
            card.style.setProperty('--th-ink', ink);
            card.innerHTML = `<span class="th-grade-seal" aria-hidden="true">${rank}</span>` +
                `<span class="th-grade-meta"><strong>Run Tactical Mastery · ${avg}% Avg</strong>` +
                `<small>${rt.fights} fight${rt.fights === 1 ? '' : 's'} · ${rt.sRanks} S-Rank · ${rt.flawless} Flawless · ${rt.parries} Parries</small></span>`;
            statsEl.before(card);
        }

        const mode = S.result?.mode;
        if (mode === 'constipation' || mode === 'accident') {
            const info = S._defeatInfo || {
                enemyName: S.enemy?.name || 'The Gut Dungeon',
                turn: S.turn || 1,
                mode,
                enemyHpLeft: Math.max(0, S.enemy?.hp || 0),
                enemyMaxHp: S.enemy?.maxHp || 0,
                unusedTagIn: false,
                unusedLimit: false
            };
            const f = this.fight || { wastedEnergy: 0, parries: 0 };
            const tips = {
                'Cat Ninja': 'Play a Block card on Turn 1 to Parry Twin Plunger Slash and steal Moonpaw, or stack attacks + Tag-In to burst him down before Turn 2 Moonfall.',
                'Goldie the Unflushable': 'Hold your Duel and build Limit charge for Turn 2—fire Crown Fusion to transform The Great Flush into a free +4 HP Royal Pardon!',
                'The Mega Cat': 'Save Block and Limit Breaks for Phase II (70% HP on Pro Hard) when Feline Fury triggers, and watch the NEXT → intent preview every turn.',
                'Cistern Warden': 'Time Guard against Faultline Slam and bring Debuffs or multi-hits to crack its fortified opening Armor.',
                'Sump Leviathan': 'Riptide strips thin shields—over-block or anchor your guard on heavy turns and punish recovery turns.',
                'The Hush': 'Never waste Energy in the Ninth Stall; pair Companion Tag-Ins with Limit Breaks before Eclipse closes in.',
                _accident: 'Stress hit 15/15! Mix Fiber/Calm cards, stay near Sacred Log stance, or unlock Heated Throne in the Workshop to cut passive Stress.'
            };
            const tip = mode === 'accident'
                ? tips._accident
                : (tips[info.enemyName] || 'Check the NEXT → enemy intent preview, play Block to trigger Riposte Parries on heavy hits, and spend Royal Seals in the Throne Workshop between runs.');
            const chips = [];
            if (info.enemyMaxHp > 0) chips.push(`<span>Foe HP left: ${info.enemyHpLeft}/${info.enemyMaxHp}</span>`);
            chips.push(`<span>${f.parries || 0} Parries · ${f.wastedEnergy || 0} Wasted Energy</span>`);
            if (info.unusedTagIn) chips.push(`<span class="warn">⚠ Free Companion Tag-In unused</span>`);
            if (info.unusedLimit) chips.push(`<span class="warn">⚠ Charged Limit Break unused</span>`);

            const meta = typeof readThroneMeta === 'function' ? readThroneMeta() : { seals: 0, levels: {} };
            const canUpgrade = typeof THRONE_UPGRADES !== 'undefined' && THRONE_UPGRADES.some(u => {
                const lv = Number(meta.levels?.[u.id]) || 0;
                return lv < u.max && (u.costs?.[lv] ?? 99) <= (meta.seals || 0);
            });
            const diffLbl = (S.result?.difficulty || S.difficulty) === 'panic' ? 'PRO HARD' : 'NORMAL';
            const box = document.createElement('section');
            box.className = 'th-autopsy';
            box.setAttribute('aria-label', 'Tactical defeat autopsy');
            box.innerHTML =
                `<div class="th-autopsy-head">` +
                `<span>☠ Tactical Autopsy · ${mode === 'accident' ? 'Stress Overflow' : `Felled by ${info.enemyName}`} (Turn ${info.turn})</span>` +
                `<span class="th-autopsy-mode">${diffLbl}</span>` +
                `</div>` +
                `<div class="th-autopsy-chips">${chips.join('')}</div>` +
                `<p class="th-autopsy-tip">💡 ${tip}</p>` +
                (canUpgrade ? `<button type="button" class="th-autopsy-cta" onclick="G.openThroneWorkshop()">👑 Spend ${meta.seals} Royal Seal${meta.seals === 1 ? '' : 's'} in Throne Workshop →</button>` : '');
            statsEl.before(box);
        }
    },

    // Universal Next-Turn Enemy Intent Peek (gives players 1-turn tactical foresight on Normal & Pro Hard!)
    syncNextMove() {
        const box = document.getElementById('enemy-box');
        if (!box) return;
        let pill = box.querySelector('.th-next-move');
        const hide = S.screen !== 'fight' || S._finished || !S.enemy || S.enemy.hp <= 0 ||
            (typeof Palace !== 'undefined' && Palace.inside(S.enemy)) ||
            S.enemy.name === Duel?.guardian?.name;
        if (hide) {
            pill?.remove();
            return;
        }
        const foe = S.enemy;
        // Predict next turn's move via a read-only enemy clone with phaseIdx + 1 (clear one-turn jam/rebound flags!)
        const halfTriggeredNow = !foe.berserked && !foe.isBoss && (foe.bell || foe.hp <= foe.maxHp / 2);
        const clone = { ...foe, phaseIdx: (foe.phaseIdx || 0) + (halfTriggeredNow ? 0 : 1), bell: false, jammed: false, rebound: false, berserked: foe.berserked || halfTriggeredNow };
        let next = null;
        try { next = G.nextEnemyMove(foe.hp, clone); } catch { next = null; }
        if (!next) { pill?.remove(); return; }

        const strike = G.enemyStrike(next, { ...S, enemy: clone, block: 0, cardsPlayedThisTurn: 0, playedGuard: false });
        const title = (next.lbl || 'Move').split(' — ')[0];
        let detail = '';
        let tone = 'normal';
        if (strike) {
            detail = strike.hits > 1 ? `${strike.perHit}×${strike.hits}` : `${strike.perHit} dmg`;
            if (next.strip) detail += ` · −${next.strip} Blk`;
            if (strike.damage >= 12 || strike.hits >= 3 || next.strip) tone = 'danger';
        } else if (next.type === 'def') {
            const defVal = next.val + (S._spin ? 0 : S.difficulty === 'panic' ? 6 : 2);
            detail = `+${defVal} Blk`;
            tone = 'safe';
        } else if (next.type === 'charge') {
            detail = `+${next.val} Charge`;
            tone = 'danger';
        } else {
            detail = next.type === 'tnt' ? 'Cost +1' : next.type === 'poison' ? 'Poison' : 'Special';
        }

        if (!pill) {
            pill = document.createElement('div');
            pill.className = 'th-next-move';
            pill.setAttribute('role', 'button');
            pill.setAttribute('tabindex', '0');
            pill.title = 'Click (or press I) to open full Enemy Move Cycle & Counter-Strategy Dossier!';
            pill.onclick = () => this.openEnemyDossier();
            pill.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.openEnemyDossier(); } };
            box.append(pill);
        }
        pill.dataset.tone = tone;
        pill.innerHTML = `<span>NEXT →</span><b>${title} · ${detail}</b><em class="th-peek-i" aria-hidden="true">I</em>`;
    },

    // Full Interactive Enemy Move Cycle & Counter-Strategy Dossier (Click #en-intent / NEXT → or press I)
    enemyCounterTip(name) {
        const tips = {
            'Cat Ninja': 'Block Turn 1 Twin Plunger Slash (4×2) to trigger a Riposte Parry and steal Moonpaw, or burst before his 3-hit Plunger Fan!',
            'Gut Goblin': 'Watch for Pickpocket (+1 Card Cost next turn) and Toot Cloud (Dizzy). Burst him before Snack Break heals +4 HP.',
            'Sludge Slug': 'High HP tank. Save multi-hits/pierce for Slime Coat (+15 Block) and guard hard on Sludge Slam (12 dmg).',
            'Tummy Troll': 'Tummy Rumble makes your next card add +2 Stress—play a cheap Calm/Block card right after it.',
            'Bloat Spirit': 'Siphon steals −1 Energy next turn. Spend your heavy 2-cost cards on the Siphon turn and brace for Poltergeist Parade (3×3).',
            'Cramp Demon': 'Lockup applies Vulnerable (+50% dmg taken)—either cleanse, over-block, or Weak-debuff him before Knot Strike lands!',
            'Cistern Warden': 'Pressure builds on Faultline Windup (+6 next hit) before Faultline bursts. Guard or Weak him right on the burst turn!',
            'Mireglass Oracle': 'Glass Miasma poisons & weakens you. Use Block/Skills during Weak turns and punish Refraction.',
            'Sump Leviathan': 'Riptide strips 5 Block BEFORE hitting—either anchor Block, over-block by 5+, or go full offense on Scale Shell turns.',
            'Porcelain Paladin': 'Break its Charge rhythm: guard Bidet Jetstream (multi-hit + charge) and chip through Chrome Guard.',
            'Suds Colossus': 'Full Rinse scrubs Poison/Weak/Vuln into extra Foam Block! Wait until right AFTER Full Rinse to commit big debuffs.',
            'Three-Ply Trickster': 'Ribbon Snare makes cards cost +1 next turn—bank 0-cost cards or Energy skills for that turn and parry Three-Ply Flurry (3×3).',
            'Goldie the Unflushable': 'Hold your Duel summon and charge Limit for Turn 2—firing Crown Fusion turns The Great Flush into a +4 HP Royal Pardon!',
            'Admiral Quack': 'Follow his Bathhouse rule to reflect his signature for massive burst; at ≤50% HP Ironclad Mk II unleashes Plunger Broadsides & Boiler Ram (strip 4 Block).',
            'Madame Mousse': 'Reflect her Steam Court spell early; once War Empress awakens at ≤50% HP, save Block for Scalding Plasma Trident (Dizzy) & Boil-Over Maelstrom.',
            'Count Lintula': 'Reflect his static curse to crack his guard; at ≤50% HP Nosferatu slams hard with Static Lint Scythe & Blood-Static Storm.',
            'Inspector Rinse': 'Watch for Fare Lockdown (+1 card cost) on the Midnight Line; at ≤50% HP Overclocked fires 4×4 TP-Gatling Barrage—stack Block to Parry!',
            'Duchess Downpour': 'Over-block by 6+ against Quad Monsoon Torrent (strips 6 Block first) and watch for Storm Kraken’s 4×4 Hydro-Cannons at ≤50% HP!',
            'Pip the Piper': 'Each HP hit silences one note on his flute—land 3 hits on Turn 1 to cancel his opening concert completely!',
            'The Hush': 'Never waste Energy in the Ninth Stall. Pair Companion Tag-Ins with Fusion/Limits to interrupt its Eclipse!',
            'The Mega Cat': 'Track the ⚡ Fury notch (70% Pro Hard / 60% Normal)! Don’t push Phase II on an empty Block turn—burst past it with Guard or Limit ready.'
        };
        return tips[name] || 'Check the exact move order below: stack Block on heavy multi-hit turns to score Riposte Parries and burn big combos on Defense turns.';
    },

    formatPhaseRow(phase, clone, tag) {
        if (!phase) return '';
        const strike = G.enemyStrike(phase, { ...S, enemy: clone, block: 0, cardsPlayedThisTurn: 0, playedGuard: false });
        const title = (phase.lbl || 'Move').split(' — ')[0];
        let effect = '';
        let tone = 'util';
        if (strike) {
            tone = (strike.damage >= 12 || strike.hits >= 3 || phase.strip) ? 'danger' : 'atk';
            effect = strike.hits > 1 ? `⚔ ${strike.perHit} × ${strike.hits} (${strike.perHit * strike.hits} dmg)` : `⚔ ${strike.perHit} dmg`;
            if (phase.strip) effect += ` · Strips ${phase.strip} Blk`;
            if (phase.weak) effect += ` · Weak ${phase.weak}`;
            if (phase.dizzy) effect += ' · Dizzy';
        } else if (phase.type === 'def' || phase.type === 'pump' || phase.type === 'rinse') {
            tone = 'def';
            const defVal = (phase.val || 0) + (S._spin ? 0 : S.difficulty === 'panic' ? 6 : 4);
            effect = `🛡 +${defVal} Block${phase.type === 'rinse' ? ' · Scrubs debuffs' : phase.type === 'pump' ? ' · Charges Slam' : ''}`;
        } else if (phase.type === 'charge') {
            tone = 'danger';
            effect = `⚡ +${phase.val} Charge to next burst`;
        } else if (phase.type === 'tnt') {
            tone = 'debuff';
            effect = '⛓ All cards cost +1 Energy next turn';
        } else if (phase.type === 'poison' || phase.type === 'miasma') {
            tone = 'debuff';
            effect = `☠ +${phase.val || 2} Poison${phase.weak ? ` · Weak ${phase.weak}` : ''}`;
        } else if (phase.type === 'drain') {
            tone = 'debuff';
            effect = `🔋 Steals −${phase.val || 1} Energy next turn`;
        } else if (phase.type === 'vuln') {
            tone = 'danger';
            effect = `🎯 Applies ${phase.val || 2} Vulnerable (+50% dmg)`;
        } else if (phase.type === 'stomach') {
            tone = 'debuff';
            effect = '💢 Next card adds +2 Stress';
        } else if (phase.type === 'snack') {
            tone = 'def';
            effect = `🍖 Heals +${phase.val || 4} HP · +${phase.block || 4} Block`;
        } else {
            effect = phase.lbl || 'Special maneuver';
        }
        return `<div class="th-dossier-row" data-tone="${tone}${tag ? ' ' + tag : ''}">` +
            `<span class="th-dossier-tag">${tag === 'now' ? '▶ NOW' : tag === 'next' ? '⏭ NEXT' : tag === 'phase2' ? '⚡ PHASE II' : '• CYCLE'}</span>` +
            `<strong>${title}</strong><em>${effect}</em></div>`;
    },

    openEnemyDossier() {
        if (S.screen !== 'fight' || !S.enemy) return false;
        const foe = S.enemy;
        const clone = { ...foe };
        const diffLbl = S.difficulty === 'panic' ? 'PRO HARD' : 'NORMAL';
        const curMove = G.nextEnemyMove(foe.hp, foe);
        const halfNow = !foe.berserked && !foe.isBoss && (foe.bell || foe.hp <= foe.maxHp / 2);
        const nextClone = { ...foe, phaseIdx: (foe.phaseIdx || 0) + (halfNow ? 0 : 1), bell: false, berserked: foe.berserked || halfNow };
        const nextMove = G.nextEnemyMove(foe.hp, nextClone);

        let rowsHtml = '';
        if (foe.isBoss && typeof BOSS_PHASES !== 'undefined') {
            const p1 = foe.phaseTwo ? BOSS_ENRAGED_PHASES : BOSS_PHASES;
            const curIdx = (foe.phaseIdx || 0) % p1.length;
            const nextIdx = ((foe.phaseIdx || 0) + 1) % p1.length;
            rowsHtml += p1.map((m, i) => this.formatPhaseRow(Regent.attack(m, foe), clone, i === curIdx ? 'now' : i === nextIdx ? 'next' : '')).join('');
            if (!foe.phaseTwo && typeof BOSS_ENRAGED_PHASES !== 'undefined') {
                const thresh = Math.round((typeof Regent !== 'undefined' ? Regent.threshold() : 0.55) * 100);
                rowsHtml += `<div class="th-dossier-sep">⚡ Phase II Enraged Rotation (Triggers at ≤ ${thresh}% HP)</div>`;
                rowsHtml += BOSS_ENRAGED_PHASES.map(m => this.formatPhaseRow(m, clone, 'phase2')).join('');
            }
        } else if (typeof Palace !== 'undefined' && Palace.inside(foe) && Array.isArray(foe.phases || Palace.lord?.phases)) {
            const pList = foe.phases || Palace.lord.phases;
            const curIdx = (foe.phaseIdx || 0) % pList.length;
            const nextIdx = (curIdx + 1) % pList.length;
            rowsHtml += pList.map((m, i) => this.formatPhaseRow(m, clone, i === curIdx ? 'now' : i === nextIdx ? 'next' : '')).join('');
            rowsHtml += `<div class="th-dossier-sep">${foe.phaseTwo ? '⚡ PHASE II ACTIVE: Crowned Leviathan (+12 Block, +2 STR, Imperial moves!)' : '⚡ Phase II @ ≤50% HP: Crowned Leviathan (+12 Block, +2 STR, +2 dmg moves) · Crown Fusion pardons Great Flush!'}</div>`;
        } else if (Array.isArray(foe.phases) && foe.phases.length && !foe.rival && foe.name !== Duel?.guardian?.name) {
            const curIdx = (foe.phaseIdx || 0) % foe.phases.length;
            const nextIdx = ((foe.phaseIdx || 0) + 1) % foe.phases.length;
            rowsHtml += foe.phases.map((m, i) => this.formatPhaseRow(m, clone, i === curIdx && !halfNow ? 'now' : i === nextIdx ? 'next' : '')).join('');
            const p2Set = !foe.phaseTwo && typeof BossPhases !== 'undefined' && typeof PartySurvival !== 'undefined' && PartySurvival.isTwoPhaseFoe(foe) ? BossPhases.PHASE2_MOVESETS?.[foe.name] : null;
            if (p2Set) {
                const p2Form = BossPhases.formFor?.(foe);
                rowsHtml += `<div class="th-dossier-sep">⚡ Phase II Transformation Intel (≤ 50% HP → ${p2Form?.title || 'Enraged Form'} · +10 Block, +2 STR)</div>`;
                rowsHtml += p2Set.map(m => this.formatPhaseRow(m, clone, 'phase2')).join('');
            } else if (!foe.berserked) {
                rowsHtml += `<div class="th-dossier-sep">🔥 Half-HP Trigger (≤ 50% HP)</div>`;
                rowsHtml += this.formatPhaseRow({ type: 'atk', val: 12 - (foe.atkBonus || 0) + (foe.ascensionAttackBonus || 0), lbl: 'BERSERK — Heavy Enraged Strike' }, clone, 'phase2');
            }
        } else {
            if (curMove) rowsHtml += this.formatPhaseRow(curMove, clone, 'now');
            if (nextMove && nextMove !== curMove) rowsHtml += this.formatPhaseRow(nextMove, nextClone, 'next');
            const p2Set = !foe.phaseTwo && typeof BossPhases !== 'undefined' ? BossPhases.PHASE2_MOVESETS?.[foe.name] : null;
            if (p2Set) {
                const p2Form = BossPhases.formFor?.(foe);
                rowsHtml += `<div class="th-dossier-sep">⚡ Phase II Transformation Intel (≤ 50% HP → ${p2Form?.title || 'Overboiled Form'} · +10 Block, +2 STR)</div>`;
                rowsHtml += p2Set.map(m => this.formatPhaseRow(m, clone, 'phase2')).join('');
            }
        }

        const buffs = Object.entries(foe.buffs || {}).filter(([, v]) => v > 0).map(([k, v]) => `${k.toUpperCase()} ${v}`).join(' · ') || 'None';
        const p2Form = foe.phaseTwo && typeof BossPhases !== 'undefined' ? BossPhases.formFor?.(foe) : null;
        const portrait = (typeof FIGHT_BOX_ART !== 'undefined' && FIGHT_BOX_ART[foe.name]?.art) || foe.sprite || '';
        const portraitHtml = p2Form?.sheet
            ? `<span class="th-dossier-img th-dossier-p2" title="${p2Form.title}"><i style="display:block;width:100%;height:100%;background:url('${p2Form.sheet}') 0% 0% / ${(p2Form.frames || 6) * 100}% 400% no-repeat;filter:drop-shadow(0 0 8px rgba(255,208,88,.65))"></i></span>`
            : portrait ? `<span class="th-dossier-img"><img src="${portrait}" alt="${foe.name}"></span>` : '';
        const threshText = foe.isBoss
            ? (foe.phaseTwo ? '⚡ Phase II Active' : `⚡ Phase II @ ${Math.round((typeof Regent !== 'undefined' ? Regent.threshold() : 0.55) * 100)}% HP (${Math.ceil(foe.maxHp * (typeof Regent !== 'undefined' ? Regent.threshold() : 0.55))} HP)`)
            : foe.phaseTwo ? `⚡ Phase II · ${p2Form?.title || 'Enraged'}` : foe.berserked ? '🔥 Berserk Triggered' : `🔥 Half-HP Trigger @ ${Math.floor(foe.maxHp / 2)} HP`;

        G.popShow(`🔍 Tactical Dossier · ${p2Form?.title || foe.name}`,
            `<section class="th-dossier-modal">` +
            `<div class="th-dossier-head">` +
            portraitHtml +
            `<div class="th-dossier-meta">` +
            `<div class="th-dossier-badges"><span>HP ${foe.hp}/${foe.maxHp}</span><span>🛡 Block ${foe.block || 0}</span><span>${diffLbl}</span><span>${threshText}</span></div>` +
            `<small>Active Statuses: <b>${buffs}</b></small>` +
            `<p class="th-dossier-tip">💡 ${this.enemyCounterTip(foe.name)}</p>` +
            `</div></div>` +
            `<div class="th-dossier-list">${rowsHtml}</div>` +
            `</section>`, null, 'Back to Fight');
        SFX.play?.('click');
        return true;
    },

    // Interactive Combat Hotkey Cheat-Sheet Overlay (? button in HUD or press ? / F1)
    openHotkeys() {
        const groups = [
            { title: 'Core Combat', keys: [
                ['1 – 9 / 0', 'Play hand card slot 1–10 immediately'],
                ['Enter', 'End Turn (with Smart Safety Guardrail)'],
                ['Z / X', 'Free Companion Tag-In (Slot 1 / Slot 2)'],
                ['M', 'Cycle Tactical Squad Formation (Phalanx / Blitz / Tempo)'],
                ['B', 'Trigger Interactive Arena Biome Prop (1×/fight, 0 Energy)'],
                ['F', 'Sacred Flush finisher (when Stress & stance ready)']
            ]},
            { title: 'Overdrives & Limits', keys: [
                ['D', 'Open Duel Summon / Fire Crown Fusion'],
                ['U', 'Compare & preview all Limit Breaks'],
                ['P / Q / W / R', 'Hero Limit · Ally 1 · Ally 2 · Duo Ultimate'],
                ['V', 'Open Countercall Assist preview']
            ]},
            { title: 'Tactical Intel & Speed', keys: [
                ['I / A', 'Enemy Move Dossier · Your Hero Arsenal & Build'],
                ['E / S', 'Field Supplies (Heal/Revive) · Turbo Speed (1×/1.5×)'],
                ['Space', 'Corridor Quick-Dash (zip to next encounter / gate)'],
                ['T / L / G', 'Turn Plan · Battle Log · Field Guide Scout'],
                ['? / Esc', 'Open this Hotkey Sheet · Close any modal']
            ]},
            { title: '🎮 Plug & Play Controller (Xbox / PS / Deck)', keys: [
                ['D-Pad / Stick', 'Navigate cards, map nodes & corridors'],
                ['A / B', 'Play focused card or select · Close modal'],
                ['X / Y', 'Field Kit Supplies · Enemy Move Dossier'],
                ['LB / RB / Start', 'Duel Fusion · Limit Breaks · End Turn']
            ]}
        ];
        const html = groups.map(g =>
            `<div class="th-hk-group"><h4>${g.title}</h4>` +
            g.keys.map(([k, d]) => `<div class="th-hk-row"><kbd>${k}</kbd><span>${d}</span></div>`).join('') +
            `</div>`
        ).join('');
        G.popShow('⌨️ Combat Controls & Hotkeys',
            `<section class="th-hk-modal">${html}</section>`, null, 'Got it');
        SFX.play?.('click');
        return true;
    },

    // Live Hero Arsenal & Build Overview Modal (Click Hero Header, Map Build btn, or press A in Combat)
    openHeroArsenal() {
        if (!S.hero || (S.screen !== 'fight' && S.screen !== 'map')) return false;
        const skin = typeof Progression !== 'undefined'
            ? (Progression.SKINS[S._activeSkinId] || Progression.activeSkin())
            : { name: 'Scarred Veteran', portrait: 'assets/sprites/hero_cat_veteran_portrait.webp', tag: 'DEFAULT', perk: 'Baseline stats' };
        const weapon = (S._weaponChoices || []).find(w => w.id === S.weapon);
        const bond = typeof Legacy !== 'undefined' ? Legacy.bond() : null;
        const arch = S.dietaryArchetype || { name: 'Standard Digestion', tag: 'BALANCED', desc: 'Neutral rhythm' };
        const charms = (S.charms || []).map(id => typeof RUN_CHARMS !== 'undefined' && RUN_CHARMS[id] ? `<li><b>${RUN_CHARMS[id].name}</b> — ${RUN_CHARMS[id].desc}</li>` : '').filter(Boolean);
        const boons = (S.boons || []).map(id => typeof RUN_BOONS !== 'undefined' && RUN_BOONS[id] ? `<li><b>${RUN_BOONS[id].name}</b> — ${RUN_BOONS[id].desc}</li>` : '').filter(Boolean);
        const activeMuts = typeof Progression !== 'undefined' && Progression.activeMutators ? Progression.activeMutators() : [];
        const mutHtml = activeMuts.length
            ? `<p class="th-dossier-tip" style="border-left-color:#c888ff">${S._customMutators?.length ? '🧪 Sandbox Mutators' : '📅 Daily Mutator'}: ${activeMuts.map(m => `<b>${m.em} ${m.name}</b> — ${m.desc}`).join(' · ')}</p>`
            : '';
        const allCards = [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])];
        const avgCost = allCards.length ? (allCards.reduce((sum, inst) => sum + (Number(cardDataForInstance(inst)?.cost) || 0), 0) / allCards.length).toFixed(2) : '0.00';

        const alliesHtml = (S.companions || []).length
            ? S.companions.map(c => {
                const v = typeof PartySurvival !== 'undefined' ? PartySurvival.vital(c.id) : null;
                const hpStr = v ? (v.ko ? ' · ☠️ KO' : ` · ♥ ${v.hp}/${v.maxHp}`) : '';
                return `<span class="th-ars-pill${v?.ko ? ' muted' : ''}">🐾 ${c.name}${hpStr}</span>`;
            }).join('')
            : '<span class="th-ars-pill muted">Solo Run</span>';
        const sup = typeof FieldKit !== 'undefined' ? FieldKit.ensure(S) : S.supplies;
        const supLine = sup ? `<p class="th-ars-mono">🎒 Belt: ${sup.potion || 0}🧪 · ${sup.phoenix || 0}🔥 · ${sup.aegis || 0}🛡 · ${sup.espresso || 0}⚡</p>` : '';

        G.popShow(`⚔️ Hero Arsenal · ${skin.name}`,
            `<section class="th-dossier-modal">` +
            `<div class="th-dossier-head">` +
            `<span class="th-dossier-img"><img src="${skin.portrait}" alt="${skin.name}"></span>` +
            `<div class="th-dossier-meta">` +
            `<div class="th-dossier-badges">` +
            `<span>HP ${S.hero.hp}/${S.hero.maxHp}</span><span>🛡 Blk ${S.block || 0}</span>` +
            `<span>STR ${(S.hero.str || 0) + (S.hero.buffs?.strength || 0)}</span><span>INT ${S.hero.int || 0}</span>` +
            `<span>Lv.${S.heroLevel || 1}</span><span>💰 ${S.atp || 0} ATP</span>` +
            `</div>` +
            `<small>Skin Passive: <b>${skin.perk}</b></small>` +
            mutHtml +
            `</div></div>` +
            `<div class="th-ars-grid">` +
            `<div class="th-ars-box"><h4>🗡 Weapon &amp; Archetype ${typeof CommandHub !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:6px" onclick="CommandHub.openModal()">⚡ Hub</button>' : ''}${typeof CardCodex !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="CardCodex.openModal()">📚 81</button>' : ''}${typeof WeaponEvolution !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="WeaponEvolution.openModal()">⚔️ Evo</button>' : ''}${typeof ArmoryWing !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="ArmoryWing.openModal()">⚒️ Armory</button>' : ''}${typeof TrophyHall !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="TrophyHall.openModal()">🏆 50</button>' : ''}${typeof PerfGuard !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="PerfGuard.openModal()">⚡ Perf</button>' : ''}</h4>` +
            `<p><b>${weapon?.name || 'Battle Plunger'}</b> — ${weapon?.passive || 'Reliable combat stance.'}</p>` +
            `<p><b>${arch.name}</b> (${arch.tag}) — ${arch.desc}</p>` +
            (S._throneBlessingSummary ? `<p class="th-ars-gold">👑 Throne Perks: ${S._throneBlessingSummary}</p>` : '') +
            `</div>` +
            `<div class="th-ars-box"><h4>🐾 Party &amp; Deck Curve ${typeof DeckAnalytics !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:6px" onclick="DeckAnalytics.openModal()">📊 Curve</button>' : ''}${typeof CompanionTrees !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="CompanionTrees.openModal()">🐾 Trees</button>' : ''}${typeof Constellation !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="Constellation.openModal()">✨ Stars</button>' : ''}</h4>` +
            `<div class="th-ars-pills">${alliesHtml}</div>` +
            `<p>${bond ? `★ Bond <b>${bond[0]}</b>: ${bond[1]}` : 'No active Party Bond'}</p>` +
            `<p class="th-ars-mono">🎴 Draw: ${(S.deck || []).length} · ✋ Hand: ${(S.hand || []).length} · 🗑 Discard: ${(S.discard || []).length} · ⚡ ${avgCost} Avg</p>` +
            supLine +
            `</div>` +
            `<div class="th-ars-box"><h4>✨ Run Charms (${charms.length}) ${typeof CharmSynergies !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:6px" onclick="CharmSynergies.openCodex()">✨ Sets</button>' : ''}${typeof RelicFusion !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="RelicFusion.openModal(S)">⚗️ Fuse</button>' : ''}${typeof TurnReplay !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="TurnReplay.openModal()">🎬 Replay</button>' : ''}</h4>${typeof CharmSynergies !== 'undefined' ? CharmSynergies.hudHtml(S) : ''}${charms.length ? `<ul>${charms.join('')}</ul>` : '<p class="muted">None equipped yet — visit Monty’s Shop or win fights!</p>'}</div>` +
            `<div class="th-ars-box"><h4>🌀 Rift Boons (${boons.length}) ${typeof SealedDraft !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:6px" onclick="SealedDraft.start(S)">🎴 Sealed</button>' : ''}${typeof DeckBlueprints !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="DeckBlueprints.openModal(S)">📐 Decks</button>' : ''}${typeof CoopHotseat !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="CoopHotseat.openModal()">🤝 2P</button>' : ''}${typeof WeeklySpire !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="WeeklySpire.openModal()">📅 Weekly</button>' : ''}${typeof AffinityCodex !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="AffinityCodex.openModal(\'bonds\')">📖 Bonds</button>' : ''}${typeof ModSandbox !== 'undefined' ? '<button type="button" class="cs-set-pill" style="margin-left:4px" onclick="ModSandbox.openModal()">🧩 Mods</button>' : ''}</h4>${boons.length ? `<ul>${boons.join('')}</ul>` : '<p class="muted">No Rift Boons active — clear Elites or Rift nodes!</p>'}</div>` +
            `</div></section>`, null, S.screen === 'map' ? 'Back to Map' : 'Back to Fight');
        SFX.play?.('click');
        return true;
    },

    // Clickable Bristol Combat Stance Mastery Reference
    openBristolGuide() {
        if (S.screen !== 'fight') return false;
        const cur = S.bristolStance || 'log';
        const rows = [
            { id: 'pebble', range: 'Type 1–2', name: 'Compacted Pebble (ROCK FORM)', desc: 'All Block cards grant +50% Block. Paw-Slam adds Stun / heavy armor crush. Ideal for surviving multi-hit boss turns.' },
            { id: 'log', range: 'Type 3–4', name: 'Sacred Log (ZEN FORM)', desc: 'Draw +1 extra card every turn & Paw-Slam triggers at just 3 cards played instead of 4. Highest all-around efficiency.' },
            { id: 'spasm', range: 'Type 5–6', name: 'Soft Spasm (SURGE FORM)', desc: '1-cost Attack cards cost 0 Energy! Extreme burst combo potential, at the risk of +Stress buildup.' },
            { id: 'deluge', range: 'Type 7', name: 'Liquid Purge (OVERDRIVE)', desc: 'Volatile overdrive blasts with high bonus damage — watch Stress closely so you don’t hit 15/15 Accident!' }
        ];
        const html = rows.map(r =>
            `<div class="th-dossier-row" data-tone="${r.id === cur ? 'now' : 'util'}">` +
            `<span class="th-dossier-tag">${r.id === cur ? '▶ ACTIVE' : r.range}</span>` +
            `<strong>${r.name}</strong><em style="text-align:left;font-family:system-ui,sans-serif">${r.desc}</em></div>`
        ).join('');
        G.popShow('🧭 Bristol Stance Mastery Guide',
            `<section class="th-dossier-modal"><p class="th-dossier-tip">Current Bristol Score: <b>${(Number(S.bristol) || 3.5).toFixed(1)}</b> · Play Fiber/Block cards to shift lower (Pebble/Log) or Spicy/Coffee cards to surge higher (Spasm/Purge)!</p><div class="th-dossier-list">${html}</div></section>`,
            null, 'Back to Fight');
        SFX.play?.('click');
        return true;
    },

    // Highlight Companion Tag-In buttons if their free signature gives a LETHAL or PARRY this turn!
    syncClutchTags() {
        const btns = document.querySelectorAll('#hero-companions .tag-button');
        btns.forEach((btn, idx) => {
            btn.classList.remove('th-clutch');
            if (btn.disabled || S.screen !== 'fight' || S._turnEnding || S._finished || !S.enemy || S.enemy.hp <= 0) return;
            const ally = S.companions?.[idx];
            if (!ally?.starterCard) return;
            const inst = mkInst(ally.starterCard);
            const card = cardDataForInstance(inst);
            if (!card) return;
            try {
                const p = Folio.predict(inst, card, 0);
                if (p && (p.rolls.every(r => r.down) || p.rolls.every(r => r.parry))) {
                    btn.classList.add('th-clutch');
                }
            } catch {}
        });
    },

    // Stamp Role Tags & Build-Aware ★ SYNERGY Badges onto Victory Draft Cards!
    tagRewards(overlay) {
        if (!overlay || S._spin) return;
        const bond = typeof Legacy !== 'undefined' ? Legacy.bond() : null;
        const bondKind = bond?.[2] || '';
        const bondName = bond?.[0] || '';
        const weapon = (S._weaponChoices || []).find(w => w.id === S.weapon);
        const wPerk = weapon?.perk?.type || '';
        const arch = S.dietaryArchetype?.tag || '';

        // Duplicate count lookup so players see how many copies are already in their deck!
        const ownedCounts = {};
        [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])].forEach(inst => {
            ownedCounts[inst.cid] = (ownedCounts[inst.cid] || 0) + 1;
        });

        const cards = overlay.querySelectorAll('.reward-wrap .reward-card[data-cid]');
        cards.forEach((btn) => {
            btn.querySelector('.th-syn-row')?.remove();
            const cid = btn.dataset.cid;
            const card = cid ? CARDS[cid] : null;
            if (!card) return;

            let role = '⚔ STRIKE';
            if (card.type === 'block') role = '🛡 GUARD';
            else if (['scoville_hit', 'stress_hit'].includes(card.sp) || /hot|spicy|capsaicin/i.test(cid)) role = '🔥 SPICE';
            else if (['poison3', 'glass_dart', 'miasma'].includes(card.sp) || /poison|miasma/i.test(cid)) role = '☠ POISON';
            else if (['energy', 'draw', 'shift_bristol'].includes(card.sp) || /overclock|jitter|sugar/i.test(cid)) role = '⚡ TEMPO';
            else if (['morale', 'flora_heal', 'pressure', 'signature_spin'].includes(card.sp)) role = '✨ HEAL/CALM';
            else if (['vibe_scan', 'weak2', 'vuln2', 'slow'].includes(card.sp)) role = '🎯 DEBUFF';

            let syn = '';
            if (card.type === 'block' && ['guard', 'draw', 'heal', 'rain'].includes(bondKind)) syn = bondName;
            else if (card.type === 'attack' && ['energy', 'weak', 'poison', 'guard'].includes(bondKind) && (card.cost <= 1 || card.sp === 'twice')) syn = bondName;
            else if (card.type === 'skill' && ['cash', 'ward', 'poison', 'rain'].includes(bondKind)) syn = bondName;
            else if (role === '☠ POISON' && (wPerk === 'attackPoison' || bondKind === 'poison')) syn = 'Poison Build';
            else if (card.type === 'block' && (arch === 'COMPACTED BULK' || S.bristolStance === 'pebble')) syn = 'Pebble +50%';
            else if (card.cost === 0 && (bondKind === 'calm' || S.difficulty === 'panic')) syn = '0-Cost Combo';
            else if (card.sp === 'vibe_scan' || card.sp === 'vuln2' || card.sp === 'slow') syn = 'Pro Debuff';

            const owned = ownedCounts[cid] || 0;
            const isRareHeal = typeof PartySurvival !== 'undefined' && (PartySurvival.RARE_HEAL_IDS.has(cid) || PartySurvival.HEAL_SPECIALS.has(card.sp));
            const row = document.createElement('div');
            row.className = 'th-syn-row';
            row.innerHTML = `<span class="th-role-tag">${role}</span>` +
                (isRareHeal ? `<span class="th-rare-heal">✦ RARE HEAL</span>` : '') +
                (owned > 0 ? `<span class="th-owned-tag" title="You already carry ${owned} cop${owned === 1 ? 'y' : 'ies'} in your deck">×${owned} OWNED</span>` : `<span class="th-new-tag">NEW</span>`) +
                (syn ? `<span class="th-syn-badge" title="Combos with ${syn}">★ ${syn}</span>` : '');
            btn.append(row);
        });
    },

    // Live DMC-style Combat Efficiency Rank Meter in .f-hud
    syncLiveRank() {
        const hud = document.querySelector('#s-fight .f-hud');
        if (!hud) return;
        let badge = hud.querySelector('.th-live-rank');
        if (S.screen !== 'fight' || S._spin || S._finished || !S.enemy || S.enemy.hp <= 0) {
            badge?.remove();
            return;
        }
        const g = this.computeGrade();
        const prev = badge?.dataset.rank;
        if (!badge) {
            badge = document.createElement('button');
            badge.type = 'button';
            badge.className = 'th-live-rank';
            badge.setAttribute('aria-label', 'Live tactical efficiency grade — click for breakdown');
            badge.setAttribute('aria-haspopup', 'dialog');
            badge.onclick = () => this.openEfficiencyModal();
            const turnEl = document.getElementById('hud-turn');
            if (turnEl) turnEl.after(badge); else hud.append(badge);
        }
        badge.style.setProperty('--th-ink', g.ink);
        badge.dataset.rank = g.rank;
        badge.title = `Live Tactical Efficiency: ${g.pct}% (${g.rank}) — Click for full breakdown. Earn S+ (≥95%) for +12 Bonus ATP or S (≥88%) for +6 Bonus ATP!`;
        badge.innerHTML = `<b>${g.rank}</b><span>${g.pct}%</span>`;
        if (prev && prev !== g.rank && !(typeof Director !== 'undefined' && Director.reduced())) {
            badge.animate([
                { transform: 'scale(1.26)' }, { transform: 'scale(0.96)' }, { transform: 'scale(1)' }
            ], { duration: 280, easing: 'cubic-bezier(.16,.88,.26,1)' });
        }
    },

        // Clickable Live Tactical Mastery Breakdown Popover (Click S+ 100% badge in HUD)
    openEfficiencyModal() {
        if (S.screen !== 'fight' || !S.enemy) return false;
        const g = this.computeGrade();
        const f = this.fight || { startHp: S.hero?.hp || 15, wastedEnergy: 0, parries: 0, bonds: 0, overdrives: 0, intercepts: 0 };
        const hpLost = Math.max(0, (f.startHp || 0) - (S.hero?.hp || 0));
        const isHard = S.difficulty === 'panic';
        const rulesLine = isHard
            ? 'PRO HARD · Foes +75% HP · +5 ATK · 3+ unguarded cards add +4/hit · +0.60 Stress/turn · Fury @ 70%'
            : 'TACTICAL NORMAL · Foes +45% HP · +3 ATK · +4/+8/+12 Armor · 3+ unguarded cards add +2/hit · Fury @ 60%';

        G.popShow(`📊 Live Tactical Mastery · ${g.rank} (${g.pct}%)`,
            `<section class="th-dossier-modal">` +
            `<div class="th-ars-grid">` +
            `<div class="th-ars-box"><h4>🏆 Current Fight Telemetry</h4>` +
            `<p><b>Grade:</b> <span style="color:${g.ink};font-weight:900">${g.rank} · ${g.pct}%</span> — ${g.summary}</p>` +
            `<p><b>HP Lost:</b> ${hpLost} · <b>Wasted Energy:</b> ${f.wastedEnergy || 0}⚡</p>` +
            `<p><b>Riposte Parries:</b> ${f.parries || 0} · <b>Squad Intercepts:</b> ${f.intercepts || 0}</p>` +
            `<p><b>Overdrives / Limits:</b> ${f.overdrives || 0} · <b>Bond Procs:</b> ${f.bonds || 0}</p>` +
            `</div>` +
            `<div class="th-ars-box"><h4>💰 Victory Bonus Thresholds</h4>` +
            `<p class="th-ars-gold">★ S+ Rank (≥ 95%): +12 Bonus ATP &amp; Mastery Streak</p>` +
            `<p>★ S Rank (≥ 88%): +6 Bonus ATP</p>` +
            `<p class="th-ars-mono">Active Difficulty: ${rulesLine}</p>` +
            `</div></div></section>`, null, 'Back to Fight');
        SFX.play?.('click');
        return true;
    },

    // Pre-Run Tactical Readiness Strip in House Sidebar (Difficulty, Live Party Bond & Quick Throne Workshop!)
    syncHousePrep() {
        const card = document.querySelector('#s-house .sb-card-status');
        if (!card) return;
        let box = card.querySelector('.th-house-prep');
        if (!box) {
            box = document.createElement('div');
            box.className = 'th-house-prep';
            card.append(box);
        }
        const meta = typeof readThroneMeta === 'function' ? readThroneMeta() : { seals: 0, levels: {} };
        const diff = (typeof Tide !== 'undefined' && (Tide.selected || meta.difficulty)) || S.difficulty || 'chill';
        const isHard = diff === 'panic';
        const totalPerks = Object.values(meta.levels || {}).reduce((a, b) => a + (Number(b) || 0), 0);
        const maxPerks = (typeof THRONE_UPGRADES !== 'undefined' ? THRONE_UPGRADES.length : 6) * 3;
        const bond = typeof Legacy !== 'undefined' ? Legacy.bond() : null;
        const seed = typeof SeededRun !== 'undefined' ? SeededRun.current() : '';
        const today = typeof SeededRun !== 'undefined' ? SeededRun.today() : '';
        const seedHtml = typeof SeededRun !== 'undefined'
            ? `<div class="th-house-seed-row">` +
              `<button type="button" class="th-seed-toggle${seed ? ' active' : ''}" onclick="SeededRun.toggleDaily()" title="Toggle today’s deterministic Daily Seed (${today})">` +
              `${seed ? `🎲 SEED: ${seed}` : `🎲 Daily Seed (${today})`}</button>` +
              `<button type="button" class="th-seed-edit" onclick="SeededRun.openModal()" title="Enter a custom run seed">✎</button>` +
              `</div>`
            : '';
        box.innerHTML =
            `<div class="th-house-prep-row">` +
            `<span class="th-house-diff" data-mode="${isHard ? 'panic' : 'chill'}">${isHard ? 'PRO HARD · +75% HP · +5 ATK' : 'NORMAL · +45% HP · +3 ATK'}</span>` +
            `<button type="button" class="th-house-work" onclick="G.openThroneWorkshop()">👑 ${totalPerks}/${maxPerks} · ${meta.seals} Seals</button>` +
            `</div>` +
            seedHtml +
            `<div class="th-house-bond${bond ? '' : ' muted'}">${bond ? `★ ${bond[0]} · ${bond[1]}` : 'Pick 2 allies to awaken a Party Bond passive'}</div>`;

        // Attach interactive Starting House Meal-to-Card Build Planner button to .room-quick-bar
        const qbar = document.querySelector('#s-house .room-quick-bar');
        if (qbar) {
            let planBtn = document.getElementById('th-house-planner-btn');
            if (!planBtn) {
                planBtn = document.createElement('button');
                planBtn.type = 'button';
                planBtn.id = 'th-house-planner-btn';
                planBtn.className = 'rq-btn pg-skin-btn';
                planBtn.onclick = () => this.openHousePlanner();
                qbar.append(planBtn);
            }
            const ate = (S.foods || []).length;
            planBtn.textContent = `📋 Build Guide (${ate}/3)`;
            planBtn.title = 'Inspect every dish’s Opening Hand Lead Card, starter deck additions & live build synergies!';
        }
    },

    // Interactive Starting House Meal-to-Card & Starter Build Planner
    openHousePlanner() {
        const foods = Array.isArray(S.foods) ? S.foods : [];
        const skin = typeof Progression !== 'undefined' ? Progression.activeSkin?.() : null;
        const bond = typeof Legacy !== 'undefined' ? Legacy.bond() : null;
        const seed = typeof SeededRun !== 'undefined' ? SeededRun.current() : '';
        const wingFoods = {
            'Ghost Jerky': { wing: 'basement', room: 'Smokehouse Wing' },
            'Bone Broth': { wing: 'basement', room: 'Smokehouse Wing' },
            'Sludge Espresso': { wing: 'rooftop', room: 'Brew Lab Wing' },
            'Midnight Moonshine': { wing: 'rooftop', room: 'Brew Lab Wing' }
        };
        const baseRooms = {
            'Coffee': { room: 'kitchen', lbl: 'Kitchen' },
            'Taco': { room: 'kitchen', lbl: 'Kitchen' },
            'Salad': { room: 'dining', lbl: 'Dining' },
            'Pizza': { room: 'dining', lbl: 'Dining' },
            'Sushi': { room: 'dining', lbl: 'Dining' },
            'Burger': { room: 'kitchen', lbl: 'Kitchen' }
        };
        const fc = typeof FOOD_CARDS !== 'undefined' ? FOOD_CARDS : {};
        const allDishes = Object.keys(fc);
        const rows = allDishes.map(dish => {
            const cids = fc[dish] || [];
            if (!cids.length) return '';
            const wf = wingFoods[dish];
            const unlocked = !wf || (typeof Progression !== 'undefined' && Progression.isUnlocked?.('wing', wf.wing));
            const eaten = foods.includes(dish);
            const leadName = (typeof CARDS !== 'undefined' && CARDS[cids[0]]?.name) || cids[0];
            const cardTags = cids.map((cid, i) => {
                const c = typeof CARDS !== 'undefined' ? CARDS[cid] : null;
                const nm = c?.name || cid;
                const tp = c?.type || 'attack';
                return `<span class="va-plan-card" data-type="${tp}">${i === 0 ? '★ ' : ''}${nm}</span>`;
            }).join('');
            const loc = wf
                ? (unlocked ? `<button type="button" class="va-plan-go" onclick="document.getElementById('game-popover')?.hidePopover?.();Progression.openHouseWing('${wf.wing}')">${wf.room} →</button>` : `<span class="va-plan-lock">🔒 ${wf.room}</span>`)
                : baseRooms[dish]
                    ? `<button type="button" class="va-plan-go" onclick="document.getElementById('game-popover')?.hidePopover?.();G.teleportRoom('${baseRooms[dish].room}')">${baseRooms[dish].lbl} →</button>`
                    : '';
            return `<div class="va-plan-row${eaten ? ' is-eaten' : ''}${unlocked ? '' : ' is-locked'}">` +
                `<div class="va-plan-head"><strong>${dish}${eaten ? ' <span class="va-eaten-tag">✓ EATEN</span>' : ''}</strong>` +
                `<span class="va-plan-lead">Opening Draw: <b>${leadName}</b></span>${loc}</div>` +
                `<div class="va-plan-cards">${cardTags}</div></div>`;
        }).join('');

        const firstDish = foods[0];
        const firstLead = firstDish && fc[firstDish]?.[0] && typeof CARDS !== 'undefined' ? CARDS[fc[firstDish][0]]?.name : 'Pick your first dish to set Turn 1 Lead Card';
        const html = `<section class="va-planner-modal">` +
            `<div class="va-planner-banner">` +
            `<div><span>HERO SKIN</span><b>${skin?.name || 'Scarred Veteran'}</b></div>` +
            `<div><span>MEALS SEALED</span><b>${foods.length} / 3${firstDish ? ` · Lead: ${firstLead}` : ''}</b></div>` +
            `<div><span>PARTY BOND</span><b>${bond ? bond[0] : 'Choose 2 Allies'}</b></div>` +
            `${seed ? `<div><span>ACTIVE SEED</span><b>🎲 ${seed}</b></div>` : ''}` +
            `</div>` +
            `<div class="va-plan-actions">` +
            `<p class="va-plan-note">Your <b>1st dish</b> puts its <b>★ Lead Card</b> on top of your opening Turn 1 hand. Mix up to 3 dishes (or unlocked Wing recipes) to sculpt your starter archetype!</p>` +
            `<button type="button" class="va-chaos-btn" onclick="TacticsHUD.chaosDraftHouse()" title="Randomly roll 3 available dishes + 2 unlocked Companions for an instant chaos build!">🎲 Chaos Draft Build</button>` +
            `</div>` +
            `<div class="va-plan-list">${rows}</div></section>`;
        G.popShow('📋 Starting House · Meal & Starter-Deck Planner', html, null, 'Back to Cottage');
        SFX.play?.('click');
        return true;
    },

    // Wave XXV: 1-Click Starting House Chaos Build Randomizer (rolls 3 dishes + 2 unlocked allies)
    chaosDraftHouse() {
        const baseDishes = ['Coffee', 'Taco', 'Salad', 'Pizza', 'Sushi', 'Burger'].filter(d => typeof FOOD_CARDS !== 'undefined' && FOOD_CARDS[d]);
        const pool = [...baseDishes];
        if (typeof Progression !== 'undefined') {
            if (Progression.isUnlocked?.('wing', 'basement')) pool.push('Ghost Jerky', 'Bone Broth');
            if (Progression.isUnlocked?.('wing', 'rooftop')) pool.push('Sludge Espresso', 'Midnight Moonshine');
        }
        const pickedFoods = [];
        while (pickedFoods.length < 3 && pool.length) {
            pickedFoods.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        }
        S.foods = pickedFoods;
        // Pick 2 random unlocked companions
        if (typeof COMPANIONS !== 'undefined') {
            const unlockedComps = Object.values(COMPANIONS).filter(c => {
                if (typeof Progression === 'undefined') return true;
                return Progression.isUnlocked?.('companion', c.id) !== false;
            });
            const compPool = [...unlockedComps];
            const squad = [];
            while (squad.length < 2 && compPool.length) {
                squad.push(compPool.splice(Math.floor(Math.random() * compPool.length), 1)[0]);
            }
            if (squad.length) { S.companions = squad; S._partyChosen = true; }
        }
        try { G.updateHouseStatus?.(); } catch (_) {}
        try { Progression?.syncHouseUI?.(); } catch (_) {}
        this.syncHousePrep();
        this.openHousePlanner();
        SFX.loot?.();
        return { foods: [...S.foods], companions: (S.companions || []).map(c => c.name) };
    },

    // Smart Tactical Recommendation Badges inside Monty's Shop
    enhanceShop() {
        const list = document.getElementById('shop-items');
        if (!list) return;
        if (list.dataset.tab === 'stock') {
            const lowHp = S.hero && S.hero.maxHp > 0 && (S.hero.hp / S.hero.maxHp) <= 0.65;
            const hasKoAlly = typeof PartySurvival !== 'undefined' && (S.companions || []).some(c => PartySurvival.isKo(c.id));
            const healBtn = list.querySelector('button[data-buy="potion"]:not(:disabled), button[data-buy="heal"]:not(:disabled)');
            if (lowHp && healBtn && !healBtn.querySelector('.th-shop-tag')) {
                healBtn.querySelector('strong')?.insertAdjacentHTML('beforeend', '<span class="th-shop-tag th-shop-warn">⚠ LOW HP</span>');
            }
            if (hasKoAlly) {
                ['phoenix', 'triage'].forEach(k => {
                    const btn = list.querySelector(`button[data-buy="${k}"]:not(:disabled)`);
                    if (btn && !btn.querySelector('.th-shop-tag')) {
                        btn.querySelector('strong')?.insertAdjacentHTML('beforeend', '<span class="th-shop-tag th-shop-warn">☠ ALLY KO</span>');
                    }
                });
            }
            const fuseBtn = list.querySelector('button[data-tab="fuse"]:not(:disabled)');
            if (fuseBtn && typeof Shop !== 'undefined' && Shop.fusions?.().some(f => !f.missing.length) && !fuseBtn.querySelector('.th-shop-tag')) {
                fuseBtn.querySelector('strong')?.insertAdjacentHTML('beforeend', '<span class="th-shop-tag th-shop-go">★ READY</span>');
            }
            if (typeof CharmSynergies !== 'undefined' && typeof Shop !== 'undefined' && Shop.charm) {
                const cBtn = list.querySelector('#shop-charm-btn');
                const badge = CharmSynergies.shopBadgeFor(Shop.charm, S);
                if (cBtn && badge && !cBtn.querySelector('.cs-shop-tag')) {
                    cBtn.querySelector('strong')?.insertAdjacentHTML('beforeend',
                        `<span class="cs-shop-tag${badge.strong ? ' is-strong' : ''}" style="--cs-ink:${badge.set.ink}">${badge.label}</span>`);
                }
            }
        }
    },

    // Smart End-Turn Safety Guardrail (non-blocking visual cue preventing Pro Hard misclicks!)
    syncEndTurn() {
        const btn = document.getElementById('btn-end-turn');
        if (!btn) return;
        if (S.screen !== 'fight' || S._turnEnding || S._ultimateAnimating || S._finished || !S.enemy || S.enemy.hp <= 0) {
            delete btn.dataset.warn;
            if (!S._turnEnding) btn.textContent = 'END TURN ↵';
            return;
        }
        const strike = G.enemyStrike(G.nextEnemyMove());
        const staggered = !S._spin && typeof BreakGauge !== 'undefined' && BreakGauge.isStaggered(S.enemy);
        const targetAlly = typeof PartySurvival !== 'undefined' ? PartySurvival.currentTarget() : null;
        const heroLethal = !staggered && !targetAlly && !!(strike && (strike.damage >= S.hero.hp || (strike.damage > 0 && S.stress >= 15)));
        const allyLethal = !staggered && !!targetAlly && !!(strike && strike.damage >= targetAlly.hp);
        const crownReady = typeof Crown !== 'undefined' && !!Crown.pair();
        const reqCharge = S.bristolStance === 'log' ? 3 : 4;
        const limitReady = !S.pounceUsedThisTurn && (S.pounceCharge || 0) >= reqCharge;
        const playableLeft = (S.energy || 0) > 0 && Array.isArray(S.hand) && S.hand.some(inst => {
            const c = cardDataForInstance(inst);
            return c && G.handCost(inst, c) <= S.energy;
        });

        const setWarn = (warn, sub, tip) => {
            btn.dataset.warn = warn;
            btn.innerHTML = `<span class="th-end-main">END TURN</span><span class="th-end-sub">${sub}</span>`;
            btn.title = tip;
        };
        if (heroLethal) {
            setWarn('lethal', '⚠ LETHAL', 'Warning: ending turn now risks lethal damage! Check Block, Parry, Supplies (E), Tag-In, or Limits.');
        } else if (allyLethal) {
            setWarn('lethal', `⚠ ${targetAlly.name.toUpperCase()} KO`, `Warning: ${targetAlly.name} will be knocked out! Play Block or use an Aegis Flask / Potion (E).`);
        } else if (crownReady) {
            setWarn('overdrive', '★ FUSION', 'Crown Fusion is FREE this turn (press D)!');
        } else if (limitReady) {
            setWarn('overdrive', '★ LIMIT', 'A Limit Break is charged and FREE this turn (press U or P/Q/W/R)!');
        } else if (playableLeft) {
            setWarn('energy', `⚡${S.energy} LEFT`, `You still have ${S.energy} Energy and playable cards in hand.`);
        } else {
            delete btn.dataset.warn;
            btn.textContent = 'END TURN ↵';
            btn.title = 'End your turn (Enter)';
        }
    },

    // Map Header Full-Deck Inspector Button + Live Run Efficiency Badge
    syncMap() {
        const tools = document.querySelector('#s-map .route-tools');
        if (!tools) return;
        const allCards = [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])];
        let deckBtn = document.getElementById('map-deck-btn');
        if (!deckBtn) {
            deckBtn = document.createElement('button');
            deckBtn.type = 'button';
            deckBtn.id = 'map-deck-btn';
            deckBtn.className = 'map-bestiary';
            deckBtn.setAttribute('aria-haspopup', 'dialog');
            deckBtn.setAttribute('aria-controls', 'game-popover');
            deckBtn.onclick = () => this.openDeckModal();
            tools.prepend(deckBtn);
        }
        deckBtn.textContent = `Deck (${allCards.length})`;

        let buildBtn = document.getElementById('map-build-btn');
        if (!buildBtn) {
            buildBtn = document.createElement('button');
            buildBtn.type = 'button';
            buildBtn.id = 'map-build-btn';
            buildBtn.className = 'map-bestiary';
            buildBtn.setAttribute('aria-haspopup', 'dialog');
            buildBtn.setAttribute('aria-controls', 'game-popover');
            buildBtn.onclick = () => this.openHeroArsenal();
            deckBtn.after(buildBtn);
        }
        const relicCnt = (S.charms?.length || 0) + (S.boons?.length || 0);
        buildBtn.textContent = `⚔ Build${relicCnt ? ` (${relicCnt})` : ''}`;
        buildBtn.title = 'Inspect your live Hero Skin, Weapon, Party Bond, Charms, Boons & Deck Curve!';

        let archBtn = document.getElementById('map-archive-btn');
        const archCnt = typeof VeteranArchive !== 'undefined' ? VeteranArchive.read().length : 0;
        if (archCnt > 0) {
            if (!archBtn) {
                archBtn = document.createElement('button');
                archBtn.type = 'button';
                archBtn.id = 'map-archive-btn';
                archBtn.className = 'map-bestiary';
                archBtn.setAttribute('aria-haspopup', 'dialog');
                archBtn.setAttribute('aria-controls', 'game-popover');
                archBtn.onclick = () => VeteranArchive.open('all');
                buildBtn.after(archBtn);
            }
            archBtn.textContent = `📜 Runs (${archCnt})`;
            archBtn.title = 'Open Veteran Run Archive & Copyable Build Cards!';
        } else {
            archBtn?.remove();
        }

        let rankChip = document.getElementById('map-rank-chip');
        const rt = S._runTactics;
        if (rt && rt.fights > 0) {
            const avg = Math.round(rt.pctSum / rt.fights);
            const { rank, ink } = this.rankFromPct(avg);
            if (!rankChip) {
                rankChip = document.createElement('span');
                rankChip.id = 'map-rank-chip';
                rankChip.className = 'th-live-rank';
                tools.prepend(rankChip);
            }
            rankChip.style.setProperty('--th-ink', ink);
            rankChip.title = `Run Tactical Average: ${avg}% across ${rt.fights} fight${rt.fights === 1 ? '' : 's'} (${rt.sRanks} S-Rank, ${rt.parries} Parries)`;
            rankChip.innerHTML = `<b>${rank}</b><span>${avg}% AVG</span>`;
        } else {
            rankChip?.remove();
        }

        let loopChip = document.getElementById('map-loop-chip');
        const lpMap = this.loopProfile(S.endlessLoop);
        if (lpMap) {
            if (!loopChip) {
                loopChip = document.createElement('span');
                loopChip.id = 'map-loop-chip';
                tools.prepend(loopChip);
            }
            loopChip.textContent = lpMap.short;
            loopChip.title = lpMap.desc;
        } else {
            loopChip?.remove();
        }
        let seedChip = document.getElementById('map-seed-chip');
        const activeSeed = typeof SeededRun !== 'undefined' ? SeededRun.current() : '';
        if (activeSeed) {
            if (!seedChip) {
                seedChip = document.createElement('span');
                seedChip.id = 'map-seed-chip';
                tools.prepend(seedChip);
            }
            seedChip.textContent = `🎲 ${activeSeed}`;
            seedChip.title = `Deterministic Seeded Run (${activeSeed}): Card drafts, Rift offers & deck shuffles follow this exact seed.`;
        } else {
            seedChip?.remove();
        }
        if (typeof MapEvents !== 'undefined') MapEvents.syncMapButton(tools);
        if (typeof BossRush !== 'undefined') BossRush.syncMapButton(tools);
        if (typeof AscensionLadder !== 'undefined') AscensionLadder.syncHudBadge(tools, 'map-asc-chip');
        if (typeof PartySurvival !== 'undefined') PartySurvival.syncUI();
    },

    openDeckModal() {
        const all = [...(S.deck || []), ...(S.hand || []), ...(S.discard || [])];
        const order = { attack: 0, block: 1, skill: 2, power: 3 };
        const sorted = all.slice().sort((a, b) => {
            const ca = cardDataForInstance(a), cb = cardDataForInstance(b);
            return (order[ca?.type] ?? 9) - (order[cb?.type] ?? 9) || (ca?.cost ?? 0) - (cb?.cost ?? 0) || (ca?.name || '').localeCompare(cb?.name || '');
        });
        const counts = { attack: 0, block: 0, skill: 0, power: 0 };
        let costSum = 0;
        sorted.forEach(inst => {
            const c = cardDataForInstance(inst);
            if (c?.type in counts) counts[c.type]++;
            costSum += Number(c?.cost) || 0;
        });
        const avgCost = sorted.length ? (costSum / sorted.length).toFixed(2) : '0.00';
        const rows = sorted.map(inst => {
            const c = cardDataForInstance(inst);
            if (!c) return '';
            const up = inst.upgraded || inst.boonInfused;
            const mBadge = c.masteryLevel === 2
                ? '<span class="th-deck-mastery">✦ II MAX</span>'
                : c.masteryLevel === 1
                    ? `<span class="th-deck-mastery">✦ I · ${c.masteryProgress ? `${c.masteryProgress.uses}/${c.masteryProgress.next}` : '10/10'}</span>`
                    : c.masteryProgress ? `<span class="th-deck-mastery">${c.masteryProgress.uses}/${c.masteryProgress.next} → ✦ I</span>` : '';
            return `<div class="th-deck-item${up ? ' upgraded' : ''}" data-type="${c.type}">` +
                `<span class="th-deck-art">${Folio.art(inst.cid)}</span>` +
                `<span class="th-deck-copy"><strong>${c.name}${up ? ' ★' : ''}</strong>` +
                `<small>${c.cost}⚡ · ${c.type.toUpperCase()}${mBadge}</small>` +
                `<em>${c.desc || ''}</em></span></div>`;
        }).join('');
        G.popShow(`Run Deck · ${sorted.length} Cards`,
            `<section class="th-deck-modal">` +
            `<div class="th-deck-summary" role="tablist" aria-label="Filter deck by card type">` +
            `<button type="button" class="th-deck-filter active" data-filter="all" onclick="TacticsHUD.filterDeckModal('all',this)">All (${sorted.length})</button>` +
            `<button type="button" class="th-deck-filter" data-filter="attack" onclick="TacticsHUD.filterDeckModal('attack',this)">⚔ ${counts.attack} Attack</button>` +
            `<button type="button" class="th-deck-filter" data-filter="block" onclick="TacticsHUD.filterDeckModal('block',this)">🛡 ${counts.block} Block</button>` +
            `<button type="button" class="th-deck-filter" data-filter="skill" onclick="TacticsHUD.filterDeckModal('skill',this)">✦ ${counts.skill} Skill</button>` +
            `<button type="button" class="th-deck-filter" data-filter="power" onclick="TacticsHUD.filterDeckModal('power',this)">⚡ ${counts.power} Power</button>` +
            `<span class="th-deck-avg">⚡ ${avgCost} AVG</span>` +
            `</div>` +
            `<div class="th-deck-grid">${rows}</div></section>`, null, 'Close');
    },

    filterDeckModal(type, btn) {
        const modal = document.querySelector('#game-popover .th-deck-modal');
        if (!modal) return;
        modal.querySelectorAll('.th-deck-filter').forEach(b => b.classList.toggle('active', b === btn || b.dataset.filter === type));
        modal.querySelectorAll('.th-deck-item').forEach(item => {
            item.hidden = type !== 'all' && item.dataset.type !== type;
        });
        SFX.cardHover?.();
    },

    clearPreview() {
        document.querySelector('#s-fight .f-arena .th-forecast')?.remove();
        document.getElementById('hp-bar-preview')?.remove();
        if (typeof ComboEngine !== 'undefined') ComboEngine.clearTargetBox();
    },

    previewCard(cardEl) {
        this.clearPreview();
        if (!cardEl || cardEl.classList.contains('unafford')) return;
        if (S.screen !== 'fight' || S._turnEnding || S._ultimateAnimating || S._finished || !S.enemy || S.enemy.hp <= 0) return;
        if (typeof Folio === 'undefined' || !Array.isArray(S.hand)) return;
        const arena = document.querySelector('#s-fight .f-arena');
        if (!arena) return;

        const cidAttr = cardEl.dataset.cardId;
        let inst = S.hand.find(x => String(x.id) === String(cidAttr));
        if (!inst) {
            const idx = [...(cardEl.parentElement?.children || [])].indexOf(cardEl);
            inst = S.hand[idx];
        }
        if (!inst) return;
        const card = cardDataForInstance(inst);
        if (!card) return;
        const cost = G.handCost(inst, card);
        if (cost > S.energy) return;

        let p;
        try { p = Folio.predict(inst, card, cost); } catch { return; }
        if (!p) return;

        const parts = [];
        let tone = 'utility';
        const dmgR = p.range('damage');
        const shdR = p.range('shield');
        const blkR = p.range('block');
        const healR = p.range('heal');
        const energyGain = p.energy - (S.energy - cost);

        if (p.rolls.every(r => r.down)) {
            tone = 'lethal';
            parts.push(`⚔ −${dmgR} HP → ☠ LETHAL FINISH`);
        } else {
            if (dmgR !== '0') { tone = 'attack'; parts.push(`⚔ −${dmgR} HP`); }
            if (shdR !== '0') { if (tone === 'utility') tone = 'attack'; parts.push(`🛡 −${shdR} ARMOR`); }
            if (blkR !== '0') {
                const interceptReady = card.type === 'block' && !S._interceptUsedThisTurn && typeof PartySurvival !== 'undefined' && !!PartySurvival.currentTarget(S);
                const intTag = interceptReady ? ' (🛡 INTERCEPT)' : '';
                if (p.rolls.every(r => r.parry)) {
                    tone = 'parry';
                    parts.push(`🛡 +${blkR} BLOCK${intTag} → ★ FULL PARRY`);
                } else {
                    if (tone === 'utility') tone = 'block';
                    parts.push(`🛡 +${blkR} BLOCK${intTag}${p.incoming > 0 ? ` · ${p.incoming} DMG LEFT` : ''}`);
                }
            }
            if (healR !== '0' && !healR.startsWith('-')) parts.push(`💚 +${healR} HP`);
            if (energyGain > 0) parts.push(`⚡ +${energyGain} ENERGY`);
            if (!parts.length) parts.push(`✦ ${card.name}`);
        }
        // Live Enemy HP Bar Cut Preview Segment!
        const hpNumDmg = p.damage || 0;
        const enHpBar = document.getElementById('hp-bar');
        const hpWrap = enHpBar?.parentElement;
        if (hpWrap && S.enemy && S.enemy.maxHp > 0 && hpNumDmg > 0) {
            const curPct = Math.max(0, Math.min(100, (S.enemy.hp / S.enemy.maxHp) * 100));
            const afterHp = Math.max(0, S.enemy.hp - hpNumDmg);
            const afterPct = Math.max(0, Math.min(100, (afterHp / S.enemy.maxHp) * 100));
            const cutW = Math.max(1.2, curPct - afterPct);
            const isTwoPhase = !S.enemy.phaseTwo && typeof PartySurvival !== 'undefined' && PartySurvival.isTwoPhaseFoe(S.enemy);
            const threshHp = isTwoPhase ? S.enemy.maxHp * PartySurvival.phaseThreshold(S.enemy) : -1;
            const breaksPhase2 = isTwoPhase && afterHp > 0 && S.enemy.hp > threshHp && afterHp <= threshHp;
            if (breaksPhase2) parts.push('⚡ TRIGGERS PHASE II');
            const seg = document.createElement('div');
            seg.id = 'hp-bar-preview';
            seg.className = p.rolls.every(r => r.down) ? 'is-lethal' : breaksPhase2 ? 'is-phase2' : '';
            seg.style.left = `${afterPct}%`;
            seg.style.width = `${cutW}%`;
            hpWrap.append(seg);
        }
        if (p.bond) parts.push('★ BOND');
        if (typeof ComboEngine !== 'undefined') {
            const cb = ComboEngine.previewBonus(card, cost, S);
            if (cb) parts.push(`${cb.setup.icon} ${cb.setup.name} (${cb.tag})`);
            ComboEngine.showTargetBox(card, cost, tone);
        }
        if (!S._spin && typeof BreakGauge !== 'undefined' && S.enemy && !S.enemy._staggered) {
            const wk = BreakGauge.matchesCard(card, inst, cost, S.enemy);
            if (wk) parts.push(S.enemy._poise <= 1 ? '💥 BREAKS POISE!' : `🛡 −1 POISE`);
        }
        if (p.accident) { tone = 'danger'; parts.push('⚠ STRESS OVERFLOW'); }

        const pill = document.createElement('div');
        pill.className = 'th-forecast';
        pill.dataset.tone = tone;
        pill.setAttribute('aria-hidden', 'true');
        pill.textContent = parts.join('  ·  ');
        arena.append(pill);
    },

    bindInteractions() {
        if (this._bound) return;
        this._bound = true;
        let lastHoverSfx = 0;
        document.addEventListener('pointerover', (e) => {
            const node = e.target?.closest?.('#map-nodes .map-node:not(:disabled)');
            if (node && node !== this._lastMapNode) {
                this._lastMapNode = node;
                SFX.cardHover?.();
                return;
            }
            const card = e.target?.closest?.('#hand-area .card');
            if (card && card !== this._lastHandCard) {
                this._lastHandCard = card;
                if (!card.classList.contains('unafford')) {
                    const now = performance.now();
                    if (now - lastHoverSfx > 80) { lastHoverSfx = now; SFX.cardHover?.(); }
                    this.previewCard(card);
                } else {
                    this.clearPreview();
                }
            }
        }, { passive: true });

        document.addEventListener('pointerout', (e) => {
            const card = e.target?.closest?.('#hand-area .card');
            if (card && !card.contains(e.relatedTarget)) {
                if (this._lastHandCard === card) this._lastHandCard = null;
                this.clearPreview();
            }
        }, { passive: true });

        document.addEventListener('focusin', (e) => {
            const card = e.target?.closest?.('#hand-area .card');
            if (card) this.previewCard(card);
        });
        document.addEventListener('focusout', (e) => {
            if (e.target?.closest?.('#hand-area .card')) this.clearPreview();
        });

        // Click #en-intent -> Enemy Dossier, #hero-box .fbox-name -> Hero Arsenal, #bristol-gauge -> Bristol Guide!
        document.addEventListener('click', (e) => {
            if (S.screen !== 'fight') return;
            if (e.target?.closest?.('#en-intent') && S.enemy?.hp > 0) {
                this.openEnemyDossier();
            } else if (e.target?.closest?.('#hero-box .fbox-name')) {
                this.openHeroArsenal();
            } else if (e.target?.closest?.('#bristol-gauge')) {
                this.openBristolGuide();
            }
        });

        // Collision-free hotkeys: Space (Corridor Dash), I (Enemy Dossier), A (Hero Arsenal), S (Turbo 1.5x toggle), ? / F1 (Hotkey Sheet)
        document.addEventListener('keydown', (e) => {
            if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
            const pop = document.getElementById('game-popover');
            if (pop?.matches(':popover-open')) return;
            if (S.screen === 'corridor' && e.code === 'Space') {
                e.preventDefault();
                G.corridorDash?.();
                return;
            }
            if (S.screen !== 'fight' || S._ultimateAnimating) return;
            if (document.getElementById('victory-overlay')?.classList.contains('active')) return;
            if (e.code === 'KeyI') { e.preventDefault(); this.openEnemyDossier(); }
            else if (e.code === 'KeyA') { e.preventDefault(); this.openHeroArsenal(); }
            else if (e.code === 'KeyM' && typeof Formation !== 'undefined') { e.preventDefault(); Formation.cycle(S); }
            else if (e.code === 'KeyB' && typeof BiomeProps !== 'undefined') { e.preventDefault(); BiomeProps.trigger(S); }
            else if (e.code === 'KeyS') { e.preventDefault(); this.toggleSpeed(); }
            else if (e.key === '?' || e.code === 'F1') { e.preventDefault(); this.openHotkeys(); }
        });
    },

    SPEED_KEY: 'pq_speed_v1',
    isTurbo() {
        try { return localStorage.getItem(this.SPEED_KEY) === '1.5'; } catch { return false; }
    },
    speedScale() {
        return this.isTurbo() ? 0.62 : 1;
    },
    toggleSpeed() {
        const next = !this.isTurbo();
        try { localStorage.setItem(this.SPEED_KEY, next ? '1.5' : '1'); } catch {}
        this.syncSpeedBtn();
        SFX.play?.('click');
        return next;
    },
    syncSpeedBtn() {
        const hud = document.querySelector('#s-fight .f-hud');
        if (!hud) return;
        let btn = hud.querySelector('.th-speed-btn');
        if (S.screen !== 'fight' || !S.enemy) { btn?.remove(); return; }
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'th-speed-btn';
            btn.onclick = () => this.toggleSpeed();
            const setBtn = hud.querySelector('.combat-settings-btn');
            if (setBtn) setBtn.before(btn); else hud.append(btn);
        }
        const turbo = this.isTurbo();
        btn.classList.toggle('turbo', turbo);
        btn.textContent = turbo ? '⚡ 1.5×' : '⚡ 1×';
        btn.title = turbo ? 'Turbo Card Cinema (1.5× speed · Shortcut: S). Click to return to 1×.' : 'Standard Card Cinema (1× · Shortcut: S). Click for snappy 1.5× Turbo animations.';

        let helpBtn = hud.querySelector('.th-help-btn');
        if (!helpBtn) {
            helpBtn = document.createElement('button');
            helpBtn.type = 'button';
            helpBtn.className = 'th-help-btn';
            helpBtn.textContent = '?';
            helpBtn.setAttribute('aria-label', 'Combat keyboard shortcuts');
            helpBtn.title = 'Combat Controls & Hotkey Cheat-Sheet (Shortcut: ?)';
            helpBtn.onclick = () => this.openHotkeys();
            btn.after(helpBtn);
        }
        let fightLoop = document.getElementById('fight-loop-badge');
        const lpFight = !S._spin ? this.loopProfile(S.endlessLoop) : null;
        if (typeof AscensionLadder !== 'undefined') AscensionLadder.syncHudBadge(hud, 'fight-asc-chip');
        if (lpFight) {
            if (!fightLoop) {
                fightLoop = document.createElement('span');
                fightLoop.id = 'fight-loop-badge';
                const ascBadge = document.getElementById('ascension-fight-badge');
                if (ascBadge) ascBadge.after(fightLoop); else btn.before(fightLoop);
            }
            fightLoop.textContent = lpFight.short;
            fightLoop.title = lpFight.desc;
        } else {
            fightLoop?.remove();
        }
        const intentEl = document.getElementById('en-intent');
        if (intentEl && !intentEl.dataset.thClickable) {
            intentEl.dataset.thClickable = '1';
            intentEl.style.cursor = 'pointer';
            intentEl.title = 'Click (or press I) to inspect full Enemy Move Cycle & Counter-Strategy!';
        }
        const heroName = document.querySelector('#hero-box .fbox-name');
        if (heroName && !heroName.dataset.thClickable) {
            heroName.dataset.thClickable = '1';
            heroName.style.cursor = 'pointer';
            heroName.title = 'Click (or press A) to inspect your full Hero Arsenal, Charms, Boons & Build!';
        }
        const bristolEl = document.getElementById('bristol-gauge');
        if (bristolEl && !bristolEl.dataset.thClickable) {
            bristolEl.dataset.thClickable = '1';
            bristolEl.style.cursor = 'pointer';
            bristolEl.title = 'Click to open the Bristol Stance Mastery Guide!';
        }
    },

    // Boss & Enemy Phase Threshold Notch on #enemy-box .hp-bar-wrap
    syncPhaseNotch() {
        const wrap = document.querySelector('#enemy-box .hp-bar-wrap');
        if (!wrap) return;
        wrap.querySelector('.th-phase-notch')?.remove();
        const foe = S.enemy;
        if (S.screen !== 'fight' || S._finished || !foe || foe.hp <= 0 || !foe.maxHp) return;
        let pct = 0, label = '', isBoss = false;
        if (foe.isBoss && !foe.phaseTwo) {
            pct = Math.round((typeof Regent !== 'undefined' ? Regent.threshold() : 0.55) * 100);
            label = `⚡${pct}% FURY`;
            isBoss = true;
        } else if (typeof PartySurvival !== 'undefined' && PartySurvival.isTwoPhaseFoe(foe)) {
            if (!foe.phaseTwo) {
                pct = Math.round(PartySurvival.phaseThreshold(foe) * 100);
                label = `⚡${pct}% PHASE II`;
                isBoss = true;
            }
        } else if (!foe.isBoss && !foe.berserked && Array.isArray(foe.phases) && foe.phases.length && !(typeof Palace !== 'undefined' && Palace.inside(foe)) && foe.name !== Duel?.guardian?.name) {
            pct = 50;
            label = '🔥50%';
        }
        if (!pct) return;
        const notch = document.createElement('span');
        notch.className = 'th-phase-notch' + (isBoss ? ' is-boss' : '');
        notch.style.left = pct + '%';
        notch.setAttribute('aria-hidden', 'true');
        notch.innerHTML = `<b>${label}</b>`;
        wrap.append(notch);
    },

    sync() {
        this.clearPreview();
        this.scanHand();
        this.syncNextMove();
        this.syncPhaseNotch();
        this.syncClutchTags();
        this.syncLiveRank();
        this.syncSpeedBtn();
        this.syncEndTurn();
        if (typeof Progression !== 'undefined') Progression.syncFightHud();
        if (typeof PartySurvival !== 'undefined') PartySurvival.syncUI();
    }
};
window.TacticsHUD = TacticsHUD;
TacticsHUD.bindInteractions();
