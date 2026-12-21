// The Steam Court is a single optional detour. The prize only activates after
// leaving the court. Progress in a reflection belongs to the current enemy turn.
const Baths = {
    rivals: [
        {
            id:'admiral', name:'Admiral Quack', hp:56, em:'⚓', tint:'#8be6ff',
            quote:'A bath is just a sea with a plug.',
            rule:'Block, then Attack', goal:2, counter:10,
            prize:'Blue Anchor', perk:'First Attack each turn gives 3 Block.',
            retort:'Abandon tub!',
            phases:[
                {type:'multi',val:3,hits:3,lbl:'Bidet Broadside',cls:'int-atk'},
                {type:'multi',val:2,hits:2,lbl:'Double Dip',cls:'int-atk'}
            ]
        },
        {
            id:'mousse', name:'Madame Mousse', hp:62, em:'♛', tint:'#ffbedd',
            quote:'The bubbles cost extra. So does air.',
            rule:'Play 2 non-attacks', goal:2, counter:12,
            prize:'Pearl Crown', perk:'First non-attack each turn heals 2 HP.',
            retort:'My deposit!',
            phases:[
                {type:'atk',val:10,dizzy:1,lbl:'Spin Cycle',cls:'int-atk'},
                {type:'atk',val:5,lbl:'Hot Foam',cls:'int-atk'}
            ]
        },
        {
            id:'lint', name:'Count Lintula', hp:69, em:'♠', tint:'#dbb6ff',
            quote:'Ever wonder where the other sock goes?',
            rule:'Play 3 distinct cards', goal:3, counter:15,
            prize:'Velvet Fang', perk:'Third card each turn steals up to 4 HP.',
            retort:'That was my good sock!',
            phases:[
                {type:'atk',val:12,lbl:'Sock of Doom',cls:'int-atk'},
                {type:'weakHit',val:4,weak:1,lbl:'Laundry Curse',cls:'int-atk'}
            ]
        }
    ].map((e,i)=>({
        ...e, steam:true, atkBonus:0, sheetFrames:4, column:i*50+'%', shot:'bath-'+e.id,
        sprite:'assets/sprites/bath-'+e.id+'-rest.webp',sheet:'assets/sprites/bath-'+e.id+'.webp',
        intro:e.rule+' in one turn to reflect '+e.phases[0].lbl+'.'
    })),
    find(id){return this.rivals.find(e=>e.id===id)},
    icon(e){return `<i class="bath-icon" aria-hidden="true" style="--column:${e.column}"></i>`},
    actor(e){return `<i class="bath-actor" aria-hidden="true" style="--sheet:url('${new URL(e.sheet,document.baseURI).href}')"></i>`},
    earned(){return S.mapCleared.includes('n11') && this.find(S._bathId)},
    gate(container) {
        const prize=this.earned(), node=document.createElement('button');
        node.type='button';
        node.id='mnode-n11';
        node.disabled=!!prize;
        node.className='map-node '+(prize?'cleared':'available');
        node.setAttribute('aria-label',prize?prize.prize+' equipped. '+prize.perk:'The Steam Court. Optional battle. Choose one of three rivals to earn a keepsake.');
        node.innerHTML=prize?`<span class="bath-kicker">Keepsake equipped</span>${this.icon(prize)}<strong>${prize.prize}</strong><small>${prize.perk}</small>`:
            `<span class="bath-kicker">Optional duel</span><span class="bath-party">${this.rivals.map(r=>this.actor(r)).join('')}</span>
            <span class="node-lbl">Steam Court</span><small>Choose a rival</small>`;
        node.onpointerenter=node.onfocus=()=>Director.preview('n11');
        node.onclick=()=>G.clickMapNode('n11','fight');
        container.append(node);
    },
    open(){
        const cards=this.rivals.map((r,i)=>`
            <button type="button" class="court-rival" data-rival="${r.id}" style="--tint:${r.tint}">
                <span class="bath-key">${i+1}</span>
                ${this.actor(r)}<strong>${r.name}</strong>
                <em>“${r.quote}”</em>
                <span class="bath-order"><small>Reflect ${r.phases[0].lbl}</small>${r.rule}</span>
                <span class="bath-item">${this.icon(r)}<span><b>${r.prize}</b>${r.perk}</span></span>
            </button>`).join('');
        G.popShow('The Steam Court',`<section id="steam-board">
            <p>One duel per run. Reflect a rival’s spell. Win the fight to claim their keepsake.</p>
            <div class="bath-selection">${cards}</div>
            </section>`,null,'Back to map');
        for(const button of document.querySelectorAll('.court-rival')){
            button.onclick=()=>{
                const r=this.find(button.dataset.rival);
                if(!r||S.screen!=='map'||!G.getAvailableNodes().includes('n11')||!button.closest(':popover-open'))return;
                G.popOk();
                S._bathId=r.id;
                S.mapCurrent='n11';
                G.startCorridor(false);
            }
        }
        [392,494,587,784].forEach((n,i)=>Director.tone(n,n,.78,.062,i*.07));
    },
    spawn(){
        const e=this.find(S._bathId);
        S._corridorEnemy=e;
        S.corrEnts=[
            {id:'e1',type:'enemy',x:52,em:e.em,name:e.name,active:true},
            {id:'door',type:'door',x:107,em:'🚪',name:'Exit',active:true}
        ];
    },
    start(){
        const foe=S.enemy, r=this.rivals.find(e=>e.name===foe.name), prize=this.earned();
        const stage=document.getElementById('s-fight');
        stage.classList.toggle('steam-baths',!!r);
        document.getElementById('bath-plan')?.remove();
        document.getElementById('bath-medal')?.remove();
        if(r){
            foe.rival=r;
            document.getElementById('battle-biome').textContent='Steam Court';
            stage.querySelector('.f-arena').insertAdjacentHTML('beforeend',`<aside id="bath-plan" role="status" style="--tint:${r.tint}"></aside>`);
        } else if(prize){
            const name=prize.prize+' · '+prize.perk;
            document.getElementById('battle-biome').insertAdjacentHTML('beforebegin',
              `<span id="bath-medal" tabindex="0" role="img" aria-label="${name}">${this.icon(prize)}<span>${name}</span></span>`);
        }
    },
    turn(){
        const foe=S.enemy;
        foe.perkFired=false;
        if(!foe.rival)return;
        foe.pattern={count:0,seen:new Set()};
    },
    intent(foe){
        const r=foe.rival, step=foe.phaseIdx%2;
        if(!step && foe.pattern?.count===r.goal)return {type:'reflect',lbl:'Reflected · '+r.counter+' back',cls:'int-def'};
        return r.phases[step];
    },
    sync(){
        const foe=S.enemy, r=foe.rival;
        if(!r)return;
        const el=document.getElementById('bath-plan');
        if(!el)return;
        const count=foe.pattern?.count||0, breather=foe.phaseIdx%2;
        const ready=!breather && count===r.goal;
        // A missed counter is no longer actionable. Give the incoming shot
        // the centre of the arena and let the enemy cast panel show the outcome.
        el.hidden=foe.hp<=(foe.buffs.poison||0) || (S._turnEnding && !ready);
        const line=breather?'Next turn · '+r.phases[0].lbl:ready?'Reflect ready · '+r.counter+' damage':'Reflect   '+count+' / '+r.goal;
        const cue=S._turnEnding && ready?'Return to sender!' : breather?'Normal strike · guard or attack':ready?'End turn to send it back':r.id==='admiral'&&count?'Now play an Attack':r.rule;
        const hash=line+cue+!!S._turnEnding;
        if(el.dataset.state===hash)return;
        el.dataset.state=hash;
        el.classList.toggle('ready',ready);
        el.classList.toggle('breather',!!breather);
        el.innerHTML=`<small>${line}</small><strong>${cue}</strong>`;
    },
    matches(r,count,seen,card,cid){
        if(count>=r.goal)return false;
        if(r.id==='admiral')return card.type===(count?'attack':'block');
        if(r.id==='mousse')return card.type!=='attack';
        return !seen.has(cid);
    },
    fits(card,cid){
        const f=S.enemy, p=f.pattern;
        return !!(f.rival && p && !(f.phaseIdx%2) && !S._turnEnding && this.matches(f.rival,p.count,p.seen,card,cid));
    },
    // If the opening deal cannot answer the invitation, make the smallest
    // possible swap with the real deck. Slot one always belongs to the meal.
    prepare(){
        const r=S.enemy.rival;
        const pool=[...S.hand,...S.deck].map(inst=>{
            const card=cardDataForInstance(inst);
            return {inst,card,cost:G.handCost(inst,card)};
        });
        const search=(path,energy,swaps)=>{
            if(path.length===r.goal)return path;
            const names=new Set(path.map(item=>item.inst.cid));
            for(const item of pool){
                const extra=Number(!S.hand.includes(item.inst));
                if(extra>swaps||item.cost>energy||path.includes(item))continue;
                if(!this.matches(r,path.length,names,item.card,item.inst.cid))continue;
                const found=search([...path,item],energy-item.cost,swaps-extra);
                if(found)return found;
            }
        };
        for(let swaps=0;swaps<=r.goal;swaps++){
            const chosen=search([],S.energy,swaps);
            if(!chosen)continue;
            const keep=chosen.map(item=>item.inst), targets=[];
            for(let i=S.hand.length-1;i>0;i--)if(!keep.includes(S.hand[i]))targets.push(i);
            if(!swaps || swaps>targets.length)return;
            for(const inst of keep){
                const d=S.deck.indexOf(inst);
                if(d<0)continue;
                const h=targets.shift();
                [S.hand[h],S.deck[d]]=[S.deck[d],S.hand[h]];
            }
            G.addLog('Court etiquette · Your opening hand can reflect this spell.','sys');
            return;
        }
    },
    played(card,cid,ctx=Folio.live()){
        const foe=ctx.S.enemy, r=foe.rival;
        if(!r)return this.perk(card,ctx);
        if(foe.hp<=0||foe.phaseIdx%2)return;
        const p=foe.pattern;
        if(!this.matches(r,p.count,p.seen,card,cid))return;
        p.seen.add(cid);
        p.count++;
        if(ctx.preview)return;
        Director.tone(370+p.count*84,540+p.count*84,.19,.09);
        if(p.count===r.goal){
            [659,988].forEach((hz,i)=>Director.tone(hz,hz,.54,.08,.08*(i+1)));
            G.addLog(r.phases[0].lbl+' reversed! End turn to return '+r.counter+' damage.','blk');
        }
    },
    perk(card,ctx=Folio.live()){
        const {S,G}=ctx;
        const foe=S.enemy, r=this.earned();
        if(!r||foe.perkFired)return;
        let msg='';
        if(r.id==='admiral' && card.type==='attack'){
            S.block+=3;
            msg='+3 Block';
        }else if(r.id==='mousse' && card.type!=='attack'){
            const gain=Math.min(2,S.hero.maxHp-S.hero.hp);
            S.hero.hp+=gain;
            msg=gain?'+'+gain+' HP':'Full HP';
        }else if(r.id==='lint' && S.cardsPlayedThisTurn===3 && foe.hp>0){
            const dmg=Math.min(4,foe.hp), gain=Math.min(dmg,S.hero.maxHp-S.hero.hp);
            foe.hp-=dmg; S.totalDmg+=dmg; S.hero.hp+=gain;
            G.checkBossPhaseTransition();
            G.spawnFloatingText('enemy-box','DRAIN −'+dmg,'ft-poison');
            if(!ctx.preview&&!S._cardImpact?.hits)Director.impact(dmg,0);
            msg='Drain '+dmg+(gain?' · +'+gain+' HP':'');
        }else return;
        foe.perkFired=true;
        if(ctx.preview)return;
        G.addLog(r.prize+' · '+msg,'heal');
        G.spawnFloatingText('hero-box',msg,r.id==='admiral'?'ft-block':'ft-heal');
        const icon=document.getElementById('bath-medal');
        if(icon&&!Director.reduced())icon.animate([{scale:1},{scale:1.55,filter:'brightness(1.7)'},{scale:1}],{duration:480});
        Director.tone(540,880,.28,.05);
    }
};
document.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||!event.target.closest)return;
    const board=document.querySelector('#game-popover:popover-open #steam-board');
    if(!board)return;
    const choices=[...board.querySelectorAll('.court-rival')];
    const step=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
    if(!step&&!/^[123]$/.test(event.key))return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if(step)choices[(choices.indexOf(document.activeElement)+step+3)%3].focus();
    else if(!event.repeat)choices[Number(event.key)-1].click();
},true);


