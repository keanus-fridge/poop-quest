// Crown Fusion. The two performances have to be in this encounter's
// current round. Reading the offer must never open a new battle log row.
const Crown={
    cast:{
        dragon:{id:'taps',name:'Marquis Taps',title:'Lord of the High-Pressure Sea',
            line:'He controls the ocean. The little tap is for guests.',color:'#87edff',pitch:196,
            source:'Cerulean',seed:'tidejaw',burst:'breaker',index:0,
            strike:['Trident Torrent',3,3],ward:['Porcelain Rampart',9,0,0,0,true]},
        hex:{id:'margins',name:'Dame Margins',title:'Owl of the Unwritten Roll',
            line:'Your fate is written on the last square.',color:'#edbcff',pitch:220,
            source:'Sir Hex',seed:'decree',burst:'astral',index:1,
            strike:['Paper Guillotine',2,5],ward:['Book of Soft Landings',7,2,1]},
        phoenix:{id:'kiln',name:'Kilnheart',title:'Gryphon of the Lost Sock',
            line:'Two socks went in. A small sun came out.',color:'#ffbb77',pitch:165,
            source:'Cinderwing',seed:'firefall',burst:'nova',index:2,
            strike:['Solar Spin Cycle',1,12],ward:['Second Wind',5,0,0,1]},
        revive:{id:'suds',name:'Saint Suds',title:'Keeper of the Last Bubble',
            line:'Every dog has his day. This one has a halo.',color:'#9cffe0',pitch:262,
            source:'Card revival',seed:'seraph',burst:'lotus',index:3,
            strike:['Scrubhammer',1,7,3],ward:['Bless This Mess',5,6]}
    },
    pair(){
        if(!S.duel?.used||S.duel.crowned||!S.pounceUsedThisTurn||BattleBook.foe!==S.enemy||
            S.screen!=='fight'||S._finished||S._turnEnding||S.enemy.hp<=0||S.hero.hp<=0)return;
        const row=BattleBook.rounds?.at(-1);
        if(row?.turn!==S.turn||!row.moves)return;
        const a=row.moves.findIndex(m=>m.limit);
        const b=row.moves.findIndex(m=>m.legend===S.duel.used);
        if(a<0||b<0)return;
        return {spirit:this.cast[S.duel.used],limit:row.moves[a],attackFirst:a<b};
    },
    // Both the preview and live cast go through the ordinary Duel resolver.
    plan(pair,stance){
        const {spirit:g,attackFirst}=pair;
        const attack=stance==='strike';
        const [name,shots,base,drain=0]=g.strike;
        const [ward,block,hp=0,clean=0,energy=0,anchor=false]=g.ward;
        return {kind:'crown',stance,attack,spirit:g,limit:pair.limit,name:attack?name:ward,
            shots:attack?shots:0,raw:attack?base+(attackFirst?1:0):0,
            heal:Math.min(attack?drain:hp,Math.max(0,S.hero.maxHp-S.hero.hp)),
            block:attack?0:block+(attackFirst?0:3),energy:attack?0:energy,
            relief:attack?0:Math.min(clean,S.stress),anchor:!attack&&anchor,
            pardon:Palace.inside(),
            spell:'crown'+g.index+(attack?'Edge':'Ward')};
    },
    // Preparation is lazy. A run with no fusion doesn't download every actor.
    cache:new Map(),
    prepare(g){
        const urls=['assets/choir-of-tides.webp',...['coronet-'+g.id,'coronet-edge-spells','coronet-halo-spells']
            .map(name=>'assets/sprites/'+name+'.webp')];
        return Promise.all(urls.map(url=>{
            if(!this.cache.has(url)){
                const pic=new Image();
                pic.src=url;
                const pending=pic.decode().then(()=>pic,()=>{this.cache.delete(url);return null});
                this.cache.set(url,pending);
            }
            return this.cache.get(url);
        })).then(all=>all.every(Boolean));
    },
    decorate(button,pair){
        const g=pair?.spirit;
        button.classList.toggle('cr-ready',!!g);
        if(!g)return;
        button.disabled=!!S._ultimateAnimating;
        button.style.setProperty('--cr-ink',g.color);
        button.style.setProperty('--cr-art',"url('"+new URL('assets/sprites/coronet-'+g.id+'.webp',document.baseURI).href+"')");
        document.getElementById('duel-label').textContent='Fusion';
        button.title='Crown Fusion · '+g.name+' · Choose a strike or a ward before the turn ends. [D]';
        this.prepare(g);
    },
    forecast(plan){
        const view=Duel.predict(plan),after=view.after;
        const line=Duel.result(plan,view.strikes)||'No damage';
        const risk=view.down?'Knockout':plan.pardon?'Royal Pardon · Heal up to 4 HP':view.incoming?'Take '+view.incoming+' HP':view.guarded?'Fully guarded':'No direct hit';
        const number=plan.attack?1:2;
        const detail=plan.attack?plan.shots+' × '+plan.raw+' power':after.block+' Block total';
        return `<button type="button" class="cr-choice" data-crown="${plan.stance}" aria-keyshortcuts="${number}" disabled>
            <i aria-hidden="true"></i>
            <span><small>${plan.attack?'Strike':'Ward'} · ${detail}</small>
            <b>${plan.name}</b><strong>${line}</strong>
            <small>${view.down?risk:'Foe '+after.enemy.hp+' HP · '+risk}</small></span><kbd>${number}</kbd>
            </button>`;
    },
    open(){
        const pair=this.pair();
        if(!pair||!Playbook.ready())return false;
        const {spirit:g,limit,attackFirst}=pair;
        const plans=['strike','ward'].map(key=>this.plan(pair,key));
        const foe=S.enemy,turn=S.turn,duel=S.duel;
        Director.hideCard();
        G.popShow('Crown Fusion',`<section id="cr-menu" style="--cr-ink:${g.color}">
            <div class="cr-portrait">
                <small>${g.title}</small><b>${g.name}</b>
                <i class="cr-actor" style="background-image:url('assets/sprites/coronet-${g.id}.webp')" aria-hidden="true"></i>
                <em>${g.line}</em>
            </div>
            <div class="cr-options">
                <div class="cr-pair">${attackFirst?limit.name+' → '+g.source:g.source+' → '+limit.name}</div>
                <p>${attackFirst?'Limit first · +1 power per strike':'Duel first · +3 Block on Ward'} <span>Included below</span></p>
                ${plans.map(p=>this.forecast(p)).join('')}
                <p class="cr-note" role="status">Calling ${g.name}…</p>
            </div>
        </section>`,null,'Back to hand');
        const menu=document.getElementById('cr-menu'),pop=menu.closest('#game-popover');
        const buttons=[...menu.querySelectorAll('[data-crown]')];
        const control=new AbortController(),{signal}=control;
        const valid=()=>!signal.aborted&&menu.isConnected&&pop.matches(':popover-open')&&
            S.enemy===foe&&S.turn===turn&&S.duel===duel;
        buttons.forEach((button,j)=>{
            Revue.glyph(button.querySelector('i'),plans[j].spell);
            button.onclick=()=>{
                if(!valid()||button.disabled||!this.pair())return;
                G.popOk();
                this.perform(plans[j].stance);
            };
        });
        this.prepare(g).then(ok=>{
            if(!valid())return;
            menu.querySelector('.cr-note').textContent=ok?
                'Free this turn · Choose one. Forecast assumes you end the turn next.':
                'Art unavailable. Close and reopen to retry. Your fusion is still ready.';
            buttons.forEach(button=>button.disabled=!ok);
        });
        pop.addEventListener('beforetoggle',e=>{if(e.newState==='closed')control.abort()},{signal});
        document.addEventListener('keydown',e=>{
            if(!valid()||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
            if(!['1','2','d','D'].includes(e.key))return;
            e.preventDefault();e.stopImmediatePropagation();
            if(e.key.toLowerCase()==='d')G.popOk();
            else buttons[Number(e.key)-1].click();
        },{signal,capture:true});
        return true;
    },
    async perform(stance){
        const pair=this.pair();
        if(!pair||!Playbook.ready()||!['strike','ward'].includes(stance))return false;
        const plan=this.plan(pair,stance),g=plan.spirit;
        const foe=S.enemy,turn=S.turn,duel=S.duel;
        const active=()=>S.enemy===foe&&S.turn===turn&&S.duel===duel&&S.screen==='fight'&&!S._finished;
        const note={side:'party',name:plan.name,caption:'Crown Fusion · '+g.name,
            world:'choir-of-tides',crown:g.id,spell:plan.spell,support:!plan.attack};
        const record=HitReview.begin(note),hits=[];
        const layout=document.querySelector('#s-fight .f-layout');
        const root=document.createElement('div'),motion=!Director.reduced();
        const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
        duel.crowned=stance;
        S._ultimateAnimating=true;
        layout.inert=true;
        Director.hideCard();
        Duel.refresh();
        try{
            root.className='cr-scene';
            root.setAttribute('role','status');
            root.style.setProperty('--cr-ink',g.color);
            root.innerHTML=`<div class="cr-hall"></div><div class="cr-credit">
                <small>Crown Fusion · ${g.name}</small><strong>${plan.name}</strong>
                <span>${g.line}</span></div>`;
            document.body.append(root);
            const caption=root.querySelector('.cr-credit span');
            const scene=motion?this.raise(root,plan):null;
            if(scene){
                OverdriveCinema?.mount(root,{
                    label:'CROWN FUSION',
                    sub:plan.name.toUpperCase(),
                    color:g.color||'#ffd868',
                    color2:'#7cf2ff',
                    kind:'crown'
                });
                await wait(2650);
            }
            for(let j=0;j<Math.max(1,plan.shots);j++){
                if(!active()||!foe.hp)return false;
                if(scene)await this.fly(scene,plan,j);
                if(!active()||!foe.hp)return false;
                if(plan.attack)hits.push(Duel.strike(plan,j));
                const last=j>=plan.shots-1||!foe.hp;
                if(scene){
                    this.contact(scene,plan,last,hits.at(-1));
                    OverdriveCinema?.burst(root,g.color||'#ffd868',last,plan.attack?0.75:0.35,0.44);
                }
                if(last)break;
                caption.textContent=hits.length+' / '+plan.shots+' hits · '+hits.reduce((v,h)=>v+h.damage,0)+' damage';
            }
            Duel.support(plan,S);
            note.note=(Duel.result(plan,hits)||'No damage')+(foe.hp<=0?' · Knockout':plan.pardon?' · Royal Pardon':'');
            record(hits);
            caption.textContent=note.note;
            G.addLog(g.name+' · '+plan.name+' · '+note.note,plan.attack?'dmg':'heal');
            if(scene){
                OverdriveCinema?.burst(root,g.color||'#ffd868',true,0.52,0.46);
                await wait(1850);
            }
        }finally{
            OverdriveCinema?.clear(root);
            Revue.clear(root);
            root.remove();
            layout.inert=false;
            if(S.duel===duel){
                S._ultimateAnimating=false;
                if(active())G.updateFightUI();
            }
        }
        if(!active())return false;
        if(!foe.hp)G.enemyDefeated();
        else document.getElementById('btn-end-turn').focus({preventScroll:true});
        return true;
    },
    raise(root,plan){
        const {spirit:g,limit}=plan;
        const scene=Revue.stage(root,[],'crown',!plan.attack);
        if(!scene)return;
        const {stage,actor,img}=scene;
        if(!plan.attack)img.style.scale='-1 1';
        actor.getAnimations().forEach(a=>a.effect.updateTiming({delay:1710}));
        root.querySelector('.cr-hall').animate([
            {transform:'scale(1.13)'},{offset:.26,transform:'scale(1.03)'},{transform:'scale(1.085)'}
        ],{duration:5700,easing:'ease-out',fill:'forwards'});
        // The exact spell that earned the charge meets its partner. They
        // cross the proscenium, trade sides and collapse into one crest.
        for(const [j,key] of [limit.spell,g.seed].entries()){
            const side=j?1:-1;
            const source=Cinema.actor(stage,key,50,37,43,'cr-source');
            const label=document.createElement('span');
            label.className='cr-label';
            label.style.left=(50+side*23)+'%';
            label.textContent=j?g.source:limit.name;
            stage.append(label);
            label.animate([{opacity:0},{offset:.2,opacity:1},{offset:.73,opacity:1},{opacity:0}],
                {duration:890,fill:'both'}).onfinish=()=>label.remove();
            const keys=[];
            for(let k=0;k<=24;k++){
                const t=k/24,u=Math.max(0,(t-.4)/.6),a=u*Math.PI*1.22;
                const x=side*(23*Math.cos(a)*(1-u*u)+7*Math.max(0,1-t*6));
                const y=side*16*Math.sin(a)*(1-u);
                keys.push({translate:x+'vw '+y+'vh',opacity:k===0||k===24?0:1,
                    transform:'scale('+(Math.min(1,.51+3*t)*(1-.61*u*u))+') rotate('+(side*72*u)+'deg)'});
            }
            Revue.poses(source,1220,0,.98);
            source.animate(keys,{duration:1220,fill:'both'}).onfinish=()=>source.remove();
        }
        const crest=Cinema.actor(stage,g.burst,50,37,66,'cr-aura');
        Revue.poses(crest,1040,850,.96);
        crest.animate([{opacity:0,scale:.4},{offset:.36,opacity:1,scale:1.04},{opacity:0,scale:1.32}],
            {delay:850,duration:1040,fill:'both'}).onfinish=()=>crest.remove();
        const unit=scene.guardian=document.createElement('i');
        unit.className='cr-actor cr-live';
        unit.style.backgroundImage="url('assets/sprites/coronet-"+g.id+".webp')";
        // The reflection uses the very same frame as the guardian. Its feet
        // meet the water at rest, and pull away in the opposite direction on a leap.
        const mirror=scene.mirror=unit.cloneNode();
        mirror.className='cr-actor cr-mirror';
        const shadow=scene.shadow=document.createElement('i');
        shadow.className='cr-shadow';
        stage.append(shadow,mirror,unit);
        this.poses(scene,[0,1,2,1,0,3],1190,1060);
        for(const node of [shadow,mirror]){
            node.animate([{opacity:0,translate:'3vw 0'},{opacity:1,translate:'0 0'}],
                {duration:255,delay:1995,fill:'backwards',easing:'ease-out'});
        }
        const airy=g.id==='margins'||g.id==='kiln';
        unit.animate([
            {opacity:0,translate:'24vw -3vh',transform:'scale(.42)'},
            {offset:.29,opacity:1,translate:'24vw -6vh',transform:'scale(1.05)'},
            {offset:.52,opacity:1,translate:'23vw -4vh',transform:'scale(1.08)'},
            {offset:.82,opacity:1,translate:'-1vw '+(airy?-6:1)+'vh',transform:'scale(.96)'},
            {opacity:1,translate:'0 0',transform:'scale(1)'}
        ],{duration:1190,delay:1060,fill:'backwards',easing:'ease-out'});
        SFX.play('ultimateCharge',.64);
        [1,1.5,2,2.5,3,4].forEach((ratio,i)=>{
            const f=g.pitch*ratio;
            Director.tone(f,f*1.002,.86,.06,[0,.24,.54,.73,.96,1.17][i]);
        });
        Director.tone(80,48,.77,.1,1.1,'triangle');
        return scene;
    },
    poses(scene,indices,duration,delay=0){
        const frames=indices.map(i=>({backgroundPosition:(i%4)*100/3+'% '+Math.floor(i/4)*50+'%',easing:'steps(1,end)'}));
        for(const item of [scene.guardian,scene.mirror])item.animate(frames,{duration,delay,fill:'forwards'});
    },
    async fly(scene,plan,j){
        const {guardian,stage}=scene,{spirit:g,attack}=plan;
        const last=j>=plan.shots-1;
        const ms=!attack?1420:j===0?plan.shots===1?1220:965:last?840:620;
        const side=j%2?-1:1;
        const arc=attack?[side*-10,side*14,-18,-10][g.index]:[-9,-15,-11,-16][g.index];
        const leap=attack?[6,2,13,16][g.index]:1;
        const altitude=attack?[-6,-4,-12,-8][g.index]:-4;
        this.poses(scene,j?[7,8,9,10,11,3]:[3,4,5,6,7,8,9,10,11],ms);
        const arcPath=[[0,0,0],[.28,-2.4,1.4],[.59,leap*.7,altitude],[.82,leap,altitude*.16],[1,0,0]];
        const duration=ms+130;
        for(const [item,depth] of [[guardian,1],[scene.mirror,-.58],[scene.shadow,0]]){
            item.animate(arcPath.map(([offset,x,y])=>({
                offset,translate:x+'vw '+y*depth+'vh',
                opacity:depth===1?1:1+Math.min(0,y)*.052
            })),{duration});
        }
        const lift=ms*.24,travelTime=ms-lift;
        const sideLength=!attack?55:last?49:38;
        const bolt=Cinema.actor(stage,plan.spell,75,42,sideLength,'cr-spell');
        const origin=-39+leap*.25;
        const path=[
            {opacity:0,translate:origin+'vw 1vh',transform:'scale(.33)'},
            {offset:.21,opacity:.99,translate:(origin+5)+'vw '+arc*.5+'vh',transform:'scale(.76) rotate('+arc+'deg)'},
            {offset:.51,opacity:1,translate:'-20vw '+arc+'vh',transform:'scale(1)'},
            {offset:.76,opacity:1,translate:'-8vw '+arc*.69+'vh',transform:'rotate('+(-arc)+'deg) scale(1.04)'},
            {opacity:1,translate:'0 0',transform:'scale(1.10)'}
        ];
        if(attack)Cinema.wake(bolt,path,travelTime,lift);
        if(last)Cinema.braid(scene,[plan.limit.spell,g.seed],travelTime,lift,75,42,arc*.37);
        const travel=bolt.animate(path,{duration:travelTime,delay:lift,fill:'both'});
        bolt.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'80%'}],
            {duration:travelTime,delay:lift,easing:'steps(5,jump-none)'});
        Director.tone(g.pitch,g.pitch*(2.5+j*.5),.7,.063,lift/1000,'triangle');
        await travel.finished.catch(()=>{});
        bolt.style.backgroundPositionX='100%';
        travel.cancel();
        bolt.animate([{opacity:1,transform:'scale(1.1)'},{offset:attack?.32:.66,opacity:1,transform:'scale(1.12)'},
            {opacity:0,transform:'scale(1.24)'}],{duration:attack?last?610:345:1240}).onfinish=()=>bolt.remove();
    },
    contact(scene,plan,last,hit){
        Revue.hit();
        const {spirit:g}=plan;
        Cinema.impact(scene,g.burst,last,g.pitch,[75,42]);
        if(hit){
            const pop=document.createElement('b');
            pop.className='cr-number';
            pop.textContent=hit.damage?'−'+hit.damage:'Blocked';
            scene.stage.append(pop);
            pop.animate([{opacity:0,translate:'-50% 4vh'},{offset:.17,opacity:1,translate:'-50% 0'},
                {offset:.69,opacity:1,translate:'-50% -1.5vh'},{opacity:0,translate:'-50% -4vh'}],
                {duration:last?1010:515,fill:'both'}).onfinish=()=>pop.remove();
        }
        if(!last)return;
        this.poses(scene,[11,0,1,2,1,0],1420);
        if(!S.enemy.hp)scene.actor.animate([{opacity:1},{opacity:0}],{delay:250,duration:470,fill:'forwards'});
        SFX.play('ultimateImpact',plan.attack?.7:.4);
    }
};
for(const g of Object.values(Crown.cast)){
    Revue.art['crown'+g.index+'Edge']=['coronet-edge-spells',g.index];
    Revue.art['crown'+g.index+'Ward']=['coronet-halo-spells',g.index];
}
