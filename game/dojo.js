// The six enemy arts enter the existing reward draft. Each encounter owns
// its challenge, so a corridor reload starts a fresh attempt.
const Dojo={
    cards:{
        punch_pass:{name:'Punch Pass',sp:'punch_pass',cost:1,type:'attack',val:2,em:'PUNCH',school:4,portrait:'inspector',desc:'2 + 2/STR per hit. Hit once per card played this turn, up to 3.'},
        rain_check:{name:'Rain Check',sp:'rain_check',cost:1,type:'block',val:7,em:'RAIN',school:5,portrait:'duchess',desc:'7 + 2/AGI Block. Anchor it. Parry for +1 Energy next turn.'},
        moon_paw:{name:'Moonpaw',sp:'moon_paw',cost:1,type:'attack',val:2,em:'MOON',school:0,desc:'(2 + 2/STR) ×2 · Play a Block first for +3 per hit'},
        pocket_toot:{name:'Pocket Toot',sp:'pocket_toot',cost:1,type:'attack',val:5,em:'PUFF',school:1,scalesWith:'int',desc:'5 + 2/INT · Spend up to 3 Stress for +3 each'},
        mirror_mitt:{name:'Mirror Mitt',sp:'mirror_mitt',cost:1,type:'block',val:6,em:'MIRROR',school:2,desc:'6 + 2/AGI Block · Deal 3 per incoming hit'},
        surf_duck:{name:'Quackslide',sp:'surf_duck',cost:2,type:'attack',val:11,em:'TIDE',school:3,desc:'Steal up to 8 Block, then hit for 11 + 2/STR'}
    },
    guestArt(id){
        const src='assets/sprites/guest-'+id;
        return {sprite:src+'-rest.webp',sheet:src+'.webp',painted:true,sheetFrames:4};
    },
    pip:{
        name:'Pip the Piper',hp:54,atkBonus:0,painted:true,sheet:'assets/sprites/pip.webp',sprite:'assets/sprites/pip-rest.webp',sheetFrames:4,em:'',
        intro:'“Who tapped on my pipes?” Each hit mutes one note. Silence all three to earn Pocket Toot.',
        phases:[
            {type:'multi',val:4,hits:3,projectile:'school-1',lbl:'Triple Toot — 4 × 3',dizzy:1,cls:'int-atk'},
            {type:'atk',val:9,lbl:'Low Note — 9 dmg',projectile:'school-1',cls:'int-atk'},
            {type:'multi',val:5,hits:2,lbl:'Brass Cheeks — 5 × 2',projectile:'school-1',cls:'int-atk'}
        ]
    },
    // The guest list is a pure function of the meal. Only the chosen foe
    // needs to be saved, using the existing room record.
    guests(){
        if(S.mapCurrent==='n3'){
            const first=this.pipRoute()?this.pip.name:'Cistern Warden';
            return [first,'Mireglass Oracle','Sump Leviathan'].map(name=>ENEMIES.find(e=>e.name===name));
        }
        const [starter,side]=S.foods;
        const second=['Salad','Sushi','Ramen'].includes(starter)?'Sludge Slug':
            ['Pizza','Burger','Chocolate'].includes(starter)?'Tummy Troll':'Gut Goblin';
        const third=['Coffee','Taco','Pizza','Alcohol'].includes(side||starter)?'Cramp Demon':'Bloat Spirit';
        return ['Cat Ninja',second,third].map(name=>ENEMIES.find(e=>e.name===name));
    },
    invite(){
        const stage=document.getElementById('s-corridor');
        document.getElementById('guest-list')?.remove();
        stage.classList.remove('has-guests');
        if(!['n0','n3'].includes(S.mapCurrent)||!S.corrEnts.some(e=>e.type==='enemy'&&e.active))return;
        const choices=this.guests();
        if(!choices.includes(S._corridorEnemy))return;
        stage.classList.add('has-guests');
        const panel=document.createElement('aside');
        panel.id='guest-list';
        panel.setAttribute('aria-label','Pick a challenger before you walk up');
        const title=document.createElement('header');
        const belfry=S.mapCurrent==='n3';
        title.textContent=belfry?'Choose a teacher':'Pick a challenger';
        panel.append(title);
        choices.forEach((e,i)=>{
            const cid=this.lesson(e), card=this.cards[cid];
            const meal=belfry?e.hp+' HP':i===0?'House rival':(S.foods[i-1]||S.foods[0]||'Kitchen');
            const btn=document.createElement('button');
            btn.type='button';
            btn.title=this.brief(e)+' '+card.desc;
            btn.setAttribute('aria-label',(i+1)+' · '+meal+' · '+btn.title);
            btn.setAttribute('aria-pressed',String(S._corridorEnemy===e));
            btn.innerHTML=`<kbd>${i+1}</kbd><i style="--poses:${e.sheetFrames||6};background-image:url('${e.sheet}');background-size:${(e.sheetFrames||6)*100}% 400%"></i>
                <span><b>${e.name}</b><small>${meal} · ${card.name}</small></span>${cardArtwork(cid)}`;
            btn.onclick=()=>this.challenge(i);
            panel.append(btn);
        });
        document.getElementById('corr-viewport').append(panel);
    },
    brief(e){
        const [cid,move]=this.teachers[e.name];
        const line=e===this.pip?'Silence all 3 notes':move+' at half HP. Win on turn 1 or parry';
        return e.name+' · '+e.hp+' HP · '+line+' for '+this.cards[cid].name+'.';
    },
    challenge(i){
        const panel=document.getElementById('guest-list');
        const ent=S.corrEnts.find(obj=>obj.type==='enemy'&&obj.active);
        if(!panel||!ent||S.screen!=='corridor'||S._leavingRoom||!['n0','n3'].includes(S.mapCurrent))return;
        const foe=this.guests()[i];
        if(!foe||foe===S._corridorEnemy)return;
        S._corridorEnemy=foe;
        ent.name=foe.name;
        ent.em=foe.em;
        const actor=document.getElementById('cent-'+ent.id);
        actor.className='corr-entity corr-entity-enemy';
        G.dressCorridorEnemy(actor,ent);
        Director.mark=actor;
        if(Director.lastWarning)actor.classList.add('dc-silhouette');
        const stage=document.getElementById('s-corridor');
        stage.classList.remove('dc-unseen');
        if(!Director.reduced())actor.animate([
          {opacity:.25,translate:'-13% -14%'},{opacity:1,translate:'-50% 0',offset:.72},
          {opacity:1,translate:'-50% -3%',offset:.85},{opacity:1,translate:'-50% 0'}
        ],{duration:330,easing:'ease-out'});
        panel.querySelectorAll('button').forEach((btn,idx)=>btn.setAttribute('aria-pressed',String(i===idx)));
        document.getElementById('corr-status').textContent=this.brief(foe);
        document.getElementById('corr-omens').removeAttribute('data-key');
        G.checkCorrCollisions();
        Journey.save();
        Director.tone([510,266,694][i],390,.16,.07,.01,'triangle');
    },
    pipRoute(){return S.deck.some(c=>c.cid==='moon_paw')},
    soloActive(){return S.enemy?.name===this.pip.name&&!S.enemy.acted},
    solo(hits=S.enemy.notes){
        return hits===0?{type:'silence',lbl:'Out of puff · No hit',cls:'int-def'}
            :{...this.pip.phases[0],hits,lbl:['','Last Toot','Double Toot','Triple Toot'][hits]};
    },
    mute(){
        if(!this.soloActive()||!S.enemy.notes)return;
        const j=--S.enemy.notes;
        const pitch=[659,493,392][j];
        Director.tone(pitch,pitch*.97,.17,.08,j===1 ? .06 : .01,'triangle');
        if(!j)this.earn('Silenced');
    },
    hiccup(advance){
        const foe=S.enemy;
        G.addLog('Pip checks the spit valve. A tiny moth flies out. No damage.','blk');
        G.playSpriteAnim('enemy','hit');
        Director.tone(332,145,.13,.084);
        Director.tone(179,79,.24,.086,.14,'triangle');
        setTimeout(()=>{
            if(foe===S.enemy && S.screen==='fight' && !S._finished && S.hero.hp>0 && foe.hp>0)advance();
        },Director.reduced()?80:670);
    },
    // Total base pressure is at most the old twelve, with different tells.
    // These are replacements for one interrupt, never extra enemy turns.
    teachers:{
        'Inspector Rinse':    ['punch_pass','No Return',4,3,{projectile:'paper'}],
        'Duchess Downpour':   ['rain_check','Monsoon',10,1,{strip:4,projectile:'wave'}],
        'Pip the Piper':     ['pocket_toot','Forte Fart',      4,3,{dizzy:1}],
        'Cat Ninja':         ['moon_paw',  'Moonfall',        6,2],
        'Gut Goblin':        ['pocket_toot','Silent But Royal',9,1,{dizzy:1}],
        'Sludge Slug':       ['pocket_toot','Bubble Trouble', 4,3],
        'Tummy Troll':       ['pocket_toot','Belly Flop',    10,1,{dizzy:1}],
        'Bloat Spirit':      ['mirror_mitt','Ghost Lights',    3,4],
        'Cramp Demon':       ['mirror_mitt','Hex Knot',        5,2,{dizzy:1}],
        'Cistern Warden':    ['moon_paw',  'Pipe Hammer',     4,3],
        'Mireglass Oracle':  ['mirror_mitt','Mirror Maze',    9,1,{dizzy:1}],
        'Sump Leviathan':    ['surf_duck', 'King Tide',      10,1,{strip:2}],
        'Porcelain Paladin': ['moon_paw',  'Royal Salute',    6,2],
        'Suds Colossus':     ['pocket_toot','Deep Foam',       3,3,{dizzy:1}],
        'Three-Ply Trickster':['surf_duck','Decoy Parade',    4,3]
    },
    lesson(foe=S.enemy){return S._spin?null:this.teachers[foe?.name]?.[0]},
    start(){
        this.stopActor();
        for(const el of document.querySelectorAll('.dojo-shot'))el.remove();
        const scene=document.getElementById('s-fight');
        const badge=document.getElementById('battle-biome');
        const pip=this.soloActive();
        scene.classList.toggle('belfry',!!S._corridorEnemy?.tidal);
        Tide.enter();
        Revue.preload();
        scene.classList.toggle('guest-stage',!!S._corridorEnemy?.painted);
        scene.classList.toggle('moon-dojo',S.enemy.name==='Cat Ninja'||pip);
        scene.classList.toggle('pip-stage',pip);
        document.getElementById('pip-score')?.remove();
        if(pip){
            S.enemy.notes=3;
            const score=document.createElement('div');
            score.id='pip-score';
            score.setAttribute('role','status');
            score.innerHTML='<small>Triple Toot</small><span aria-hidden="true">'+cardArtwork('pocket_toot').repeat(3)+'</span>';
            scene.querySelector('.f-arena').append(score);
        }
        scene.classList.toggle('has-teacher',!!this.lesson());
        badge.title='Scout the enemy [G]';
        badge.classList.remove('lesson-won','danger');
        if(!this.lesson())return;
        this.sync();
    },
    sync(){
        const cid=this.lesson();
        if(!cid)return;
        document.getElementById('s-fight').classList.toggle('lesson-fired',!!S.enemy.berserked);
        const e=S.enemy;
        const badge=document.getElementById('battle-biome');
        const score=document.getElementById('pip-score');
        if(score){
            if(e.acted||!e.hp)score.remove();
            else if(score.dataset.notes!==String(e.notes)){
                score.dataset.notes=e.notes;
                score.querySelector('small').textContent=['Silenced','Last note','Two notes','Triple Toot'][e.notes];
                score.querySelectorAll('.card-art').forEach((el,i)=>el.classList.toggle('muted',i>=e.notes));
            }
        }
        const status=e.lessonWon?'Earned':'Learn';
        const label=status+' · '+this.cards[cid].name;
        if(badge.textContent!==label)badge.innerHTML=cardArtwork(cid)+'<span>'+label+'</span>';
        badge.classList.toggle('lesson-won',!!e.lessonWon);
        badge.title='Scout the enemy [G] · '+this.cards[cid].desc+'\n'+(e.lessonWon?'Offered at victory.':e.acted?'Fully guard a strike with a Block card.':'Win before the enemy acts or fully guard a strike with a Block card.');
    },
    cue(){
        const e=S.enemy;
        if(!this.lesson()||e.lessonWon||!e.hp||S._turnEnding||S._ultimateAnimating)return '';
        if(this.soloActive())return e.notes===3?'Land 3 hits to silence Pip   ·   Moonpaw counts twice':e.notes===2?'Two more hits to silence Pip':'One more hit to silence Pip';
        if(!e.acted&&!S.cardsPlayedThisTurn)return 'Win on turn 1 or parry to learn';
        const next=G.enemyStrike(G.nextEnemyMove());
        if(next && !next.damage && next.blocked && S.playedGuard)return 'Parry ready   /   End turn to learn';
        if(e.acted&&next&&!S.cardsPlayedThisTurn)return 'Play Block and stop every hit to learn';
        return '';
    },
    phase(e){
        const [cid,name,base,hits,extra]=this.teachers[e.name];
        const per=base+Math.floor((e.ascensionAttackBonus||0)/hits);
        return {type:hits===1?'atk':'multi',val:per-(e.atkBonus||0),hits,berserk:true,lesson:true,
            lbl:name+' — '+per+(hits>1?' × '+hits:''),cls:'int-atk',
            projectile:e.name==='Cat Ninja'?'moon-dive':'school-'+this.cards[cid].school,...extra};
    },
    earn(reason){
        const id=this.lesson();
        if(!id||S.enemy.lessonWon)return;
        S.enemy.lessonWon=reason;
        this.sync();
        const name=this.cards[id].name;
        G.addLog(reason+' · '+name+' will be offered after the fight.','heal');
        if(S.enemy.hp>0){
            G.spawnFloatingText('hero-box',name.toUpperCase()+' EARNED','ft-heal');
            Director.tone(748,988,.22,.07);
            Director.tone(988,1180,.28,.05,.1);
        }
    },
    // Measured positions are taken after the arena has a layout. Every pose is
    // a separate drawing. Travel and frame changes use a shared clock.
    actor:null,
    stopActor(){
        this.march?.cancel();
        this.march=null;
        if(!this.actor)return;
        this.actor.sprite?.classList.remove('dojo-away');
        this.actor.node.remove();
        this.actor=null;
    },
    step(ally=false,intro=false){
        this.stopActor();
        const sprite=document.getElementById('enemy-fight-sprite');
        const hero=document.getElementById('hero-fight-sprite');
        const a=(ally?hero:sprite).getBoundingClientRect();
        const b=(ally?sprite:hero).getBoundingClientRect();
        // Keep the entire moon slash, including its high scarf, inside the
        // painted arena. Both sides use the same headroom at the apex.
        const edge=q=>[...document.querySelectorAll('.f-arena '+q)].map(el=>el.getBoundingClientRect());
        const roof=Math.max(...edge('.fbox-top').map(r=>r.bottom))+3;
        const floor=Math.min(...edge('.hp-bar-wrap').map(r=>r.top))-2;
        const start=Math.min(a.bottom,floor),finish=Math.min(b.bottom,floor);
        const size=Math.round(Math.min(a.height*1.04,a.width*1.12,(Math.min(start,finish)-roof)*.94));
        if(!(size>0)||Director.reduced())return 92;
        const node=document.createElement('i');
        node.className='moon-actor'+(ally?' moon-ally':'')+(intro?' moon-entry':'');
        node.setAttribute('aria-hidden','true');
        const x=a.left+(a.width-size)/2+(ally?size*.54:0), y=start-size;
        const reach=b.left+b.width*.5-x-size*.5+(ally?-1:1)*size*.52;
        Object.assign(node.style,{left:x+'px',top:y+'px',height:size+'px',width:size+'px'});
        const scene=document.getElementById('s-fight');
        scene.append(node);
        const actor={node,sprite:ally?null:sprite};
        this.actor=actor;
        actor.sprite?.classList.add('dojo-away');
        const duration=intro?1040:ally?1169:1170;
        const land=intro ? .62 : .59;
        const poses=intro?[4,5,6,7,8,9,10,11,12,12,13,14,14,15]:[0,1,2,3,4,5,6,7,8,9,10,11,11,12,13,14,15];
        const times=intro?[0,.08,.17,.27,.39,.45,.54,land,.68,.72,.79,.84,.93,1]
            :[0,.07,.125,.18,.24,.31,.375,.44,.49,.53,.56,land,.64,.7,.785,.88,1];
        const pose=node.animate(poses.map((f,i)=>({
            offset:times[i],backgroundPosition:(f%4*100/3)+'% '+(Math.floor(f/4)*100/3)+'%',easing:'steps(1,end)'
        })),{duration,fill:'both'});
        const height=Math.min(size*.31,Math.max(0,y-roof));
        const path=intro?[
            [0,size*.92,-height*.55,0],[.15,size*.63,-height,1],[.36,size*.3,-height*.72,1],
            [.58,0,0,1],[.71,0,0,1],[.84,0,-size*.035,1],[1,0,0,1]
        ]:[
            [0,0,0,ally?0:1],[.12,0,0,1],[.2,-reach*.045,0,1],
            [.32,reach*.18,-height*.73,1],[.405,reach*.48,-height,1],[.49,reach*.82,-height*.58,1],
            [land,reach,finish-start,1],[.665,reach,finish-start,1],
            [.74,reach*.94,-height*.32,1],[.83,reach*.56,-height*.68,1],
            [.935,0,0,ally ? .4 : 1],[1,0,0,ally?0:1]
        ];
        const motion=node.animate(path.map(([offset,x,y,opacity])=>({offset,translate:x+'px '+y+'px',opacity})),{duration,fill:'both'});
        motion.startTime=pose.startTime=document.timeline.currentTime;
        motion.onfinish=()=>{if(this.actor===actor)this.stopActor()};
        if(!intro){
            Director.tone(301,690,.22,.06,duration*.00029);
            Director.tone(615,119,.18,.085,duration*.00051);
        }
        return Math.round(duration*land);
    },
    arrive(){
        if(!this.lesson()||Director.reduced())return;
        const e=S.enemy;
        if(e.name==='Cat Ninja'){
            this.step(false,true);
            Director.tone(554,277,.28,.045,.36);
        }else if(S._corridorEnemy?.painted){
            // A walk cycle over two steps. The start of a cast can
            // interrupt the entrance without displacing its target.
            const sprite=document.getElementById('enemy-fight-sprite');
            const drift=e.name==='Bloat Spirit'||e.name==='Sludge Slug'||e.name==='Mireglass Oracle'||e.name==='Duchess Downpour';
            const distance=Math.min(sprite.getBoundingClientRect().width*.69,innerWidth*.106);
            const march=sprite.animate([
                {translate:distance+'px 0',opacity:.25},
                {offset:.14,translate:(distance*.83)+'px '+(drift?'-7px':'-2px'),opacity:1},
                {offset:.32,translate:(distance*.58)+'px 0',opacity:1},
                {offset:.53,translate:(distance*.42)+'px '+(drift?'6px':'-3px'),opacity:1},
                {offset:.76,translate:(distance*.1)+'px 0',opacity:1},
                {translate:'0px 0',opacity:1}
            ],{duration:677});
            this.march=march;
            march.onfinish=()=>{if(this.march===march)this.march=null};
            if(!drift){
                const pitch=e.name==='Tummy Troll'?80:e.name===this.pip.name?187:127;
                for(const delay of [.214,.509])Director.tone(pitch,pitch*.45,.09,.052,delay,'triangle');
            }
        }
    },
    // Solo previews converge at once. Live enemy volleys follow the guard beats.
    shot(row,count,ally=false,duration=720){
        if(Director.reduced())return 90;
        const from=document.getElementById((ally?'hero':'enemy')+'-fight-sprite').getBoundingClientRect();
        const to=document.getElementById((ally?'enemy':'hero')+'-fight-sprite').getBoundingClientRect();
        const dx=to.left+to.width*.5-from.left-from.width*.5;
        // Bound every point of the fan between the two HUD rails. Skew the
        // spread along the direction of travel so four shots stay distinct.
        const boxes=selector=>[...document.querySelectorAll('#s-fight .f-arena '+selector)].map(el=>el.getBoundingClientRect());
        const top=Math.max(...boxes('.fbox-top').map(r=>r.bottom))+3;
        const bottom=Math.min(...boxes('.hp-bar-wrap').map(r=>r.top))-3;
        const clear=Math.max(1,bottom-top);
        const size=Math.min(clear*([0,.71,.46,.353,.311][count]||.3),innerWidth*.091,from.height*.82);
        const low=top+size*.56, high=bottom-size*.56;
        const fit=y=>Math.max(low,Math.min(high,y));
        const startY=fit(from.top+from.height*.54),dy=fit(to.top+to.height*.54)-startY;
        for(let i=0;i<count;i++){
            const item=document.createElement('i');
            item.className='dojo-shot dojo-'+row+(ally?' from-party':'');
            item.setAttribute('aria-hidden','true');
            Object.assign(item.style,{width:size+'px',height:size+'px',left:(from.left+(from.width-size)*.5)+'px',
                top:(startY-size*.5)+'px',backgroundPositionY:row*100/3+'%'});
            document.getElementById('s-fight').append(item);
            const beat=ally?0:i*Counterplay.interval;
            const lag=duration*(ally ? .17 : .29)+i*21+beat*.51;
            const lane=i-(count-1)*.5;
            const fan=count>1?(top+bottom)/2+lane*(high-low)/(count-1):startY+dy*.5+size*(row===3 ? .22 : row===1 ? -.36 : -.18);
            const arc=fit(fan)-startY;
            const skew=count>1?lane*Math.min(.066,size*.64/Math.max(1,Math.abs(dx))):0;
            const span=duration+beat-lag;
            item.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'100%'}],
                {duration:span,delay:lag,easing:'steps(4,jump-none)',fill:'both'});
            const anim=item.animate([
              {opacity:0,translate:'0 0',scale:.34},
              {offset:.14,opacity:1,translate:dx*.06+'px '+arc*.32+'px',scale:.86},
              {offset:.49,opacity:1,translate:dx*(.45+skew)+'px '+arc+'px',scale:1.04},
              {offset:.79,opacity:1,translate:dx*(.81+skew*.42)+'px '+(dy*.42+arc*.58)+'px',scale:1},
              {opacity:1,translate:dx+'px '+dy+'px',scale:1.1}
            ],{delay:lag,duration:span,fill:'both'});
            anim.onfinish=()=>item.remove();
        }
        const note=[332,135,879,396][row];
        Director.tone(note,note*(row===1?2.3:.55),.26,.085,duration*.00034,row===1?'triangle':'sine');
        Director.tone(note*.7,note*.42,.16,.09,duration*.00091);
        return duration;
    }
};
