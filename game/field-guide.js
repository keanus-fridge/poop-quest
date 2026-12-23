// A read-only view of the same encounter data and drawings as combat.
// Preview clocks belong to the book, never to a run or an active fighter.
const FieldGuide={
    location(e){
        if(e.line)return ['The Midnight Line','Win '+e.wins+(e.wins===1?' run':' runs')+' against Mega Cat. Board the '+e.train+' to unlock a shortcut to the '+e.stop+'.','night-line'];
        if(e===Palace.lord)return ['Koi Palace','Visit the Koi Palace on the map. Combine a Limit and a Duel to cast Crown Fusion.','palace-of-plenty'];
        if(e.steam)return ['Steam Court','Visit the Steam Court on the map. Choose one of three bathhouse duels.','steam-court'];
        if(e===Duel.guardian)return ['Ninth Stall','After floor three, make a detour to the Ninth Stall before the throne.','bg_ninth_stall'];
        if(e.name==='The Mega Cat')return ['Royal Throne','Finish three floors and go to the throne. Bring a Block card.','royal-gallery'];
        if(e===Dojo.pip)return ['The Lower Pipes','Learn Moonpaw from Cat Ninja, take the card, then choose Fight on floor two.','pip-hall'];
        if(e.name==='Cat Ninja')return ['First descent','Choose Fight on floor one. Walk right to meet the house rival.','moon-dojo'];
        const foods={
            'Gut Goblin':'Start with coffee or a taco. Pick challenger 2.',
            'Sludge Slug':'Start with salad or sushi. Pick challenger 2.',
            'Tummy Troll':'Start with a burger or pizza. Pick challenger 2.',
            'Bloat Spirit':'Eat salad or sushi second. Pick challenger 3.',
            'Cramp Demon':'Eat pizza or a taco second. Pick challenger 3.'
        };
        if(foods[e.name])return ['First descent',foods[e.name]+' Look in the first Fight corridor.','dc-arena'];
        if(e.tidal){
            const how=e.name==='Cistern Warden'?'Pick teacher 1 without Moonpaw.':e.name==='Mireglass Oracle'?'Pick teacher 2.':'Pick teacher 3.';
            return ['Drowned Belfry','Take the second Fight. '+how+' Press B before half HP to call the signature early.','belfry'];
        }
        if(e.name==='Three-Ply Trickster')return ['Gurgleworks','This trickster can guard the Elite passage on floor three.','bg_astral_cistern'];
        return ['Gurgleworks','Take the Elite passage on floor three. The guardian varies.','dc-arena'];
    },
    mirror(e){
        return !e?._phase2 && ['Cat Ninja','Suds Colossus','Three-Ply Trickster'].includes(e.name);
    },
    sheet(e){
        const src=e.sheet||'assets/sprites/dc-king.webp';
        return `scale:${this.mirror(e)?'-1 1':'1'};background-image:url('${src}');background-size:${(e.sheetFrames||(e.sheet?6:4))*100}% 400%`;
    },
    // At the bell, close a small gap with the first-attack perk. Require an
    // actual guard so the recommended attack can't turn on hard-mode pressure.
    plungerGuard(phase){
        if(!S.playedGuard || S._weaponPerksTriggered?.attack)return false;
        const perk=S._weaponChoices?.find(w=>w.id===S.weapon)?.perk;
        if(perk?.type!=='attackBlock')return false;
        const strike=G.enemyStrike(phase);
        if(!strike?.damage)return false;
        const strip=S._blockAnchored?0:phase.strip||0;
        if(strike.perHit*strike.hits+strip>S.block+perk.value)return false;
        return S.hand.some(c=>{
            const card=cardDataForInstance(c);
            return card.type==='attack' && G.handCost(c,card)<=S.energy;
        });
    },
    // A snapshot, using the same functions as the real end of the turn.
    // Never swap the live foe or insert a card into a player's hand to preview it.
    scout(){
        if(S.screen!=='fight'||!S.hero.hp||!S.enemy?.hp||S._finished||S._turnEnding||S._ultimateAnimating||
           Director.busy()||document.querySelector('#victory-overlay.active,#game-popover:popover-open'))return false;
        const foe=S.enemy, index=ENEMIES.findIndex(e=>e.name===foe.name);
        if(index<0)return false;
        const entry=ENEMIES[index], afterPoison=foe.hp-(foe.buffs.poison||0), next=G.nextEnemyMove();
        const sections=[this.damageLine('If you end now',next)];
        const limit=Math.floor(foe.maxHp*(foe.isBoss?Regent.threshold():.5));
        // On his first turn the piper always checks the notes before the HP trigger.
        if(next&&Dojo.soloActive()&&foe.notes){
            sections.push(this.damageLine('After one more hit',Dojo.solo(foe.notes-1)));
        }else if(next&&!foe.rival&&!Palace.inside(foe)&&!Dojo.soloActive()){
            const interrupt=foe.isBoss?!foe.phaseTwo:entry===Duel.guardian||(!foe.berserked&&Dojo.lesson());
            if(interrupt && afterPoison>limit && !next.interrupted && !foe.bell){
                sections.push(this.damageLine('At '+limit+' HP or less',G.nextEnemyMove(limit)));
            }
        }
        let tip='Damage shown uses your current Block and status effects.';
        if(!next)tip='Poison will finish this fight before the enemy acts.';
        else if(Dojo.soloActive())tip=foe.notes?'Each hit to Pip’s HP cancels one note. Silence all three to stop his attack.':'The concert is cancelled. Pip skips his opening attack.';
        else if(foe.rival)tip=next.type==='reflect'?'Reflection ready. End the turn to send it back.':foe.phaseIdx%2?'A regular attack. The signature returns next turn.':foe.rival.rule+' to reflect the attack.';
        else if(foe.isBoss&&foe.phaseTwo)tip=Regent.hint()||'Refill builds Block. The king drops his throne on the following turn.';
        else if(entry===Duel.guardian)tip=foe.interrupted?'Final Eclipse is sealed.':'Fuse during Final Eclipse to cancel the hit. The guardian gets stronger at half HP.';
        else if(Dojo.lesson()&&foe.berserked)tip='Signature spent. The regular moves continue in order.';
        else if(foe.bell)tip=this.plungerGuard(next)
            ?'Bell rung. Your first attack grants +2 Block from the Rusty Plunger, enough to parry.'
            :'Bell rung. Parry the signature with a Block card. The skipped move is gone.';
        else if(next.lesson)tip='Signature incoming. The regular move will wait until the next turn.';
        else if(Tide.canRing())tip=this.plungerGuard(Dojo.phase(foe))
            ?`Press B in battle to swap moves. Your first attack grants +${Tide.gear(S.weapon).perk.value} Block from the ${Tide.gear(S.weapon).name.replace(/^The /,'')}, enough to parry the signature.`
            :'Press B in battle to swap the current move for the half-HP signature now. Parry to learn it.';
        else if(sections.length>1)tip='Deal '+(afterPoison-limit)+' more HP damage to trigger '+(foe.isBoss?'Feline Fury.':'the signature.')+(foe.buffs.poison?' Poison included.':'');
        if(!S._spin && next && !S.playedGuard){
            const pen=S.difficulty==='panic'?4:2;
            tip+=Tide.extra()?` Includes +${pen} per hit (unguarded 3-card penalty).`:` Three cards without Block add +${pen} per hit.`;
        }
        Director.hideCard();
        G.popShow('Scout  ·  Turn '+S.turn,`<section id="field-guide" class="fg-scout" aria-label="Enemy forecast">
            <aside class="fg-forecast">${sections.join('')}<p>${tip}</p></aside><div class="fg-leaf"></div>
            </section>`,null,'Back to battle   [G]');
        const p2Form = foe.phaseTwo && typeof BossPhases !== 'undefined' ? BossPhases.formFor(foe) : null;
        const actor = p2Form ? { ...entry, sheet: p2Form.sheet, sheetFrames: p2Form.frames, name: p2Form.title || entry.name, _phase2: true }
            : foe.isBoss && foe.phaseTwo ? { ...entry, sheet: 'assets/sprites/regent.webp', sheetFrames: 4, _phase2: true } : entry;
        this.page(document.querySelector('.fg-scout .fg-leaf'),actor,true,index,true,!!foe.phaseTwo);
        return true;
    },
    damageLine(caption,move){
        const hit=G.enemyStrike(move);
        const [title,effect]=(move?.lbl||'Poison wins').split(' — ');
        let info='<div class="fg-result">No direct hit</div>'+(effect?'<div class="fg-risk">'+effect+'</div>':'');
        if(hit){
            const total=hit.hits*hit.perHit, strip=S._blockAnchored?0:(move.strip||0);
            const need=Math.max(0,total+strip-S.block);
            const details=[];
            if(strip)details.push('Strips '+strip+' Block first');
            if(hit.damage&&move.dizzy)details.push('Dizzy');
            if(move.weak)details.push('Weak');
            const warning=hit.damage && (S.stress>=15?'Accident risk':hit.damage>=S.hero.hp?(S._lastPly?'Last Ply':'Lethal'):'');
            if(warning)details.push(warning);
            const verdict=hit.damage?need+' more Block needed':hit.blocked&&S.playedGuard?'Parry ready':'Fully covered';
            info=`<div class="fg-math">${hit.perHit} × ${hit.hits} ${hit.hits===1?'hit':'hits'} &nbsp; · &nbsp; ${hit.blocked} blocked</div>
                <div class="fg-meter" aria-hidden="true">${Array.from({length:hit.hits},(_,i)=>{
                    const cover=hit.perHit?Math.min(1,Math.max(0,hit.blocked/hit.perHit-i)):1;
                    return '<i style="--cover:'+cover*100+'%"></i>'
                }).join('')}</div>
                <div class="fg-result${hit.damage?' exposed':''}">${hit.damage} damage</div>
                <div class="fg-verdict">${verdict}</div>${details.length?'<div class="fg-risk">'+details.join(' · ')+'</div>':''}`;
        }
        return `<article class="fg-strike"><small>${caption}</small><h4>${title}</h4>${info}</article>`;
    },
    open(){
        const known=readBestiaryDiscoveries();
        // Follow a new discovery once. With no change, remember the reader's page.
        const latest=[...known].at(-1);
        if(this.latest!==latest)this.last=latest;
        this.latest=latest;
        const active=Math.max(0,ENEMIES.findIndex(e=>e.name===this.last));
        const portraits=ENEMIES.map((e,i)=>{
            const met=known.has(e.name), n=String(i+1).padStart(2,'0');
            const caption=met?e.name:'Unidentified · '+this.location(e)[0];
            return `<button type="button" class="fg-portrait${met?'':' fg-locked'}" title="${caption}" aria-label="${n} · ${caption}" data-foe="${i}" tabindex="-1">
                <i style="${this.sheet(e)}" aria-hidden="true"></i><small>${n}</small></button>`;
        }).join('');
        G.updateBestiaryBadge();
        G.popShow('Field Guide',`<section id="field-guide" aria-label="Gut Dungeon Bestiary">
            <div class="fg-index"><div>${known.size} / ${ENEMIES.length} encountered</div>
            <nav aria-label="Enemy records">${portraits}</nav><small>Arrow keys to browse</small></div>
            <div class="fg-leaf" aria-live="polite"></div></section>`,null,'Close guide');
        const book=document.getElementById('field-guide'), leaf=book.querySelector('.fg-leaf');
        const tiles=[...book.querySelectorAll('.fg-portrait')];
        let index=active;
        const show=(i,focus=true)=>{
            index=(i+tiles.length)%tiles.length;
            const enemy=ENEMIES[index];
            this.last=enemy.name;
            tiles.forEach((btn,b)=>{
                btn.tabIndex=b===index?0:-1;
                btn.setAttribute('aria-pressed',String(b===index));
            });
            if(focus)tiles[index].focus({preventScroll:true});
            this.page(leaf,enemy,known.has(enemy.name),index);
        };
        book.addEventListener('keydown',ev=>{
            if(ev.metaKey||ev.altKey||ev.ctrlKey)return;
            const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[ev.code];
            if(step){ev.preventDefault();show(index+step)}
            if(ev.code==='KeyA' && !ev.repeat){
                const btn=leaf.querySelector('.fg-play');
                if(btn){ev.preventDefault();btn.click()}
            }
        });
        tiles.forEach((btn,i)=>btn.onclick=()=>show(i));
        show(index,false);
    },
    page(leaf,e,known,index,live=false,showPhase2=false){
        const [place,trail,art]=this.location(e), cid=Dojo.lesson(e);
        const p2Form = !live && known && typeof BossPhases !== 'undefined' ? BossPhases.formFor(e) : null;
        const activeEntry = (showPhase2 && p2Form && p2Form.sheet) ? { ...e, sheet: p2Form.sheet, sheetFrames: p2Form.frames, _phase2: true } : e;
        const info=known?this.record(e,cid,live,showPhase2):`<div class="fg-note"><b>Follow the trail</b><p>${trail}</p></div>
            <div class="fg-tip">Meeting this enemy reveals its moves and field notes. You can come back here from the map.</div>`;
        leaf.classList.toggle('fg-hidden',!known);
        leaf.innerHTML=`<div class="fg-stage" style="--hall:url('${new URL('assets/'+art+'.webp',document.baseURI).href}')">
            <div class="fg-label"><small>No. ${String(index+1).padStart(2,'0')} &nbsp; / &nbsp; ${place}${showPhase2 && p2Form ? ' · ⚡ PHASE II' : ''}</small>
            <h3>${known?(showPhase2 && p2Form ? p2Form.title : e.name):'Unknown visitor'}</h3>
            <span>${live?S.enemy.hp+' / '+S.enemy.maxHp+' HP &nbsp; · &nbsp; '+(S.enemy.block||0)+' Block':known?e.hp+' base HP &nbsp; · &nbsp; ATK '+((e.atkBonus||0)>=0?'+':'')+(e.atkBonus||0):'Field notes locked'}</span>
            ${known?'<button type="button" class="fg-play">'+(live && cid?'Watch signature':'Watch attack')+' &nbsp; <kbd>A</kbd></button>':''}${p2Form?'<button type="button" class="fg-phase-btn" aria-pressed="'+String(showPhase2)+'">'+(showPhase2?'↩ Phase I':'⚡ Phase II Form')+'</button>':''}</div>
            <i aria-hidden="true" class="fg-sprite" style="${this.sheet(activeEntry)}"></i>
            </div><div class="fg-details">${info}</div>`;
        const sprite=leaf.querySelector('.fg-sprite');
        const cols=activeEntry.sheetFrames||(activeEntry.sheet?6:4);
        if(!Director.reduced())sprite.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'100%'}],
            {duration:1230,easing:'steps('+cols+',jump-none)',iterations:Infinity});
        const play=leaf.querySelector('.fg-play');
        if(play)play.onclick=()=>this.preview(leaf,activeEntry,cols);
        const phaseBtn=leaf.querySelector('.fg-phase-btn');
        if(phaseBtn)phaseBtn.onclick=()=>this.page(leaf,e,known,index,live,!showPhase2);
    },
    record(e,cid,live=false,showPhase2=false){
        const p2Active = showPhase2 || (live && S.enemy?.phaseTwo);
        const p2Moves = p2Active && typeof BossPhases !== 'undefined' ? BossPhases.PHASE2_MOVESETS?.[e.name] : null;
        const p2Form = p2Active && typeof BossPhases !== 'undefined' ? BossPhases.formFor?.(e) : null;
        const phases = p2Moves ? p2Moves : (e.phases || (p2Active ? BOSS_ENRAGED_PHASES : BOSS_PHASES));
        const cycle = (p2Active && e === Palace.lord && typeof BossPhases !== 'undefined' && BossPhases.PROFILES?.crowned_leviathan?.moves)
            ? BossPhases.PROFILES.crowned_leviathan.moves.join('  ›  ')
            : phases.map(p=>p.lbl.split(' — ')[0]).join('  ›  ');
        let notes;
        if(p2Active && p2Form && e.name !== 'The Mega Cat'){
            const bonus = e === Palace.lord ? '+12 Block · +2 STR · Imperial Moves' : '+10 Block · +2 STR · Enraged Moveset';
            notes=`<div class="fg-note"><b>⚡ ${p2Form.title}</b> &nbsp; · &nbsp; Triggers at ≤50% HP (${bonus})</div>` +
                `<div class="fg-tip"><div><b>Phase II Metamorphosis</b><p>Transforms mid-battle with bespoke attacks and an arena aura. Budget Block, Field Kit items (E), or Limits before crossing 50% HP!</p></div></div>`;
        }else if(cid){
            const [,title,damage,hits,rider]=Dojo.teachers[e.name];
            const extra=rider?.dizzy?' · Dizzy on damage':rider?.strip?' · Strips '+rider.strip+' Block':'';
            const earned=live&&S.enemy.lessonWon;
            const learn=earned?earned+' · Offered when you win.':live&&S.enemy.acted?'Play Block and stop every hit to parry.':e===Dojo.pip?'Silence three notes, parry or win on turn one.':
                'Win on turn one or play Block and stop every hit.';
            notes=`<div class="fg-note"><b>${title}</b> at half HP &nbsp; · &nbsp; ${damage}${hits>1?' × '+hits:''} base damage${extra}</div>
              <div class="fg-tip">${cardArtwork(cid)}<div><b>${earned?'Earned':'Learn'} ${CARDS[cid].name}</b> &nbsp; ${CARDS[cid].desc}<p>${learn} Choose reward 1.</p></div></div>`;
        }else if(e===Palace.lord){
            notes=`<div class="fg-tip">${Palace.bowl()}<div><b>Royal Fishbowl</b> &nbsp; ${Palace.gift}<p>Starts turns 1 and 2 with +2 Limit charge. Cast Crown Fusion to turn Goldie’s attack into a 4 HP heal.</p></div></div>`;
        }else if(e.steam){
            notes=`<div class="fg-tip">${Baths.icon(e)}<div><b>${e.prize}</b> &nbsp; ${e.perk}<p>Reflect the spell to deal ${e.counter} damage. Win the duel to keep the prize for this run.</p></div></div>`;
        }else if(e===Duel.guardian){
            notes='<div class="fg-tip"><div><b>Last Ply</b><p>Win here to survive one lethal blow with up to 6 HP. Look for the seal on the map.</p></div></div>';
        }else{
            const regPct = Math.round((typeof Regent !== 'undefined' ? Regent.threshold() : 0.6) * 100);
            notes=`<div class="fg-tip"><div><b>Feline Fury</b> &nbsp; at ${regPct}% HP<p>Hot adds 5 damage to four hits. Cold seals the next strike. Play a Block card with Cold to return 12 damage.</p></div></div>`;
        }
        return `<p>${e.intro||'The king can call his throne into battle. Watch the pressure valves after he mounts up.'}</p><div class="fg-cycle">${cycle}</div>${notes}`;
    },
    preview(leaf,e,cols){
        leaf.querySelectorAll('.fg-action,.fg-volley').forEach(el=>el.remove());
        const stage=leaf.querySelector('.fg-stage'), sprite=stage.querySelector('.fg-sprite');
        const actor=document.createElement('i');
        const ninja=e.name==='Cat Ninja' && !e._phase2, king=e.name==='The Mega Cat';
        const frames=ninja?16:cols;
        actor.className='fg-sprite fg-action';
        actor.style.cssText=ninja?"background-image:url('assets/sprites/moon-paw.webp');background-size:400% 400%":this.sheet(e);
        stage.append(actor);
        sprite.hidden=true;
        const poses=Array.from({length:frames},(_,i)=>({
            backgroundPosition:ninja?(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%':
                (i*100/(cols-1))+'% '+(king?'33.3333%':'66.6667%'),easing:'steps(1,end)'
        }));
        if(Director.reduced()){
            actor.style.backgroundPosition=poses[ninja?11:Math.floor(cols*.6)].backgroundPosition;
            setTimeout(()=>{if(actor.isConnected){actor.remove();sprite.hidden=false}},780);
            return;
        }
        const lesson=Dojo.teachers[e.name];
        if(lesson&&!ninja){
            const [cid,,,hits]=lesson;
            for(let j=0;j<hits;j++){
                const shot=document.createElement('span');
                shot.className='fg-volley';
                shot.innerHTML=cardArtwork(cid);
                stage.append(shot);
                const lift=(j-(hits-1)/2)*83;
                const wave=shot.animate([
                    {opacity:0,translate:'0 0',scale:.4},
                    {opacity:1,translate:'-42% 0',scale:.9,offset:.21},
                    {opacity:1,translate:'-142% '+lift+'%',scale:1,offset:.55},
                    {opacity:1,translate:'-229% '+(lift*.76)+'%',scale:.95,offset:.8},
                    {opacity:0,translate:'-296% '+(lift*.52)+'%',scale:.57}
                ],{duration:415,delay:405+j*12,fill:'both'});
                wave.onfinish=()=>shot.remove();
            }
        }
        const duration=ninja?1110:890;
        actor.animate([...poses,poses.at(-1)],{duration,fill:'both'});
        const path=ninja?['0 0','5% 0','-20% -6%','-69% -11%','-85% 0','-47% -5%','0 0']:
            ['0 0','8% 0','-18% -3%','-35% 0','-25% 0','0 0'];
        const move=actor.animate(path.map(translate=>({translate})),{duration});
        move.onfinish=()=>{if(actor.isConnected){actor.remove();sprite.hidden=false}};
        Director.tone(236,417,.18,.04,.12);
        Director.tone(322,99,.17,.045,ninja ? .66 : .43,'triangle');
    }
};
