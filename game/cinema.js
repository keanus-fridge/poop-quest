// Overture. Keep the film on the stage that owns the current cast.
// No game state, pending damage timers or delayed shots live here.
const Cinema={
    portraits:{
        hero:['knights',0],cat_basic:['knights',1],moss_rabbit:['knights',2],
        star_fox:['sages',0],storm_owl:['sages',1],paper_mouse:['sages',2],
        iron_boar:['veterans',0],plague_crow:['veterans',1],valkyrie:['veterans',2],golem:['veterans',2],
        dragon:['ancients',0],hex:['ancients',1],phoenix:['ancients',2],
        kraken:['pantheon',0],seraph:['pantheon',1],behemoth:['pantheon',2]
    },
    // The full-size paintings have three 4.5:1 panels. Each window is
    // slightly narrower in height than a panel, even at 4:3 and 21:9.
    reveal(scene,keys,delay=0){
        const {stage}=scene,duo=keys.length>1;
        const veil=document.createElement('div');
        veil.className='ov-veil';
        stage.append(veil);
        const length=duo?1290:1240;
        veil.animate([{opacity:0},{offset:.14,opacity:1},{offset:.76,opacity:1},{opacity:0}],
            {delay,duration:length+(duo?160:0),fill:'both'}).onfinish=()=>veil.remove();
        keys.forEach((key,i)=>{
            const [book,row]=this.portraits[key],sign=i?-1:1;
            const panel=document.createElement('div');
            panel.className='ov-panel'+(duo?i?' ov-low':' ov-high':'');
            panel.dataset.subject=key;
            const picture=document.createElement('img');
            picture.alt='';
            picture.src='assets/vow-'+book+'.webp';
            picture.style.translate='-50% '+(-100*(row+.5)/3)+'%';
            picture.style.transformOrigin='50% '+(100*(row+.5)/3)+'%';
            const glint=document.createElement('i');
            panel.append(picture,glint);
            veil.append(panel);
            const timing={delay:delay+160*i,duration:length,fill:'both'};
            const closed='polygon(-14% 0, -8% 0, -14% 100%, -20% 100%)';
            const open='polygon(-9% 0, 110% 0, 103% 100%, -16% 100%)';
            const exit='polygon(114% 0, 120% 0, 114% 100%, 108% 100%)';
            panel.animate([
                {clipPath:i?exit:closed,easing:'cubic-bezier(.15,.55,.18,1)'},
                {offset:.29,clipPath:open},{offset:.76,clipPath:open,easing:'cubic-bezier(.59,.02,.8,.58)'},
                {clipPath:i?closed:exit}
            ],timing);
            picture.animate([
                {transform:'translateX('+(-sign*4)+'%) scale(1.13)',easing:'ease-out'},
                {offset:.27,transform:'translateX('+(-sign*1.1)+'%) scale(1.01)'},
                {transform:'translateX('+(sign*2.7)+'%) scale(1.09)'}
            ],timing);
            glint.animate([{translate:sign*-130+'vw 0'},{translate:sign*130+'vw 0'}],
                {delay:timing.delay+110,duration:760,fill:'both'});
            Director.tone(i?196:147,i?784:587,.41,.057,timing.delay/1000,'triangle');
        });
    },
    // A real painted cell in a square. Translations are relative to the
    // contact point, so camera motion and aspect ratio cannot split the hit.
    actor(stage,glyph,x,y,size,role){
        const item=Revue.glyph(document.createElement('i'),glyph);
        item.className='ov-cell '+role;
        item.dataset.spell=glyph;
        const side='min('+size+'vh,'+(size*.74)+'vw)';
        Object.assign(item.style,{width:side,left:x+'%',top:y+'%',margin:'calc('+side+' / -2)'});
        stage.append(item);
        return item;
    },
    // Two small orbiting school spells converge on the final strike.
    braid(scene,spells,ms,delay,tx,ty,arc){
        spells.forEach((spell,i)=>{
            const side=i?-1:1;
            const fx=this.actor(scene.stage,spell,tx,ty,17,'ov-ribbon');
            const keys=[];
            for(let j=0;j<=16;j++){
                const t=j/16;
                const y=Math.sin(t*Math.PI)*(side*13*Math.cos(t*Math.PI*1.25)+arc);
                keys.push({translate:(t-1)*38+'vw '+y+'vh',opacity:j===0||j===16?0:.89,
                    rotate:side*(t-.5)*68+'deg',transform:'scale('+(.62+.48*Math.sin(t*Math.PI))+')'});
            }
            Revue.poses(fx,ms,delay,.98);
            fx.animate(keys,{duration:ms,delay,fill:'both'}).onfinish=()=>fx.remove();
        });
    },
    // Stagger painted poses along the lead's path, letting its wake dissolve
    // at contact. Keep each trail behind the leading edge and the target.
    wake(bolt,keys,ms,delay=0){
        for(let i=1;i<=2;i++){
            const copy=bolt.cloneNode(false);
            copy.className='ov-cell ov-wake';
            copy.style.left=bolt.style.left||'76%';
            copy.style.top=bolt.style.top||'48%';
            copy.style.scale=1-i*.125;
            bolt.before(copy);
            const timing={duration:ms,delay:delay+i*49,fill:'both'};
            Revue.poses(copy,ms,timing.delay,.96);
            copy.animate(keys.map((k,j)=>({...k,opacity:!j||j===keys.length-1?0:i===1?.40:.22})),timing).onfinish=()=>copy.remove();
        }
    },
    // A quick dip into the set on the downbeat. Titles stay stationary.
    impact(scene,element,last,power,center){
        const {stage,kind,support}=scene;
        const [x,y]=center||(kind==='limit'?[76,48]:kind==='phoenix'?[74,42]:[75,43]);
        const duration=last?955:365;
        const bloom=this.actor(stage,element,x,y,last?64:39,'ov-bloom');
        Revue.poses(bloom,duration,0,last?.83:.94);
        bloom.animate([
            {opacity:1,transform:'scale(.42)'},{offset:.39,opacity:1,transform:'scale(1.04)'},
            {offset:.69,opacity:.99,transform:'scale(1.15)'},{opacity:0,transform:'scale(1.23)'}
        ],{duration,fill:'both'}).onfinish=()=>bloom.remove();
        if(!last)return;
        // The last two cells are the debris after the main explosion.
        for(let j=0;j<7;j++){
            const direction=(j+.37)*Math.PI*2/7;
            const dx=Math.cos(direction)*(j%2?13:18);
            const dy=Math.sin(direction)*(support?18:22);
            const shard=this.actor(stage,element,x,y,13+j%3*3,'ov-shard');
            shard.style.backgroundPositionX='100%';
            const pos=t=>dx*t+'vw '+(dy*t+(support?-9:5)*t*t)+'vh';
            shard.animate([
                {translate:pos(.18),opacity:0,rotate:direction+'rad',transform:'scale(.5)'},
                {offset:.32,translate:pos(.62),opacity:1,transform:'scale(1)'},
                {translate:pos(1),opacity:0,rotate:direction+1.5+'rad',transform:'scale(.65)'}
            ],{delay:150+22*j,duration:730,fill:'both',easing:'ease-out'}).onfinish=()=>shard.remove();
        }
        if(!support){
            const kick=[['0 0',1],['-.62vw .38vh',1.035],['.34vw -.18vh',1.025],
                ['-.13vw .12vh',1.018],['0 0',1.009],['0 0',1]];
            stage.animate(kick.map(([translate,scale],j)=>({translate,scale,offset:[0,.12,.19,.27,.39,1][j]})),
                {duration:595,easing:'ease-out'});
            Director.tone(138,43,.48,.12,0,'triangle');
        }
        const base=power||196;
        [1,1.5,2,2.5].forEach((ratio,i)=>Director.tone(base*ratio,base*ratio*1.002,.86,.043,.045+.066*i));
    },
    colors:['nova','astral','nova','lotus','breaker','lotus','lotus','astral',
        'breaker','lotus','breaker','astral','lotus','astral','breaker','nova'],
    // Build the flight in the same coordinate system as the real actors.
    flourish(scene,p,i,count,bolt,motion,span){
        const last=i===count-1;
        if(!last&&i)return;
        if(last&&p.duo){
            const arc={drive:0,dive:-9,rain:-10,orbit:1,cut:0,rise:4}[p.path];
            this.braid(scene,p.ids.map(id=>Revue.schools[id]),span,0,76,48,arc);
            scene.stage.append(bolt);
        }
        if(!p.support)this.wake(bolt,motion,span);
        if(p.hero||p.mode==='claws'&&last){
            // The cat actually makes the leap. Land behind the explosion
            // and spring back to the same footing during the recovery.
            const contact=span/(span+610);
            scene.casters[0].animate([
                {translate:'0 0'},{offset:contact*.27,translate:'-3vw 2vh'},
                {offset:contact*.68,translate:'19vw -12vh'},
                {offset:contact,translate:'34vw -1vh'},{offset:contact+.06,translate:'34vw -1vh'},
                {offset:contact+(1-contact)*.58,translate:'10vw -7vh'},{translate:'0 0'}
            ],{duration:span+610});
        }
    },
    // Only feather the right edge on the four open-mouth cells. A separate
    // plume shares the exact size and camera of the dragon, but can spill
    // past the painted cell boundary, including the second exhalation.
    spray(figure,art,cells,duration){
        art.style.maskImage='linear-gradient(to right,#000 73%,transparent 91%)';
        art.style.maskRepeat='no-repeat';
        art.animate(cells.map(([ms,i])=>({offset:ms/duration,easing:'steps(1,end)',
            maskSize:i>=7&&i<=10?'100% 100%':'150% 100%'})),{duration,fill:'both'});
        const flow=document.createElement('span');
        flow.className='ov-spray';
        figure.append(flow);
        for(const [delay,span] of [[2250,1170],[3480,445],[3910,920]]){
            const plume=Revue.glyph(document.createElement('i'),'splash');
            flow.append(plume);
            Revue.poses(plume,span,delay,.95);
            plume.animate([
                {translate:'-67% -47%',opacity:0,transform:'rotate(76deg) scale(.47)'},
                {offset:.22,translate:'-56% -47%',opacity:.92,transform:'rotate(80deg) scale(.83)'},
                {offset:.55,translate:'-42% -50%',opacity:1,transform:'rotate(86deg) scale(1.05)'},
                {translate:'-18% -45%',opacity:0,transform:'rotate(96deg) scale(1.16)'}
            ],{delay,duration:span,fill:'both'});
        }
    },
    // Each cast is awaited up to contact. A second or third wave only
    // starts when Duel has actually resolved the preceding one.
    async summon(scene,plan,i){
        const {stage}=scene;
        const {fire,revive,dragon,hex,kraken,golem,valkyrie,seraph,behemoth,type}=plan;
        const [spell,ms,delay,peak,angle,size]=dragon?[
            ['tidejaw',1040,2040,-13,15,43],
            ['tidejaw',608,0,10,-16,48],
            ['tidejaw',870,0,-18,28,58]
        ][i]:valkyrie?[
            ['firefall',820,1650,-16,24,48],
            ['firefall',430,0,11,-22,46],
            ['firefall',430,0,-14,22,50],
            ['firefall',690,0,-20,30,62]
        ][Math.min(3,i)]:behemoth?[
            ['firefall',960,1750,-16,22,58],
            ['firefall',620,0,-22,-26,66]
        ][Math.min(1,i)]:kraken?['tidejaw',1040,1780,-15,18,58]:
            seraph?['aegis',1120,1850,-8,0,60]:
            golem?['aegis',1120,1780,-6,0,58]:
            hex?['decree',1130,2020,-9,0,50]:
            revive?['seraph',1590,185,0,0,68]:
            type==='attack'?['firefall',980,2140,-15,29,53]:
            type==='block'?['aegis',1040,2080,8,-9,47]:
            ['quill',1110,2010,-12,18,44];
        const [x,y]=revive?[50,34]:fire?[74,42]:[75,43];
        const last=i>=plan.shots-1;
        const {support}=scene;
        const bolt=this.actor(stage,spell,x,y,size,'ov-magic');
        const points=revive?
            [[0,0,19,.41,-25],[.24,0,9,.80,0],[.57,0,-2,.96,0],[.87,0,-1,1.12,0],[1,0,0,1.08,0]]:
            [[0,fire?-39:-43,fire?1:-8,.36,-angle],[.20,-37,peak*.58,.64,-angle*.74],
                [.49,-24,peak,1,0],[.66,-15,peak*.86,1.04,angle*.39],[.93,-1.7,peak*.16,1.1,angle],[1,0,0,1.13,angle]];
        const motion=points.map(([offset,x,y,s,r])=>({offset,opacity:offset?1:0,
            translate:x+'vw '+y+'vh',transform:'rotate('+r+'deg) scale('+s+')'}));
        if(!support)this.wake(bolt,motion,ms,delay);
        if(hex||golem||seraph||kraken||(dragon||valkyrie||behemoth)&&last)this.braid(scene,hex?['paper','paper']:seraph?['wash','star']:golem?['ward','ward']:behemoth?['chip','roar']:valkyrie?['storm','star']:['splash','splash'],ms,delay,x,y,peak*.61);
        if(!revive&&!i)this.reveal(scene,[plan.kind],665);
        if(revive){
            const card=stage.querySelector('.summon-art .folio-panel');
            card.animate([{opacity:.34,scale:.82},{opacity:.64,scale:.94},{opacity:1,scale:1}],
                {duration:delay+ms,fill:'backwards'});
        }
        const travel=bolt.animate(motion,{duration:ms,delay,fill:'both'});
        bolt.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'80%'}],
            {duration:ms,delay,easing:'steps(5,jump-none)'});
        Director.tone(support?330:185+i*48,support?988:622+i*109,ms/1040,.075,delay/1000,'triangle');
        await travel.finished.catch(()=>{});
        bolt.style.backgroundPositionX='100%';
        travel.cancel();
        bolt.animate([{opacity:1,transform:motion.at(-1).transform},
            {offset:.56,opacity:.93,transform:'scale(1.19)'},{opacity:0,transform:'scale(1.27)'}],
            {duration:hex||golem||seraph?1060:revive?760:last?655:345}).onfinish=()=>bolt.remove();
    },
    land(scene,plan,last){
        const spell=plan.hex||plan.golem||plan.seraph?'astral':plan.revive?'lotus':plan.dragon||plan.kraken?'breaker':plan.valkyrie||plan.behemoth?'nova':
            ({attack:'nova',block:'astral',skill:'lotus'})[plan.type];
        const pitch={astral:220,lotus:262,breaker:147,nova:165}[spell];
        this.impact(scene,spell,last,pitch,plan.revive?[50,34]:null);
        if(last&&plan.shots&&!S.enemy.hp){
            scene.actor.animate([{opacity:1},{opacity:0}],{delay:285,duration:505,fill:'forwards'});
            // On an early knockout, skip the rest of the breath poses as
            // well as the projectiles. Let the dragon settle back to idle.
            if(plan.dragon&&scene.count<plan.shots){
                scene.root.querySelector('.ov-spray')?.remove();
                const art=scene.root.querySelector('.rv-legend');
                for(const a of art.getAnimations()){
                    if(!a.animationName)a.currentTime=Number(art.dataset.settle);
                }
            }
        }
    }
};
for(const [atlas,keys] of [
    ['overture-spells',['tidejaw','decree','firefall','seraph']],
    ['applause-spells',['nova','astral','breaker','lotus']]
])keys.forEach((name,row)=>Revue.art[name]=[atlas,row]);
