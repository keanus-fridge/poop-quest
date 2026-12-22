// The last throne. All machinery belongs to the current fight. The corridor
// checkpoint always returns to an unmounted king with both taps intact.
const Regent = {
    hp:144,
    bonus:5,
    jets:4,
    threshold(){return (S.difficulty==='panic'||(S.ascensionLevel||0)>=5)?.70:.55},
    returnDamage:12,
    attack(phase,foe=S.enemy) {
        if(!foe.jammed || !G.enemyStrike(phase))return phase;
        return {type:'jam',cls:'int-def',stopped:phase,rebound:!!foe.rebound,
            lbl:foe.rebound?'Royal Rebound · '+this.returnDamage+' back':'Flooded · No hit'};
    },
    fits(card){
        const e=S.enemy;
        return !!(e?.isBoss && e.phaseTwo && (e.jammed || !e.valve) &&
            !e.rebound && !S.playedGuard && card.type==='block');
    },
    hint(){
        const e=S.enemy;
        if(!e?.isBoss || !e.phaseTwo || e.hp<=(e.buffs?.poison||0)) return '';
        if(e.rebound)return G.nextEnemyMove()?.rebound?'End turn   /   Bounce the throne for '+this.returnDamage:'Rebound saved for the next strike';
        if(S.playedGuard&&!e.valve)return 'Cold   /   Bounce the throne for '+this.returnDamage;
        if(S.hand.some(c=>{const card=cardDataForInstance(c);return this.fits(card)&&G.handCost(c,card)<=S.energy}))
            return e.jammed?'Play a Block card to return '+this.returnDamage:'Cold + a Block card   /   Return '+this.returnDamage;
        if(!e.valve || e.jammed){
            const slot=S.companions.findIndex(a=>a.id==='moss_rabbit');
            const tag=slot>=0 && G.tagOption(S.companions[slot]);
            if(tag && !tag.full)return (e.jammed?'':'Cold + ')+['Z','X'][slot]+' for Bramble   /   Play Rootwall';
        }
        return '';
    },
    arm(ctx){
        const e=ctx?.S.enemy||S.enemy;
        if(!e?.isBoss || !e.jammed || !(ctx?.S||S).playedGuard || e.rebound || e.hp<=0)return;
        // Remain armed through Refill. Passive Block never qualifies.
        e.rebound=true;
        if(ctx?.preview)return;
        G.addLog('Royal Rebound ready. The next strike sends the throne flying back for '+this.returnDamage+'.','blk');
        G.spawnFloatingText('hero-box','REBOUND READY','ft-block');
        Director.tone(478,720,.26,.07);
        Director.tone(718,960,.34,.07,.07);
    },
    start(){
        const arena=document.querySelector('#s-fight .f-arena');
        document.getElementById('royal-taps')?.remove();
        this.reveal?.cancel();
        for(const node of document.querySelectorAll('.regent-fx')) node.remove();
        document.getElementById('s-fight').classList.remove('rig-hot','rig-cold','rig-loaded');
        if(!S.enemy.isBoss)return;
        const rig=document.createElement('section');
        rig.id='royal-taps';
        rig.hidden=true;
        rig.setAttribute('aria-label','Use one free valve per throne battle');
        rig.innerHTML=`<div>Choose one valve <span>· Free</span></div>
            <button type="button" data-valve="hot" aria-keyshortcuts="H"><i></i><span><b>Hot <kbd>H</kbd></b><small>+${this.bonus} per hit × ${this.jets}</small></span></button>
            <button type="button" data-valve="cold" aria-keyshortcuts="C"><i></i><span><b>Cold <kbd>C</kbd></b><small>Cancel next strike</small></span></button>`;
        const foe=S.enemy;
        rig.onclick=e=>{
            const btn=e.target.closest('button');
            if(btn&&S.enemy===foe)this.choose(btn.dataset.valve);
        };
        arena.append(rig);
        arena.style.setProperty('--break-at',100*this.threshold()+'%');
        // Load both sheets during the opening attack instead of on first use.
        this.preload||=['regent','royal-pipes'].map(name=>{
            const sprite=new Image();
            sprite.src='assets/sprites/'+name+'.webp';
            return sprite;
        });
    },
    mount(){
        const enemy=S.enemy;
        enemy.revealDue=true;
        const sprite=document.getElementById('enemy-fight-sprite');
        sprite.classList.replace('enemy-mega-king','enemy-mega-fury');
        sprite.style.setProperty('--enemy-sheet-image',`url('${new URL('assets/sprites/regent.webp',document.baseURI).href}')`);
        document.getElementById('s-fight').classList.add('boss-enraged');
        document.getElementById('en-name').textContent='Mega Cat · Mk II';
        document.getElementById('fight-intro').classList.remove('active');
        G.addLog('Feline Fury! “Bring me the downstairs toilet.” Open one valve for free.','sys');
        // A limit or summon may be covering the stage. Reveal after its cleanup.
        this.sync();
    },
    sync(){
        const e=S.enemy;
        if(!e?.isBoss)return;
        const rig=document.getElementById('royal-taps');
        if(!rig)return;
        const stage=document.getElementById('s-fight');
        const live=S.screen==='fight' && !S._finished && S.hero.hp>0 && e.hp>0;
        const active=live && e.phaseTwo;
        const available=active && !S._turnEnding && !S._ultimateAnimating;
        rig.hidden=!available || !!e.valve;
        if(!rig.hidden){
            const cold=rig.querySelector('[data-valve=cold] small');
            const desc=S.playedGuard?'Bounce for '+this.returnDamage:'Cancel next strike';
            if(cold.textContent!==desc)cold.textContent=desc;
        }
        stage.classList.toggle('rig-hot',!!(active && e.heat));
        stage.classList.toggle('rig-cold',!!(active && e.jammed));
        stage.classList.toggle('rig-loaded',!!(active && !e.jammed && BOSS_ENRAGED_PHASES[e.phaseIdx%BOSS_ENRAGED_PHASES.length].projectile==='thronefall'));
        const biome=document.getElementById('battle-biome');
        let status=!active?'Fury at '+Math.floor(e.maxHp*this.threshold())+' HP'
            : e.rebound?'Rebound armed'
            : e.jammed?'Cold · Strike sealed'
            : e.heat?'Hot · +'+this.bonus+' × '+e.heat+' left'
            : e.valve?'Feline Fury':'Fury · H or C';
        if(!live) status='Royal Throne';
        if(biome.textContent!==status)biome.textContent=status;
        if(active && e.revealDue && !S._ultimateAnimating){
            e.revealDue=false;
            [98,147,196,294].forEach((hz,i)=>Director.tone(hz,hz*1.03,.47,.105,.065*i,'triangle'));
            SFX.setIntensity?.(1);
            if(typeof CombatAnim!=='undefined')CombatAnim.phaseShift('FELINE FURY!','PHASE II · ROYAL THRONE AWAKENS');
            this.surge('enemy','steam',.94);
            const el=document.getElementById('enemy-fight-sprite');
            if(!Director.reduced()){
                this.reveal=el.animate([
                    {translate:'0 -13%',filter:'brightness(2.4)'},
                    {offset:.32,translate:'0 0',filter:'brightness(1.05)'},
                    {offset:.55,translate:'0 -4%'},
                    {translate:'0 0'}
                ],{duration:500,easing:'ease-in'});
            }
        }
    },
    unlocked(){
        return !!(S.screen==='fight' && S.enemy?.isBoss && S.enemy.phaseTwo && S.enemy.hp>0 &&
            !S.enemy.valve && !S._turnEnding && !S._ultimateAnimating && !S._finished && S.hero.hp>0 &&
            !document.querySelector('#game-popover:popover-open,#victory-overlay.active'));
    },
    canPull(){return this.unlocked() && !Director.busy()},
    choose(which){
        if(!this.unlocked() || !['hot','cold'].includes(which))return false;
        return Director.queue('valve',which) || this.pull(which);
    },
    pull(which){
        if(!this.canPull() || !['hot','cold'].includes(which))return false;
        const e=S.enemy, hot=which==='hot';
        e.valve=which;
        e.heat=hot?this.jets:0;
        e.jammed=!hot;
        Director.hideCard();
        this.surge('enemy',hot?'steam':'splash');
        Director.tone(hot?185:800,hot?710:216,.42,.12);
        Director.tone(hot?362:1080,hot?884:159,.45,.07,.07,'triangle');
        const msg=hot?'Hot water · +'+this.bonus+' on your next '+this.jets+' hits':'Cold water · The next strike is sealed';
        G.addLog(msg,hot?'dmg':'blk');
        G.spawnFloatingText('enemy-box',hot?'OVERHEAT':'FLOODED',hot?'ft-damage':'ft-block');
        this.arm();
        G.updateFightUI();
        return true;
    },
    // Added once per actual strike after scaling and before armor. Drain and
    // Poison ticks are independent. Multi-hit summons can consume several jets.
    empower(raw,ctx) {
        const e=ctx?.S.enemy||S.enemy;
        if(!e.isBoss||!e.heat||e.hp<=0||raw<=0)return raw;
        e.heat--;
        if(ctx?.preview)return raw+this.bonus;
        this.surge('enemy','steam',.58);
        Director.tone(261+(this.jets-e.heat)*80,850,.18,.07);
        if(S._cardImpact)S._cardImpact.jets=(S._cardImpact.jets||0)+1;
        else G.addLog('Hot water +'+this.bonus+' · '+e.heat+(e.heat===1?' hit left':' hits left'),'dmg');
        return raw+this.bonus;
    },
    // Every timer that alters combat checks the active opponent.
    later(ms,fn){
        const e=S.enemy;
        setTimeout(()=>{if(e===S.enemy && S.screen==='fight' && !S._finished && e.hp>0)fn()},ms);
    },
    bounce(advance){
        const e=S.enemy;
        const contact=G.playSpriteAnim('enemy','attack','thronefall',1);
        const landing=contact+(Director.reduced()?72:410);
        this.later(contact,()=>{
            G.playSpriteAnim('hero','block');
            G.playRiposteArt('riposte-guard-art');
            Director.parry();
            G.spawnFloatingText('hero-box','REVERSED','ft-block');
            const strip=document.querySelector('#hand-area .dc-cast-strip');
            if(strip){
                strip.classList.add('returned');
                strip.querySelector('strong').textContent='Royal Rebound';
                strip.querySelector('span').textContent='No hit   ·   Return '+this.returnDamage+' damage';
            }
        });
        this.later(landing,()=>{
            e.jammed=false;
            e.rebound=false;
            const loss=Math.min(this.returnDamage,e.hp);
            e.hp-=loss;
            S.totalDmg=(S.totalDmg||0)+loss;
            this.surge('enemy','splash',1.18);
            Director.tone(146,32,.32,.13,0,'triangle');
            G.playSpriteAnim('enemy','hit');
            G.spawnFloatingText('enemy-box','−'+loss+' · REBOUND','ft-impact');
            G.addLog('Royal Rebound sent the throne back for '+loss+' damage. “That seat was heated!”','dmg');
            G.refreshVitals();
            if(!e.hp){
                if(S.screen==='fight' && e===S.enemy && !S._finished)G.enemyDefeated();
            }else this.later(Director.reduced()?54:360,advance);
        });
    },
    jam(phase,advance) {
        if(phase.rebound)return this.bounce(advance);
        const ms=Director.reduced()?120:680;
        const panel=document.querySelector('.dc-cast-strip');
        if(panel)panel.classList.add('flooded');
        G.playSpriteAnim('enemy','telegraph');
        this.later(Math.round(ms*.45),()=>{
            S.enemy.jammed=false;
            document.getElementById('s-fight').classList.remove('rig-cold');
            this.surge('enemy','splash',1.22);
            Director.tone(436,86,.52,.13);
            G.playSpriteAnim('enemy','hit');
            G.addLog('Cold water cancelled '+phase.stopped.lbl.split(' — ')[0]+'. No damage or status.','blk');
            G.spawnFloatingText('enemy-box','PRESSURE LOST','ft-block');
        });
        this.later(ms,advance);
    },
    pump(phase,advance) {
        G.playSpriteAnim('enemy','telegraph');
        S.enemy.block+=phase.val;
        G.refreshVitals();
        G.addLog('Tank refilled · +'+phase.val+' Block. Thronefall is next.','blk');
        G.spawnFloatingText('enemy-box','+'+phase.val+' BLOCK','ft-block');
        Director.tone(90,270,.51,.1,0,'triangle');
        this.later(Director.reduced()?120:700,advance);
    },
    layer(which,box) {
        const node=document.createElement('i');
        node.className='regent-fx regent-'+which;
        node.setAttribute('aria-hidden','true');
        Object.assign(node.style,{width:box.width+'px',height:box.width+'px',left:box.left+'px',top:box.top+'px'});
        document.getElementById('s-fight').append(node);
        return node;
    },
    surge(actor,which,ratio=1){
        const r=document.getElementById(actor+'-fight-sprite').getBoundingClientRect();
        const width=Math.round(Math.min(r.height*1.28,innerHeight*.34)*ratio);
        const box={width,left:r.left+(r.width-width)/2,top:r.bottom-width};
        const fx=this.layer(which,box);
        if(Director.reduced()){
            fx.style.backgroundPositionX='66.6667%';
            setTimeout(()=>fx.remove(),130);
            return;
        }
        fx.animate([{opacity:.78},{opacity:1,offset:.49},{opacity:0}],{duration:520,fill:'both'});
        setTimeout(()=>fx.remove(),535);
    },
    volley(type,hits) {
        const drop=type==='thronefall';
        if(Director.reduced()){
            if(drop)this.surge('hero','splash',.76);
            Director.tone(144,70,.15,.07);
            return 106;
        }
        const boss=document.getElementById('enemy-fight-sprite');
        const r=boss.getBoundingClientRect(),to=document.getElementById('hero-fight-sprite').getBoundingClientRect();
        const dx=to.left+to.width*.5-r.left-r.width*.5;
        const dy=to.top+to.height*.57-r.top-r.height*.55;
        if(drop){
            // The final pose and first splash share the HP contact frame.
            const span=840;
            const spring=S.enemy.rebound;
            boss.animate([{translate:'0 0'},{offset:.2,translate:'0 0'},
                {offset:.53,translate:dx*.72+'px '+(-Math.min(r.height*.22,Math.max(0,r.top-46)))+'px'},
                {offset:.67,translate:dx*.85+'px 0'},
                {offset:.72,translate:dx*(spring ? .78 : .85)+'px '+(spring?-r.height*.1:0)+'px'},
                {offset:.84,translate:dx*.45+'px '+(-r.height*(spring ? .28 : .11))+'px',rotate:spring?'14deg':'0deg'},
                {translate:'0 0'}],{duration:1250,easing:'linear'});
            Director.tone(145,540,.61,.09);
            this.later(span,()=>{
                if(spring){
                    Director.tone(256,941,.26,.11);
                    this.surge('hero','splash',.78);
                    return;
                }
                this.surge('hero','splash',1.23);
                Director.tone(109,26,.36,.19,0,'triangle');
                if(!Director.reduced())document.querySelector('.f-arena').animate([{translate:'0 4px'},{translate:'0 -3px'},{translate:'0 0'}],{duration:160});
            });
            return span;
        }
        const width=Math.max(68,Math.min(innerWidth*.083,r.height*.84));
        const count=Math.max(1,Math.min(hits,3)),end=755+(count-1)*60;
        for(let i=0;i<count;i++){
            const beat=i*Counterplay.interval;
            const start=292+i*84+beat*.48;
            const y=(i-(count-1)/2)*.25*width;
            const fx=this.layer('rocket',{width,left:r.left+(r.width-width)/2,top:r.top+r.height*.54-width/2});
            fx.animate([
                {translate:'0 0',opacity:0,scale:.32},
                {offset:.12,translate:dx*.14+'px '+y+'px',opacity:1,scale:.84},
                {offset:.54,translate:dx*.49+'px '+(dy*.5+y*2.35-16)+'px',scale:1.04},
                {translate:dx+'px '+(dy+y*.5)+'px',opacity:.98,scale:1.18}
            ],{delay:start,duration:end+beat-start,fill:'both'});
            Director.tone(268+i*92,73,.34,.078,start/1000,'triangle');
            setTimeout(()=>fx.remove(),end+beat);
        }
        this.later(end,()=>{
            Director.tone(110,25,.31,.15,0,'triangle');
            Director.sparks(to.left+to.width/2,to.top+to.height*.5,true,'#ffb255');
        });
        return end;
    }
};