// Read-only choreography. Combat already resolved the entire card at contact.
// A replay has no gameplay callbacks, and never schedules a second card.
const Impact = {
    colors:{
        cup:'#ff993f',brush:'#80ceff',koi:'#7ff3ff',toxin:'#99ff47',
        rose:'#ff73be',chip:'#ffc546',heart:'#83ffb7',ward:'#81cbff',
        claw:'#ffe385',star:'#fb94ff',leaf:'#a6ff65',storm:'#70ddff',wash:'#8afffa',
        wave:'#76ddff',prism:'#e1a3ff',brass:'#ffcd63',splash:'#8beafa',
        fume:'#c9ff80',punch:'#ffbc66',acid:'#c0ff53',paper:'#ffe6b4',ghost:'#9a8bff',
        siphon:'#61ffe6',knot:'#ff8ce8',roar:'#ff743c'
    },
    // The defender carries the reaction, not another copy of the projectile.
    // These are actual six-frame paintings from the game's spell sheets.
    conditions:{
        poison3:'acid',poison_weak:'toxin',resonance_miasma:'toxin',
        weak2:'knot',weaken:'splash',vuln2:'prism',signature_arc:'storm',
        resonance_foam:'wash',echo_cut:'ghost',pocket_toot:'fume',vibe_scan:'prism'
    },
    clear(){
        const previous=this.scene;
        if(!previous)return;
        this.scene=null;
        previous.timers.forEach(clearTimeout);
        previous.animations.forEach(a=>a.cancel());
        previous.effects.forEach(node=>node.remove());
        this.clearCount(previous);
    },
    clearCount(scene){
        scene.bar.classList.remove('impact-steps');
        delete scene.stats.dataset.impactStat;
        if(scene.total)delete scene.total.dataset.impactCount;
    },
    // A small hit-stop and release in the enemy's paints. Affect the wrapper
    // so the sprite can keep its own sheet timing and left/right facing.
    flash(scene,actor,color,duration,brightness=1.2){
        const light=`drop-shadow(0 0 7px ${color}) brightness(${brightness})`;
        const glow=`drop-shadow(0 0 3px ${color}88) brightness(1.05)`;
        scene.animations.push(actor.animate([
            {filter:light},{offset:.17,filter:light},{offset:.55,filter:glow},{filter:'none'}
        ],{duration,easing:'ease-out'}));
    },
    // Reserve room between the intent and meter. The readout lives higher
    // in the stacking order and the spell cannot intercept the mouse.
    mark(scene,kind,side=1,burst=false){
        const {box,wrap}=scene,region=box.getBoundingClientRect();
        const top=box.querySelector('.fbox-top').getBoundingClientRect().bottom+3;
        const bottom=scene.bar.parentElement.getBoundingClientRect().top-4;
        const room=bottom-top;
        if(room<20)return;
        const r=wrap.getBoundingClientRect();
        const shield=kind==='ward';
        const size=Math.min(room*(shield?.48:.35),region.width*.27);
        const reach=side<0?.55:.39;
        const x=r.left+r.width*.5+side*Math.min(room*reach,r.width*.30);
        const y=top+room*(shield?.51:.32);
        const node=Revue.glyph(document.createElement('i'),kind);
        node.classList.add('impact-paint');
        node.dataset.impact=burst?'shatter':kind;
        node.setAttribute('aria-hidden','true');
        Object.assign(node.style,{left:(x-region.x-size/2)+'px',top:(y-region.y-size/2)+'px',width:size+'px'});
        // A held ward flares again on contact, it never stacks a second shield.
        if(shield){scene.ward?.remove();scene.ward=node}
        box.append(node);
        scene.effects.push(node);
        const duration=shield?burst?305:333:417;
        const frames=shield?burst?[3,5,4,2,1,0]:[1,3,4,5,5,5]:[0,1,2,3,4,5];
        node.animate(frames.map(n=>({backgroundPositionX:n*20+'%',easing:'steps(1,end)'})),{duration,fill:'both'});
        const a=node.animate([
            {translate:'0 0',opacity:.8,transform:'scale(.67)'},
            {offset:.27,opacity:1,transform:'scale(1.03)',translate:shield?'6% 0':'0 -9%'},
            {offset:.62,opacity:1,transform:'scale(1)',translate:shield?'0 0':'12% -20%'},
            {opacity:0,translate:shield?burst?'19% -6%':'-5% 0':'19% -28%',transform:burst?'scale(1.16)':'scale(.94)'}
        ],{duration,easing:'ease-out'});
        a.oncancel=a.onfinish=()=>node.remove();
    },
    evade(scene){
        G.playSpriteAnim('enemy','walk');
        Director.tone(470,135,.19,.064,.01,'triangle');
        const step=Math.min(78,scene.box.offsetWidth*.114);
        scene.animations.push(scene.wrap.animate([
            {translate:'0 0',rotate:'0deg',easing:'ease-out'},
            {offset:.22,translate:step+'px -6px',rotate:'6deg'},
            {offset:.43,translate:step*.91+'px 0',rotate:'5deg',easing:'ease-in-out'},
            {offset:.86,translate:'-3px 0',rotate:'-1deg'},
            {translate:'0 0',rotate:'0deg'}
        ],{duration:376}));
    },
    // Record the actual HP/armor snapshots rather than dividing total damage
    // by hit count. A ward can absorb the first hit and break on the second.
    count(scene,hit,i){
        const {stats,bar,total,sequence}=scene;
        scene.damage+=hit.damage;
        scene.absorbed+=hit.blocked;
        const final=i===sequence.length-1;
        if(sequence.length>1){
            if(final)this.clearCount(scene);
            else{
                stats.dataset.impactStat=`HP ${Math.ceil(hit.hp)}/${scene.foe.maxHp} · Block ${hit.block}`;
                if(total){
                    const points=scene.damage?`−${scene.damage} HP`:`${scene.absorbed} blocked`;
                    total.dataset.impactCount=`${points} · ${i+1}/${sequence.length}`;
                }
            }
        }
        // Each blow owns its own short easing. The underlying width and text
        // stay at the real final values for control logic and screen readers.
        if(sequence.length>1||hit.damage){
            const width=hp=>(hp*100/scene.foe.maxHp)+'%';
            const duration=final?190:Math.min(102,sequence[i+1].at-hit.at);
            scene.meter?.cancel();
            scene.meter=bar.animate([
                {width:width(hit.hp+hit.damage)},
                {width:width(final?scene.foe.hp:hit.hp)}
            ],{duration,easing:'cubic-bezier(.15,.83,.3,1)',fill:final?'none':'forwards'});
            scene.animations.push(scene.meter);
        }
        if(total&&i){
            scene.animations.push(total.animate([{scale:'1'},{scale:'1.064',offset:.27},{scale:'1'}],{duration:144}));
        }
    },
    contact(scene,hit,i){
        const {card,plan,wrap}=scene;
        const last=i===scene.sequence.length-1;
        this.count(scene,hit,i);
        Director.impact(hit.damage,hit.blocked,card);
        CombatAnim.hit(scene,hit,i);
        const tone=hit.bonus?'prism':plan.spell;
        const color=this.colors[tone]||'#fff3bd';
        if(hit.blocked){
            const cracked=!hit.block;
            this.mark(scene,'ward',-1,cracked);
            if(cracked){
                Director.tone(1100,380,.16,.081,.01,'triangle');
                this.mark(scene,'splash',-1);
            }else Director.tone(665,557,.12,.063);
            if(!hit.damage){
                G.playSpriteAnim('enemy','block');
                scene.animations.push(wrap.animate([
                    {translate:'0 0'},{offset:.22,translate:'8px 0'},{translate:'0 0'}
                ],{duration:181,easing:'ease-out'}));
            }
        }
        this.flash(scene,wrap,hit.damage?color:'#93deff',last?316:148,hit.damage?1.09:1.28);
        if(scene.sequence.length>1 && !window.Soundscape?.installed){
            const note=247*Math.pow(2,i*4/12);
            Director.tone(note,note*1.45,last?.24:.12,.054,.03,'triangle');
        }
        if(last&&scene.foe.hp>0){
            const condition=this.conditions[card.sp];
            if(condition)this.mark(scene,condition);
        }
    },
    land(inst,card,plan,impact){
        this.clear();
        // Ignore zero-damage calls a multi-strike card can make after a KO.
        const blows=impact.strikes.filter(h=>h.damage>0||h.blocked>0);
        if(Director.reduced()||!plan.recovery){
            if(blows.length)Director.impact(impact.damage,impact.blocked,card);
            return;
        }
        const scene=this.scene={
            foe:S.enemy,turn:S.turn,card,plan,box:document.getElementById('enemy-box'),
            wrap:document.getElementById('enemy-sprite-wrap'),bar:document.getElementById('hp-bar'),
            stats:document.getElementById('en-stats'),damage:0,absorbed:0,
            effects:[],timers:[],animations:[],sequence:[]
        };
        const end=plan.spacing*(plan.beats-1);
        let bonus=0;
        scene.sequence=blows.map((hit,i)=>({...hit,at:hit.bonus?end+(++bonus)*90:i*plan.spacing}));
        if(blows.length){
            scene.total=scene.box.querySelector('.combat-readouts > :last-child:is(.ft-impact,.ft-block)');
            scene.bar.classList.add('impact-steps');
        }
        if(impact.missed)this.evade(scene);
        if(card.sp==='vibe_scan'){
            this.mark(scene,'prism');
            this.flash(scene,scene.wrap,this.colors.prism,495,1.35);
            Director.tone(630,1130,.31,.05);
        }else if(!plan.attack){
            const actor=document.getElementById(plan.caster?'battle-'+plan.caster.id:'hero-sprite-wrap');
            if(actor)this.flash(scene,actor,this.colors[plan.spell],345);
        }
        scene.sequence.forEach((hit,i)=>{
            if(hit.at===0)return;
            scene.timers.push(setTimeout(()=>{
                if(this.scene!==scene)return;
                if(S.screen!=='fight'||S.enemy!==scene.foe||S.turn!==scene.turn||S._finished||
                    !S._cardPlayLocks?.[inst.id]||Director.reduced())return this.clear();
                this.contact(scene,hit,i);
            },hit.at));
        });
        // Register later beats before painting frame one. The cost of the
        // first dynamic layout must not push the second projectile off beat.
        if(scene.sequence[0]?.at===0)this.contact(scene,scene.sequence[0],0);
        scene.timers.push(setTimeout(()=>{if(this.scene===scene)this.clear()},plan.recovery+168));
    }
};
