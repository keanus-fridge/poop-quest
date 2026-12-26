// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XXXV)
// 12 INTERACTIVE MYSTERY ROOM (?) NARRATIVE EVENTS (1/FLOOR INSIDE RUN)
// Deterministic Seeded Rolls · Risk/Reward Choices · Companion Vignettes
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const rand = () => (typeof SeededRun !== 'undefined' && typeof SeededRun.random === 'function'
        ? SeededRun.random('event') : Math.random());

    const ensureSupplies = (st) => {
        if (typeof PartySurvival !== 'undefined') PartySurvival.ensure(st);
        else st.supplies = st.supplies || { potion: 0, phoenix: 0, aegis: 0, espresso: 0 };
        return st.supplies;
    };

    const grantRandomCharm = (st) => {
        if (typeof RUN_CHARMS === 'undefined') return null;
        const locked = typeof Progression !== 'undefined' ? Progression.lockedCharms() : new Set();
        const pool = Object.keys(RUN_CHARMS).filter(id => !(st.charms || []).includes(id) && !locked.has(id));
        if (!pool.length) {
            st.atp = (st.atp || 0) + 45;
            return { fallbackAtp: 45 };
        }
        const picked = pool[Math.floor(rand() * pool.length)];
        st.charms = st.charms || [];
        st.charms.push(picked);
        return { id: picked, name: RUN_CHARMS[picked].name };
    };

    const allCards = (st) => [...(st.deck || []), ...(st.hand || []), ...(st.discard || [])];

    const EVENTS = [
        {
            id: 'alchemist_vat', icon: '🧪', title: 'The Whispering Vat', ink: '#7dff66',
            tag: 'MYSTERY EVENT · ALCHEMY CHAMBER',
            story: 'A cracked copper boiler hisses beneath a crooked neon sign reading "DO NOT SIP." Luminescent green froth bubbles over the rim—smelling faintly of jalapeños and pure adrenaline.',
            choices: [
                {
                    label: 'Drink Deep from the Vat',
                    sub: '+2 Permanent STR · Take 4 HP damage & +2 Stress',
                    tone: 'risk',
                    can: (st) => st.hero.hp > 5,
                    apply: (st) => {
                        st.hero.str = (st.hero.str || 0) + 2;
                        st.hero.hp = Math.max(1, st.hero.hp - 4);
                        st.stress = Math.min(15, (st.stress || 0) + 2);
                        return 'Your veins glow lime-green! <b>+2 Permanent STR</b> (−4 HP, +2 Stress).';
                    }
                },
                {
                    label: 'Bottle Two Fresh Vials',
                    sub: '+1🧪 Gut Potion & +1⚡ Espresso Shot',
                    tone: 'safe',
                    apply: (st) => {
                        const sup = ensureSupplies(st);
                        sup.potion = (sup.potion || 0) + 1;
                        sup.espresso = (sup.espresso || 0) + 1;
                        return 'Packed <b>+1🧪 Gut Potion</b> and <b>+1⚡ Espresso Shot</b> into your Field Belt!';
                    }
                },
                {
                    label: 'Dip a Card into the Froth',
                    sub: 'Socket a FREE ☠️ Venom Rune onto a random un-runed card!',
                    tone: 'magic',
                    can: (st) => typeof CardForge !== 'undefined' && CardForge.eligibleCards(st).length > 0,
                    apply: (st) => {
                        const elig = CardForge.eligibleCards(st);
                        const pick = elig[Math.floor(rand() * elig.length)];
                        pick.rune = 'venom';
                        return `<b>${cardDataForInstance(pick).name}</b> absorbed the sludge and gained a permanent <b>☠️ Venom Rune</b>!`;
                    }
                }
            ]
        },
        {
            id: 'cursed_plumber', icon: '🔧', title: 'The Blind Pipe-Smith', ink: '#ffbe55',
            tag: 'MYSTERY EVENT · BACK-ALLEY FORGE',
            story: 'An ancient badger wearing welding goggles over a blindfold hammers glowing brass wrenches in total darkness. "Coin for a relic, steel for an etching—pick fast, kid."',
            choices: [
                {
                    label: 'Pay 40 ATP for His Blind Relic',
                    sub: 'Spend 40 ATP → Gain 1 Random Unlocked Run Charm!',
                    tone: 'magic',
                    can: (st) => (st.atp || 0) >= 40,
                    apply: (st) => {
                        st.atp -= 40;
                        const c = grantRandomCharm(st);
                        return c?.name ? `The smith tosses you <b>${c.name}</b>! (Check your Charm Sets!)` : 'All charms owned — refunded <b>+45 ATP</b>!';
                    }
                },
                {
                    label: 'Let Him Etch a Card for Free',
                    sub: 'Permanently upgrade 1 random eligible card (+2 DMG / +2 BLK ★)',
                    tone: 'safe',
                    can: (st) => allCards(st).some(c => canPolishCard(c)),
                    apply: (st) => {
                        const elig = allCards(st).filter(c => canPolishCard(c));
                        const pick = elig[Math.floor(rand() * elig.length)];
                        pick.upgraded = true;
                        return `Sparks fly! <b>${cardDataForInstance(pick).name}</b> is permanently etched ★!`;
                    }
                },
                {
                    label: 'Sweep Loose Brass Shavings',
                    sub: '+20 ATP & −1 Stress',
                    tone: 'safe',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 20;
                        st.stress = Math.max(0, (st.stress || 0) - 1);
                        return 'Pocketed <b>+20 ATP</b> and caught your breath (−1 Stress).';
                    }
                }
            ]
        },
        {
            id: 'three_ply_oracle', icon: '🧻', title: 'Shrine of the Three-Ply Oracle', ink: '#6ce8ff',
            tag: 'MYSTERY EVENT · SACRED ALTAR',
            story: 'Three towering spools of quilted marble spin silently above an abyssal drain. A warm voice echoes from the cardboard core: "What will you sacrifice for balance?"',
            choices: [
                {
                    label: 'Bleed Upon the Sacred Roll',
                    sub: 'Lose 5 HP → +1 Permanent STR, +1 INT & +1 Royal Seal!',
                    tone: 'risk',
                    can: (st) => st.hero.hp > 6,
                    apply: (st) => {
                        st.hero.hp -= 5;
                        st.hero.str = (st.hero.str || 0) + 1;
                        st.hero.int = (st.hero.int || 0) + 1;
                        st._royalSealsEarned = (st._royalSealsEarned || 0) + 1;
                        return 'The Oracle blesses your resolve: <b>+1 STR, +1 INT & +1 Royal Seal</b> (−5 HP).';
                    }
                },
                {
                    label: 'Pray for Your Squad',
                    sub: 'Revive any KO Ally (50% HP) & heal ALL living Allies +6 HP!',
                    tone: 'magic',
                    apply: (st) => {
                        if (typeof PartySurvival !== 'undefined') PartySurvival.reviveAndPatchParty(6);
                        return 'Soft three-ply light wraps your party — <b>Allies revived & healed +6 HP!</b>';
                    }
                },
                {
                    label: 'Toss 20 ATP into the Basin',
                    sub: 'Spend 20 ATP → Clear ALL Stress & heal Hero +6 HP',
                    tone: 'safe',
                    can: (st) => (st.atp || 0) >= 20,
                    apply: (st) => {
                        st.atp -= 20;
                        st.stress = 0;
                        const h = Math.min(6, Math.max(0, st.hero.maxHp - st.hero.hp));
                        st.hero.hp += h;
                        return `Absolute serenity. <b>Stress reset to 0</b> & Hero healed <b>+${h} HP</b>!`;
                    }
                }
            ]
        },
        {
            id: 'rat_syndicate', icon: '🐀', title: 'Gutter Rat Black Market', ink: '#ffe066',
            tag: 'MYSTERY EVENT · UNDERGROUND DICE',
            story: 'Three trenchcoat-wearing sewer rats rattle brass dice atop an overturned toilet tank. "Double-or-nothing, boss—or grab hot-wired Field Kit gear no questions asked."',
            choices: [
                {
                    label: 'Roll the Loaded Dice (30 ATP)',
                    sub: '60% Win +90 ATP & Random Charm · 40% Lose 30 ATP',
                    tone: 'risk',
                    can: (st) => (st.atp || 0) >= 30,
                    apply: (st) => {
                        st.atp -= 30;
                        if (rand() < 0.6) {
                            st.atp += 90;
                            const c = grantRandomCharm(st);
                            return `JACKPOT!! Won <b>+90 ATP</b>${c?.name ? ` & <b>${c.name}</b>` : ''}!`;
                        }
                        return 'Snake eyes! The rats vanish down a grate with your <b>30 ATP</b>.';
                    }
                },
                {
                    label: 'Buy Smuggled Supplies (25 ATP)',
                    sub: 'Spend 25 ATP → +1🔥 Phoenix Plunger & +1🛡 Aegis Flask',
                    tone: 'safe',
                    can: (st) => (st.atp || 0) >= 25,
                    apply: (st) => {
                        st.atp -= 25;
                        const sup = ensureSupplies(st);
                        sup.phoenix = (sup.phoenix || 0) + 1;
                        sup.aegis = (sup.aegis || 0) + 1;
                        return 'Snagged <b>+1🔥 Phoenix Plunger</b> & <b>+1🛡 Aegis Flask</b> off the back of the truck!';
                    }
                },
                {
                    label: 'Flash Your Battle Plunger',
                    sub: 'Intimidate them for +25 ATP (+1.5 Stress)',
                    tone: 'safe',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 25;
                        st.stress = Math.min(15, (st.stress || 0) + 1.5);
                        return 'The rats squeak and drop <b>+25 ATP</b> before scattering!';
                    }
                }
            ]
        },
        {
            id: 'molten_valve', icon: '🔥', title: 'The Overpressured Steam Valve', ink: '#ff6e38',
            tag: 'MYSTERY EVENT · BOILER JUNCTION',
            story: 'A crimson cast-iron valve shudders violently at 400 PSI, venting shimmering heat waves that could temper armor—or scald anyone careless enough to twist it.',
            choices: [
                {
                    label: 'Wrench the Valve Wide Open',
                    sub: '+5 Permanent Max HP & Heal +5 HP (+2.5 Stress)',
                    tone: 'risk',
                    apply: (st) => {
                        st.hero.maxHp += 5;
                        st.hero.hp += 5;
                        st.stress = Math.min(15, (st.stress || 0) + 2.5);
                        return 'Superheated steam hardens your hide! <b>+5 Max HP & +5 HP</b> (+2.5 Stress).';
                    }
                },
                {
                    label: 'Temper Your Weapon in Steam',
                    sub: 'Next fight starts with +3 Bonus STR & +6 Opening Block!',
                    tone: 'magic',
                    apply: (st) => {
                        st._eventNextStr = (st._eventNextStr || 0) + 3;
                        st._eventNextBlk = (st._eventNextBlk || 0) + 6;
                        return 'Your gear glows cherry-red! Next fight begins with <b>+3 STR & +6 Opening Block</b>!';
                    }
                },
                {
                    label: 'Vent Safely & Rest',
                    sub: 'Clear −3 Stress',
                    tone: 'safe',
                    apply: (st) => {
                        st.stress = Math.max(0, (st.stress || 0) - 3);
                        return 'Warm steam loosens every muscle. <b>−3 Stress</b>!';
                    }
                }
            ]
        },
        {
            id: 'porcelain_mirror', icon: '🪞', title: 'Mirror of the Ninth Stall', ink: '#c87cff',
            tag: 'MYSTERY EVENT · VANITY RIFT',
            story: 'A silver-rimmed vanity mirror floats mid-air, reflecting a slightly tougher, meaner version of your deck. Touching the glass ripples like mercury.',
            choices: [
                {
                    label: 'Duplicate Your Strongest Card',
                    sub: 'Clone 1 upgraded/high-cost card into your deck (+2 Stress)',
                    tone: 'magic',
                    can: (st) => allCards(st).length > 0,
                    apply: (st) => {
                        const pool = allCards(st).slice().sort((a, b) => (Number(!!b.upgraded) * 5 + (CARDS[b.cid]?.cost || 0)) - (Number(!!a.upgraded) * 5 + (CARDS[a.cid]?.cost || 0)));
                        const src = pool[0];
                        const copy = mkInst(src.cid);
                        if (src.upgraded) copy.upgraded = true;
                        if (src.rune) copy.rune = src.rune;
                        st.deck.push(copy);
                        st.stress = Math.min(15, (st.stress || 0) + 2);
                        return `The glass splits! Added a crisp clone of <b>${cardDataForInstance(copy).name}</b> to your deck!`;
                    }
                },
                {
                    label: 'Shatter a Weak Starter Card',
                    sub: 'Permanently purge 1 Basic Punch or Guard Up (thins your deck!)',
                    tone: 'safe',
                    can: (st) => allCards(st).length > 4 && allCards(st).some(c => c.cid === 'basic_punch' || c.cid === 'guard_up'),
                    apply: (st) => {
                        const victim = allCards(st).find(c => c.cid === 'basic_punch' || c.cid === 'guard_up');
                        for (const pile of ['deck', 'hand', 'discard']) st[pile] = (st[pile] || []).filter(c => c.id !== victim.id);
                        return `Shattered <b>${CARDS[victim.cid].name}</b> — your deck draws cleaner now!`;
                    }
                },
                {
                    label: 'Pocket the Silver Frame',
                    sub: '+30 ATP & −1.5 Stress',
                    tone: 'safe',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 30;
                        st.stress = Math.max(0, (st.stress || 0) - 1.5);
                        return 'Sold the antique trim for <b>+30 ATP</b> (−1.5 Stress).';
                    }
                }
            ]
        },
        {
            id: 'stray_campfire', icon: '🐾', title: 'Alleyway Campfire Watch', ink: '#ffb468',
            tag: 'MYSTERY EVENT · COMPANION VIGNETTE',
            story: 'Your squad huddles around a burning toilet-paper brazier between battles. Scars ache, weapons need oil, and someone just cracked open a tin of spicy sardines.',
            choices: [
                {
                    label: 'Share Warm Sardines with the Squad',
                    sub: 'Heal Hero +5 HP & ALL living Allies +6 HP',
                    tone: 'safe',
                    apply: (st) => {
                        const hh = Math.min(5, Math.max(0, st.hero.maxHp - st.hero.hp));
                        st.hero.hp += hh;
                        if (typeof PartySurvival !== 'undefined') {
                            PartySurvival.livingAllies(st).forEach(c => {
                                const v = PartySurvival.vital(c.id, st);
                                if (v) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 6), st);
                            });
                        }
                        return `Warm bellies all around! Hero <b>+${hh} HP</b> & living Allies <b>+6 HP</b>!`;
                    }
                },
                {
                    label: 'Run Hard-Contact Sparring',
                    sub: 'Lose 3 HP → +1 Permanent STR & +1 Permanent AGI!',
                    tone: 'risk',
                    can: (st) => st.hero.hp > 4,
                    apply: (st) => {
                        st.hero.hp -= 3;
                        st.hero.str = (st.hero.str || 0) + 1;
                        st.hero.agi = (st.hero.agi || 0) + 1;
                        return 'Bruised knuckles, sharper reflexes: <b>+1 STR & +1 AGI</b> (−3 HP)!';
                    }
                },
                {
                    label: 'Pack Emergency Field Gear',
                    sub: '+1🛡 Aegis Flask & +1⚡ Espresso Shot',
                    tone: 'safe',
                    apply: (st) => {
                        const sup = ensureSupplies(st);
                        sup.aegis = (sup.aegis || 0) + 1;
                        sup.espresso = (sup.espresso || 0) + 1;
                        return 'Stocked <b>+1🛡 Aegis Flask</b> & <b>+1⚡ Espresso Shot</b>!';
                    }
                }
            ]
        },
        {
            id: 'golden_drain', icon: '👑', title: 'The Gilded Drain Grate', ink: '#ffd266',
            tag: 'MYSTERY EVENT · ROYAL SEWER VAULT',
            story: 'Something unmistakably golden glints two feet below a jagged brass grate. A faint growl rumbles from the dark pipe beneath it.',
            choices: [
                {
                    label: 'Reach Deep Into the Grate',
                    sub: '+65 ATP (35% chance to get bitten for −4 HP)',
                    tone: 'risk',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 65;
                        if (rand() < 0.35 && st.hero.hp > 5) {
                            st.hero.hp -= 4;
                            return 'Ouch! Something nipped your wrist (−4 HP), but you hauled out <b>+65 ATP</b>!';
                        }
                        return 'Clean grab! Pulled out a soaked royal purse worth <b>+65 ATP</b>!';
                    }
                },
                {
                    label: 'Toss 15 ATP as Tribute',
                    sub: 'Spend 15 ATP → Receive 1 Free Random Unlocked Run Charm!',
                    tone: 'magic',
                    can: (st) => (st.atp || 0) >= 15,
                    apply: (st) => {
                        st.atp -= 15;
                        const c = grantRandomCharm(st);
                        return c?.name ? `The drain spits back a gleaming trinket: <b>${c.name}</b>!` : 'The drain spits back <b>+45 ATP</b>!';
                    }
                },
                {
                    label: 'Pry Loose a Royal Key Shard',
                    sub: '+30 ATP & +35 Veteran XP',
                    tone: 'safe',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 30;
                        if (typeof Progression !== 'undefined') Progression.awardXp(35, 'Gilded Drain Shard');
                        return 'Salvaged <b>+30 ATP</b> & <b>+35 Veteran XP</b>!';
                    }
                }
            ]
        },
        {
            id: 'suds_fountain', icon: '🫧', title: 'Boiling Suds Fountain', ink: '#5ee8ff',
            tag: 'MYSTERY EVENT · STEAM SPRING',
            story: 'Iridescent soap geysers erupt from a porcelain cherub statue. The foam smells of eucalyptus, ozone, and suspiciously strong detergent.',
            choices: [
                {
                    label: 'Dive Straight Into the Foam',
                    sub: 'Restore Hero to FULL HP (+3 Stress)',
                    tone: 'risk',
                    apply: (st) => {
                        const gain = Math.max(0, st.hero.maxHp - st.hero.hp);
                        st.hero.hp = st.hero.maxHp;
                        st.stress = Math.min(15, (st.stress || 0) + 3);
                        return `Squeaky clean & battle-ready! Restored <b>+${gain} HP (FULL)</b> (+3 Stress).`;
                    }
                },
                {
                    label: 'Coat Your Armor in Bubble-Steel',
                    sub: 'Next fight starts with +10 Opening Block!',
                    tone: 'magic',
                    apply: (st) => {
                        st._eventNextBlk = (st._eventNextBlk || 0) + 10;
                        return 'Your gear gleams with hardened foam — <b>+10 Opening Block next fight!</b>';
                    }
                },
                {
                    label: 'Fill Two Potion Flasks',
                    sub: '+2🧪 Gut Potions',
                    tone: 'safe',
                    apply: (st) => {
                        const sup = ensureSupplies(st);
                        sup.potion = (sup.potion || 0) + 2;
                        return 'Bottled <b>+2🧪 Gut Potions</b> for emergencies!';
                    }
                }
            ]
        },
        {
            id: 'toxic_boiler', icon: '☠️', title: 'Vex’s Abandoned Apothecary', ink: '#a6f070',
            tag: 'MYSTERY EVENT · PLAGUE CACHE',
            story: 'A hidden shelf behind a loose bathroom tile holds Vex’s emergency stash: glowing ember-glass vials, a brass torque wrench, and herbal incense.',
            choices: [
                {
                    label: 'Socket a FREE 🔥 Ember Rune',
                    sub: 'Bind 🔥 Ember Rune (+4 DMG & arms Oil & Spark) to an un-runed card!',
                    tone: 'magic',
                    can: (st) => typeof CardForge !== 'undefined' && CardForge.eligibleCards(st).length > 0,
                    apply: (st) => {
                        const elig = CardForge.eligibleCards(st);
                        const pick = elig[Math.floor(rand() * elig.length)];
                        pick.rune = 'ember';
                        return `Infused <b>${cardDataForInstance(pick).name}</b> with a permanent <b>🔥 Ember Rune</b>!`;
                    }
                },
                {
                    label: 'Salvage the Brass Apparatus',
                    sub: '+45 ATP',
                    tone: 'safe',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 45;
                        return 'Pried out vintage copper coils worth <b>+45 ATP</b>!';
                    }
                },
                {
                    label: 'Burn Herbal Incense',
                    sub: '+1 Permanent INT & −3 Stress',
                    tone: 'safe',
                    apply: (st) => {
                        st.hero.int = (st.hero.int || 0) + 1;
                        st.stress = Math.max(0, (st.stress || 0) - 3);
                        return 'Sharp focus returns: <b>+1 Permanent INT & −3 Stress</b>!';
                    }
                }
            ]
        },
        {
            id: 'shortcut_chute', icon: '🌀', title: 'The Secret Laundry Chute', ink: '#78e6d8',
            tag: 'MYSTERY EVENT · HIDDEN PASSAGE',
            story: 'A rusted steel hatch hums behind a mural of Goldie the Unflushable. Cool air rushes up from an uncharted express shaft.',
            choices: [
                {
                    label: 'Plunder the Express Hamper',
                    sub: 'Add a random high-synergy Veteran Card to your deck!',
                    tone: 'magic',
                    apply: (st) => {
                        const vetPool = ['tag_team_barrage', 'porcelain_bastion', 'throne_breaker', 'shatter_guard', 'aegis_bulwark', 'plunger_vendetta'].filter(cid => typeof CARDS !== 'undefined' && CARDS[cid]);
                        const cid = vetPool[Math.floor(rand() * vetPool.length)] || 'basic_punch';
                        st.deck.push(mkInst(cid));
                        return `Pulled a pristine <b>${CARDS[cid].name}</b> straight from the hamper!`;
                    }
                },
                {
                    label: 'Ride the Turbo Draft',
                    sub: '+35 ATP, +1⚡ Espresso Shot & +40 Veteran XP!',
                    tone: 'safe',
                    apply: (st) => {
                        st.atp = (st.atp || 0) + 35;
                        ensureSupplies(st).espresso = (ensureSupplies(st).espresso || 0) + 1;
                        if (typeof Progression !== 'undefined') Progression.awardXp(40, 'Secret Laundry Chute');
                        return 'Zipped through the chute! <b>+35 ATP, +1⚡ Espresso Shot & +40 XP</b>!';
                    }
                },
                {
                    label: 'Patch Up in the Quiet Alcove',
                    sub: '+4 Hero HP & −2 Stress',
                    tone: 'safe',
                    apply: (st) => {
                        const h = Math.min(4, Math.max(0, st.hero.maxHp - st.hero.hp));
                        st.hero.hp += h;
                        st.stress = Math.max(0, (st.stress || 0) - 2);
                        return `Caught a breather: <b>+${h} HP & −2 Stress</b>.`;
                    }
                }
            ]
        },
        {
            id: 'monarch_taxman', icon: '🐱', title: 'The Royal Tax Collector', ink: '#ff6478',
            tag: 'MYSTERY EVENT · MEGA CAT ENFORCER',
            story: 'A monocled Siamese bureaucrat blocks the stairwell flanked by two brass plungers. "Royal Flush Surcharge, citizen. Pay up—or settle it the ugly way."',
            choices: [
                {
                    label: 'Bribe Him (35 ATP)',
                    sub: 'Spend 35 ATP → Receive 1 Random Unlocked Charm & +1 Royal Seal!',
                    tone: 'magic',
                    can: (st) => (st.atp || 0) >= 35,
                    apply: (st) => {
                        st.atp -= 35;
                        st._royalSealsEarned = (st._royalSealsEarned || 0) + 1;
                        const c = grantRandomCharm(st);
                        return `He winks and hands over <b>+1 Royal Seal</b>${c?.name ? ` & <b>${c.name}</b>` : ''}!`;
                    }
                },
                {
                    label: 'Shove Past & Flex',
                    sub: 'Take 4 HP scuffle damage → +2 Permanent STR & +25 ATP!',
                    tone: 'risk',
                    can: (st) => st.hero.hp > 5,
                    apply: (st) => {
                        st.hero.hp -= 4;
                        st.hero.str = (st.hero.str || 0) + 2;
                        st.atp = (st.atp || 0) + 25;
                        return 'You sent his monocle spinning! <b>+2 Permanent STR & +25 ATP</b> (−4 HP).';
                    }
                },
                {
                    label: 'Slip Through the Maintenance Vent',
                    sub: '−2 Stress & Next fight starts with +1 Bonus Energy!',
                    tone: 'safe',
                    apply: (st) => {
                        st.stress = Math.max(0, (st.stress || 0) - 2);
                        st._eventNextEnergy = (st._eventNextEnergy || 0) + 1;
                        return 'Clean getaway! <b>−2 Stress & +1 Opening Energy next fight!</b>';
                    }
                }
            ]
        }
    ];

    const MapEvents = {
        EVENTS,
        _activeEvent: null,
        stats: { opened: 0, resolved: 0 },

        currentFloor(state = (typeof S !== 'undefined' ? S : null)) {
            const cleared = state?.mapCleared || [];
            if (cleared.some(id => ['n5', 'n6', 'n7', 'n8'].includes(id))) return 3;
            if (cleared.some(id => ['n1', 'n2', 'n3', 'n4'].includes(id))) return 2;
            return 1;
        },

        available(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return false;
            const fl = this.currentFloor(state);
            const used = Array.isArray(state._mysteryFloorsUsed) ? state._mysteryFloorsUsed : [];
            return !used.includes(fl);
        },

        pickEvent(state = (typeof S !== 'undefined' ? S : null), forceId = null) {
            if (forceId) return EVENTS.find(e => e.id === forceId) || EVENTS[0];
            const seen = new Set(Array.isArray(state?._mysteryEventsSeen) ? state._mysteryEventsSeen : []);
            const pool = EVENTS.filter(e => !seen.has(e.id));
            const list = pool.length ? pool : EVENTS;
            return list[Math.floor(rand() * list.length)];
        },

        open(forceId = null) {
            if (typeof S === 'undefined' || typeof G === 'undefined') return false;
            if (!forceId && !this.available(S)) return false;
            const ev = this.pickEvent(S, forceId);
            this._activeEvent = ev;
            this.stats.opened++;

            const choicesHtml = ev.choices.map((ch, idx) => {
                const ok = !ch.can || ch.can(S);
                return `<button type="button" class="me-choice me-tone-${ch.tone || 'safe'}" ${ok ? '' : 'disabled'} onclick="MapEvents.choose(${idx})">` +
                    `<strong>${ch.label}</strong><small>${ch.sub}${ok ? '' : ' (Requirements not met)'}</small></button>`;
            }).join('');

            G.popShow(`${ev.icon} Mystery Room · ${ev.title}`,
                `<section class="me-modal" style="--me-ink:${ev.ink}">` +
                `<div class="me-head"><span class="me-tag">${ev.tag} · FLOOR ${this.currentFloor(S)}</span>` +
                `<span class="me-stats">♥ ${S.hero.hp}/${S.hero.maxHp} · 💰 ${S.atp || 0} ATP · 🧠 ${(S.stress || 0).toFixed(1)}</span></div>` +
                `<p class="me-story">${ev.story}</p>` +
                `<div class="me-choices">${choicesHtml}</div>` +
                `</section>`, null, 'Leave Room');
            SFX.play?.('click');
            return true;
        },

        choose(idx) {
            const ev = this._activeEvent;
            if (!ev || !ev.choices[idx]) return false;
            const ch = ev.choices[idx];
            if (ch.can && !ch.can(S)) return false;

            const fl = this.currentFloor(S);
            S._mysteryFloorsUsed = Array.isArray(S._mysteryFloorsUsed) ? S._mysteryFloorsUsed : [];
            if (!S._mysteryFloorsUsed.includes(fl)) S._mysteryFloorsUsed.push(fl);
            S._mysteryEventsSeen = Array.isArray(S._mysteryEventsSeen) ? S._mysteryEventsSeen : [];
            if (!S._mysteryEventsSeen.includes(ev.id)) S._mysteryEventsSeen.push(ev.id);

            const msg = ch.apply(S) || 'Encounter resolved.';
            this._activeEvent = null;
            this.stats.resolved++;
            SFX.play?.('loot');
            if (typeof Journey !== 'undefined') Journey.save?.();

            G.popShow(`${ev.icon} ${ev.title} — Outcome`,
                `<section class="me-modal me-outcome" style="--me-ink:${ev.ink}">` +
                `<p class="me-result">${msg}</p>` +
                `</section>`, () => G.buildMap?.(), 'Continue Run', true);
            return true;
        },

        // Apply any queued Mystery Event next-fight buffs on Turn 1!
        onFightStart(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state || state._spin) return;
            if ((state._eventNextStr || 0) > 0) {
                const v = state._eventNextStr;
                state._eventNextStr = 0;
                state.hero.buffs.strength = (state.hero.buffs.strength || 0) + v;
                G.addLog?.(`❓ Mystery Event Buff: +${v} Opening STR!`, 'heal');
            }
            if ((state._eventNextBlk || 0) > 0) {
                const v = state._eventNextBlk;
                state._eventNextBlk = 0;
                state.block = (state.block || 0) + v;
                G.addLog?.(`❓ Mystery Event Buff: +${v} Opening Block!`, 'blk');
            }
            if ((state._eventNextEnergy || 0) > 0) {
                const v = state._eventNextEnergy;
                state._eventNextEnergy = 0;
                state.energy = (state.energy || 0) + v;
                G.addLog?.(`❓ Mystery Event Buff: +${v} Opening Energy!`, 'heal');
            }
        },

        // Mount crisp Mystery Room (?) button inside #s-map header tools
        syncMapButton(tools) {
            if (!tools || typeof S === 'undefined') return;
            let btn = document.getElementById('map-mystery-btn');
            const avail = this.available(S);
            const fl = this.currentFloor(S);
            if (!btn) {
                btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'map-mystery-btn';
                btn.className = 'map-bestiary me-map-btn';
                btn.setAttribute('aria-haspopup', 'dialog');
                btn.setAttribute('aria-controls', 'game-popover');
                btn.onclick = () => this.open();
                const deckBtn = document.getElementById('map-deck-btn');
                if (deckBtn) deckBtn.after(btn); else tools.append(btn);
            }
            btn.disabled = !avail;
            btn.classList.toggle('is-ready', avail);
            btn.textContent = avail ? `❓ Mystery (F${fl})` : `✓ Mystery F${fl}`;
            btn.title = avail
                ? `Enter Floor ${fl} Mystery Room (?): 1 of 12 interactive risk/reward narrative events!`
                : `Floor ${fl} Mystery Room already explored — unlocks again on the next Floor!`;
        }
    };

    window.MapEvents = MapEvents;
})();
