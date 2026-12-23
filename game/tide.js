// The Drowned Belfry. Difficulty is chosen for the next run. The checkpoint
// owns the current run's rules, even if a different tab changes the preference.
const Tide = {
    modes:{
        chill:'Just Chilling',
        panic:'Holy Shit, What Did I Do?'
    },
    selected:null,
    title(meta=readThroneMeta()){
        const mode=this.selected||meta.difficulty;
        const rail=document.getElementById('tide-modes');
        if(!rail)return;
        rail.dataset.mode=mode;
        for(const b of rail.querySelectorAll('button')){
            b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
        }
        rail.querySelector('p').textContent=mode==='panic'
            ?'PRO MODE (90–95% efficiency) · Foes +75% HP, +5 ATK & heavy opening armor. 3+ cards without Block adds +4/hit. +0.60 Stress/turn. Fury at 70%. +100% score & bonus Royal Seals.'
            :'Tactical Standard · Foes +45% HP, +3 ATK & opening armor. 3+ cards without Block adds +2/hit. Read intents, guard & combo or die on fight 1. Unlock Throne perks & Veteran cards to climb.';
    },
    choose(mode){
        if(!Object.hasOwn(this.modes,mode)||S.screen!=='title')return;
        this.selected=mode;
        const meta=readThroneMeta();
        meta.difficulty=mode;
        const saved=writeThroneMeta(meta);
        this.title(meta);
        if(!saved)document.querySelector('#tide-modes p').textContent+=' This tab only.';
        Director.tone(mode==='panic'?220:440,mode==='panic'?98:659,.2,.08,0,'triangle');
    },
    name(run){
        return (this.modes[run.difficulty] || (run.ascensionLevel?'Legacy ASC '+run.ascensionLevel:this.modes.chill)) + (run.trial?' · '+Legacy.trial(run)[0]:'');
    },
    // The trigger is a card count, never an energy count. The same guard flag
    // controls parries. Passive Block from a weapon does not arm a parry.
    extra(state=S){
        if(state._spin || state.playedGuard || state.cardsPlayedThisTurn<3) return 0;
        return state.difficulty==='panic' ? 4 : 2;
    },
    risk(){
        const badge=document.getElementById('ascension-fight-badge');
        if(!badge) return;
        if(S._spin){
            badge.classList.remove('pressure');
            delete badge.dataset.heat;
            return;
        }
        const isHard=S.difficulty==='panic';
        const pen=isHard?4:2;
        const hot=this.extra();
        const heat=S.playedGuard?'safe':hot?'hot':S.cardsPlayedThisTurn===2?'warn':'base';
        const change=badge.dataset.heat!==heat;
        badge.classList.add('pressure','active');
        badge.dataset.heat=heat;
        badge.title=isHard
            ?'PRO HARD · Foes +75% HP, +5 ATK & heavy armor. Play a Block card or stop at two cards to avoid +4 damage per hit this turn.'
            :'TACTICAL NORMAL · Foes +45% HP, +3 ATK & opening armor. Play a Block card or stop at two cards to avoid +2 damage per hit this turn.';
        badge.textContent=S.playedGuard?(isHard?'PRO · Guard Safe':'Guard Safe')
            :hot?(isHard?'PRO · +4 / hit!':'UNGUARDED · +2/hit!')
            :heat==='warn'?`3rd card · Block or +${pen}/hit`
            :(isHard?'PRO HARD · Play Block':'NORMAL · Guard Ready');
        if(change&&hot&&!S._turnEnding&&S.enemy.hp>0){
            Director.tone(173,104,.14,.08,0,'triangle');
            Director.tone(139,91,.18,.065,.09,'triangle');
        }
    },
    enter(){
        document.querySelectorAll('.tidal-shot,#belfry-bell').forEach(el=>el.remove());
        const arena=document.querySelector('#s-fight .f-arena');
        arena.classList.remove('bell-rung');
        Stagecraft.belfry(arena);
        if(!Director.reduced()){
            const sheets=new Set(S.enemy.phases?.map(p=>this.spells[G.enemyProjectileFor(p)]?.sheet));
            if(S.enemy.isBoss)sheets.add('hex');
            for(const sheet of sheets){
                if(!sheet)continue;
                const sprite=new Image();
                sprite.src='assets/sprites/'+sheet+'-spells.webp';
            }
        }
        if(!S._corridorEnemy?.tidal)return;
        const b=document.createElement('button');
        b.type='button';
        b.id='belfry-bell';
        b.setAttribute('aria-keyshortcuts','B');
        b.innerHTML='<span><kbd>B</kbd> Ring bell</span><small></small>';
        b.onclick=()=>this.ring();
        arena.append(b);

    },
    canRing(){
        const e=S.enemy;
        return !!(S._corridorEnemy?.tidal && e && !e.berserked && !e.bell &&
            e.hp-(e.buffs.poison||0)>e.maxHp/2 && S.hero.hp>0 && !S._finished && !S._turnEnding && !S._ultimateAnimating);
    },
    sync(){
        this.risk();
        const b=document.getElementById('belfry-bell');
        if(!b)return;
        b.hidden=!this.canRing();
        if(b.hidden)return;
        const move=Dojo.phase(S.enemy), hit=G.enemyStrike(move);
        const strip=S._blockAnchored?0:(move.strip||0);
        const cost=strip+hit.perHit*hit.hits;
        const text=hit.damage ? hit.damage+' dmg' : S.playedGuard && hit.blocked?'Parry ready':'Covered';
        b.querySelector('small').textContent=text==='Parry ready'?text:'Swap · '+text;
        b.title='Replace this move with '+move.lbl+'. '+(strip?'Strips up to '+strip+' Block. ':'')+
            'Parry with a Block card and '+cost+' total Block. Spends the half-HP move.';
        b.setAttribute('aria-label','Ring bell. '+b.title+' '+text);
        b.dataset.risk=hit.damage?'danger':'guard';
    },
    ring(){
        if(S.screen!=='fight'||!this.canRing()||document.querySelector('#game-popover:popover-open,#victory-overlay.active'))return false;
        if(Director.queue('bell','bell'))return true;
        const e=S.enemy;
        const skipped=G.nextEnemyMove();
        e.bell=true;
        e.rangBell=true;
        const phase=G.nextEnemyMove();
        if(skipped.type==='burst'){
            e._chargedDamage=0;
            document.getElementById('enemy-fight-sprite').classList.remove('warden-charged');
        }
        Director.hideCard();
        const arena=document.querySelector('#s-fight .f-arena');
        arena.classList.add('bell-rung');
        G.addLog('The bell replaces '+skipped.lbl.split(' — ')[0]+' with '+phase.lbl+'.','sys');
        [293.66,587.33,881,1247].forEach((hz,i)=>Director.tone(hz,hz*.995,1.25-i*.18,.127/(1+i),.018*i,'sine'));
        G.updateFightUI();
        return true;
    }
};

