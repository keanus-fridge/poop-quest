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
        firebird:['phoenix-spells',0],aegis:['phoenix-spells',1],
        quill:['phoenix-spells',2],wingroll:['phoenix-spells',3],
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
        moon_paw:'claw dash',pocket_toot:'fume lob',mirror_mitt:'ward counter',surf_duck:'wave skim',
        shiv_barrage:'claw triple',iron_headbutt:'brass dive',volatile_brew:'acid lob',
        blood_oath:'roar rise',gutter_knuckle:'punch jab',plague_flask:'toxin lob'
    },
    preload(){
        this.assets ||= new Map();
        const sheets=new Set(Object.values(this.art).map(row=>row[0]).filter(key=>!key.startsWith('coronet-')));
        const panoramas=['sea-of-porcelain','three-ply-archive','last-laundry','sky-cistern','bg_astral_cistern','vow-knights','vow-sages','vow-ancients','vow-veterans','vow-pantheon'];
        for(const key of [...sheets,'refill','deluge','cinderwing','summon-golem-sheet','summon-seraph-sheet','summon-kraken-sheet','summon-valkyrie-sheet','summon-behemoth-sheet','summon-valkyrie','summon-kraken','summon-behemoth',...panoramas]){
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
        // A fan of particles is not necessarily a volley of damage. Only
        // actual multi-hit techniques hold the buffer for additional landings.
        const beats=card.sp==='punch_pass'?Math.min(3,S.cardsPlayedThisTurn+1):
            ['twice','moon_paw','signature_starfall'].includes(card.sp)?2:
            ['soap_barrage','resonance_foam'].includes(card.sp)?3:1;
        const spd = typeof TacticsHUD !== 'undefined' ? TacticsHUD.speedScale() : 1;
        const reduced=Director.reduced(),spacing=reduced?0:Math.round(165*spd);
        const contact=reduced?80:Math.round((bound?1120:caster?1020:heavy?1020:attack?920:860)*spd);
        const recovery=reduced?0:Math.round(((bound?540:heavy?500:460)+(beats-1)*165)*spd);
        return {spell,gesture,contact,recovery,caster,attack,heavy,melee,bound,beats,spacing};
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
    // Paths use arena height as the unit so a shower always clears the
    // names above the duel and the health rails below it. Each element
    // animates a row of six painted poses independently of its trajectory.
    flight(inst,plan){
        if(Director.reduced())return;
        const {contact,recovery,spell,gesture,attack,heavy,caster,bound,beats,spacing}=plan;
        const fight=document.getElementById('s-fight');
        const [weapon,,bow,pitch]=this.weapon();
        const action=CARDS[inst.cid];
        const from=document.getElementById('hero-fight-sprite').getBoundingClientRect();
        const to=document.getElementById('enemy-fight-sprite').getBoundingClientRect();
        const boxes=sel=>[...fight.querySelectorAll('.f-arena '+sel)].map(e=>e.getBoundingClientRect());
        const top=Math.max(...boxes('.fbox-top').map(r=>r.bottom))+6;
        const bottom=Math.min(...boxes('.hp-bar-wrap').map(r=>r.top))-7;
        const room=bottom-top;
        if(!Number.isFinite(room)||room<10)return;
        const hero=from.left+from.width*.48, x=from.left+from.width*.62, end=to.left+to.width*.4;
        const pointY=(top+bottom)/2;
        const tail=recovery-spacing*(beats-1);
        const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
        const paint=(kind,mode,size,delay,curve,beat=0,reverse=false)=>{
            const item=this.glyph(document.createElement('i'),kind);
            item.classList.add('rv-flight');
            item.dataset.effect=kind;
            item.dataset.card=inst.cid;
            item.dataset.path=mode;
            item.dataset.beat=beat;
            item.setAttribute('aria-hidden','true');
            if(mode==='weapon')item.dataset.weapon=S.weapon;
            const side=Math.min(innerWidth*.135,room*size);
            const mirror=!!item.style.scale!==reverse;
            item.style.removeProperty('scale');
            Object.assign(item.style,{width:side+'px',left:-side/2+'px',top:pointY-side/2+'px'});
            fight.append(item);
            const landing=contact+beat*spacing;
            const ms=landing-delay+tail,hit=(landing-delay)/ms;
            const steps=[];
            // Mirroring is applied last so the direction of travel never flips.
            const frame=(offset,[cx,y,turn=0,zoom=1],opacity)=>{
                const rad=turn*Math.PI/180;
                const scale=Math.min(zoom,room/side/(Math.abs(Math.cos(rad))+Math.abs(Math.sin(rad))));
                const half=side*scale*(Math.abs(Math.cos(rad))+Math.abs(Math.sin(rad)))/2;
                const left=clamp(cx,half,innerWidth-half);
                const dy=clamp(room*y,half-room/2,room/2-half);
                steps.push({offset,opacity,transform:`translate(${left}px,${dy}px) rotate(${turn}deg) scale(${scale})${mirror?' scaleX(-1)':''}`});
            };
            for(let i=0;i<=18;i++){
                const t=i/18;
                frame(t*hit,curve(t),Math.min(1,t*5));
            }
            const [a,b,angle=0,zoom=1]=curve(1);
            frame(hit+(1-hit)*.21,[a,b,angle,zoom*1.05],1);
            frame(1,[a,b-(mode==='wish'?.15:.045),angle,zoom*1.11],0);
            this.poses(item,ms,delay,hit);
            const anim=item.animate(steps,{duration:ms,delay,fill:'both'});
            anim.oncancel=anim.onfinish=()=>item.remove();
        };
        // A weapon follows a heavier, accelerating path. The smaller
        // technique art comes from a second lane, never underneath it.
        if(attack){
            const reach=plan.melee?.22:.02;
            const twist={cup:12,brush:200,chip:285,rose:34,koi:14,toxin:-26}[weapon]||0;
            paint(weapon,'weapon',heavy?.78:.67,Math.round(contact*.23),t=>{
                const u=Math.pow(t,1.42), wave=weapon==='koi'?.17*Math.sin(u*2*Math.PI):0;
                return [x+(end-x)*(reach+(1-reach)*u),bow*4*u*(1-u)+wave,twist*(t-1),.54+.46*Math.min(1,t*2)];
            });
            if(S.weapon==='w_secret')paint('chip','sun',.37,210,t=>
                [x+(end-x)*t,-.19-.17*Math.sin(Math.PI*t),-92*(1-t),.62+.38*t]);
            if(!window.Soundscape?.installed)Director.tone(pitch,pitch*1.72,.24,.055,.15,weapon==='toxin'?'sawtooth':'triangle');
        }
        // The companion layer supplies the large spell. Add only its smaller
        // returning effects to avoid hiding the party's performance.
        if(caster){
            if(!attack)this.support(inst.cid,paint,hero,room,true);
            return;
        }
        if(action.school!=null && !action.portrait && action.school>0){
            Dojo.shot(action.school,1,true,contact);
            if(gesture!=='counter')return;
        }
        if(!attack&&!['vibe_scan','lcourage'].includes(action.sp)){
            this.support(inst.cid,paint,hero,room);
            return;
        }
        const count=beats>1?beats:gesture==='triple'?3:gesture==='twin'?2:1;
        const arc={lob:-.40,dive:-.45,twin:-.28,triple:.12,skim:.33,skip:.12,scan:-.13,drain:-.35,dash:.14}[gesture]||-.16;
        const drain=gesture==='drain';
        for(let i=0;i<count;i++){
            const beat=beats>1?i:0;
            const lane=count>1?(i/(count-1)-.5)*.6:attack?(bow>0?-.2:.2):0;
            const a=drain?end:gesture==='dive'?x+(end-x)*.54:x;
            const b=drain?hero:end+lane*room*.24;
            const delay=85+(beat?spacing:65)*i;
            paint(spell,gesture,count===3?.375:attack?(bound?.49:.43):.67,delay,t=>{
                const u=gesture==='dive'?t*t:t;
                const wave=gesture==='skip'?.17*Math.sin(u*2*Math.PI):0;
                const curve=count>1?lane*4*u*(1-u):arc*4*u*(1-u);
                const angle=gesture==='dive'?47:gesture==='stamp'?-42*(1-u):0;
                return [a+(b-a)*u,curve+wave+lane*(1-.5*u),angle,.56+.44*Math.min(1,t*2)];
            },beat,drain);
        }
        if(drain)paint('heart','wish',.4,212,t=>[hero-room*.2*(1-t),.28-.37*t,0,.4+.6*t]);
        if(action.sp==='vibe_scan')paint('knot','focus',.42,270,t=>[end,.06,-65*(1-t),1.25-.52*t]);
    },
    // The guard forms in front of the weapon, restoration rises from the
    // floor and power spells arc in from either side. Each follows its own
    // musical interval. All motion and sound finish with this cast.
    support(id,paint,hero,room,partner=false){
        const art=(kind,mode,size,start,path,mirror=false)=>paint(kind,mode,size,start,t=>{
            const [offset,y,turn,scale]=path(t);
            return [hero+room*offset,y,turn,scale];
        },0,mirror);
        // Preserve the eye line. Aegis art is borne at the end of the
        // weapon, while a heart rises to the breastplate, below the face.
        const rise=(kind,x,size,delay=32)=>art(kind,'rise',size,delay,t=>
            [x+.045*Math.sin(t*Math.PI),.23*(1-t)**2+(x<.25?.18:.08),0,.45+.6*Math.sin(t*Math.PI*.65)]);
        const twine=(kind,spread,delay=80)=>{for(const s of [-1,1]){
            art(kind,'wish',.34,delay+(s>0?52:0),t=>[
                s*spread*(1+.28*Math.sin(t*Math.PI*2-.92)),.32-.55*t,s*(t-.5)*25,.55+.45*Math.sin(t*Math.PI*.8)
            ],s<0);
        }};
        const waves=(kind,outwards=false)=>{for(const s of [-1,1]){
            art(kind,'crest',.44,90,t=>[
                s*(outwards?.08+.34*t:.54-.36*t),.18-.14*Math.sin(Math.PI*t),0,.5+.48*t
            ],outwards?s<0:s>0);
        }};
        const chord=(lo,hi)=>{Director.tone(lo,lo*1.17,.23,.055,.08);Director.tone(hi,hi,.34,.044,.33,'triangle')};
        switch(id){
            case 'guard_up':
                rise('ward',.405,.7);chord(220,440);break;
            case 'fiber_shield':
                rise('leaf',.385,.73);rise('paper',.57,.36,124);chord(247,494);break;
            case 'cistern_counter':
                art('brass','ratchet',.62,28,t=>[.52-.14*t,-.26*(1-t),360*(t-1),.58+.42*t]);
                rise('ward',.32,.45,220);chord(196,392);break;
            case 'tidal_anchor':
                waves('wave',true);
                art('brass','drop',.49,60,t=>[.36,-.31+.52*t*t,-88*(1-t),.6+.4*t]);
                chord(147,294);break;
            case 'rain_check':
                for(const s of [-1,1])art('wave','rain',.41,90,t=>[s*(.53-.29*t),-.3+.41*t*t,0,.67+.33*t],s>0);
                rise('ward',.38,.66);chord(293,587);break;
            case 'mirror_mitt':
                rise('ward',.37,.61,112);chord(349,698);break;
            case 'overclock':
                for(const s of [-1,1])art('storm','coil',.55,32,t=>
                    [s*(.59-.38*t),.19-.045*Math.sin(Math.PI*t),s*44*(1-t),.62+.38*t],s>0);
                rise('star',0,.39,270);chord(523,1046);break;
            case 'cleanse':
                twine('wash',.33,30);rise('splash',.12,.62,111);chord(440,880);break;
            case 'warmth':
                twine('star',.31);rise('heart',-.04,.64);chord(392,659);break;
            case 'comfort':
                rise('ward',.3,.52,35);rise('heart',-.15,.47,113);chord(330,554);break;
            case 'sugar_rush':
                for(const s of [-1,1])art('star','wish',.54,s>0?109:30,t=>
                    [s*(.45-.26*t),-.34+.41*t*t,0,.7+.3*t],s>0);
                twine('paper',.28,172);chord(494,988);break;
            case 'flex':
                for(const s of [-1,1])art('punch','flex',.52,40,t=>
                    [s*(.13+.22*t),.21-.26*t,s*(-60+31*t),.58+.42*t],s<0);
                chord(165,330);break;
            case 'primal_scream':
                for(const s of [-1,1])art('roar','roar',.59,32,t=>
                    [s*(.11+.45*t*t),.2-.21*t,s*(-27+21*t),.44+.56*t],s<0);
                Director.tone(107,264,.45,.08,.08,'triangle');break;
            case 'peristalsis':
                waves('wave');twine('paper',.28,140);chord(294,659);break;
            case 'probiotic_bloom':
                rise('leaf',0,.72);twine('heart',.34);chord(330,784);break;
            case 'sacred_equilibrium':
                for(const s of [-1,1])art('star','zen',.39,35,t=>
                    [s*.32*Math.cos(t*Math.PI),s*.25*Math.sin(t*Math.PI),t*180,.76+.24*t],s<0);
                rise('wash',0,.48,153);chord(440,659);break;
            case 'fusion_verdant_aegis':
                rise('leaf',.1,.74);twine('heart',.38,154);rise('ward',.405,.49,372);chord(349,880);break;
            case 'fusion_purifying_tide':
                waves('wave',true);twine('wash',.35,176);rise('heart',0,.56,325);chord(392,988);break;
            case 'verdant_rootwall':
                if(!partner)rise('leaf',.36,.71);
                twine('heart',.34,204);break;
            case 'sanctified_spin':
                if(!partner)rise('splash',.15,.62);
                twine('wash',.31,176);break;
            default:
                rise('wash',.15,.59);chord(392,784);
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
    schools:{cat_basic:'claw',star_fox:'star',storm_owl:'storm',moss_rabbit:'leaf',paper_mouse:'wash',iron_boar:'punch',plague_crow:'toxin'},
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
            const heroSheet=typeof Progression!=='undefined'?Progression.heroSheet(gear):gear.visualSheet;
            img.style.cssText="background-image:url('"+heroSheet+"');background-size:600% 400%";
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
        if(kind!=='limit'&&kind!=='crown'&&(count>0||support||kind==='phoenix')){
            const burst=this.glyph(document.createElement('i'),kind==='phoenix'?scene.burst:support?'heart':kind==='dragon'?'splash':this.schools[ids[count%ids.length]]||'claw');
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
        const heal=kind==='hex'||kind==='golem'||kind==='seraph',figure=root.querySelector('.summon-art');
        const spriteMap={hex:'refill',dragon:'deluge',golem:'summon-golem-sheet',seraph:'summon-seraph-sheet',kraken:'summon-kraken-sheet',valkyrie:'summon-valkyrie-sheet',behemoth:'summon-behemoth-sheet'};
        const isSheet=['hex','dragon','golem','seraph','kraken','valkyrie','behemoth'].includes(kind);
        figure.replaceChildren();
        const art=document.createElement('i');
        art.className='rv-legend';
        art.style.backgroundImage="url('assets/sprites/"+(spriteMap[kind]||'deluge')+".webp')";
        if(!isSheet){
            art.style.backgroundSize='contain';
            art.style.backgroundPosition='center';
            art.style.backgroundRepeat='no-repeat';
        }
        figure.append(art);
        root.classList.add('rv-summon');
        const sky=document.createElement('div');
        sky.className='rv-horizon';
        sky.setAttribute('aria-hidden','true');
        sky.innerHTML='<i class="rv-occult"></i>';
        root.prepend(sky);
        if(Director.reduced())return;
        const duration=heal?4660:5540;
        if(isSheet){
            const marks=[0,460,765,1100,1440,1710,2020,2320,2600,2880,3110,3400];
            const pose=i=> (i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';
            // Let Cerulean breathe again on the second and third downbeats.
            const cells=marks.map((ms,i)=>[ms,i]);
            cells.push(...(heal?[[3770,2],[4020,1],[4380,0]]:
                [[3580,9],[3740,10],[3960,7],[4180,8],[4350,9],[4550,10],[4770,11],[5050,1],[5310,0]]));
            const frames=cells.map(([ms,i])=>({offset:ms/duration,backgroundPosition:pose(i),easing:'steps(1,end)'}));
            if(!heal)art.dataset.settle=cells.at(-3)[0];
            art.animate(frames,{duration,fill:'both'});
            if(!heal)Cinema.spray(figure,art,cells,duration);
        }else{
            art.animate([
                {opacity:0,transform:'scale(.62) translateY(7vh)',filter:'brightness(1.8) drop-shadow(0 0 24px #ffe066)'},
                {offset:.22,opacity:1,transform:'scale(1.06) translateY(-2vh)',filter:'brightness(1.25) drop-shadow(0 12px 24px #000c)'},
                {offset:.55,opacity:1,transform:'scale(1.12) translate(2vw,-3vh) rotate(-2deg)',filter:'brightness(1.35) drop-shadow(0 0 28px #ffe066)'},
                {offset:.78,opacity:1,transform:'scale(1.04) translate(0,0)',filter:'brightness(1.1) drop-shadow(0 10px 18px #000c)'},
                {opacity:1,transform:'scale(1) translateY(0)',filter:'drop-shadow(0 8px 16px #000b)'}
            ],{duration,fill:'both',easing:'cubic-bezier(.22,.68,.36,1)'});
        }
        const scene=this.stage(root,[],kind,heal);
        if(heal)scene.img.style.scale='-1 1';
        scene.actor.getAnimations().forEach(a=>a.effect.updateTiming({delay:1640}));
        [220,330,440,554,660].forEach((n,i)=>Director.tone(n,n*1.001,1,.05,.44+i*.39,'sine'));
        return scene;
    }
});