// The same clock drives the return flight, contact sound, HP and recovery.
// Regular casts still go through G.spawnProjectile so multi-hit and Block
// use the identical intent calculation as every other fight.
Object.assign(Baths,{
    launch(x,y,dx,dy,size){
        const foe=S.enemy, r=foe.rival, reduce=Director.reduced();
        const lead=reduce?0:292, time=reduce?110:808;
        const el=document.createElement('i');
        el.className='vfx-projectile bath-return '+r.shot;
        el.style.left=x+'px'; el.style.top=y+'px';
        el.setAttribute('aria-hidden','true');
        document.getElementById('s-fight').append(el);
        this.whistle(r);
        const point=(offset,t,h,scale,opacity=1)=>({
            offset,opacity,transform:`translate3d(${dx*t}px,${dy*t+h}px,0) scale(${scale},${Math.abs(scale)})`
        });
        const reach=Math.max(.56,1-size*.9/Math.abs(dx||1));
        el.animate(reduce?[{opacity:1},{opacity:0}]:[
            point(0,.1,0,.4,.1),point(.09,.18,-12,.93),point(.38,.74,-22,1.04),
            // Mirror on contact without interpolating the painted shot through zero width.
            point(.48,reach,0,1.12),point(.53,reach,0,1.02),point(.53,reach,0,-1.02),point(.58,reach,0,-1.47),
            point(.64,reach,0,-1.3),point(.9,.35,18,-1.52),point(1,.08,0,-1.17)
        ],{delay:lead,duration:time,fill:'both'});
        setTimeout(()=>{
            if(foe!==S.enemy||S.screen!=='fight'||S._finished)return;
            G.playSpriteAnim('hero','block');
            Director.parry();
            Director.tone(748,1496,.35,.1);
            const cue=document.querySelector('#bath-plan strong');
            if(cue)cue.textContent='Return to sender!';
        },lead+.48*time);
        setTimeout(()=>el.remove(),lead+time);
        return lead+time;
    },
    whistle(r){
        const base={admiral:330,mousse:990,lint:277}[r.id];
        const delay=Director.reduced()?0:.24;
        Director.tone(base*.7,base*1.35,.17,.1,delay,'triangle');
        Director.tone(base*1.35,base*.67,.32,.12,delay+.13);
    },
    resolve(advance){
        const foe=S.enemy, r=foe.rival;
        const time=G.playSpriteAnim('enemy','attack','return-'+r.shot);
        setTimeout(()=>{
            if(foe!==S.enemy||S.screen!=='fight'||S._finished)return;
            const loss=Math.min(foe.hp,r.counter);
            foe.hp-=loss; S.totalDmg+=loss;
            Director.impact(loss,0,{cost:2});
            G.spawnFloatingText('enemy-box','−'+loss+' REFLECT','ft-impact');
            G.addLog(r.name+' takes '+loss+' damage. “'+r.retort+'”','heal');
            G.updateFightUI();
            setTimeout(()=>{
                if(foe!==S.enemy||S.screen!=='fight'||S._finished)return;
                if(foe.hp<=0)G.enemyDefeated();
                else advance();
            },Director.reduced()?50:290);
        },time);
    }
});