// A wave grows at the jaw, prisms leave the eye and the faucet tumbles out of
// the Warden's horn. Each fang lands on its own damage frame.
Object.assign(Tide,{
    // All travel, hit and burst frames are cut from the same pose sheet.
    // Origin is a fraction of the actor box. Arc is relative to usable space.
    spells:{
        wave:{sheet:'tidal',row:0,x:.16,y:.67,arc:.12,release:308,land:776,pitch:151},
        miasma:{sheet:'tidal',row:1,x:.22,y:.51,arc:-.19,release:237,land:743,pitch:940},
        stone:{sheet:'tidal',row:2,x:.11,y:.66,arc:-.19,release:308,land:804,pitch:103},
        toot:{sheet:'drain',row:0,x:.29,y:.58,arc:-.16,release:232,land:718,pitch:290},
        fist:{sheet:'drain',row:1,x:.24,y:.54,arc:0,release:248,land:591,pitch:144},
        acid:{sheet:'drain',row:2,x:.24,y:.56,arc:-.25,release:247,land:687,pitch:460},
        paper:{sheet:'drain',row:3,x:.29,y:.47,arc:-.22,release:245,land:706,pitch:560},
        wisp:{sheet:'hex',row:0,x:.23,y:.49,arc:-.14,release:263,land:694,pitch:755},
        siphon:{sheet:'hex',row:1,x:.26,y:.55,arc:.08,release:238,land:746,pitch:206},
        knot:{sheet:'hex',row:2,x:.29,y:.46,arc:-.07,release:269,land:678,pitch:506},
        roar:{sheet:'hex',row:3,x:.31,y:.44,arc:-.06,release:300,land:782,pitch:116}
    },
    shot(kind,count,from,to){
        if(Director.reduced())return 92;
        const {sheet,row,x,y,arc:bow,release,land:span,pitch}=this.spells[kind];
        const fight=document.getElementById('s-fight');
        const boxes=sel=>[...fight.querySelectorAll('.f-arena '+sel)].map(e=>e.getBoundingClientRect());
        const top=Math.max(...boxes('.fbox-top').map(r=>r.bottom))+3;
        const bottom=Math.min(...boxes('.hp-bar-wrap').map(r=>r.top))-3;
        const room=bottom-top;
        const size=Math.max(1,Math.min(innerWidth*.115,room*(count>=3?.36:count===2?.53:kind==='miasma'?.73:.88)));
        const fit=y=>Math.min(bottom-size*.52,Math.max(top+size*.52,y));
        const startX=from.left+from.width*x,endX=to.left+to.width*.52;
        const y0=fit(from.top+from.height*y),y1=fit(to.top+to.height*.52);
        const dx=endX-startX,dy=y1-y0;
        const element=(x,y,n)=>{
            const el=document.createElement('i');
            el.className='tidal-shot';
            el.setAttribute('aria-hidden','true');
            el.dataset.spell=kind;
            el.style.backgroundImage="url('assets/sprites/"+sheet+"-spells.webp')";
            Object.assign(el.style,{left:(x-size/2)+'px',top:(y-size/2)+'px',width:size+'px',backgroundPositionY:n*100/3+'%'});
            fight.append(el);
            return el;
        };
        const frame=(frame,offset)=>({backgroundPositionX:frame*20+'%',offset,easing:'steps(1,end)'});
        for(let i=0;i<count;i++){
            const item=element(startX,y0,row);
            const beat=i*Counterplay.interval;
            const lag=release+i*42+beat*.45,travel=span+beat-lag;
            const arc=fit((y0+y1)/2+room*(count>1?i*.62/(count-1)-.31:bow))-y0;
            item.animate([frame(0,0),frame(1,.15),frame(2,.31),frame(3,.51),frame(4,.73),frame(5,1)],
                {duration:travel,delay:lag,fill:'both'});
            const anim=item.animate([
              {opacity:0,translate:'0 0',scale:.55},
              {offset:.105,opacity:1,translate:dx*.03+'px 0',scale:.89},
              {offset:.5,opacity:1,translate:(dx*(.55-.05*i))+'px '+arc+'px',scale:1},
              {offset:.82,opacity:1,translate:dx*.87+'px '+(dy*.66+arc*.34)+'px',scale:1},
              {offset:1,opacity:1,translate:dx+'px '+dy+'px',scale:1}
            ],{delay:lag,duration:travel,fill:'both'});
            anim.onfinish=()=>{
                if(!item.isConnected)return;
                item.style.backgroundPositionX='100%';
                const burst=item.animate([{opacity:1,scale:1},{opacity:0,scale:1.04}],{duration:148,fill:'both'});
                burst.onfinish=()=>item.remove();
            };
        }
        if(kind==='wave'){
            const spray=element(endX,y1,3);
            spray.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'100%'}],
                {delay:span-22,duration:316,easing:'steps(6,jump-none)',fill:'both'});
            const burst=spray.animate([{opacity:0,scale:.66},{opacity:1,scale:1,offset:.34},{opacity:0,scale:1.04}],
                {delay:span-22,duration:316,fill:'both'});
            burst.onfinish=()=>spray.remove();
        }
        const rise=kind==='miasma'||kind==='wisp'||kind==='acid';
        Director.tone(pitch,pitch*(rise?1.67:.43),.36,.096,release*.001,rise?'sine':'triangle');
        if(kind==='toot'){
            Director.tone(169,65,.19,.09,.364,'triangle');
            Director.tone(107,48,.106,.08,.512,'triangle');
        }
        Director.tone(pitch*1.6,pitch*.45,.18,.1,span/1000-.01,'triangle');
        return span;
    }
});

