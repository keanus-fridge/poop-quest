// An optional encounter. Clearing the palace itself is the record of ownership.
// Neither trial runs nor unclaimed corridor rewards can start a second fishbowl.
const Palace={
    lord:{
        name:'Goldie the Unflushable',painted:true,em:'',hp:124,atkBonus:0,
        sprite:'assets/sprites/goldie-rest.webp',sheet:'assets/sprites/goldie.webp',sheetFrames:6,
        intro:'Crown Fusion turns one attack into a heal. Save it for the Great Flush.',
        phases:[
            {type:'multi',val:3,hits:2,lbl:'School of Hard Knocks',projectile:'scaleMail',cls:'int-atk'},
            {type:'undertowHit',val:14,strip:4,lbl:'The Great Flush',projectile:'royalDrain',cls:'int-atk'},
            {type:'atk',val:7,lbl:'Plunger Tax',projectile:'koibaton',cls:'int-atk'}
        ]
    },
    gift:'Start every later fight with +1 Limit charge.',
    inside(foe=S.enemy){return foe?.name===this.lord.name},
    won(){return !S._spin&&S.mapCleared.includes('n14')},
    fish(){return '<i class="kp-fish" aria-hidden="true"></i>'},
    bowl(){return '<i class="kp-gift" aria-hidden="true"></i>'},
    gates(container){
        const annex=document.createElement('section');
        annex.className='kp-detours';
        annex.setAttribute('aria-label','Optional battles');
        const b=document.createElement('button'),earned=this.won();
        b.id='mnode-n14';
        b.type='button';
        b.disabled=earned;
        b.className='map-node '+(earned?'cleared':'available');
        b.setAttribute('aria-label',earned?'Royal Fishbowl equipped. '+this.gift:'Koi Palace. Optional boss. Challenge Goldie the Unflushable to win the Royal Fishbowl.');
        b.innerHTML=earned?`<span class="kp-kicker">Bowl equipped</span>${this.bowl()}<strong>Royal Fishbowl</strong><small>+1 starting Limit</small>`:
            `<span class="kp-kicker">Optional boss</span>${this.fish()}<span class="node-lbl">Koi Palace</span><small>Win a Royal Fishbowl</small>`;
        b.title=earned?this.gift:'Challenge Goldie the Unflushable. '+this.gift;
        b.onpointerenter=b.onfocus=()=>Director.preview('n14');
        b.onclick=()=>G.clickMapNode('n14','fight');
        annex.append(b);
        Baths.gate(annex);
        container.append(annex);
    },
    open(){
        const phase=this.lord.phases;
        const moves=phase.map((p,i)=>`<li><i data-shot="${p.projectile}" aria-hidden="true"></i>
            <span><small>Turn ${i+1}</small><b>${p.lbl}</b><em>${['Two hits · 3 × 2','14 dmg · Strips 4 Block','Single hit · 7 dmg'][i]}</em></span></li>`).join('');
        G.popShow('Koi Palace',`<section class="kp-decree">
            <div class="kp-portrait"><small>Optional boss</small>${this.fish()}
            <h3>Goldie the Unflushable</h3><q>You told the kids I went to a farm. I bought the farm.</q></div>
            <div class="kp-orders"><h3>Earn a Royal Pardon</h3>
            <p>Start turns 1 and 2 with <b>two Limit charges</b>. Play two cards, then use a <b>Limit</b> and a <b>Duel</b> in the same turn.</p>
            <p>Press <kbd>D</kbd> again for Crown Fusion. It replaces that turn’s attack with a heal of up to <b>4 HP</b>.</p>
            <ol>${moves}</ol>
            <section>${this.bowl()}<span><b>Win the Royal Fishbowl</b><br>${this.gift} Lasts this run.</span></section>
            <button type="button" class="pop-btn" data-enter-palace>Challenge Goldie</button></div></section>`,null,'Back to map');
        const panel=document.querySelector('.kp-decree');
        for(const icon of panel.querySelectorAll('[data-shot]'))Revue.glyph(icon,icon.dataset.shot);
        const go=panel.querySelector('[data-enter-palace]');
        go.onclick=()=>{
            if(!panel.closest(':popover-open')||S.screen!=='map'||!G.getAvailableNodes().includes('n14'))return;
            go.disabled=true;
            G.popOk();
            S._bookmark=null;
            S.mapCurrent='n14';
            G.startCorridor(false);
        };
        go.focus({preventScroll:true});
        [293.66,369.99,440,587.33].forEach((hz,i)=>Director.tone(hz,hz*.995,.61,.062,.105*i));
    },
    spawn(){
        S._corridorEnemy=this.lord;
        S.corrEnts=[{id:'e1',type:'enemy',x:110,em:'',name:this.lord.name,active:true},
            {id:'door',type:'door',x:163,em:'',name:'Exit',active:true}];
    },
    enter(){
        const f=document.getElementById('s-fight');
        const inside=this.inside();
        f.classList.toggle('koi-palace',inside);
        document.getElementById('kp-bowl')?.remove();
        document.getElementById('kp-next')?.remove();
        const bio=document.getElementById('battle-biome');
        if(inside){
            bio.textContent='Koi Palace';
            f.querySelector('.f-arena').insertAdjacentHTML('beforeend','<aside id="kp-next" aria-live="polite"></aside>');
        }else if(this.won()){
            const label='Royal Fishbowl · '+this.gift;
            bio.insertAdjacentHTML('beforebegin',
                `<span id="kp-bowl" tabindex="0" role="img" aria-label="${label}">${this.bowl()}<span>${label}</span></span>`);
        }
    },
    charge(){
        if(S._spin)return 0;
        if(this.inside()&&S.turn<=2){
            G.addLog('The court bows · +2 Limit charge','sys');
            return 2;
        }
        if(S.turn===1&&this.won()){
            G.addLog('Royal Fishbowl · +1 Limit charge','heal');
            const icon=document.getElementById('kp-bowl');
            if(icon&&!Director.reduced())icon.animate([{scale:1},{scale:1.45,filter:'brightness(1.6)'},{scale:1}],{duration:480});
            return 1;
        }
        return 0;
    },
    intent(enemy){
        if(enemy.pardoned)return {type:'pardon',val:4,lbl:'Royal Pardon · Heal up to 4 HP',projectile:'koigift',cls:'int-def'};
        return enemy.phases[enemy.phaseIdx%enemy.phases.length];
    },
    sync(){
        const el=document.getElementById('kp-next'),foe=S.enemy;
        if(!el||!this.inside(foe))return;
        el.hidden=!!(S._turnEnding||S._ultimateAnimating||foe.hp<=(foe.buffs.poison||0));
        if(el.hidden)return;
        const index=(foe.phaseIdx+1)%foe.phases.length;
        const next=foe.phases[index];
        const mode=foe.pardoned?'safe':next.type==='undertowHit'?'danger':'normal';
        if(el.dataset.step===index+mode)return;
        el.dataset.step=index+mode;
        el.dataset.mode=mode;
        el.innerHTML=`<i aria-hidden="true"></i><div><small>${foe.pardoned?'Pardoned · Next':'Next turn'}</small><b>${next.lbl}</b></div>`;
        Revue.glyph(el.firstElementChild,next.projectile);
    },
    cue(charged,ready){
        if(!this.inside()||S._spin)return '';
        if(S.enemy.pardoned)return 'Royal Pardon   ·   End turn for a heal instead of a hit';
        if(S.duel.used){
            if(!charged)return '';
            const row=BattleBook.rounds?.at(-1);
            if(row?.turn===S.turn&&row.moves?.some(m=>m.legend))return 'U  Choose a Limit this turn to unlock Crown Fusion';
            return '';
        }
        if(S.pounceUsedThisTurn&&ready)return 'D  Use a Duel now, then D again for Royal Pardon';
        if(charged&&ready)return 'U  Limit  +  D  Duel   ·   D again for Crown Fusion';
        if(S.turn===1)return 'Play two cards   ·   Save your Duel for turn 2 to stop the Great Flush';
        if(S.enemy.phaseIdx%3===1)return 'Great Flush   ·   Guard or combine a Limit and a Duel this turn';
        return '';
    },
    pardon(p,done){
        const foe=S.enemy,turn=S.turn;
        if(typeof TacticsHUD!=='undefined')TacticsHUD.banter('pardon');
        const ms=G.playSpriteAnim('enemy','attack',p.projectile)||950;
        setTimeout(()=>{
            if(S.enemy!==foe||S.turn!==turn||!S._turnEnding||S.screen!=='fight'||S._finished||!S.hero.hp||!foe.hp)return;
            foe.pardoned=false;
            const gain=Math.min(p.val,Math.max(0,S.hero.maxHp-S.hero.hp));
            S.hero.hp+=gain;
            G.addLog('Royal Pardon · '+(gain?'+'+gain+' HP':'Full HP')+'. The court withdraws its plunger.','heal');
            G.playSpriteAnim('hero','heal');
            G.spawnFloatingText('hero-box',gain?'+'+gain+' HP':'PARDONED','ft-heal');
            [440,554.37,659.26,880].forEach((hz,i)=>Director.tone(hz,hz,.61,.068,i*.11));
            G.updateFightUI();
            if(Director.reduced())done();
            else setTimeout(done,485);
        },ms);
    },
    prize(){
        return `<div class="bath-prize kp-prize">${this.bowl()}<strong>Royal Fishbowl</strong><span>${this.gift}</span></div>`;
    }
};

Object.assign(Revue.art,{
    scaleMail:['imperial-spells',0,1],
    koibaton:['imperial-spells',1,1],
    royalDrain:['imperial-spells',2,1],
    koigift:['imperial-spells',3,1]
});

Object.assign(Tide.spells,{
    scaleMail:{sheet:'imperial',row:0,x:.18,y:.56,arc:-.16,release:265,land:740,pitch:440},
    koibaton:{sheet:'imperial',row:1,x:.2,y:.5,arc:-.22,release:245,land:720,pitch:290},
    royalDrain:{sheet:'imperial',row:2,x:.18,y:.58,arc:.08,release:290,land:790,pitch:165},
    koigift:{sheet:'imperial',row:3,x:.2,y:.52,arc:-.18,release:250,land:760,pitch:587}
});
