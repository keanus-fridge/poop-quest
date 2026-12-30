/* Grand Starting House Overhaul — Clear 4-Step Mission Guide, Live Cause-and-Effect Preview,
 * Room Impact Badges, Interactive Mini-Activities (Companion Hangout, Plunger Practice, Hidden Stash),
 * Floating Stat Popups & Smooth 6-Frame Painted Veteran Walking + Dust Puffs (zero flip glitch!). */
(() => {
    'use strict';

    const ROOM_BADGES = {
        kitchen:  '🍳 +Deck Cards (Pick 1–3)',
        dining:   '🍷 Alchemy Synergy Meal',
        study:    '💻 +3 INT · −1 VIT',
        living:   '🐾 Pet Ally (+10 ATP)',
        gym:      '🏋 +2 STR · +1 AGI · Practice',
        bedroom:  '🛏 +2 VIT · Rest Ritual',
        bathroom: '🚽 ENTER DUNGEON',
        balcony:  '🌿 Focus Routine (+AGI)',
        lounge:   '🛋 Chill Routine (+VIT)',
        attic:    '📦 Secret Stash & Routine'
    };

    const PET_QUOTES = [
        '“The plunger is sharpened. Also I found 10 ATP behind the sofa.”',
        '“Stay sharp. That sewer cat owes us both rent.”',
        '“Tail puffed, claws honed. Let’s go ruin a boss’s day.”'
    ];

    const HouseOverhaul = {
        _hooked: false,
        _dustTimer: 0,
        _lastDust: 0,
        _atkTimer: 0,
        _banterTimer: 0,
        stats: { pets: 0, practices: 0, stashes: 0, racks: 0, naps: 0, weaponTests: 0, chefSamples: 0, diningToasts: 0, atticChests: 0, balconyChimes: 0, syncs: 0 },

        reducedMotion() {
            return document.documentElement.classList.contains('user-reduced-motion');
        },

        summary() {
            const s = window.S || {};
            return {
                foods: (s.foods || []).length,
                lifestyles: (s.lifestyles || []).length,
                companions: (s.companions || []).length,
                petted: !!s._hoPetted,
                practiced: !!s._hoPracticed,
                stashed: !!s._hoStashClaimed,
                rackTested: !!s._hoRackTested,
                chefSampled: !!s._hoChefSampled,
                diningToasted: !!s._hoDiningToasted,
                atticOpened: !!s._hoAtticOpened,
                chimeRung: !!s._hoChimeRung,
                maxPrep: !!s._hoMaxPrepClaimed,
                practiceLimit: s._hoPracticeLimit || 0,
                stats: { ...this.stats }
            };
        },

        computePreview() {
            const s = window.S || {};
            const life = Array.isArray(s.lifestyles) ? s.lifestyles : [];
            const foods = Array.isArray(s.foods) ? s.foods : [];
            let str = 0, vit = 0, intel = 0, agi = 0, cName = 'Peasant';
            if (life.includes(2)) { str += 2; agi += 1; cName = 'Athlete'; }
            if (life.includes(4)) { intel += 2; agi += 2; cName = 'Competitor'; }
            if (life.includes(1)) { intel += 3; vit -= 1; cName = 'Corporate Drone'; }
            if (life.includes(0)) { vit += 2; }
            if (life.includes(5)) { intel -= 1; vit += 1; cName = 'Couch Potato'; }
            if (life.includes(3)) { vit += 2; str += 1; cName = 'The Lover'; }
            if (life.includes(0) && life.includes(3) && life.includes(5)) { cName = 'Legendary Hedonist'; vit += 5; str += 2; }
            if (foods.includes('Taco') && life.includes(5) && foods.includes('Pizza')) { cName = 'Doom Binger'; str += 4; vit -= 2; }
            const archBonus = s.dietaryArchetype?.tag === 'ROCK SOLID' ? 6 : 0;
            const maxHp = Math.max(8, 15 + vit * 3 + archBonus);
            return { str, vit, int: intel, agi, maxHp, cName, arch: s.dietaryArchetype?.name || '⚖️ Standard Digestion' };
        },

        floatText(msg, color = '#ffe078', targetEl = null) {
            const scene = document.getElementById('house-scene');
            const anchor = targetEl || document.getElementById('hs-player');
            if (!scene || !anchor) return;
            const activeFloats = scene.querySelectorAll('.ho-float').length;
            const el = document.createElement('div');
            el.className = 'ho-float';
            el.textContent = msg;
            el.style.color = color;
            el.style.left = anchor.style.left || '32%';
            el.style.top = anchor.style.top || '44%';
            el.style.marginTop = `${-Math.min(4, activeFloats) * 20}px`;
            scene.appendChild(el);
            setTimeout(() => el.remove(), this.reducedMotion() ? 700 : 1250);
        },

        showBanter(msg) {
            const scene = document.getElementById('house-scene');
            const pet = document.getElementById('ho-house-pet');
            if (!scene) return;
            scene.querySelectorAll('.ho-banter').forEach(n => n.remove());
            const b = document.createElement('div');
            b.className = 'ho-banter';
            b.textContent = msg;
            if (pet) {
                const rawLeft = pet.style.left || '20%';
                const rawTop = pet.style.top || '34%';
                b.style.left = `clamp(132px, ${rawLeft}, calc(100% - 132px))`;
                b.style.top = `max(48px, calc(${rawTop} - 54px))`;
            }
            scene.appendChild(b);
            clearTimeout(this._banterTimer);
            this._banterTimer = setTimeout(() => b.remove(), 3400);
        },

        ensureQuestBar() {
            const hdr = document.querySelector('#s-house .house-hdr');
            if (!hdr) return null;
            let bar = document.getElementById('ho-quest-bar');
            if (!bar) {
                bar = document.createElement('div');
                bar.id = 'ho-quest-bar';
                bar.className = 'ho-quest-bar';
                bar.setAttribute('aria-label', 'Pre-run preparation checklist');
                hdr.appendChild(bar);
            }
            return bar;
        },

        syncQuestBar() {
            this.stats.syncs++;
            const bar = this.ensureQuestBar();
            if (!bar) return false;
            const s = window.S || {};
            const foods = (s.foods || []).length;
            const life = (s.lifestyles || []).length;
            const comps = (s.companions || []).length;
            const total = foods + life;
            const ready = total >= 2;
            document.getElementById('s-house')?.classList.toggle('ho-portal-ready', ready);
            const pv = this.computePreview();

            const stepHtml = (cls, done, icon, title, sub, onclick, tip = '') =>
                `<button type="button" class="ho-step ${cls}${done ? ' is-done' : ''}" onclick="${onclick}"${tip ? ` title="${tip}"` : ''}>` +
                `<span class="ho-step-ico">${done ? '✓' : icon}</span>` +
                `<span class="ho-step-copy"><strong>${title}</strong><small>${sub}</small></span></button>`;

            const nextStep = foods < 1 ? 1 : life < 1 ? 2 : comps < 1 ? 3 : 4;
            const bonusCnt = this.countHouseBonuses();
            const isMaster = bonusCnt >= 10;
            const flushTip = `Opening Block +${s._coOpeningBlock || 0} · Limit +${s._hoPracticeLimit || 0} · Pierce +${s._hoOpeningPierce || 0} · Bonuses ${bonusCnt}/10`;
            const isMaxPrep = ready && bonusCnt >= 3;
            document.getElementById('s-house')?.classList.toggle('ho-max-prep-glow', isMaxPrep);
            if (isMaxPrep && !s._hoMaxPrepClaimed) {
                s._hoMaxPrepClaimed = true;
                s.atp = (s.atp || 0) + 5;
                this.floatText('★ MAX PREP UNLOCKED! +5 ATP!', '#9fffe0');
            }
            if (isMaster && !s._hoMasterClaimed) {
                s._hoMasterClaimed = true;
                s.atp = (s.atp || 0) + 25;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 4;
                s.potions = (s.potions || 0) + 1;
                this.floatText('👑 10/10 HOUSE MASTER! +25 ATP · +4 BLK · +1 POTION!', '#ffe46b');
                this.showBanter('“10/10 House Master! Every plunger is polished—let’s wreck the sewer!”');
            }
            const maxPrepHtml = isMaxPrep ? `<span class="ho-maxprep-badge" title="Completed rituals + 3+ house bonuses (+5 ATP earned!)">★ MAX PREP</span>` : '';
            bar.innerHTML =
                `<div class="ho-steps">` +
                    stepHtml(nextStep === 1 ? ' is-next' : '', foods >= 1, '🍳', `1. Eat Dishes (${foods}/3)`, 'Adds deck cards · 1st = Turn-1 draw', "G.teleportRoom('kitchen')", '[1] Teleport to Kitchen') +
                    stepHtml(nextStep === 2 ? ' is-next' : '', life >= 1, '🏋', `2. Routine (${life}/3)`, '+STR/VIT/INT/AGI & Hero Class', "G.teleportRoom('gym')", '[2] Teleport to Gym') +
                    stepHtml(nextStep === 3 ? ' is-next' : '', comps >= 1, '🐾', `3. Draft Allies (${comps}/2)`, '+Signature card · Tag-In · Duo', 'G.openPartyDraft()', '[3] Open Companion Draft') +
                    stepHtml(ready ? ' is-ready' : (nextStep === 4 ? ' is-next' : ''), false, '🚽', '4. Flush Breach', ready ? 'READY! Click to descend →' : `Need ${Math.max(0, 2 - total)} more rituals`, ready ? 'G.goToilet()' : "G.teleportRoom('kitchen')", `[4] ${flushTip}`) +
                `</div>` +
                `<div class="ho-preview" title="Live projected stats when you flush into the Gut Dimension">` +
                    `<span class="ho-pv-class">${pv.cName}</span>` +
                    `<span class="ho-pv-stat">HP <b>${pv.maxHp}</b></span>` +
                    `<span class="ho-pv-stat">STR <b>${pv.str >= 0 ? '+' + pv.str : pv.str}</b></span>` +
                    `<span class="ho-pv-stat">VIT <b>${pv.vit >= 0 ? '+' + pv.vit : pv.vit}</b></span>` +
                    `<span class="ho-pv-stat">INT <b>${pv.int >= 0 ? '+' + pv.int : pv.int}</b></span>` +
                    `<span class="ho-pv-stat">AGI <b>${pv.agi >= 0 ? '+' + pv.agi : pv.agi}</b></span>` +
                    maxPrepHtml +
                    `<button type="button" class="ho-bonus-pill${isMaster ? ' is-master' : ''}" onclick="HouseOverhaul.openBonusTracker()" title="${isMaster ? '[T] 10/10 HOUSE MASTER! Every starting bonus unlocked!' : '[T] Interactive house bonuses claimed'}">${isMaster ? '👑 10/10 ✨' : `${bonusCnt}/10 ✨`}</button>` +
                    `<button type="button" class="ho-deck-btn" onclick="HouseOverhaul.openDeckPreview()" title="[B] Inspect starting deck, rituals & bonus buffs">🃏 Deck</button>` +
                    `<button type="button" class="ho-duel-btn${isMaxPrep ? ' is-max-prep' : ''}" onclick="DuelLegends?.openDuelHub?.()" title="[V] Load 19-Card Centennial Pack (100/100) or Enter the 3-Boss Duel Gauntlet!">👑 Duel</button>` +
                `</div>`;
            return true;
        },

        countHouseBonuses() {
            const s = window.S || {};
            return ['_hoPetted', '_hoPracticed', '_hoRackTested', '_hoChefSampled', '_hoDiningToasted', '_hoStashClaimed', '_hoRackUsed', '_hoNapUsed', '_hoAtticOpened', '_hoChimeRung']
                .filter(k => !!s[k]).length;
        },

        injectRoomBadges() {
            const scene = document.getElementById('house-scene');
            if (!scene) return;
            scene.querySelectorAll('.hs-room-zone').forEach(zone => {
                zone.querySelectorAll('.ho-room-badge, .ho-hearth-glow, .ho-portal-mist').forEach(n => n.remove());
                const id = (zone.id || '').replace('zone-', '');
                if (id === 'living') {
                    const hearth = document.createElement('span');
                    hearth.className = 'ho-hearth-glow';
                    hearth.setAttribute('aria-hidden', 'true');
                    zone.appendChild(hearth);
                } else if (id === 'bathroom') {
                    const mist = document.createElement('span');
                    mist.className = 'ho-portal-mist';
                    mist.setAttribute('aria-hidden', 'true');
                    zone.appendChild(mist);
                }
                const txt = ROOM_BADGES[id];
                if (!txt) return;
                const badge = document.createElement('span');
                badge.className = 'ho-room-badge' + (id === 'bathroom' ? ' is-exit' : '');
                badge.textContent = txt;
                zone.appendChild(badge);

                if (!zone.dataset.hoHover) {
                    zone.dataset.hoHover = '1';
                    const stepIdx = (id === 'kitchen' || id === 'dining') ? 0
                        : (id === 'study' || id === 'gym' || id === 'bedroom') ? 1
                        : id === 'living' ? 2
                        : id === 'bathroom' ? 3 : -1;
                    if (stepIdx >= 0) {
                        zone.addEventListener('mouseenter', () => {
                            const steps = document.querySelectorAll('#ho-quest-bar .ho-step');
                            steps.forEach((s, i) => s.classList.toggle('is-guided', i === stepIdx));
                        });
                        zone.addEventListener('mouseleave', () => {
                            document.querySelectorAll('#ho-quest-bar .ho-step').forEach(s => s.classList.remove('is-guided'));
                        });
                    }
                }
            });
        },

        injectInteractiveProps() {
            const scene = document.getElementById('house-scene');
            if (!scene) return;
            scene.querySelectorAll('.ho-prop').forEach(n => n.remove());
            const s = window.S || {};
            const anchor = document.getElementById('hs-player-shadow');
            const floor = typeof charFloor === 'number' ? charFloor : 0;

            // 1. Companion Hangout NPC (Ground Floor Living Room)
            if (floor === 0) {
                const ally = (s.companions && s.companions[0]) || (typeof COMPANIONS !== 'undefined' ? COMPANIONS.cat_basic : { id: 'cat_basic', name: 'Stray Cat' });
                const pet = document.createElement('button');
                pet.type = 'button';
                pet.id = 'ho-house-pet';
                pet.className = 'ho-prop ho-pet-npc' + (s._hoPetted ? ' is-used' : '');
                pet.style.left = '11%';
                pet.style.top = '34%';
                pet.title = s._hoPetted ? `${ally.name} (already petted!)` : `Pet ${ally.name} for +10 ATP & +2 Opening Block!`;
                pet.setAttribute('aria-label', pet.title);
                pet.innerHTML = `<span class="ho-pet-box"><span class="ho-pet-sprite companion-frame-layer companion-frame-${ally.id || 'cat_basic'}"></span></span><span class="ho-prop-tag">${s._hoPetted ? '✓ Ally Ready' : '🐾 Pet +10 ATP'}</span>`;
                pet.onclick = (e) => { e.stopPropagation(); this.petCompanion(); };
                scene.insertBefore(pet, anchor);

                // 2. Plunger Stance Practice Dummy (Ground Floor Living Room corner — clear of Dining banquet!)
                const dummy = document.createElement('button');
                dummy.type = 'button';
                dummy.id = 'ho-practice-dummy';
                dummy.className = 'ho-prop ho-dummy' + (s._hoPracticed ? ' is-used' : '');
                dummy.style.left = '37%';
                dummy.style.top = '32%';
                dummy.title = s._hoPracticed ? 'Form honed! (+1 Limit active)' : 'Practice Plunger Smash for +1 Opening Limit Charge!';
                dummy.setAttribute('aria-label', dummy.title);
                dummy.innerHTML = `<span class="ho-dummy-art" aria-hidden="true"></span><span class="ho-prop-tag">${s._hoPracticed ? '✓ Form Sharp' : '💥 Spar +1 Limit'}</span>`;
                dummy.onclick = (e) => { e.stopPropagation(); this.practiceSwing(); };
                scene.insertBefore(dummy, anchor);
                // 2b. Study Weapon Test-Swing Rack (Ground Floor Study center-right)
                const wrack = document.createElement('button');
                wrack.type = 'button';
                wrack.id = 'ho-weapon-rack';
                wrack.className = 'ho-prop ho-weapon-rack' + (s._hoRackTested ? ' is-used' : '');
                wrack.style.left = '38%';
                wrack.style.top = '74%';
                wrack.title = s._hoRackTested ? 'Weapon calibrated! (+1 Opening Pierce / +2 Block)' : 'Test-swing your weapon for a Crit Preview & +2 Opening Block!';
                wrack.setAttribute('aria-label', wrack.title);
                wrack.innerHTML = `<span class="ho-weapon-ico" aria-hidden="true">⚔️</span><span class="ho-prop-tag">${s._hoRackTested ? '✓ +1 Pierce' : '⚔ Test Swing'}</span>`;
                wrack.onclick = (e) => { e.stopPropagation(); this.testWeaponRack(); };
                scene.insertBefore(wrack, anchor);

                // 2c. Kitchen Chef's Spicy Sample (Ground Floor Kitchen checkered floor center)
                const chef = document.createElement('button');
                chef.type = 'button';
                chef.id = 'ho-kitchen-sample';
                chef.className = 'ho-prop ho-chef' + (s._hoChefSampled ? ' is-used' : '');
                chef.style.left = '61%';
                chef.style.top = '34%';
                chef.title = s._hoChefSampled ? 'Spiced up! (+10 ATP & +2 Block active)' : "Taste Chef's Spicy Sample for +10 ATP & +2 Opening Block!";
                chef.setAttribute('aria-label', chef.title);
                chef.innerHTML = `<span class="ho-chef-ico" aria-hidden="true">🌶️</span><span class="ho-prop-tag">${s._hoChefSampled ? '✓ Spiced Up' : '🌶️ Taste +10 ATP'}</span>`;
                chef.onclick = (e) => { e.stopPropagation(); this.tasteChefSample(); };
                scene.insertBefore(chef, anchor);

                // 2d. Dining Room Royal Sommelier Toast (clean center-right of Dining Room rug)
                const goblet = document.createElement('button');
                goblet.type = 'button';
                goblet.id = 'ho-dining-toast';
                goblet.className = 'ho-prop ho-toast' + (s._hoDiningToasted ? ' is-used' : '');
                goblet.style.left = '69%';
                goblet.style.top = '76%';
                goblet.title = s._hoDiningToasted ? 'Toasted! (+10 ATP & −1 Stress active)' : 'Raise the Royal Goblet for +10 ATP & −1 Stress!';
                goblet.setAttribute('aria-label', goblet.title);
                goblet.innerHTML = `<span class="ho-toast-ico" aria-hidden="true">🥂</span><span class="ho-prop-tag">${s._hoDiningToasted ? '✓ Toasted' : '🥂 Toast +10 ATP'}</span>`;
                goblet.onclick = (e) => { e.stopPropagation(); this.toastDining(); };
                scene.insertBefore(goblet, anchor);
            } else if (floor === 1) {
                // Upstairs Floor 1 Interactive Props: Gym Heavy Plunger Rack & Bedroom Power-Nap Cushion
                const rack = document.createElement('button');
                rack.type = 'button';
                rack.id = 'ho-upstairs-rack';
                rack.className = 'ho-prop ho-dummy' + (s._hoRackUsed ? ' is-used' : '');
                rack.style.left = '62%';
                rack.style.top = '34%';
                rack.title = s._hoRackUsed ? 'Warmed up! (+3 Block active)' : 'Warm up on the Heavy Plunger Rack for +3 Opening Block!';
                rack.setAttribute('aria-label', rack.title);
                rack.innerHTML = `<span class="ho-dummy-art" aria-hidden="true"></span><span class="ho-prop-tag">${s._hoRackUsed ? '✓ Warmed Up' : '🏋 Rack +3 Block'}</span>`;
                rack.onclick = (e) => { e.stopPropagation(); this.useGymRack(); };
                scene.insertBefore(rack, anchor);

                const nap = document.createElement('button');
                nap.type = 'button';
                nap.id = 'ho-upstairs-nap';
                nap.className = 'ho-prop ho-nap' + (s._hoNapUsed ? ' is-used' : '');
                nap.style.left = '24%';
                nap.style.top = '34%';
                nap.title = s._hoNapUsed ? 'Rested! (−2 Stress applied)' : 'Take a quick Power-Nap for −2 Starting Stress!';
                nap.setAttribute('aria-label', nap.title);
                nap.innerHTML = `<span class="ho-stash-gem" aria-hidden="true">😴</span><span class="ho-prop-tag">${s._hoNapUsed ? '✓ Refreshed' : '😴 Nap −2 Stress'}</span>`;
                nap.onclick = (e) => { e.stopPropagation(); this.takePowerNap(); };
                scene.insertBefore(nap, anchor);

                // Attic Heirloom Plunger Chest (Floor 1 Attic center-right)
                const attic = document.createElement('button');
                attic.type = 'button';
                attic.id = 'ho-attic-chest';
                attic.className = 'ho-prop ho-attic' + (s._hoAtticOpened ? ' is-used' : '');
                attic.style.left = '36%';
                attic.style.top = '75%';
                attic.title = s._hoAtticOpened ? 'Opened! (+15 ATP & +2 Block active)' : 'Open the Attic Heirloom Chest (+15 ATP & +2 Opening Block)!';
                attic.setAttribute('aria-label', attic.title);
                attic.innerHTML = `<span class="ho-stash-gem" aria-hidden="true">🧰</span><span class="ho-prop-tag">${s._hoAtticOpened ? '✓ Opened' : '🧰 Relic +15 ATP'}</span>`;
                attic.onclick = (e) => { e.stopPropagation(); this.openAtticChest(); };
                scene.insertBefore(attic, anchor);

                // Balcony Zen Wind Chime (Floor 1 Balcony)
                const chime = document.createElement('button');
                chime.type = 'button';
                chime.id = 'ho-balcony-chime';
                chime.className = 'ho-prop ho-chime' + (s._hoChimeRung ? ' is-used' : '');
                chime.style.left = '87%';
                chime.style.top = '34%';
                chime.title = s._hoChimeRung ? 'Chimed! (−2 Stress & +10 ATP active)' : 'Ring the Balcony Wind Chime (−2 Stress & +10 ATP)!';
                chime.setAttribute('aria-label', chime.title);
                chime.innerHTML = `<span class="ho-chime-ico" aria-hidden="true">🎐</span><span class="ho-prop-tag">${s._hoChimeRung ? '✓ Calm' : '🎐 −2 Stress'}</span>`;
                chime.onclick = (e) => { e.stopPropagation(); this.ringBalconyChime(); };
                scene.insertBefore(chime, anchor);
            }

            // 3. Hidden Golden Throne Coin Sparkle (once per run, on active floor)
            if (!s._hoStashClaimed) {
                const stash = document.createElement('button');
                stash.type = 'button';
                stash.id = 'ho-hidden-stash';
                stash.className = 'ho-prop ho-stash';
                stash.style.left = floor === 0 ? '16%' : '16%';
                stash.style.top = floor === 0 ? '76%' : '75%';
                stash.title = 'Grab Hidden Throne Coin (+15 ATP & +1 Potion)!';
                stash.setAttribute('aria-label', stash.title);
                stash.innerHTML = `<span class="ho-stash-gem" aria-hidden="true">✨</span><span class="ho-prop-tag">+15 ATP!</span>`;
                stash.onclick = (e) => { e.stopPropagation(); this.claimStash(); };
                scene.insertBefore(stash, anchor);
            }

            // 4. Symmetric Clickable Floor-Bonus Beacon (shows remaining Upstairs/Ground bonuses!)
            const upRem = ['_hoRackUsed', '_hoNapUsed', '_hoAtticOpened', '_hoChimeRung'].filter(k => !s[k]).length;
            const gRem = ['_hoPetted', '_hoPracticed', '_hoRackTested', '_hoChefSampled', '_hoDiningToasted', '_hoStashClaimed'].filter(k => !s[k]).length;
            const beacon = document.createElement('button');
            beacon.type = 'button';
            beacon.id = 'ho-floor-beacon';
            beacon.className = 'ho-prop ho-floor-beacon' + (((floor === 0 && upRem === 0) || (floor === 1 && gRem === 0)) ? ' is-used' : '');
            beacon.style.left = '11%';
            beacon.style.top = '91%';
            beacon.textContent = floor === 0
                ? (upRem > 0 ? `⬆ Upstairs: ${upRem} ✨` : '⬆ Upstairs ✓')
                : (gRem > 0 ? `⬇ Ground: ${gRem} ✨` : '⬇ Ground ✓');
            beacon.title = floor === 0 ? '[G] Switch to Upstairs Floor 1' : '[G] Return to Ground Floor';
            beacon.onclick = (e) => { e.stopPropagation(); window.G?.switchFloor?.(); };
            scene.insertBefore(beacon, anchor);
        },

        petCompanion() {
            const s = window.S;
            if (!s) return false;
            const pet = document.getElementById('ho-house-pet');
            const quote = PET_QUOTES[this.stats.pets % PET_QUOTES.length];
            this.stats.pets++;
            if (pet && !this.reducedMotion()) {
                pet.classList.remove('ho-hop');
                void pet.offsetWidth;
                pet.classList.add('ho-hop');
            }
            if (!s._hoPetted) {
                s._hoPetted = true;
                s.atp = (s.atp || 0) + 10;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                this.floatText('+10 ATP · +2 BLOCK 🐾', '#8cffc8', pet);
                if (pet) {
                    pet.classList.add('is-used');
                    const tag = pet.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Ally Ready';
                }
            } else {
                this.floatText('Purrs fiercely! 🐾', '#ffdf91', pet);
            }
            this.showBanter(quote);
            try { window.SFX?.play?.('win', 0.45); } catch (_) {}
            return true;
        },

        practiceSwing() {
            const s = window.S;
            if (!s) return false;
            this.stats.practices++;
            const player = document.getElementById('hs-player');
            const dummy = document.getElementById('ho-practice-dummy');
            if (player && !this.reducedMotion()) {
                player.classList.remove('ho-attacking');
                void player.offsetWidth;
                player.classList.add('ho-attacking');
                clearTimeout(this._atkTimer);
                this._atkTimer = setTimeout(() => player.classList.remove('ho-attacking'), 560);
            }
            if (dummy && !this.reducedMotion()) {
                dummy.classList.remove('ho-whacked');
                void dummy.offsetWidth;
                dummy.classList.add('ho-whacked');
            }
            if (!s._hoPracticed) {
                s._hoPracticed = true;
                s._hoPracticeLimit = 1;
                this.floatText('💥 FORM SHARP! +1 LIMIT', '#ffd859', dummy || player);
                if (dummy) {
                    dummy.classList.add('is-used');
                    const tag = dummy.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Form Sharp';
                }
            } else {
                this.floatText('THWACK! Solid form.', '#ffb878', dummy || player);
            }
            try { window.SFX?.play?.('hit', 0.55); } catch (_) {}
            return true;
        },

        useGymRack() {
            const s = window.S;
            if (!s) return false;
            this.stats.racks++;
            const rack = document.getElementById('ho-upstairs-rack');
            const player = document.getElementById('hs-player');
            if (player && !this.reducedMotion()) {
                player.classList.remove('ho-attacking');
                void player.offsetWidth;
                player.classList.add('ho-attacking');
                clearTimeout(this._atkTimer);
                this._atkTimer = setTimeout(() => player.classList.remove('ho-attacking'), 560);
            }
            if (!s._hoRackUsed) {
                s._hoRackUsed = true;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 3;
                this.floatText('🛡 +3 OPENING BLOCK!', '#8ceeff', rack || player);
                if (rack) {
                    rack.classList.add('is-used');
                    const tag = rack.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Warmed Up';
                }
            } else {
                this.floatText('Pumped & ready! 🏋', '#ffd859', rack || player);
            }
            try { window.SFX?.play?.('hit', 0.5); } catch (_) {}
            return true;
        },

        takePowerNap() {
            const s = window.S;
            if (!s) return false;
            this.stats.naps++;
            const nap = document.getElementById('ho-upstairs-nap');
            if (!s._hoNapUsed) {
                s._hoNapUsed = true;
                s.stress = Math.max(0, (s.stress || 0) - 2);
                this.floatText('😴 −2 STRESS! REFRESHED!', '#c8a8ff', nap);
                if (nap) {
                    nap.classList.add('is-used');
                    const tag = nap.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Refreshed';
                }
            } else {
                this.floatText('No more naps, hero! 😴', '#e8d8ff', nap);
            }
            try { window.SFX?.play?.('win', 0.45); } catch (_) {}
            return true;
        },

        testWeaponRack() {
            const s = window.S;
            if (!s) return false;
            this.stats.weaponTests++;
            const player = document.getElementById('hs-player');
            const wrack = document.getElementById('ho-weapon-rack');
            if (player && !this.reducedMotion()) {
                player.classList.remove('ho-attacking');
                void player.offsetWidth;
                player.classList.add('ho-attacking');
                clearTimeout(this._atkTimer);
                this._atkTimer = setTimeout(() => player.classList.remove('ho-attacking'), 560);
            }
            if (wrack && !this.reducedMotion()) {
                wrack.classList.remove('ho-whacked');
                void wrack.offsetWidth;
                wrack.classList.add('ho-whacked');
            }
            const pv = this.computePreview();
            const dmg = 14 + (pv.str || 0) * 3;
            if (!s._hoRackTested) {
                s._hoRackTested = true;
                s._hoOpeningPierce = 1;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                this.floatText(`⚔ CRIT TEST: ${dmg} · +1 PIERCE!`, '#ffd859', wrack || player);
                if (wrack) {
                    wrack.classList.add('is-used');
                    const tag = wrack.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ +1 Pierce';
                }
            } else {
                this.floatText(`⚔ CRIT PRACTICE: ${dmg} DMG!`, '#ffe89c', wrack || player);
            }
            try { window.SFX?.play?.('hit', 0.6); } catch (_) {}
            return true;
        },

        tasteChefSample() {
            const s = window.S;
            if (!s) return false;
            this.stats.chefSamples++;
            const chef = document.getElementById('ho-kitchen-sample');
            if (!s._hoChefSampled) {
                s._hoChefSampled = true;
                s.atp = (s.atp || 0) + 10;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                this.floatText('🌶️ CHEF SPECIAL! +10 ATP · +2 BLOCK!', '#ffb378', chef);
                this.showBanter('“Finally, some good freaking roughage.”');
                if (chef) {
                    chef.classList.add('is-used');
                    const tag = chef.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Spiced Up';
                }
            } else {
                this.showBanter('“Too spicy? Good. Builds character.”');
            }
            try { window.SFX?.play?.('win', 0.5); } catch (_) {}
            return true;
        },

        toastDining() {
            const s = window.S;
            if (!s) return false;
            this.stats.diningToasts++;
            const goblet = document.getElementById('ho-dining-toast');
            if (!s._hoDiningToasted) {
                s._hoDiningToasted = true;
                s.atp = (s.atp || 0) + 10;
                s.stress = Math.max(0, (s.stress || 0) - 1);
                this.floatText('🥂 ROYAL TOAST! +10 ATP · −1 STRESS!', '#ffe694', goblet);
                this.showBanter('“To questionable tacos and unquestionable courage!”');
                if (goblet) {
                    goblet.classList.add('is-used');
                    const tag = goblet.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Toasted';
                }
            } else {
                this.showBanter('“One toast per dungeon descent, hero.”');
            }
            try { window.SFX?.play?.('win', 0.5); } catch (_) {}
            return true;
        },

        openAtticChest() {
            const s = window.S;
            if (!s) return false;
            this.stats.atticChests++;
            const attic = document.getElementById('ho-attic-chest');
            if (!s._hoAtticOpened) {
                s._hoAtticOpened = true;
                s.atp = (s.atp || 0) + 15;
                s._coOpeningBlock = (s._coOpeningBlock || 0) + 2;
                this.floatText('🧰 HEIRLOOM! +15 ATP · +2 BLOCK!', '#ffe078', attic);
                this.showBanter('“Grandpa’s spare golden plunger. Still smells like glory.”');
                if (attic) {
                    attic.classList.add('is-used');
                    const tag = attic.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Opened';
                }
            } else {
                this.showBanter('“Already looted the attic, hero.”');
            }
            try { window.SFX?.play?.('win', 0.55); } catch (_) {}
            return true;
        },

        ringBalconyChime() {
            const s = window.S;
            if (!s) return false;
            this.stats.balconyChimes++;
            const chime = document.getElementById('ho-balcony-chime');
            if (!s._hoChimeRung) {
                s._hoChimeRung = true;
                s.atp = (s.atp || 0) + 10;
                s.stress = Math.max(0, (s.stress || 0) - 2);
                this.floatText('🎐 ZEN CHIME! −2 STRESS · +10 ATP!', '#9fffe9', chime);
                this.showBanter('“Deep breath before the sewer war.”');
                if (chime) {
                    chime.classList.add('is-used');
                    const tag = chime.querySelector('.ho-prop-tag');
                    if (tag) tag.textContent = '✓ Calm';
                }
            } else {
                this.showBanter('“Breeze is nice, dungeon is waiting.”');
            }
            try { window.SFX?.play?.('win', 0.5); } catch (_) {}
            return true;
        },

        collectGroundBonuses() {
            const s = window.S;
            if (!s) return 0;
            let claimed = 0;
            const pairs = [
                ['_hoPetted', () => this.petCompanion()],
                ['_hoPracticed', () => this.practiceSwing()],
                ['_hoRackTested', () => this.testWeaponRack()],
                ['_hoChefSampled', () => this.tasteChefSample()],
                ['_hoDiningToasted', () => this.toastDining()],
                ['_hoStashClaimed', () => this.claimStash()]
            ];
            pairs.forEach(([key, fn]) => {
                if (!s[key]) { fn(); claimed++; }
            });
            this.refresh();
            if (claimed > 0) this.floatText(`⚡ Ground Floor Cleared (${claimed} claimed)!`, '#ffe478');
            return claimed;
        },

        collectUpstairsBonuses() {
            const s = window.S;
            if (!s) return 0;
            let claimed = 0;
            const pairs = [
                ['_hoRackUsed', () => this.useGymRack()],
                ['_hoNapUsed', () => this.takePowerNap()],
                ['_hoAtticOpened', () => this.openAtticChest()],
                ['_hoChimeRung', () => this.ringBalconyChime()]
            ];
            pairs.forEach(([key, fn]) => {
                if (!s[key]) { fn(); claimed++; }
            });
            this.refresh();
            if (claimed > 0) this.floatText(`⚡ Upstairs Cleared (${claimed} claimed)!`, '#9fffe9');
            return claimed;
        },

        collectAllBonuses() {
            const total = this.collectGroundBonuses() + this.collectUpstairsBonuses();
            if (total > 0) this.floatText(`👑 ALL ${total} HOUSE BONUSES CLAIMED!`, '#ffe478');
            return total;
        },

        calcBonusTotals(s = window.S) {
            const st = s || {};
            const t = { atp: 0, block: 0, limit: 0, pierce: 0, stress: 0, potions: 0 };
            if (st._hoPetted)        { t.atp += 10; t.block += 2; }
            if (st._hoPracticed)     { t.limit += 1; }
            if (st._hoRackTested)    { t.pierce += 1; t.block += 2; }
            if (st._hoChefSampled)   { t.atp += 10; t.block += 2; }
            if (st._hoDiningToasted) { t.atp += 10; t.stress += 1; }
            if (st._hoStashClaimed)  { t.atp += 15; t.potions += 1; }
            if (st._hoRackUsed)      { t.block += 3; }
            if (st._hoNapUsed)       { t.stress += 2; }
            if (st._hoAtticOpened)   { t.atp += 15; t.block += 2; }
            if (st._hoChimeRung)     { t.stress += 2; t.atp += 10; }
            if (st._hoMasterClaimed) { t.atp += 25; t.block += 4; t.potions += 1; }
            return t;
        },

        openBonusTracker() {
            if (typeof window.G?.popShow !== 'function') return false;
            const s = window.S || {};
            const items = [
                { key: '_hoPetted',        floor: 0, label: '🐾 Pet Companion',      reward: '+10 ATP · +2 Block' },
                { key: '_hoPracticed',     floor: 0, label: '💥 Plunger Spar',       reward: '+1 Limit Charge' },
                { key: '_hoRackTested',    floor: 0, label: '⚔ Weapon Rack',         reward: '+1 Pierce · +2 Block' },
                { key: '_hoChefSampled',   floor: 0, label: '🌶️ Chef’s Spicy Sample', reward: '+10 ATP · +2 Block' },
                { key: '_hoDiningToasted', floor: 0, label: '🥂 Dining Royal Toast', reward: '+10 ATP · −1 Stress' },
                { key: '_hoStashClaimed',  floor: 0, label: '✨ Hidden Stash',        reward: '+15 ATP · +1 Potion' },
                { key: '_hoRackUsed',      floor: 1, label: '🏋 Heavy Plunger Rack', reward: '+3 Opening Block' },
                { key: '_hoNapUsed',       floor: 1, label: '😴 Power-Nap Cushion',  reward: '−2 Stress' },
                { key: '_hoAtticOpened',   floor: 1, label: '🧰 Attic Heirloom Chest', reward: '+15 ATP · +2 Block' },
                { key: '_hoChimeRung',     floor: 1, label: '🎐 Balcony Wind Chime', reward: '−2 Stress · +10 ATP' }
            ];
            const rows = items.map(it => {
                const done = !!s[it.key];
                return `<div class="ho-bonus-row${done ? ' is-claimed' : ''}">` +
                    `<strong>${done ? '✓' : '○'} ${it.label}</strong>` +
                    `<small>F${it.floor} · ${it.reward}</small></div>`;
            }).join('');
            const groundLeft = items.filter(it => it.floor === 0 && !s[it.key]).length;
            const upLeft = items.filter(it => it.floor === 1 && !s[it.key]).length;
            const curFloor = typeof charFloor === 'number' ? charFloor : 0;
            const bonusCnt = this.countHouseBonuses();
            const masterBanner = bonusCnt >= 10
                ? `<div style="margin-bottom:8px;padding:6px 10px;border-radius:8px;border:1px solid #ffd86b;background:rgba(76,52,12,0.92);color:#fff6d2;font-weight:800;text-align:center">👑 10/10 HOUSE MASTER! Every starting bonus unlocked!</div>`
                : `<div style="margin-bottom:6px;padding:5px 9px;border-radius:8px;border:1px solid rgba(255,216,107,0.45);background:rgba(44,30,12,0.88);color:#ffe8a4;font-size:11.5px;text-align:center">👑 10/10 Master Reward: <b>+25 ATP · +4 Opening Block · +1 Gut Potion</b> (${10 - bonusCnt} left!)</div>`;
            const groundCta = groundLeft > 0
                ? `<button type="button" class="ho-deck-btn" style="margin-top:8px;margin-right:6px" onclick="HouseOverhaul.collectGroundBonuses();HouseOverhaul.openBonusTracker();">⚡ Quick-Claim Ground (${groundLeft})</button>`
                : '';
            const upCta = (curFloor === 0 && upLeft > 0)
                ? `<button type="button" class="ho-deck-btn" style="margin-top:8px" onclick="document.getElementById('game-popover')?.hidePopover?.();G.switchFloor();">⬆ Go Upstairs (${upLeft} left)</button>`
                : (curFloor === 1 && upLeft > 0)
                ? `<button type="button" class="ho-deck-btn" style="margin-top:8px;margin-right:6px" onclick="HouseOverhaul.collectUpstairsBonuses();HouseOverhaul.openBonusTracker();">⚡ Quick-Claim Upstairs (${upLeft})</button>`
                : '';
            const duelCta = `<button type="button" class="ho-duel-btn is-max-prep" style="margin-top:8px;margin-left:6px" onclick="document.getElementById('game-popover')?.hidePopover?.();DuelLegends?.openDuelHub?.();">👑 Open Duel Hub</button>`;
            const allLeft = groundLeft + upLeft;
            const allCta = allLeft > 0
                ? `<button type="button" class="ho-deck-btn" style="margin-top:8px;margin-left:6px;border-color:#ffd86b" onclick="HouseOverhaul.collectAllBonuses();HouseOverhaul.openBonusTracker();">✨ Claim All (${allLeft})</button>`
                : '';
            const totals = this.calcBonusTotals(s);
            const totalsLine = `<div style="margin-bottom:6px;padding:4px 9px;border-radius:7px;border:1px solid rgba(140,255,216,0.34);background:rgba(12,26,32,0.88);color:#c8fff0;font-size:11px;text-align:center"><strong>Stacked House Buffs:</strong> +${totals.atp} ATP · +${totals.block} Block · +${totals.limit} Limit · +${totals.pierce} Pierce · −${totals.stress} Stress · +${totals.potions} Potion${totals.potions === 1 ? '' : 's'}</div>`;
            window.G.popShow(
                `✨ Starting House Bonus Tracker (${bonusCnt}/10)`,
                `${masterBanner}${totalsLine}<div class="ho-bonus-bar" aria-label="House bonuses progress"><i style="width:${Math.min(100, bonusCnt * 10)}%"></i></div><div class="ho-bonus-grid">${rows}</div><div>${groundCta}${upCta}${allCta}${duelCta}</div>`,
                null,
                'Back to House'
            );
            return true;
        },

        openDeckPreview() {
            if (typeof window.G?.popShow !== 'function') return false;
            const s = window.S || {};
            const pv = this.computePreview();
            const foods = (s.foods || []).join(', ') || 'None yet — visit Kitchen!';
            const allies = (s.companions || []).map(c => c.name || c.id).join(', ') || 'None yet — draft in Living Room!';
            const duoUlt = typeof window.G?.getDuoUltimate === 'function' ? window.G.getDuoUltimate() : null;
            const duoLine = duoUlt
                ? `✨ <b>${duoUlt.ultimateName || duoUlt.name}</b> — ${duoUlt.subtitle || 'Unlocked!'}`
                : 'Draft 2 companions to unlock a Duo Limit Break!';
            const bonuses = [];
            if (s._hoPetted) bonuses.push('🐾 Pet Ally (+10 ATP · +2 Block)');
            if (s._hoPracticed) bonuses.push('💥 Plunger Spar (+1 Limit)');
            if (s._hoRackTested) bonuses.push('⚔ Weapon Rack (+1 Pierce · +2 Block)');
            if (s._hoChefSampled) bonuses.push('🌶️ Chef Sample (+10 ATP · +2 Block)');
            if (s._hoDiningToasted) bonuses.push('🥂 Royal Toast (+10 ATP · −1 Stress)');
            if (s._hoStashClaimed) bonuses.push('✨ Hidden Stash (+15 ATP · +1 Potion)');
            if (s._hoRackUsed) bonuses.push('🏋 Gym Rack (+3 Block)');
            if (s._hoNapUsed) bonuses.push('😴 Power-Nap (−2 Stress)');
            if (s._hoAtticOpened) bonuses.push('🧰 Attic Chest (+15 ATP · +2 Block)');
            if (s._hoChimeRung) bonuses.push('🎐 Balcony Chime (−2 Stress · +10 ATP)');
            const deck = Array.isArray(s.deck) ? s.deck : [];
            let nAtk = 0, nBlk = 0, nSkl = 0, nPow = 0, nDuel = 0;
            const duelIds = new Set(window.DuelLegends?.DUEL_PACK_IDS || []);
            deck.forEach(c => {
                const def = (typeof CARDS !== 'undefined' && c?.cid) ? CARDS[c.cid] : null;
                const t = def?.type || '';
                if (t === 'attack') nAtk++;
                else if (t === 'block') nBlk++;
                else if (t === 'power') nPow++;
                else nSkl++;
                if (duelIds.has(c?.cid)) nDuel++;
            });
            const buildTip = nDuel >= 5
                ? '👑 Duel Synergy Ready — Thronexis / Fusion engine online!'
                : nBlk < 3
                ? '⚠️ Low Block (&lt;3) — grab Porcelain Plate or Gym Rack before flushing!'
                : nAtk < 3
                ? '⚠️ Light Offense (&lt;3) — eat a spicy Kitchen dish before descending!'
                : '✓ Balanced Attack/Block ratio — ready for Floor I!';
            const tot = this.calcBonusTotals(s);
            window.G.popShow(
                '🃏 Live Pre-Run Build & Deck Preview',
                `<div class="ho-deck-modal">` +
                `<p><strong>Class:</strong> ${pv.cName} · <strong>HP:</strong> ${pv.maxHp} · STR ${pv.str} · VIT ${pv.vit} · INT ${pv.int} · AGI ${pv.agi}</p>` +
                `<p><strong>Deck Mix:</strong> ${deck.length} cards (${nAtk} Attack · ${nBlk} Block · ${nSkl} Skill · ${nPow} Power · <b>${nDuel} Duel Legend</b>)</p>` +
                `<p><strong>Build Advisor:</strong> ${buildTip}</p>` +
                `<p><strong>Dishes (Card Sources):</strong> ${foods}</p>` +
                `<p><strong>Squad Allies (Signature Cards):</strong> ${allies}</p>` +
                `<p><strong>Duo Limit Break:</strong> ${duoLine}</p>` +
                `<p><strong>Active House Bonuses:</strong> ${bonuses.length ? bonuses.join(' · ') : 'Explore rooms to stack free pre-run buffs!'}</p>` +
                `<p><strong>Opening Buffs Summary:</strong> Block +${s._coOpeningBlock || 0} · Limit +${s._hoPracticeLimit || 0} · Pierce +${s._hoOpeningPierce || 0} · House Mastery: ${this.countHouseBonuses()}/10</p>` +
                `<p><strong>Total House Yield:</strong> +${tot.atp} ATP · +${tot.block} Blk · +${tot.limit} Lim · +${tot.pierce} Prc · −${tot.stress} Stress · +${tot.potions} Pot</p>` +
                `<div style="margin-top:8px"><button type="button" class="ho-deck-btn" style="margin-right:6px" onclick="HouseOverhaul.openBonusTracker();">✨ Bonus Tracker [T] (${this.countHouseBonuses()}/10)</button><button type="button" class="ho-duel-btn is-max-prep" onclick="document.getElementById('game-popover')?.hidePopover?.();DuelLegends?.openDuelHub?.();">👑 Open Duel Hub</button></div>` +
                `</div>`,
                null,
                'Back to House'
            );
            return true;
        },

        claimStash() {
            const s = window.S;
            if (!s || s._hoStashClaimed) return false;
            this.stats.stashes++;
            s._hoStashClaimed = true;
            s.atp = (s.atp || 0) + 15;
            s.potions = (s.potions || 0) + 1;
            const stash = document.getElementById('ho-hidden-stash');
            this.floatText('✨ +15 ATP · +1 POTION!', '#ffe078', stash);
            if (stash) stash.remove();
            try { window.SFX?.play?.('win', 0.65); } catch (_) {}
            return true;
        },

        spawnDust() {
            if (this.reducedMotion()) return;
            const now = performance.now();
            if (now - this._lastDust < 140) return;
            const player = document.getElementById('hs-player');
            const scene = document.getElementById('house-scene');
            if (!player || !scene || !player.classList.contains('moving')) return;
            this._lastDust = now;
            const puff = document.createElement('span');
            puff.className = 'ho-dust';
            puff.style.left = player.style.left || '25%';
            puff.style.top = `calc(${player.style.top || '36%'} + 22px)`;
            scene.insertBefore(puff, player);
            setTimeout(() => puff.remove(), 460);
        },

        refresh() {
            this.syncQuestBar();
            this.injectRoomBadges();
            this.injectInteractiveProps();
            this.syncWaypoint();
        },

        syncWaypoint() {
            const scene = document.getElementById('house-scene');
            if (!scene) return;
            scene.querySelectorAll('.ho-waypoint').forEach(n => n.remove());
            const s = window.S || {};
            const foods = (s.foods || []).length;
            const life = (s.lifestyles || []).length;
            const total = foods + life;
            let zoneId = 'zone-kitchen', txt = '⬇ START HERE · EAT DISH';
            if (total >= 2) {
                zoneId = 'zone-bathroom';
                txt = this.countHouseBonuses() >= 10 ? '👑 10/10 MASTER · FLUSH NOW!' : '⬇ READY! FLUSH NOW';
            }
            else if (foods >= 1 && life === 0) {
                zoneId = (typeof charFloor === 'number' && charFloor === 1) ? 'zone-gym' : 'zone-study';
                txt = '⬇ NEXT · PICK ROUTINE';
            }
            const zone = document.getElementById(zoneId);
            if (!zone) return;
            const wp = document.createElement('span');
            wp.className = 'ho-waypoint' + (total >= 2 ? ' is-ready' : '');
            wp.textContent = txt;
            zone.appendChild(wp);
        },

        installHooks() {
            if (this._hooked || typeof window.G !== 'object' || !window.G) return;
            this._hooked = true;
            if (!this._keyBound) {
                this._keyBound = true;
                document.addEventListener('keydown', (e) => {
                    if (e.ctrlKey || e.metaKey || e.altKey) return;
                    const tag = (e.target?.tagName || '').toLowerCase();
                    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
                    if (!document.getElementById('s-house')?.classList.contains('active')) return;
                    if (document.getElementById('game-popover')?.matches?.(':popover-open')) return;
                    if (e.key === 't' || e.key === 'T') {
                        this.openBonusTracker();
                    } else if (e.key === 'b' || e.key === 'B') {
                        this.openDeckPreview();
                    } else if (e.key === 'g' || e.key === 'G') {
                        window.G?.switchFloor?.();
                    } else if (e.key === 'v' || e.key === 'V') {
                        window.DuelLegends?.openDuelHub?.();
                    } else if (e.key === 'h' || e.key === 'H') {
                        this.openOverview();
                    } else if (e.key === '1') {
                        window.G?.teleportRoom?.('kitchen');
                    } else if (e.key === '2') {
                        window.G?.teleportRoom?.('gym');
                    } else if (e.key === '3') {
                        window.G?.openPartyDraft?.();
                    } else if (e.key === '4') {
                        const ready = ((window.S?.foods?.length || 0) + (window.S?.lifestyles?.length || 0)) >= 2;
                        if (ready) window.G?.goToilet?.();
                        else window.G?.teleportRoom?.('kitchen');
                    }
                });
            }
            const G = window.G;

            const wrap = (name, afterFn) => {
                const orig = G[name];
                if (typeof orig !== 'function') return;
                G[name] = function (...args) {
                    const res = orig.apply(this, args);
                    try { afterFn.apply(this, args); } catch (_) {}
                    return res;
                };
            };

            wrap('buildHouseScene', () => this.refresh());
            wrap('switchFloor', () => this.refresh());
            wrap('updateHouseSidebar', () => { this.syncQuestBar(); this.syncWaypoint(); });
            wrap('updateHousePlayerPos', () => this.spawnDust());
            wrap('pickFood', (food) => {
                this.floatText(`+${food} added to deck!`, '#8cffc8');
                this.syncQuestBar();
            });
            wrap('doAct', (act) => {
                if (act?.type === 'lifestyle') {
                    this.floatText('Stats upgraded!', '#ffd859');
                    this.syncQuestBar();
                }
            });
            wrap('startHouse', () => {
                setTimeout(() => this.refresh(), 300);
            });
        },

        openOverview() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            const sum = this.summary();
            const pv = this.computePreview();
            G.popShow(
                '🏠 Starting House Overhaul',
                `<div style="color:#f5f0e6;line-height:1.45;font-size:13px">` +
                `<p><strong>4-Step Clear Prep Loop:</strong> Follow the interactive top quest bar to see exact card/stat rewards before flushing into the dungeon.</p>` +
                `<p><strong>Interactive Mini-Activities:</strong> Pet your Living Room companion (<b>+10 ATP &amp; +2 Block</b>), swing at the Gym Plunger Dummy (<b>+1 Limit Charge</b>), and spot the hidden Throne Coin (<b>+15 ATP &amp; +1 Potion</b>)!</p>` +
                `<p><strong>Projected Build:</strong> <b>${pv.cName}</b> · HP ${pv.maxHp} · STR ${pv.str} · VIT ${pv.vit} · INT ${pv.int} · AGI ${pv.agi}</p>` +
                `<p><strong>👑 10/10 House Master Reward:</strong> Claim all 10 Ground + Upstairs bonuses for <b>+25 ATP · +4 Opening Block · +1 Gut Potion</b>!</p>` +
                `<p style="opacity:.8">Dishes: ${sum.foods}/3 · Routines: ${sum.lifestyles}/3 · Allies: ${sum.companions}/2 · Bonuses: <b>${this.countHouseBonuses()}/10</b> · Max Prep: ${sum.maxPrep ? '★ UNLOCKED' : '—'}</p>` +
                `<p style="opacity:.82"><strong>⌨️ Hotkeys:</strong> [1–4] Rooms · [T] Bonuses · [B] Deck · [G] Floors · [V] Duel Hub · [H] Guide · [P] Perf</p>` +
                `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">` +
                `<button type="button" class="ho-deck-btn" onclick="HouseOverhaul.openBonusTracker();">✨ Bonus Tracker (${this.countHouseBonuses()}/10)</button>` +
                `<button type="button" class="ho-duel-btn is-max-prep" onclick="document.getElementById('game-popover')?.hidePopover?.();DuelLegends?.openDuelHub?.();">👑 Open Duel Hub</button>` +
                `</div>` +
                `</div>`,
                null,
                'Got It'
            );
            return true;
        },

        boot() {
            const tryHook = () => {
                if (window.G && typeof G.buildHouseScene === 'function') {
                    this.installHooks();
                    if (document.getElementById('s-house')?.classList.contains('active')) this.refresh();
                } else {
                    setTimeout(tryHook, 120);
                }
            };
            tryHook();
        }
    };

    window.HouseOverhaul = HouseOverhaul;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => HouseOverhaul.boot(), { once: true });
    } else {
        HouseOverhaul.boot();
    }
})();