// A status is announced at the cast and applied at contact, on the same
// turn clock as a damaging move. The next hand then picks up the effect.
Object.assign(Tide,{
    statusLine(p){
        return ({
            miasma:p.val+' Poison and Weak',
            poison:p.val+' Poison',
            drain:'−'+p.val+' Energy next turn',
            weak:'Weak for '+p.val+' turns',
            vuln:'Next hit deals 50% more damage',
            stomach:'Next card adds 2 Stress',
            tnt:'Cards cost 1 more next turn'
        })[p.type];
    },
    castStatus(p,advance){
        const caster=S.enemy, note=this.statusLine(p);
        const ms=G.playSpriteAnim('enemy','attack',G.enemyProjectileFor(p))||360;
        setTimeout(()=>{
            if(caster!==S.enemy||S.screen!=='fight'||S._finished||!S.hero.hp||!caster.hp)return;
            const buffs=S.hero.buffs;
            let tag, message=note;
            switch(p.type){
                case 'miasma':
                    buffs.poison=Math.min(6,(buffs.poison||0)+p.val);
                    buffs.weak=Math.max(buffs.weak||0,p.weak||1);
                    tag='+'+p.val+' POISON · WEAK';
                    message='Glass Miasma · '+note;
                    break;
                case 'poison':
                    buffs.poison=Math.min(6,(buffs.poison||0)+p.val);
                    tag='+'+p.val+' POISON';
                    break;
                case 'drain':
                    S.energyPenalty=Math.min(S.maxEnergy,(S.energyPenalty||0)+p.val);
                    tag='−'+p.val+' ENERGY';
                    break;
                case 'weak':
                    buffs.weak=Math.max(buffs.weak||0,p.val);
                    tag='WEAK';
                    break;
                case 'vuln':
                    buffs.vuln=Math.max(buffs.vuln||0,p.val);
                    tag='EXPOSED';
                    break;
                case 'stomach':
                    buffs.stomachAche=1;
                    G.animateStatusEffect('stomachache');
                    message='Belly rumble. '+note;
                    tag='TUMMY KNOT · NEXT CARD +2 STRESS';
                    break;
                case 'tnt':
                    S.playerTaunt=2;
                    tag='+1 COST';
                    message=(caster.isBoss?'The king charges a seat tax. ':caster.name==='Three-Ply Trickster'?'Ribbon snare. ':'Pickpocket. ')+note;
            }
            G.addLog(caster.name+' · '+message+'.','dmg');
            G.spawnFloatingText('hero-box',tag,'ft-damage');
            advance();
        },ms);
    }
});

