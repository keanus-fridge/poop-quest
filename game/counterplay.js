// An enemy volley has one combat calculation and a separate contact per hit.
// Preview and combat use the same G.enemyStrike amounts. A parry, Stress,
// last-chance revive and any secondary condition resolve once per volley.
const Counterplay = {
    breakdown(strike,block,hp){
        const beats=[];
        for(let i=0;i<strike.hits;i++){
            const strip=i===0?strike.stripped:0;
            block-=strip;
            const held=Math.min(block,strike.perHit),taken=strike.perHit-held;
            block-=held;
            hp=Math.max(0,hp-taken);
            beats.push({strip,held,taken,block,hp});
        }
        return beats;
    },
    clear(){
        const s=this.scene;
        if(!s)return;
        this.scene=null;
        s.timers.forEach(clearTimeout);
        s.effects.forEach(el=>el.remove());
        s.animations.forEach(a=>a.cancel());
        if(typeof CombatAnim!=='undefined'&&CombatAnim.enemyAnim){try{CombatAnim.enemyAnim.cancel()}catch{}CombatAnim.enemyAnim=null}
        document.getElementById('s-fight').classList.remove('cp-incoming');
        s.strip?.remove();
    },
    // Only the projectiles launched by this particular enemy action are staggered.
    interval:0,
    turn(phase,strike,form,done){
        this.clear();
        const reduced=Director.reduced();
        const targetAlly=typeof PartySurvival!=='undefined'?PartySurvival.currentTarget():null;
        const startHp=targetAlly?targetAlly.hp:S.hero.hp;
        const beats=this.breakdown(strike,S.block,startHp);
        const record=HitReview.begin({side:'enemy',name:phase.lbl.split(' — ')[0],
            spell:HitReview.spell(form),row:S.enemy.isBoss?1:2});
        const box=document.getElementById('hero-box');
        const fight=document.getElementById('s-fight');
        const targetWrap=targetAlly?(document.getElementById('battle-'+targetAlly.id)||document.getElementById('hero-sprite-wrap')):document.getElementById('hero-sprite-wrap');
        const scene=this.scene={
            foe:S.enemy,hero:S.hero,targetAlly,turn:S.turn,beats,form,box,strip:fight.querySelector('.dc-cast-strip'),
            wrap:targetWrap,bar:document.getElementById('hero-hp-bar'),
            effects:[],animations:[],timers:[],reduced
        };
        const gap=reduced?0:form==='moon-dive'?157:form==='regal-rocket'?191:206;
        fight.classList.add('cp-incoming');
        if(!reduced)this.panel(scene,strike);
        const valid=()=>this.scene===scene&&S.screen==='fight'&&S.enemy===scene.foe&&S.hero===scene.hero&&
            S.turn===scene.turn&&S._turnEnding&&!S._finished&&S.enemy.hp>0;
        const later=(ms,fn)=>scene.timers.push(setTimeout(()=>{
            if(valid())fn();
            else if(this.scene===scene)this.clear();
        },ms));
        let impact;
        this.interval=gap;
        try{
            impact=form==='moon-dive'?Dojo.step():G.playSpriteAnim('enemy','attack',form,strike.hits)||360;
        }finally{this.interval=0}
        const settle=reduced?0:form==='thronefall'?355:form==='moon-dive'?340:beats.length>1?365:289;
        if(typeof CombatAnim!=='undefined')CombatAnim.enemyStage(phase,strike,form,impact,impact+gap*(beats.length-1)+settle);
        const first=reduced?beats.length-1:0;
        // Never repeat the final callback or spend the ward twice, including
        // when the first contact is lethal and Last Ply is equipped.
        let lethal=false;
        for(let i=first;i<beats.length;i++){
            later(impact+gap*i,()=>{
                const hit=beats[i];
                S.block=hit.block;
                if(targetAlly){
                    PartySurvival.setAllyHp(targetAlly.id,hit.hp);
                }else{
                    S.hero.hp=hit.hp;
                }
                G.refreshVitals();
                document.getElementById('chip-blk').textContent='🛡 '+S.block;
                if(!reduced&&!Director.reduced()&&!lethal)this.contact(scene,hit,i);
                lethal=hit.hp<=0;
            });
        }
        later(impact+gap*(beats.length-1)+settle,()=>{
            record(beats);
            this.clear();
            done();
        });
    },
    panel(s,strike){
        if(!s.strip)return;
        const portrait=s.strip.querySelector('i');
        const cols=parseFloat(s.strip.style.getPropertyValue('--cast-cols'))/100;
        // Each existing attack portrait uses the enemy's real 4 or 6 pose row.
        const row=s.strip.style.getPropertyValue('--cast-at').split(' ')[1];
        const span=840+(strike.hits-1)*150;
        portrait.animate(Array.from({length:cols},(_,i)=>({
            backgroundPosition:(i*100/(cols-1))+'% '+row,easing:'steps(1,end)'
        })),{duration:span*.81,fill:'forwards'});
        const tray=document.createElement('ol');
        tray.className='cp-beats';
        tray.innerHTML=s.beats.map((b,i)=>{
            const text=b.held===0?'−'+b.taken+' HP':b.held+' blocked';
            return `<li><small>Hit ${i+1}</small><b>${text}</b><em>${b.taken&&b.held?'−'+b.taken+' HP':b.taken?'Incoming':'Guard'}</em></li>`;
        }).join('');
        s.strip.classList.add('cp-strip');
        s.strip.append(tray);
        s.cells=[...tray.children];
    },
    contact(s,b,i){
        if(typeof CombatAnim!=='undefined')CombatAnim.enemyHit(s,b,i);
        const last=i===s.beats.length-1;
        const cell=s.cells?.[i];
        if(cell){
            cell.dataset.hit=b.taken?'damage':'guard';
            cell.querySelector('em').textContent=b.taken?(b.held?'−'+b.taken+' HP':b.hp+' HP left'):
                last&&S.playedGuard&&b.held?'Parry!':b.block+' Block left';
            cell.animate([{scale:'.96'},{offset:.29,scale:'1.065'},{scale:'1'}],{duration:220});
        }
        const held=b.held>0,broken=held&&!b.block&&!!(b.taken||!last);
        if(held||b.strip){
            Impact.mark(s,'ward',1,broken||!held);
            Director.tone(545+i*81,broken?164:915+i*100,.17,.078,0,'triangle');
        }
        if(s.form==='moon-dive'){
            Impact.mark(s,'claw',1);
            Director.tone(620-i*120,102,.14,.08,0,'triangle');
        }
        if(b.taken){
            SFX.play('heroHurt',last?.52:.32);
            G.playSpriteAnim('hero','hit');
        }else if(held)G.playSpriteAnim('hero','block');
        Impact.flash(s,s.wrap,b.taken?'#ff8b67':'#76eefe',last?275:152,1.14);
        const push=Math.min(innerWidth*.02,b.taken?10+b.taken*1.25:7);
        s.animations.push(s.wrap.animate([
            {translate:'0 0'},{offset:.18,translate:-push+'px '+(b.taken?'-4px':'0px')},
            {offset:.56,translate:-push*.6+'px 0'},{translate:'0 0'}
        ],{duration:last?278:163,easing:'ease-out'}));
    }
};

