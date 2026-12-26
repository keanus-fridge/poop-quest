// Grand Finale. One roster for the preview, live stage and illustrated log.
// Animation rows are permanent art addresses, independent of recruitment order.
const Finale={
    score:{
        hero:[0,'sky-cistern','drive','The warranty ends here.'],
        cat_basic:[1,'bg_astral_cistern','cut','Five claws. Nine lives. One very bad review.'],
        star_fox:[2,'sky-cistern','rain','Please remain seated during re-entry.'],
        moss_rabbit:[3,'sky-cistern','rise','From the last sheet, a forest.'],
        storm_owl:[4,'sea-of-porcelain','dive','The bidet has entered its storm season.'],
        paper_mouse:[5,'sky-cistern','orbit','Blessed are the squeaky clean.'],
        'cat_basic|moss_rabbit':[6,'bg_astral_cistern','cut','By moonlight, even the weeds have claws.'],
        'cat_basic|star_fox':[7,'three-ply-archive','orbit','Nine lives collapse into one supernova.'],
        'cat_basic|storm_owl':[8,'sea-of-porcelain','dive','There is a cat in the thunderhead.'],
        'moss_rabbit|star_fox':[9,'bg_astral_cistern','rise','The sun takes root in the dark.'],
        'moss_rabbit|storm_owl':[10,'sea-of-porcelain','rise','A category five arrangement of fresh herbs.'],
        'cat_basic|paper_mouse':[11,'bg_astral_cistern','drive','One small plunge for catkind.'],
        'moss_rabbit|paper_mouse':[12,'sky-cistern','rise','Spring arrives in packs of twelve.'],
        'paper_mouse|star_fox':[13,'three-ply-archive','orbit','A whole solar system on the delicate cycle.'],
        'paper_mouse|storm_owl':[14,'sea-of-porcelain','cut','The grout will remember this day.'],
        'star_fox|storm_owl':[15,'sky-cistern','rain','Two horizons. One plumbing emergency.'],
        iron_boar:[1,'bg_astral_cistern','drive','Manhole cover first. Questions never.'],
        plague_crow:[2,'sea-of-porcelain','rain','Doctor’s orders: double the venom.'],
        'cat_basic|iron_boar':[6,'bg_astral_cistern','drive','Alley steel and spiked knuckles.'],
        'iron_boar|moss_rabbit':[9,'bg_astral_cistern','rise','Bramble iron and riot steel.'],
        'iron_boar|paper_mouse':[11,'bg_astral_cistern','drive','Scrubbed hard enough to leave sparks.'],
        'iron_boar|star_fox':[7,'three-ply-archive','orbit','Cosmic haymaker incoming.'],
        'iron_boar|storm_owl':[8,'sea-of-porcelain','dive','Thunder-knuckle express!'],
        'iron_boar|plague_crow':[15,'sea-of-porcelain','cut','Gutter Syndicate collects in full.'],
        'cat_basic|plague_crow':[14,'bg_astral_cistern','cut','Venom-coated moonblades.'],
        'moss_rabbit|plague_crow':[10,'sky-cistern','rise','Wild thorns dipped in plague brew.'],
        'paper_mouse|plague_crow':[12,'sea-of-porcelain','orbit','Sanitized by toxic fire.'],
        'plague_crow|star_fox':[13,'three-ply-archive','rain','Blight raining from the cosmos.'],
        'plague_crow|storm_owl':[15,'sea-of-porcelain','dive','Acid lightning across the drain.']
    },
    options(){
        const ids=['hero',...S.companions.slice(0,2).map(c=>c.id)];
        if(G.getDuoUltimate())ids.push('duo');
        return ids.map(id=>this.plan(id));
    },
    plan(id){
        const hero=id==='hero',duo=id==='duo';
        const ally=duo?G.getDuoUltimate():S.companions.find(c=>c.id===id);
        if(!hero&&!ally)return;
        const ids=duo?S.companions.slice(0,2).map(c=>c.id):hero?[]:[id];
        const address=hero?'hero':[...ids].sort().join('|');
        const [index,world,path,quip]=this.score[address] || this.score.hero;
        const people=ids.map(key=>COMPANIONS[key].name).join(' & ')||'Hero';
        const key=duo?'R':hero?'P':S.companions[0].id===id?'Q':'W';
        const cost=duo||S.bristolStance!=='log'?4:3;
        const mode=hero?'slam':ally.ultimateMode;
        const {str=0,int=0,agi=0,buffs={}}=S.hero;
        const gold=hero&&S.charms?.includes('golden_plunger');
        const activeStyle = hero && !S._spin && typeof Progression !== 'undefined' ? Progression.read().limitStyle : 'paw_slam';
        const overkill = hero && activeStyle === 'veteran_overkill' && Progression.isUnlocked('limit', 'veteran_overkill');
        const flushstorm = hero && activeStyle === 'flushstorm' && Progression.isUnlocked('limit', 'flushstorm');
        const thronefall = hero && activeStyle === 'thronefall' && Progression.isUnlocked('limit', 'thronefall');
        const void_requiem = hero && activeStyle === 'void_requiem' && Progression.isUnlocked('limit', 'void_requiem');
        const solar_supernova = hero && activeStyle === 'solar_supernova' && Progression.isUnlocked('limit', 'solar_supernova');
        const might=buffs.strength||0;
        const heroTuple = solar_supernova
            ? [3, Math.max(0, 15 + str + might) + (gold ? 4 : 0), 0, 12, 2]
            : thronefall
                ? [1, Math.max(0, 38 + str * 2 + might) + (gold ? 8 : 0), 0, 10, 0]
                : void_requiem
                    ? [1, Math.max(0, 24 + int * 2 + might) + (gold ? 8 : 0), 5, 0, 0]
                    : flushstorm
                        ? [5, Math.max(0, 6 + Math.floor(str * 0.5) + might) + (gold ? 2 : 0), 0, 0, 2]
                        : [1, Math.max(0, (overkill ? 26 : 10) + str * 2 + might) + (gold ? 8 : 0), 0, overkill ? 6 : 0];
        const [shots,base,heal=0,block=0,weaken=0]={
            slam: heroTuple,
            claws:[5,5+Math.floor(str*.5)+might],
            meteor:[3,6+int+might],
            storm:[5,3+Math.floor(agi*.8)+Math.floor(int*.35),0,0,1],
            bloom:[0,0,10,8],purify:[0,0,12,10],
            brawler:[3,8+str+might,0,8,0],
            plague:[4,5+int+might,0,0,2],
            duo:[ally?.hits,ally?.power+Math.floor((str+int+agi)*.25),ally?.heal,ally?.block,ally?.weaken]
        }[mode];
        // The golden plunger cleanses before Gut Ache is checked. Only
        // Paw-Slam consumes Dizzy. The party can capitalize on either Weak.
        const bad=S.afflictions||[],e=S.enemy.buffs||{};
        const raw=Math.floor(Math.max(0,base)
            *(S.enemyWeaken>0||(!hero&&e.weak>0)?1.25:1)*(e.vuln>0?1.5:1)
            *(buffs.weak>0?.75:1)*(hero&&buffs.dizzy>0?.7:1)
            *((gold?bad.slice(0,-1):bad).includes('Gut Ache')?.8:1));
        const heroUltName = solar_supernova ? 'SOLAR PORCELAIN SUPERNOVA' : thronefall ? 'CATACLYSMIC THRONEFALL' : void_requiem ? 'VOID SIPHON REQUIEM' : flushstorm ? 'ABYSSAL FLUSHSTORM' : overkill ? 'VETERAN OVERKILL' : 'PAW-SLAM';
        const heroUltAccent = solar_supernova ? '#ffe066' : thronefall ? '#ff8e3c' : void_requiem ? '#c87cff' : flushstorm ? '#56e8ff' : overkill ? '#ff5e68' : '#ffcd75';
        return {id,hero,duo,ids,key,cost,people,mode,world,path,quip,spell:'finale'+index,
            name:hero?heroUltName:ally.ultimateName,accent:hero?heroUltAccent:ally.accent,
            gold,overkill,flushstorm,thronefall,void_requiem,solar_supernova,raw,shots,heal,block,weaken,support:!shots};
    },
    // All changes other than the strikes are applied once, even when an
    // early knockout cancels the rest of the sequence.
    finish(p,state){
        const {hero,afflictions=[]}=state,b=hero.buffs;
        const heal=Math.max(0,Math.min(p.heal,hero.maxHp-hero.hp));
        hero.hp+=heal;
        state.block+=p.block;
        const cured=[];
        if((p.gold||p.mode==='bloom')&&afflictions.length)cured.push(afflictions.pop());
        if(p.mode==='purify')cured.push(...afflictions.splice(0));
        const names={poison:'Poison',weak:'Weak',vuln:'Exposed',dizzy:'Dizzy',stomachAche:'Tummy Knot'};
        for(const key of p.mode==='purify'?Object.keys(names):p.hero?['dizzy']:[]){
            if(b[key]>0){cured.push(names[key]);b[key]=0}
        }
        const weak=state.enemyWeaken||0;
        if(p.weaken&&state.enemy.hp>0)state.enemyWeaken=Math.max(weak,p.weaken);
        if(p.overkill&&state.enemy.hp>0)state.enemy.buffs.vuln=(state.enemy.buffs.vuln||0)+1;
        if(p.flushstorm&&state.enemy.hp>0)state.enemy.buffs.poison=Math.min(12,(state.enemy.buffs.poison||0)+3);
        if(p.thronefall){
            if(state.enemy.hp>0){
                state.enemy.block=0;
                state.enemy.buffs.vuln=(state.enemy.buffs.vuln||0)+2;
            }
            state.stress=Math.max(0,(state.stress||0)-3);
        }
        if(p.void_requiem){
            state.energy=(state.energy||0)+1;
            if(typeof PartySurvival!=='undefined'&&state===S){
                PartySurvival.livingAllies(state).forEach(c=>{
                    const v=PartySurvival.vital(c.id,state);
                    if(v&&v.hp<v.maxHp)PartySurvival.setAllyHp(c.id,Math.min(v.maxHp,v.hp+5),state);
                });
            }
        }
        if(p.solar_supernova){
            state._blockAnchored=true;
            if(state.enemy.hp>0){
                state.enemy.block=0;
                state.enemy.buffs.vuln=(state.enemy.buffs.vuln||0)+2;
                state.enemy.buffs.poison=Math.min(12,(state.enemy.buffs.poison||0)+3);
            }
        }
        if(p.mode==='plague'&&state.enemy.hp>0)state.enemy.buffs.poison=Math.min(12,(state.enemy.buffs.poison||0)+4);
        if(p.shots>0&&state===S&&!state._spin&&typeof BreakGauge!=='undefined')BreakGauge.onOverdriveHit(state);
        return {heal,block:p.block,cured,weaken:(state.enemyWeaken||0)>weak?state.enemyWeaken:0};
    },
    predict(p){
        const state={...S,hero:{...S.hero,buffs:{...S.hero.buffs}},enemy:{...S.enemy,buffs:{...S.enemy.buffs}},
            afflictions:[...(S.afflictions||[])],_cardImpact:{hits:0,damage:0,blocked:0},
            _partyGearTriggered:{...S._partyGearTriggered},_weaponPerksTriggered:{...S._weaponPerksTriggered},
            pounceUsedThisTurn:true,pounceCharge:0};
        const ctx={S:state,preview:true,G:{spawnFloatingText:Folio.quiet,addLog:Folio.quiet,
            triggerPartyGear:(...args)=>G.triggerPartyGear(...args,ctx)}};
        const strikes=[];
        for(let i=0;i<p.shots&&state.enemy.hp>0;i++)strikes.push(Duel.strike(p,i,ctx));
        const extra=this.finish(p,state),e=state.enemy;
        if(strikes.length&&e.isBoss&&!e.phaseTwo&&e.hp>0&&e.hp<=e.maxHp*Regent.threshold()){
            e.phaseTwo=true;e.phaseIdx=0;
        }
        return {...Folio.report(state),strikes,extra};
    },
    gifts({heal,block,cured,weaken}){
        return [heal&&'+'+heal+' HP',block&&'+'+block+' Block',weaken&&'Weak ×'+weaken,
            cured.length&&(cured.length>1?'Cleansed '+cured.length:'Cleared '+cured[0])].filter(Boolean);
    },
    summary(hits,extra){
        const damage=hits.reduce((a,h)=>a+h.damage,0),guard=hits.reduce((a,h)=>a+h.blocked,0);
        return [hits.length>1&&hits.length+' hits',damage&&damage+' damage',
            guard&&guard+' blocked',...this.gifts(extra)].filter(Boolean).join('  ·  ')||'No damage';
    },
    ready(p){
        if(typeof PartySurvival!=='undefined'&&p?.ids?.some(id=>PartySurvival.isKo(id)))return false;
        return !S.pounceUsedThisTurn&&(S.pounceCharge||0)>=p.cost;
    },
    row(p){
        const a=this.predict(p),e=a.after.enemy;
        const ko=typeof PartySurvival!=='undefined'&&p?.ids?.some(id=>PartySurvival.isKo(id));
        const ready=this.ready(p),remaining=p.cost-(S.pounceCharge||0);
        const status=ko?'☠️ KO':S.pounceUsedThisTurn?'Spent':ready?'Cast':remaining+' more card'+(remaining===1?'':'s');
        const payout=this.gifts(a.extra);
        const numbers=[a.damage&&a.damage+' damage',a.shield&&a.shield+' blocked',...payout].filter(Boolean);
        const next=a.down?'Knockout':a.incoming?'Take '+a.incoming+' HP':a.guarded?'Fully guarded':'No direct hit';
        const focus=a.down?'Finishes on hit '+a.strikes.length:e.phaseTwo&&!S.enemy.phaseTwo?'Phase II':
            a.strikes.length>1?a.strikes.length+' hits':p.support?'Party support':p.gold?'Golden Plunger':'One hit';
        const beats=a.strikes.map(h=>(h.blocked?h.blocked+' Block + ':'')+h.damage+' HP').join('  /  ');
        const detail=[beats,a.extra.cured.length&&'Clears '+a.extra.cured.join(', '),p.hero&&S.hero.buffs.dizzy>0&&'Dizzy reduces power by 30%'].filter(Boolean).join(' · ');
        return `<button type="button" class="fn-row" data-limit="${p.key}" aria-keyshortcuts="${p.key}"
            aria-disabled="${!ready}" style="--ink:${p.accent}" title="${detail||p.quip}">
            <span class="fn-print" aria-hidden="true"><i></i></span>
            <span><small>${p.people}</small><strong>${p.name}</strong></span>
            <span><b>${numbers.join(' · ')||'No damage'}</b><small>${focus}${!a.down&&!p.support?'  ·  Foe '+e.hp+' HP':''}</small></span>
            <span class="fn-fate" data-safe="${a.down||!a.incoming}"><small>${a.down?'Result':'Next attack'}</small><b>${next}</b></span>
            <span class="fn-action"><kbd>${p.key}</kbd><small>${status}</small></span></button>`;
    },
    open(){
        if(!Playbook.ready())return false;
        Director.hideCard();
        const plans=this.options(),charge=S.pounceCharge||0;
        const sameTurn=BattleBook.foe===S.enemy&&BattleBook.rounds?.at(-1)?.turn===S.turn&&
            BattleBook.rounds.at(-1).moves?.some(m=>m.legend);
        const hint=Crown.pair()?'Crown Fusion ready. Back out and press D.':
            S.pounceUsedThisTurn?'Limit spent. Build charge again next turn.':
            sameTurn?'Cast a Limit this turn, then press D for Crown Fusion.':
            'One Limit per turn. '+(S.bristolStance==='log'?'Solo at 3 cards · Duo at 4':'Play 4 cards to charge.');
        G.popShow('Limit Breaks',`<section id="fn-menu">
            <div class="fn-strip"><span>${hint}</span><b>${S.enemy.name}  ·  ${S.enemy.hp} HP  /  ${S.enemy.block} Block</b></div>
            <div class="fn-list">${plans.map(p=>this.row(p)).join('')}</div>
            <div class="fn-strip"><span>${S.pounceUsedThisTurn?'Spent':charge+' / 4 charged'}</span>
            <span>Forecast for this instant · Enemy damage assumes you end the turn next.</span></div>
            </section>`,null,'Back to hand');
        const menu=document.getElementById('fn-menu'),pop=menu.closest('#game-popover');
        const foe=S.enemy,turn=S.turn;
        const pick=p=>{
            if(!this.ready(p)||foe!==S.enemy||S.turn!==turn||!pop.matches(':popover-open'))return;
            G.popOk();
            this.cast(p.id);
        };
        plans.forEach(p=>{
            const button=menu.querySelector('[data-limit="'+p.key+'"]');
            Revue.glyph(button.querySelector('i'),p.spell);
            button.onclick=()=>pick(p);
        });
        const controller=new AbortController(),{signal}=controller;
        pop.addEventListener('beforetoggle',e=>{if(e.newState==='closed')controller.abort()},{signal});
        document.addEventListener('keydown',e=>{
            if(!menu.isConnected||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
            const key=e.key.toUpperCase(),p=plans.find(x=>x.key===key);
            if(!p&&key!=='U')return;
            e.preventDefault();e.stopImmediatePropagation();
            if(p)pick(p);else G.popOk();
        },{signal,capture:true});
        return true;
    },
    cast(id){
        if(!Playbook.ready())return false;
        const p=this.plan(id);
        if(!p||!this.ready(p))return false;
        const meta={side:'party',name:p.name,caption:p.people+' · '+(p.duo?'Duo Limit':'Limit'),
            limit:true,actors:p.ids,ally:p.ids[0],world:p.world,spell:p.spell,support:p.support};
        const record=HitReview.begin(meta);
        S.pounceCharge=0;
        S.pounceUsedThisTurn=true;
        S._ultimateAnimating=true;
        Director.hideCard();
        G.updatePartyUltimateDock();
        for(const key of ['btn-end-turn','btn-pounce','btn-flush','limit-table'])document.getElementById(key).disabled=true;
        void this.play(p,meta,record);
        return true;
    },
    async play(p,meta,record){
        const root=document.getElementById('ultimate-cinematic'),live=document.getElementById('ultimate-live');
        const layout=document.querySelector('#s-fight .f-layout');
        const enemy=S.enemy,turn=S.turn,hits=[],motion=!Director.reduced();
        const active=()=>S.enemy===enemy&&S.screen==='fight'&&!S._finished&&turn===S.turn;
        const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
        layout.inert=true;
        live.textContent=meta.caption+'. '+p.name;
        const output=root.querySelector('#ultimate-result');
        try{
            root.style.setProperty('--ink',p.accent);
            root.style.setProperty('--painting',"url('"+new URL('assets/'+p.world+'.webp',document.baseURI).href+"')");
            root.querySelector('.fn-kicker').textContent=meta.caption;
            root.querySelector('.fn-title').textContent=p.name;
            root.querySelector('.fn-quip').textContent=p.quip;
            output.textContent='';
            root.classList.add('active');
            root.closest('#s-fight').classList.add('ultimate-active');
            root.setAttribute('aria-hidden','false');
            const scene=motion?this.raise(root,p):null;
            root.classList.toggle('fn-still',!scene);
            if(scene){
                OverdriveCinema?.mount(root,{
                    label:p.duo?'DUO LIMIT BREAK':'LIMIT BREAK',
                    sub:p.name.toUpperCase(),
                    color:p.accent,
                    color2:p.duo?'#ffe484':'#ffffff',
                    kind:p.duo?'duo':'limit'
                });
                SFX.play('ultimateCharge',.75);
                if(typeof QTERing!=='undefined'){
                    QTERing.prompt(root,()=>{
                        p.raw=Math.round((p.raw||0)*1.25);
                        S.energy=(S.energy||0)+1;
                        G.addLog?.('⚡ PERFECT OVERDRIVE BOOST! (+25% Ultimate DMG & +1⚡ Energy!)','heal');
                    },760);
                }
                await wait(p.duo?2550:2280);
            }else await wait(85);
            const contacts=Math.max(1,p.shots);
            for(let i=0;i<contacts;i++){
                if(!active()||enemy.hp<=0)return;
                if(scene)await this.launch(scene,p,i,contacts);
                if(!active())return;
                if(p.shots)hits.push(Duel.strike(p,i));
                const last=i===contacts-1||!enemy.hp;
                if(scene){
                    Revue.hit();
                    this.land(scene,p,hits.at(-1),last);
                    OverdriveCinema?.burst(root,p.accent,last,p.support?0.34:0.72,0.48);
                }
                if(last)break;
                output.textContent=this.summary(hits,{cured:[]});
            }
            const extra=this.finish(p,S);
            if(p.gold)G.pulseRunCharm('golden_plunger');
            if(extra.weaken)G.syncEnemyIntent();
            const result=this.summary(hits,extra);
            const message=result+(enemy.hp<=0?'  ·  Knockout':'');
            meta.extra=extra;
            meta.note=message;
            record(hits);
            output.textContent=message;
            live.textContent=p.name+'. '+message;
            G.addLog(p.name+' · '+message,p.support?'heal':'dmg');
            if(scene){
                if(extra.heal||extra.block)this.bless(scene,extra);
                OverdriveCinema?.burst(root,p.accent,true,0.52,0.48);
                SFX.play('ultimateImpact',p.support?.42:.82);
                if(typeof UXPolish!=='undefined')UXPolish.rumble('ultimate');
            }
            await wait(scene?1520:130);
        }finally{
            if(typeof QTERing!=='undefined')QTERing.clear();
            OverdriveCinema?.clear(root);
            Revue.clear(root);
            root.getAnimations({subtree:true}).forEach(a=>a.cancel());
            root.classList.remove('active','fn-still');
            root.closest('#s-fight').classList.remove('ultimate-active');
            root.setAttribute('aria-hidden','true');
            layout.inert=false;
            document.getElementById('limit-table').disabled=false;
            if(enemy===S.enemy){
                S._ultimateAnimating=false;
                if(active())G.updateFightUI();
            }
        }
        if(!active())return;
        if(!enemy.hp)G.enemyDefeated();
        else document.getElementById('btn-end-turn').focus({preventScroll:true});
    },
    // The target stays on the right, with a matching weapon for healing.
    // Two separate school spells meet in front of the casting pair.
    raise(root,p){
        const scene=Revue.stage(root,p.ids,'limit',p.support);
        if(!scene)return;
        const {stage}=scene;
        if(p.support)scene.img.style.scale='-1 1';
        Cinema.reveal(scene,p.hero?['hero']:p.ids);
        scene.actor.getAnimations().forEach(a=>a.effect.updateTiming({delay:940}));
        const actors=p.hero?[null]:p.ids;
        scene.casters=actors.map((id,i)=>{
            const actor=document.createElement('i');
            actor.className='fn-player'+(id?' companion-frame-'+id:'');
            if(!id){
                const gear = Tide.gear(S.weapon) || Journey.weapons()[0];
                const hSheet = typeof Progression !== 'undefined' ? Progression.heroSheet(gear) : gear.visualSheet;
                actor.style.backgroundImage = "url('" + hSheet + "')";
            }
            actor.style.left=(p.duo?15.5+i*14:22)+'%';
            actor.style.top=(p.duo?44+i*9:48)+'%';
            actor.style.width=p.duo?'min(23vw,34vh)':'min(29vw,40vh)';
            stage.append(actor);
            actor.animate([{opacity:0,translate:'-13vw 5vh'},{offset:.65,opacity:1,translate:'1vw -1vh'},{opacity:1,translate:'0 0'}],
                {duration:595,delay:925+125*i,fill:'backwards',easing:'ease-out'});
            actor.animate([{backgroundPosition:'0% 33.33333%'},{backgroundPosition:'100% 33.33333%'}],
                {duration:465,delay:925+90*i,easing:'steps(6,jump-none)'});
            this.pose(actor,1290+85*i,p.duo?725:590,p.support);
            const item=Revue.glyph(document.createElement('i'),id?Revue.schools[id]:Revue.weapon()[0]);
            item.className='rv-bolt fn-seed';
            stage.append(item);
            const y=p.duo?(i?13:-13):-4,span=p.duo?925:730,delay=p.duo?1130:1100;
            Revue.poses(item,span,delay,.88);
            item.animate([
                {opacity:0,translate:'-15vw 6vh',transform:'scale(.42)'},
                {opacity:1,offset:.35,translate:'-9vw '+y+'vh',transform:'scale(.95)'},
                {opacity:1,offset:.72,translate:'-2vw '+(y*.72)+'vh',transform:'scale(1.15)'},
                {opacity:0,translate:'0 0',transform:'scale(1.36)'}
            ],{duration:span,delay,fill:'both'}).onfinish=()=>item.remove();
            return actor;
        });
        root.querySelector('.fn-world').animate([{transform:'scale(1.14)'},{transform:'scale(1.01)'}],
            {duration:6700,easing:'ease-out',fill:'forwards'});
        root.querySelector('.fn-caption').animate([{opacity:0,translate:'0 4vh'},{opacity:1,translate:'0 0'}],
            {duration:590,easing:'ease-out',fill:'backwards'});
        const chord=p.support?[392,494,587,784]:p.duo?[294,440,587,740,880]:[262,392,523];
        chord.forEach((v,i)=>Director.tone(v,v*1.004,.86,.066,.44+i*.24));
        return scene;
    },
    pose(actor,delay,duration,support){
        actor.animate([0,1,2,3,4,5].map(i=>({backgroundPosition:i*20+'% '+(support?'100':'66.66667')+'%',easing:'steps(1,end)'})),
            {duration,delay});
        actor.animate([{translate:'0 0'},{offset:.24,translate:'-1.6vw 0'},
            {offset:.61,translate:support?'0 -4vh':'3.2vw -2vh'},{translate:'0 0'}],{duration,delay});
    },
    async launch(scene,p,i,count){
        const last=i===count-1,first=!i,sign=i%2?-1:1;
        const span=first?(p.support?1190:count===1?1160:920):last?785:count>5?405:490;
        const side=first||last?'min(31vw,49vh)':'min(23vw,35vh)';
        const {stage,casters}=scene;
        const bolt=Revue.glyph(document.createElement('i'),p.spell);
        bolt.className='fn-shot';
        bolt.style.width=side;
        bolt.style.marginLeft=bolt.style.marginTop='calc('+side+' / -2)';
        stage.append(bolt);
        // Vary elevation as each volley rises into its finishing strike.
        const lift=last?1:first?.91:i%2?.58:.76;
        const mid={
            drive:['-21vw -2vh',1],cut:['-17vw '+sign*11+'vh',sign*24],
            dive:['-13vw '+(-19*lift)+'vh',34*lift],orbit:['-22vw '+sign*12+'vh',-sign*30],
            rain:['-12vw '+(-21*lift)+'vh',44*lift],rise:['-18vw '+(11*lift)+'vh',-5]
        }[p.path];
        const rise=['rain','dive'].includes(p.path);
        const at=rise?'-37vw -14vh':'-36vw -3vh';
        const motion=[
            {opacity:0,translate:at,transform:'scale(.54)'},
            {offset:.16,opacity:1,translate:rise?'-29vw '+(-22*lift)+'vh':'-32vw 0',transform:'scale(.85)'},
            {offset:.53,opacity:1,translate:mid[0],transform:'rotate('+mid[1]+'deg)'},
            {offset:.95,opacity:1,translate:'-1vw 0',transform:'scale(1.09)'},
            {opacity:1,translate:'0 0',transform:'scale(1.1)'}
        ];
        for(const [j,actor] of casters.entries()){
            if(last||first||j===i%casters.length)this.pose(actor,0,span+90,p.support);
        }
        Director.tone(p.support?392:157+i*41,p.support?784:615+i*51,span/1050,.048,0,'triangle');
        Cinema.flourish(scene,p,i,count,bolt,motion,span);
        const travel=bolt.animate(motion,{duration:span,fill:'forwards'});
        // The sixth frame is reserved for impact. Run the actual strike at
        // the end of the travel animation, even on a slow rendering frame.
        bolt.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'80%'}],
            {duration:span,easing:'steps(5,jump-none)'});
        await travel.finished.catch(()=>{});
        bolt.style.backgroundPositionX='100%';
        travel.cancel();
        bolt.animate([{opacity:1,transform:'scale(1.1)'},{offset:.5,opacity:.93,transform:'scale(1.21)'},
            {opacity:0,transform:'scale(1.37)'}],{duration:last?590:320}).onfinish=()=>bolt.remove();
    },
    land(scene,p,hit,last){
        const {stage,count}=scene;
        Cinema.impact(scene,Cinema.colors[Number(p.spell.slice(6))],last,p.support?262:p.duo?147:196);
        if(hit){
            const txt=document.createElement('b');
            txt.className='fn-hit';
            txt.textContent=hit.damage?'−'+hit.damage:'Blocked';
            stage.append(txt);
            txt.animate([{opacity:0,translate:'-50% 4vh'},{offset:.2,opacity:1,translate:'-50% 0'},
                {offset:.65,opacity:1,translate:'-50% -1.6vh'},{opacity:0,translate:'-50% -4vh'}],
                {duration:last?930:401}).onfinish=()=>txt.remove();
        }
        if(last){
            const gleam=document.createElement('div');
            gleam.className='fn-gleam';
            stage.append(gleam);
            gleam.animate([{opacity:0},{opacity:.83,offset:.16},{opacity:0}],{duration:640}).onfinish=()=>gleam.remove();
            if(!S.enemy.hp)scene.actor.animate([{opacity:1},{opacity:0}],{delay:285,duration:505,fill:'forwards'});
        }
        const note=[330,392,494,587,660,784,988][count-1]||988;
        Director.tone(note,note*1.004,last?.75:.34,.058,.018);
    },
    bless(scene,extra){
        const award=document.createElement('b');
        award.className='fn-gift';
        award.textContent=this.gifts({...extra,weaken:0,cured:[]}).join(' · ');
        scene.stage.append(award);
        award.animate([{opacity:0,translate:'-50% 5vh'},{offset:.31,opacity:1,translate:'-50% 0'},
            {opacity:1,translate:'-50% -2vh'}],{duration:1080,fill:'both'});
        [523,660,784].forEach((v,i)=>Director.tone(v,v,.63,.043,i*.095));
    }
};
for(const [row] of Object.values(Finale.score)){
    Revue.art['finale'+row]=['finale-'+'abcd'[Math.floor(row/4)]+'-spells',row%4];
}
