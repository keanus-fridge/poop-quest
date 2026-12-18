// Combat choreography. All time values are ms. Damage is committed once, at
// contact. The input buffer stays open through the last two recovery poses.
const Revue = {
    weapons:{
        w_b1:['cup','Plunger thrust',.04,151],
        w_b2:['brush','Scouring arc',-.39,310],
        w_b3:['koi','Koi torrent',.32,412],
        w_b4:['toxin','Toxic spill',-.24,115],
        w_leg1:['rose','Thorn lash',.20,659],
        w_leg2:['chip','Solar crunch',-.37,500],
        w_secret:['cup','Gilded ram',-.20,262]
    },
    // sheet, row, mirror, row count. The base drawing always has six poses.
    art:{
        cup:['arsenal',0],brush:['arsenal',1],koi:['arsenal',2],toxin:['arsenal',3],
        rose:['regalia',0],chip:['regalia',1],heart:['regalia',2],ward:['regalia',3],
        claw:['party_spells',0,0,5],star:['party_spells',1,0,5],leaf:['party_spells',2,0,5],
        storm:['party_spells',3,0,5],wash:['party_spells',4,0,5],
        wave:['tidal-spells',0,1],prism:['tidal-spells',1,1],brass:['tidal-spells',2,1],
        splash:['tidal-spells',3],fume:['drain-spells',0,1],punch:['drain-spells',1,1],
        acid:['drain-spells',2,1],paper:['drain-spells',3,1],ghost:['hex-spells',0,1],
        siphon:['hex-spells',1,1],knot:['hex-spells',2,1],roar:['hex-spells',3,1]
    },
    // Every card stages its own gesture. Attack trails accompany the equipped weapon.
    cards:{
        overclock:'storm halo',basic_punch:'punch jab',guard_up:'ward rise',visual_analysis:'prism scan',
        grease_bomb:'chip lob',double_flush:'wave twin',fiber_shield:'leaf rise',
        cleanse:'wash halo',jitter_strike:'storm skip',cheese_spread:'acid lob',
        grease_slick:'splash skim',spicy:'chip skip',hot_sauce:'chip dive',precision:'claw jab',
        cold_cut:'prism skim',warmth:'heart halo',noodle_whip:'paper skim',comfort:'heart rise',
        sugar_rush:'star rise',rage_strike:'roar jab',liquid_courage:'siphon drain',
        poison_dart:'acid jab',weakening_blow:'knot lob',vuln_strike:'prism jab',
        flex:'punch rise',primal_scream:'roar scan',colonic_slam:'brass dive',
        peristalsis:'wave halo',probiotic_bloom:'leaf halo',capsaicin_burst:'chip twin',
        sacred_equilibrium:'star halo',cistern_counter:'brass rise',status_echo:'ghost twin',
        glass_dart:'prism lob',tidal_anchor:'wave rise',companion_relay:'star twin',
        plunger_comet:'cup dive',soap_barrage:'wash triple',fusion_foam_comet:'splash triple',
        fusion_counterpounce:'claw twin',fusion_verdant_aegis:'leaf garden',
        fusion_thunderbrew:'storm triple',fusion_razor_current:'wave dive',
        fusion_purifying_tide:'wash garden',fusion_miasma_lash:'toxin twin',
        moonblade_crescent:'claw lob',astral_starfall:'star dive',verdant_rootwall:'leaf garden',
        bidet_arc_cannon:'storm jab',sanctified_spin:'wash halo',
        punch_pass:'paper stamp',rain_check:'ward umbrella',
        moon_paw:'claw dash',pocket_toot:'fume lob',mirror_mitt:'ward counter',surf_duck:'wave skim'
    },
    preload(){
        this.assets ||= new Map();
        const sheets=new Set(Object.values(this.art).map(row=>row[0]));
        const panoramas=['sea-of-porcelain','three-ply-archive'];
        for(const key of [...sheets,'refill','deluge',...panoramas]){
            if(this.assets.has(key))continue;
            const pic=new Image();
            this.assets.set(key,pic);
            pic.src=(panoramas.includes(key)?'assets/':'assets/sprites/')+key+'.webp';
            pic.decode().catch(()=>this.assets.delete(key));
        }
    },
    weapon(){return this.weapons[S.weapon]||this.weapons.w_b1},
    plan(inst,card,caster){
        const [spell,gesture]=(this.cards[inst.cid]||'star halo').split(' ');
        const bound=inst.cid.startsWith('fusion_');
        const attack=card.type==='attack';
        const melee=attack && !caster && ['jab','skim','dive','dash'].includes(gesture);
        const heavy=bound || card.cost>=2;
        const contact=Director.reduced()?80:bound?930:caster?840:heavy?805:attack?690:610;
        const recovery=Director.reduced()?0:bound?430:heavy?380:315;
        return {spell,gesture,contact,recovery,caster,attack,heavy,melee,bound};
    },
    glyph(node,kind){
        const [name,row,mirror,rows=4]=this.art[kind];
        node.style.backgroundImage="url('assets/sprites/"+name+".webp')";
        if(kind==='cup' && S.weapon==='w_secret')node.classList.add('gold-shot');
        node.style.backgroundSize='600% '+rows*100+'%';
        node.style.backgroundPositionY=(row*100/(rows-1))+'%';
        if(mirror)node.style.scale='-1 1';
        return node;
    },
    poses(node,ms,delay,at){
        const times=[0,at*.22,at*.45,at*.68,at*.88,at,1];
        return node.animate(times.map((offset,i)=>({offset,backgroundPositionX:Math.min(5,i)*20+'%',easing:'steps(1,end)'})),{duration:ms,delay,fill:'both'});
    },
    // Use real screen bounds to keep trajectories clear of the intent and HP rails.
    flight(inst,plan){
        const {contact,recovery,spell,gesture,attack,heavy,caster,bound}=plan;
        const fight=document.getElementById('s-fight');
        const [weapon,title,bow,pitch]=this.weapon();
        const action=CARDS[inst.cid];
        const from=document.getElementById('hero-fight-sprite').getBoundingClientRect();
        const to=document.getElementById('enemy-fight-sprite').getBoundingClientRect();
        const boxes=sel=>[...fight.querySelectorAll('.f-arena '+sel)].map(e=>e.getBoundingClientRect());
        const top=Math.max(...boxes('.fbox-top').map(r=>r.bottom))+3;
        const bottom=Math.min(...boxes('.hp-bar-wrap').map(r=>r.top))-4;
        const room=bottom-top;
        if(!Number.isFinite(room)||room<10)return;
        const x=from.left+from.width*.62, end=to.left+to.width*.4;
        const pointY=(top+bottom)/2;
        const paint=(kind,mode,size,arc,delay,start,finish,lane=0)=>{
            const item=this.glyph(document.createElement('i'),kind);
            item.classList.add('rv-flight');
            item.dataset.effect=kind;
            item.dataset.card=inst.cid;
            item.setAttribute('aria-hidden','true');
            if(mode==='weapon')item.dataset.weapon=S.weapon;
            const side=Math.min(innerWidth*.135,room*size);
            const d=finish-start;
            const cap=Math.max(0,(room-side*1.12)/2);
            const fit=v=>Math.max(-cap,Math.min(cap,v));
            Object.assign(item.style,{width:side+'px',left:start-side/2+'px',top:pointY-side/2+'px'});
            fight.append(item);
            const ms=contact-delay+recovery,hit=(contact-delay)/ms;
            const actor=mode==='weapon';
            const turn=actor?({cup:12,brush:200,chip:285,rose:34,koi:14,toxin:-26}[weapon]||0):0;
            const steps=[];
            const hover=mode==='aura';
            // Sample a quadratic arc, with an extra wave for the hose and the dart.
            for(let i=0;i<=14;i++){
                const t=i/14,u=hover?t:actor?Math.pow(t,1.42):t;
                const wave=(actor&&kind==='koi'||mode==='skip')?.17*Math.sin(u*2*Math.PI):0;
                const dx=d*u+(hover?Math.sin(2*t*Math.PI)*side*.11:0);
                const dy=fit(room*(arc*4*u*(1-u)+wave+lane*(1-.5*t)+(hover?.25-.26*t:0)));
                steps.push({offset:t*hit,opacity:Math.min(1,t*5),transform:`translate(${dx}px,${dy}px) rotate(${turn*(t-1)}deg) scale(${.55+.45*Math.min(1,t*2)})`});
            }
            const last=steps.at(-1);
            steps.push({...last,offset:hit+(1-hit)*.28},{offset:1,transform:`translate(${d}px,${fit(room*lane*.5)-side*.055}px) scale(1.09)`,opacity:0});
            this.poses(item,ms,delay,hit);
            // CSS scale precedes transform and would mirror the flight coordinates too.
            if(item.style.scale){
                item.style.removeProperty('scale');
                for(const k of steps)k.transform+=' scaleX(-1)';
            }
            const a=item.animate(steps,{duration:ms,delay,fill:'both'});
            a.oncancel=a.onfinish=()=>item.remove();
        };
        if(attack){
            const distance=(end-x);
            paint(weapon,'weapon',heavy?.78:.67,bow,Math.round(contact*.23),x+distance*(plan.melee?.22:.02),end);
            if(S.weapon==='w_secret')paint('chip','skip',.37,-.3,210,x,end,-.22);
            Director.tone(pitch,pitch*1.72,.24,.055,.15,weapon==='toxin'?'sawtooth':'triangle');
        }
        // Companion and school spells own their secondary animation.
        if(caster)return;
        if(action.school!=null && !action.portrait){
            if(action.school>0)Dojo.shot(action.school,1,true,contact);
            if(gesture!=='counter')return;
        }
        if(!attack && !['scan','drain'].includes(gesture)){
            const at=from.left+from.width*.47;
            paint(spell,'aura',.81,-.08,30,at,at);
            if(gesture==='umbrella')for(const s of [-1,1])paint('wave','aura',.4,-.23,97,at+s*room*.49,at+s*room*.22,-.13);
            if(gesture==='halo'||gesture==='garden')for(const s of [-1,1])
                paint(gesture==='garden'?'heart':'star','aura',.32,-.34,135,at+s*room*.17,at+s*room*.44,-.05);
            Director.tone(330,554,.39,.066,.12,'sine');
        }else{
            const count=gesture==='stamp'?Math.min(3,S.cardsPlayedThisTurn+1):gesture==='triple'?3:gesture==='twin'?2:1;
            const arc={lob:-.48,dive:-.5,twin:-.28,triple:.12,skim:.4,skip:.12,scan:-.13,drain:-.35}[gesture]||-.18;
            for(let i=0;i<count;i++){
                const lane=count>1?(i/(count-1)-.5)*.65:attack?(bow>0?-.23:.22):0;
                const a=gesture==='drain'?end:gesture==='dive'?x+(end-x)*.54:x;
                const b=gesture==='drain'?x:end+lane*room*.36;
                paint(spell,gesture,count===3?.28:attack?(bound?.49:.38):.7,arc,85+65*i,a,b,lane);
            }
        }
    },
    release(id,enemy){
        if(S.enemy!==enemy || S.screen!=='fight')return;
        delete S._cardPlayLocks[id];
        if(S.enemy.hp<=0){Director.queueList=[];G.enemyDefeated();return}
        G.updateFightUI();
        Director.drain();
    }
};
// The reveal, the crossing and the result are separate beats. The count on
// screen comes from resolved hits, so a knockout ends a volley early.
Object.assign(Revue,{
    schools:{cat_basic:'claw',star_fox:'star',storm_owl:'storm',moss_rabbit:'leaf',paper_mouse:'wash'},
    clear(root){
        root?.querySelectorAll('.rv-stage').forEach(n=>n.remove());
        root?.classList.remove('rv-strike');
        if(this.show?.root===root)this.show=null;
    },
    stage(root,ids,kind,support=false){
        this.clear(root);
        if(Director.reduced())return;
        const stage=document.createElement('div');
        stage.className='rv-stage';
        stage.setAttribute('aria-hidden','true');
        root.append(stage);
        const actor=document.createElement('div');
        actor.className='rv-target';
        const img=document.createElement('i');
        // The throne creates a boss directly. It has no corridor opponent on first entry.
        const foe=S.enemy.isBoss
            ? {sheet:'assets/sprites/'+(S.enemy.phaseTwo?'regent':'dc-king')+'.webp',sheetFrames:4}
            : S._corridorEnemy || ENEMIES.find(e=>e.name===S.enemy.name);
        if(!support && foe){
            img.style.cssText=FieldGuide.sheet(foe);
        }else{
            const gear=Tide.gear(S.weapon)||Journey.weapons()[0];
            img.style.cssText="background-image:url('"+gear.visualSheet+"');background-size:600% 400%";
        }
        actor.append(img);
        stage.append(actor);
        this.show={root,actor,img,stage,ids,support,kind,count:0,cols:support?6:foe?.sheetFrames||(foe?.sheet?6:4)};
        actor.animate([{opacity:0,translate:'12vw 0'},{opacity:1,translate:'0 0'}],{duration:445,easing:'ease-out',fill:'both'});
        root.classList.add('rv-strike');
        return this.show;
    },
    bolt(scene,kind,delay,flight,lane=0,large=false){
        const {stage,support}=scene;
        const item=this.glyph(document.createElement('i'),kind);
        item.classList.add('rv-bolt');
        const side=Math.min(innerHeight*(large?.34:.24),innerWidth*.22);
        const x=innerWidth*.33,y=innerHeight*.425;
        Object.assign(item.style,{width:side+'px',left:x-side/2+'px',top:y-side/2+'px'});
        stage.append(item);
        const dx=innerWidth*.413;
        const span=flight+255,at=flight/span;
        this.poses(item,span,delay,at);
        const y1=lane*innerHeight*.085;
        const arc=(kind==='star'||kind==='storm'?-.22:support?-.10:.11)*innerHeight;
        const a=item.animate([
            {opacity:0,translate:'0px '+y1+'px',transform:'scale(.42)'},
            {offset:at*.16,opacity:1,translate:dx*.06+'px '+y1+'px',transform:'scale(.85)'},
            {offset:at*.53,opacity:1,translate:dx*.5+'px '+(arc+y1)+'px',transform:'none'},
            {offset:at,opacity:1,translate:dx+'px '+(y1*.32)+'px',transform:'none'},
            {opacity:0,translate:(dx+10)+'px '+(y1*.32)+'px',transform:'scale(1.17)'}
        ],{delay,duration:span,fill:'both'});
        a.onfinish=()=>item.remove();
    },
    openLimit(root,performers,support=false){
        const ids=performers.map(c=>c.id);
        const scene=this.stage(root,ids,'limit',support);
        if(!scene)return;
        const skills=ids.length?ids.map(id=>this.schools[id]):S.weapon==='w_secret'?['cup','chip']:[this.weapon()[0]];
        for(let i=0;i<skills.length;i++)this.bolt(scene,skills[i],270+i*75,620-i*75,skills.length>1?i*2-1:0,true);
        const chord=ids.length===2?[330,494,660,784]:[261,392,523];
        chord.forEach((v,i)=>Director.tone(v,v*1.003,.85,.065,i*.148));
    },
    hit(){
        const scene=this.show;
        if(!scene || !scene.root.isConnected)return;
        const {actor,img,cols,support,count,ids,kind}=scene;
        scene.count++;
        if(!count && (kind==='hex' || kind==='dragon'))this.breakLight(scene);
        scene.reaction?.cancel();
        scene.recoil?.cancel();
        const stageY=support?'0%':'100%';
        scene.reaction=img.animate([{backgroundPosition:'0% '+stageY},{backgroundPosition:'100% '+stageY}],{duration:408,easing:'steps('+cols+',jump-none)'});
        scene.recoil=actor.animate(support?[
            {filter:'brightness(1.8)'},{offset:.55,translate:'0 -3vh',filter:'brightness(1.2)'},{translate:'0 0'}
        ]:[
            {translate:'0 0',filter:'brightness(1.95)'},{offset:.24,translate:'3vw -1vh',rotate:'7deg',filter:'brightness(1.41)'},
            {translate:'0 0',rotate:'0deg',filter:'none'}
        ],{duration:403,easing:'ease-out'});
        if(count>0||support){
            const burst=this.glyph(document.createElement('i'),support?'heart':kind==='dragon'?'splash':this.schools[ids[count%ids.length]]||'claw');
            burst.className='rv-impact';
            actor.append(burst);
            this.poses(burst,355,0,.81);
            burst.animate([{opacity:1,transform:'scale(.68)'},{offset:.6,opacity:1,transform:'scale(1.1)'},{opacity:0,transform:'scale(1.14)'}],{duration:403}).onfinish=()=>burst.remove();
        }
        Director.tone(support?660:185+count*32,support?990:66,.24,.093,0,'triangle');
    },
    // A hit in the painted world. Keep the hero, the acting legend and
    // the titles in their own lanes. Card damage is owned by Duel.invoke.
    breakLight(scene){
        const {stage,support}=scene;
        if(Director.reduced())return;
        const duration=support?1040:880;
        for(const side of [-1,1]){
            for(let i=0;i<3;i++){
                const fx=this.glyph(document.createElement('i'),support?'paper':'splash');
                fx.className='rv-plume';
                const size=[28,19,13][i];
                fx.style.width='min('+size+'vh,'+size*.75+'vw)';
                stage.prepend(fx);
                const delay=55+i*113;
                const start=support?24:53;
                const at=36-9*i;
                const point=(x,y)=>`calc(-50% + ${x}vw) calc(-50% + ${y}vh)`;
                const peak=support?start+(20+i*9):start-(8+i*7);
                const base=support?72:start+6;
                const first=support?side*14:side*(at-3);
                const last=support?side*at:side*(at+2);
                const facing=side<0?'1 1':'-1 1';
                fx.style.scale=facing;
                this.poses(fx,duration,delay,.87);
                fx.animate([
                    {opacity:0,translate:point(first,start),rotate:side*12+'deg',transform:'scale(.48)'},
                    {offset:.35,opacity:.88,translate:point(side*at,peak),rotate:side*22+'deg',transform:'scale(1)'},
                    {opacity:0,translate:point(last,base),rotate:side*58+'deg',transform:'scale(.81)'}
                ],{duration,delay,fill:'both',easing:'cubic-bezier(.27,.53,.44,1)'}).onfinish=()=>fx.remove();
            }
        }
    },
    summon(root,kind){
        const heal=kind==='hex',figure=root.querySelector('.summon-art');
        figure.replaceChildren();
        const art=document.createElement('i');
        art.className='rv-legend';
        art.style.backgroundImage="url('assets/sprites/"+(heal?'refill':'deluge')+".webp')";
        figure.append(art);
        root.classList.add('rv-summon');
        const sky=document.createElement('div');
        sky.className='rv-horizon';
        sky.setAttribute('aria-hidden','true');
        sky.innerHTML='<i class="rv-occult"></i>';
        root.prepend(sky);
        if(Director.reduced())return;
        const marks=[0,318,548,811,1064,1310,1510,1720,1950,2180,2480,2770,3060];
        const pose=i=> (i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';
        art.animate(marks.map((t,i)=>({offset:t/3060,backgroundPosition:pose(Math.min(11,i)),easing:'steps(1,end)'})),{duration:3060,fill:'both'});
        const scene=this.stage(root,[],kind,heal);
        scene.actor.getAnimations().forEach(a=>a.effect.updateTiming({delay:1140}));
        this.bolt(scene,heal?'ward':'wave',1550,445,0,true);
        if(!heal){
            this.bolt(scene,'wave',1770,445,-.82);
            this.bolt(scene,'wave',1990,445,.84);
        }else{
            this.bolt(scene,'paper',1470,530,1);
            this.bolt(scene,'paper',1470,530,-1);
        }
        [220,330,440,554,660].forEach((n,i)=>Director.tone(n,n*1.001,1,.05,.33+i*.29,'sine'));
    }
});