// Non-damaging enemy moves get the same announce, contact and recovery
// phases. Combat still applies each move's original rules exactly once.
Object.assign(Counterplay,{
    support(p){
        const e=S.enemy;
        if(p.interrupted)return {line:'Eclipse sealed   ·   No attack',paint:'ghost',pitch:740};
        if(p.type==='def')return {line:'Gain '+p.val+' Block',paint:'ward',pitch:395};
        if(p.type==='rinse')return {line:'Wash off afflictions   ·   Build Foam Guard',paint:'wash',pitch:607};
        if(p.type==='charge')return {line:'Next burst   ·   +'+p.val+' damage',paint:'storm',pitch:165};
        if(p.type==='snack')return {line:'Recover '+Math.min(e.maxHp-e.hp,p.val)+' HP   ·   +'+(p.block||0)+' Block',paint:'heart',pitch:484};
        return null;
    },
    prepare(phase,support,apply,advance){
        this.clear();
        const reduced=Director.reduced(),fight=document.getElementById('s-fight');
        const s=this.scene={foe:S.enemy,turn:S.turn,strip:fight.querySelector('.dc-cast-strip'),
            effects:[],animations:[],timers:[]};
        const valid=()=>this.scene===s&&S.enemy===s.foe&&S.turn===s.turn&&S.screen==='fight'&&
            S._turnEnding&&!S._finished&&S.hero.hp>0&&S.enemy.hp>0;
        const contact=reduced?45:phase.type==='charge'?735:620;
        const {paint,pitch}=support;
        if(typeof CombatAnim!=='undefined')CombatAnim.enemySupport(phase,support);
        const record=HitReview.begin({side:'enemy',name:phase.lbl.split(' — ')[0],spell:paint,support:true,note:support.line});
        if(!reduced){
            fight.classList.add('cp-incoming');
            const r=document.getElementById('enemy-fight-sprite').getBoundingClientRect();
            const top=Math.max(...[...fight.querySelectorAll('.f-arena .fbox-top')].map(e=>e.getBoundingClientRect().bottom))+5;
            const bottom=Math.min(...[...fight.querySelectorAll('.f-arena .hp-bar-wrap')].map(e=>e.getBoundingClientRect().top))-5;
            const room=bottom-top;
            const px=r.left+r.width*.5;
            const charge=phase.type==='charge';
            const guard=paint==='ward', meal=paint==='heart';
            const paints=charge?['storm','storm','brass']:meal?['chip','heart']:paint==='wash'?['splash','wash','splash']:[paint];
            for(const [i,kind] of paints.entries()){
                const el=Revue.glyph(document.createElement('i'),kind);
                el.classList.add('cc-magic');
                el.setAttribute('aria-hidden','true');
                const size=Math.min(room*(guard?.68:charge?.39:kind==='chip'?.3:.48),innerWidth*.119);
                const x=px+(guard?-room*.3:charge?(i===2?0:(i-.5)*room*.42):meal?(i?1:-1)*room*.22:(i-1)*room*.28);
                const y=(bottom+top)*.5+(charge?-.09:meal?-.14:0)*room;
                const fromX=charge?(i-1)*size*.9:guard?size*.52:meal?-size*.5:0;
                const fromY=charge?room*.24:meal?room*.29:room*.16;
                const delay=55+i*103,duration=contact-delay+298,t=(contact-delay)/duration;
                Object.assign(el.style,{left:x-size/2+'px',top:y-size/2+'px',width:size+'px'});
                s.effects.push(el);
                fight.append(el);
                Revue.poses(el,duration,delay,t);
                el.animate([
                    {opacity:0,translate:fromX+'px '+fromY+'px',transform:'scale(.33)'},
                    {offset:t*.43,opacity:1,translate:fromX*.62+'px '+fromY*.42+'px',transform:'scale(.87)'},
                    {offset:t,opacity:1,translate:'0px 0px',transform:'scale(1)'},
                    {opacity:0,translate:'0px -9px',transform:'scale(1.09)'}
                ],{duration,delay,fill:'both'});
            }
            Director.tone(pitch,charge?pitch*4:pitch*1.52,contact*.0008,.067,.095,charge?'triangle':'sine');
        }
        s.timers.push(setTimeout(()=>{
            if(!valid()){if(s===this.scene)this.clear();return}
            apply();
            record();
            G.refreshVitals();
            if(!reduced)Director.tone(pitch*1.5,pitch,.24,.064);
        },contact));
        s.timers.push(setTimeout(()=>{
            if(!valid()){if(s===this.scene)this.clear();return}
            this.clear();
            advance();
        },contact+(reduced?14:335)));
    }
});