// Sacred Archives. Store IDs and fight results only. Legacy scores have no party.
// Build sprite paths from the game's own catalogs, never from saved display text.
Object.assign(Tide,{
    gear(id){
        if(id==='w_secret')return Journey.golden();
        const special=id==='w_leg1'?'Legendary Hedonist':id==='w_leg2'?'Doom Binger':'';
        return Journey.weapons(special).find(w=>w.id===id);
    },
    company(v){
        if(!v || !Array.isArray(v.members) || !this.gear(v.weapon))return null;
        const members=[...new Set(v.members)].filter(id=>typeof id==='string' && Object.hasOwn(COMPANIONS,id)).slice(0,2);
        const visits=RunChronicle.restore(v.visits);
        const order=[...new Set(Array.isArray(v.order)?v.order:[])].filter(id=>typeof id==='string' && Object.hasOwn(visits,id));
        const mode=['boss_win','constipation','accident'].includes(v.mode)?v.mode:'normal';
        return {weapon:v.weapon,members,order,visits,mode};
    },
    hall(entries,{index=0,notice=''}={}){
        const list=document.getElementById('fame-list');
        const el=id=>document.getElementById('fame-'+id);
        list.replaceChildren();
        el('notice').textContent=notice;
        el('keys').textContent=entries.length>1?'↑ ↓   Browse runs     ·     Esc   Title':'Esc   Title';
        el('count').textContent=entries.length+' / 10';
        const show=(i,play=false)=>{
            const entry=entries[i], run=entry?.company;
            const on=entry && list.children[i];
            for(const b of list.children)b.setAttribute('aria-pressed',String(b===on));
            on?.scrollIntoView({block:'nearest'});
            const allies=run?.members.map(id=>COMPANIONS[id])||[];
            const weapon=run && this.gear(run.weapon);
            el('party').innerHTML=run?G.lineupArt(allies,weapon):'';
            el('squad').textContent=run?allies.map(c=>c.name).join('  ·  ')||'Solo expedition':'The Golden Roll';
            el('weapon').textContent=run?weapon.name:entry?'Archive edition':'Awaiting a champion';
            RunChronicle.fill(el('path'),run?.order||[],run?.visits);
            const labels={boss_win:'Mega Cat defeated',constipation:'Party defeated',accident:'Stress overflow',normal:'Descent complete'};
            el('legend').textContent=entry?
                '#'+(i+1)+'   ·   '+(run?labels[run.mode]:'Historic run')+'   ·   '+entry.date:
                'No names in the book. Yet.';
            if(!run?.order.length){
                const description=document.createElement('li');
                description.className='fame-note';
                description.textContent=!entry?'Finish a run and choose “Immortalize This Poop” to claim a spot. Even a catastrophe can make the top ten.':
                    !run?'The archivist kept the score. Someone used the party list in an emergency.':
                    'No battle reports survived this expedition.';
                el('path').append(description);
            }
            if(play){
                Director.tone(523,784,.2,.06,0,'triangle');
                if(!document.documentElement.classList.contains('user-reduced-motion')){
                    for(const sprite of el('party').children){
                        const pose=sprite.classList.contains('lineup-lead')?'swing':'companion-supporting';
                        sprite.classList.add(pose);
                        sprite.addEventListener('animationend',()=>sprite.classList.remove(pose),{once:true});
                    }
                }
            }
        };
        entries.forEach((entry,i)=>{
            const button=document.createElement('button');
            button.className='fame-entry';
            button.type='button';
            button.innerHTML='<span class="fame-num"></span><span class="fame-info"><b class="fname"></b><span class="fmeta"></span></span><b class="fame-score"></b>';
            const mode=entry.difficulty?this.name(entry):entry.ascension?'ASC '+entry.ascension:'';
            button.querySelector('.fame-num').textContent=String(i+1).padStart(2,'0');
            button.querySelector('.fname').textContent=entry.tier;
            button.querySelector('.fame-num').insertAdjacentHTML('beforeend',Legacy.mascot(entry.tier));
            const n=entry.company?.order.length;
            const count=n?n+(n===1?' fight':' fights'):entry.floors+(entry.floors===1?' corridor':' corridors');
            button.querySelector('.fmeta').textContent=[entry.foods,count,mode].filter(Boolean).join('  ·  ');
            button.querySelector('.fame-score').textContent=entry.score.toLocaleString();
            button.title=[entry.tier,entry.foods,mode,entry.date].filter(Boolean).join(' · ');
            button.onclick=()=>show(i,true);
            list.append(button);
        });
        Legacy.prepareMuseum(entries);
        list.scrollTop=0;
        show(index);
    },
    hallKey(event){
        if(Legacy.museumKey(event))return;
        if(event.code==='Escape'){
            event.preventDefault();
            G.show('title');
            return;
        }
        const buttons=[...document.querySelectorAll('#fame-list button')];
        if(!buttons.length)return;
        const i=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
        const next={Home:0,End:buttons.length-1,ArrowUp:i-1,ArrowDown:i+1}[event.code];
        if(!Number.isInteger(next))return;
        event.preventDefault();
        if(buttons[next] && i!==next){
            buttons[next].focus({preventScroll:true});
            buttons[next].click();
        }
    }
});
