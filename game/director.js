// Cinematic direction stays separate from the run, deck and checkpoint data.
const Director = {
    reduced() {
        return document.documentElement.classList.contains('user-reduced-motion');
    },
    tone(from, to, length, volume=.09, delay=0, type='sine') {
        const c = SFX.ctx;
        if (!c || !SFX.masterGain || !SFX.masterVol) return;
        const t = c.currentTime + delay, osc = c.createOscillator(), envelope = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(from,t);
        osc.frequency.exponentialRampToValueAtTime(to,t+length);
        envelope.gain.setValueAtTime(.0001,t);
        envelope.gain.exponentialRampToValueAtTime(volume,t+.012);
        envelope.gain.exponentialRampToValueAtTime(.0001,t+length);
        osc.connect(envelope).connect(SFX.masterGain);
        osc.start(t);
        osc.stop(t+length+.02);
    },
    music(level) {
        const c = SFX.ctx, gain = SFX.bgmGain?.gain;
        if (gain && c) {
            gain.cancelScheduledValues(c.currentTime);
            gain.setTargetAtTime(level,c.currentTime,.065);
        }
    },
    screen(name) {
        Playbook.close();
        Counterplay.clear();
        CombatAnim.clear();
        Countercall.reset();
        this.hideCard();
        document.getElementById('dc-rescue')?.remove();
        this.music(name==='result' ? .28 : name==='title' ? .34 : .55);
        SFX.setIntensity?.(0);
        if (name==='title') SFX.setMusicMode('title');
        if (name==='house') SFX.setMusicMode('house');
        if (name==='map') { SFX.setMusicMode('map'); this.tone(330,495,.38,.07); }
        if (name==='corridor') SFX.setMusicMode(window.Soundscape ? Soundscape.resolveCorridorMode() : S._corridorRegion);
        if (name==='breach') { SFX.setMusicMode('boss'); SFX.setIntensity?.(1); }
        if (name==='fight') {
            this.queueList=[];
            document.getElementById('s-fight').classList.remove('dc-dark','dc-sealed');
            SFX.setMusicMode(window.Soundscape ? Soundscape.resolveFightMode() : 'fight');
        }
        if (name==='result') SFX.setMusicMode('victory');
        if (typeof Ambiance !== 'undefined') Ambiance.mount(name);
    },
    passage(done) {
        const stage = document.createElement('div'), reduce = this.reduced();
        stage.id='dc-passage';
        stage.innerHTML = '<div class="dc-room"><i></i><i></i><i></i></div><div class="dc-deep"><i></i></div><button type="button">Skip  ·  Space</button>';
        document.body.append(stage);
        let fired = false;
        const end = () => {
            if (fired) return;
            fired = true;
            clearTimeout(timer);
            document.removeEventListener('keydown',key,true);
            stage.remove();
            done();
        };
        const key = e => {
            if (!['Space','Escape','Enter'].includes(e.code)) return;
            e.preventDefault(); e.stopImmediatePropagation();
            if (!e.repeat) end();
        };
        document.addEventListener('keydown',key,true);
        stage.onclick = end;
        this.music(.035);
        this.tone(920,420,.29,.12);
        if (!reduce) {
            this.tone(560,890,.38,.16,.28);
            this.tone(192,35,1.42,.25,.5,'triangle');
            setTimeout(()=>{if(!fired) [220,330,415,660].forEach((hz,i)=>this.tone(hz,hz,1.18,.11,i*.047));},1150);
        }
        const timer = setTimeout(end,reduce?210:2180);
    },
    scout() {
        const stage = document.getElementById('s-corridor');
        const ent = S.corrEnts.find(e=>e.active && e.type==='enemy');
        this.lastWarning = ent && Math.abs(charX-ent.x) > 18 ? ent : null;
        this.mark = ent ? document.getElementById('cent-'+ent.id) : null;
        this.trail = document.getElementById('corr-viewport');
        this.flow = this.trail.querySelector('.vault-depth').offsetWidth ? document.getElementById('vault-flow') : null;
        this.aqueduct = !!this.flow && stage.classList.contains('biome-large-intestine');
        if(this.flow){
            this.flow.width=this.aqueduct?1170:1254;
            this.flow.height=this.aqueduct?658:706;
        }
        this.mapX = -1;
        if (!ent) return;
        stage.classList.add('dc-unseen');
        this.mark?.classList.add('dc-silhouette');
        this.tone(S._corridorIsBoss ? 88 : 165,51,.7,.14,0,'triangle');
        const tell = document.getElementById('corr-status');
        const line = tell.textContent, warned=ent.name;
        tell.textContent = S._corridorIsBoss ? 'The pipes are playing a fanfare.' : Legacy.line(S.mapCurrent) ? S._corridorEnemy.intro : S.mapCurrent==='n14' ? 'Lanterns sway over wet teal stone. A tiny helmet rises from the mist.' : S.mapCurrent==='n11' ? 'Three knocks on a porcelain door. Someone pulls the plug.' : S.mapCurrent==='n10' ? 'Even the dripping stops.' : ent.name===Dojo.pip.name?'Somebody in the pipes is tuning a tuba.':'Claws on tile. Something ahead has heard you.';
        if(ent.name===Dojo.pip.name){
            [196,246,294].forEach((hz,i)=>this.tone(hz*.9,hz,.21,.08,i*.13,'triangle'));
        }
        setTimeout(()=>{
            if (S.screen==='corridor' && !S._leavingRoom && S.corrEnts.includes(ent)) {
                if (ent.active && ent.name===warned) tell.textContent = line;
                stage.classList.remove('dc-unseen');
                if (!this.lastWarning) this.mark?.classList.remove('dc-silhouette');
            }
        }, this.reduced()?0:550);
    },
    track() {
        Stagecraft.walk(this.trail);
        if (this.lastWarning && Math.abs(this.lastWarning.x-charX)<19) {
            this.lastWarning=null;
            this.mark?.classList.remove('dc-silhouette');
            this.tone(205,80,.48,.11);
        }
        if (!this.trail || this.reduced()) return;
        if (this.flow) this.aqueduct ? Stagecraft.fountains(this.flow,false) : Stagecraft.waterfalls(this.flow);
        if (Math.abs(dispX-this.mapX)<.01) return;
        this.mapX = dispX;
        this.trail.style.setProperty('--drift', (5-dispX*.065)+'%');
        this.trail.style.setProperty('--near',((34-dispX)*.074)+'vw');
    }
};
window.addEventListener('DOMContentLoaded',()=>{
    const title = document.querySelector('#s-title');
    const embers = document.createElement('div');
    embers.className='dc-embers';
    embers.setAttribute('aria-hidden','true');
    for(let i=0;i<32;i++){
        const spark=document.createElement('i');
        spark.style.cssText=`left:${45+i*13%55}%;top:${26+i*7%74}%;animation-delay:-${(i*.72)%6}s;animation-duration:${3+i%5}s`;
        embers.append(spark);
    }
    title.prepend(embers);
    const home = document.getElementById('pq-homecoming');
    new MutationObserver(()=>{
        if (!home.open) return;
        Director.music(0);
        Director.tone(825,390,.4,.14);
        setTimeout(()=>{
            if(home.open) [523,659,784,1046].forEach((n,i)=>Director.tone(n,n,1.3,.105,.082*i));
        }, Director.reduced()?0:710);
    }).observe(home,{attributes:true,attributeFilter:['open']});
});


// A command reserves one instance. Rapid numbered inputs refer to the hand still on screen.
Object.assign(Director, {
    busy(){return !!Object.keys(S._cardPlayLocks || {}).length},
    queue(kind,id){
        if(!this.busy()) return false;
        this.queueList ||= [];
        if (S._cardPlayLocks[id] || this.queueList.some(q=>q.id===id || q.kind!=='card')) return true;
        if(this.queueList.length<3) {
            this.queueList.push({kind,id});
            if(kind==='card') document.querySelector(`[data-card-id="${id}"]`)?.classList.add('dc-buffer');
            this.cue('Queued   ·   '+this.queueList.map(q=>q.kind==='card'? CARDS[S.hand.find(c=>c.id===q.id).cid].name : q.kind).join(' → '));
        }
        return true;
    },
    drain(){
        if (!this.queueList?.length) return;
        if (S.screen!=='fight'||S._finished||S.hero.hp<=0||S.enemy.hp<=0||S._turnEnding){this.queueList=[];return;}
        const action=this.queueList.shift();
        const {kind,id}=action;
        if(kind==='playbook')return Playbook.play(action);
        if(kind==='end') return G.endTurn();
        if(kind==='valve') return Regent.pull(id);
        if(kind==='bell') return Tide.ring();
        if(kind==='duel') return Duel.open();
        if(kind==='limit') return G.pounce();
        if(kind==='tag') return G.tagIn(id);
        if(kind==='ally') return this.limit(id);
        const i=S.hand.findIndex(c=>c.id===id);
        if(i>=0) G.playHandSlot(i);
        if(!this.busy()) this.drain();
    },
    cue(text) {
        const node=document.getElementById('dc-cue');
        if(node.textContent!==text) node.textContent=text;
    },
    advise() {
        const fight=document.getElementById('s-fight');
        const hush=S.enemy.name==='The Hush', eclipse=hush&&S.enemy.phaseIdx%3===1;
        const sealed=hush&&S.enemy.interrupted, ready=!S.duel.used&&S.duel.echoes.length>=2;
        const dark=eclipse&&!sealed;
        const first=dark&&!fight.classList.contains('dc-dark');
        fight.classList.toggle('dc-dark',dark);
        fight.classList.toggle('dc-sealed',!!sealed);
        fight.classList.toggle('dc-foe',!!S._turnEnding);
        document.getElementById('dc-life').hidden=!S._lastPly;
        const end=document.getElementById('btn-end-turn');
        end.disabled=!!(S._turnEnding||S._ultimateAnimating||!S.enemy.hp);
        end.textContent=S._turnEnding?'Resolving…':'End turn   ↵';
        if(first) {this.music(0);this.tone(146,32,1.52,.23);this.tone(147,39,1.6,.15)}
        else if(!dark && !S._ultimateAnimating) this.music(.55);
        const intense = !!(S.enemy?.phaseTwo || S.enemy?.berserked || (S.enemy?.hp > 0 && S.enemy.hp / Math.max(1, S.enemy.maxHp) <= 0.35));
        SFX.setIntensity?.(intense ? 1 : 0);
        const hand=S.hand.some(c=>G.handCost(c,cardDataForInstance(c))<=S.energy);
        const play=hand?'Play a card  ·  1–9 / 0':ready?'Fuse or revive  ·  D':'End turn  ·  Enter';
        const tag=!S._tagUsedBy && S.companions?.some(c=>G.tagOption(c)?.full===false);
        const soloReq=S.bristolStance==='log'?3:4;
        const charged=!S.pounceUsedThisTurn && S.pounceCharge>=soloReq;
        const choices=['P',...S.companions.map((_,i)=>['Q','W'][i])];
        if(S.pounceCharge>=4 && S.companions.length===2) choices.push('R');
        const limitCue='U  Compare Limits   ·   '+choices.join(' / ')+(S.pounceCharge===3 && hand && S.companions.length===2?'   ·   One more card for Duo':'');
        const fusion=Crown.pair();
        end.classList.toggle('dc-next',!fusion&&!hand&&!ready&&!charged&&!tag&&!S._turnEnding&&!S._ultimateAnimating);
        const valveHint=S.enemy.isBoss && !S._turnEnding && !S._ultimateAnimating && Regent.hint();
        const lessonHint=Dojo.cue();
        const palaceHint=Palace.cue(charged,ready);
        if(S._ultimateAnimating) this.cue(S.duel.used&&dark?'Counter summon':'Limit break');
        else if(S._turnEnding) this.cue(sealed&&eclipse?'No attack   ·   Eclipse sealed':S.enemy.name+' acts');
        else if(fusion)this.cue('D  Crown Fusion   ·   '+fusion.spirit.name+'   ·   Free this turn');
        else if(S._spin) this.cue(Spin.cue());
        else if(palaceHint) this.cue(palaceHint);
        else if(sealed) this.cue('Eclipse sealed   /   '+(charged?limitCue:play));
        else if(dark && ready) this.cue('Final Eclipse   /   D to fuse and interrupt');
        else if(dark && !S.duel.used) this.cue('Play '+(2-S.duel.echoes.length)+' more   /   Fuse before ending your turn');
        else if(charged) this.cue(limitCue);
        else if(valveHint) this.cue(valveHint);
        else if(Countercall.available()) this.cue('Riposte +'+RIPOSTE_DAMAGE+'   /   V for an ally assist');
        else if(lessonHint) this.cue(lessonHint);
        else if(ready && Duel.trinity() && Duel.canReturn()) this.cue('Cinderwing ready   /   D to revive with a bonus');
        else if(ready) this.cue('Two echoes ready   /   D to fuse or revive');
        else if(!hand && tag) this.cue('Free Tag In   /   Z or X');
        else if(!hand && !document.getElementById('btn-pounce').disabled) this.cue('Paw-Slam ready   /   P');
        else this.cue(play);
    },
    poison(side){
        const el=document.getElementById(side+'-fight-sprite');
        this.tone(226,49,.46,.17,0,'triangle');
        this.tone(478,291,.32,.08,.105);
        if(!this.reduced())el.animate([{filter:'brightness(.9) sepia(1) hue-rotate(72deg) saturate(3)'},{filter:'none'}],{duration:540});
    },
    stance(name,desc){
        const meter=document.getElementById('bristol-gauge');
        this.tone(330,523,.38,.16);
        if (typeof CombatAnim !== 'undefined') CombatAnim.stanceShift(S.bristolStance, name, desc);
        clearTimeout(this.bristolTimer);
        meter.dataset.change=name.split('·').pop().trim()+'   /   '+desc;
        meter.classList.add('dc-shift');
        this.bristolTimer=setTimeout(()=>meter.classList.remove('dc-shift'),2200);
    },
    windup(inst,card,plan){
        document.getElementById('fight-intro').classList.remove('active');
        Dojo.stopActor();
        const el=document.getElementById('hero-fight-sprite');
        const foe=document.getElementById('enemy-fight-sprite');
        const {contact,recovery,caster,attack:isAttack,melee,heavy}=plan;
        this.cue(card.name+'   ·   '+(caster?caster.name:isAttack?Revue.weapon()[1]:card.type==='block'?'Guard':'Cast'));
        const wrap=el.parentElement;
        this.stepAnim?.cancel();
        this.frameAnim?.cancel();
        if(!window.Soundscape?.installed)this.tone(240,420,.14,.08);
        if(this.reduced()){SFX.combatStage?.(CombatAnim.style(inst,card,plan),inst,card,plan);return contact;}
        Revue.flight(inst,plan);
        if(card.school===0)Dojo.step(true);
        if(CombatAnim.stage(inst,card,plan))return contact;
        if(!caster){
            const row=isAttack?'66.66667%':'100%';
            const reach=melee ? Math.max(0,(foe.getBoundingClientRect().left-el.getBoundingClientRect().right)*.6) : isAttack ? 35 : 0;
            const at=contact/(contact+recovery);
            const stop=(contact+(heavy?68:34))/(contact+recovery);
            // Lock the legs for the contact pose. The last two poses carry the recovery.
            this.frameAnim=el.animate([0,1,2,3,4,4,5,5].map((frame,i)=>({
                offset:[0,at*.22,at*.46,at*.7,at,stop,stop+(1-stop)*.42,1][i],
                backgroundPosition:(frame*20)+'% '+row,easing:'steps(1,end)'
            })),{duration:contact+recovery});
            this.stepAnim=wrap.animate([
                {translate:'0px 0px'},
                {offset:at*.45,translate:(melee?'-19px':'-5px')+' 2px',easing:'cubic-bezier(.58,.04,.68,1)'},
                {offset:at*.8,translate:(reach*.78)+'px '+(card.em==='SLAM'?'-48px':melee?'-13px':'-3px')},
                {offset:at,translate:reach+'px 0px'},
                {offset:stop,translate:reach+'px 0px',easing:'cubic-bezier(.25,.68,.18,1)'},
                {translate:'0px 0px'}
            ],{duration:contact+recovery});
            if(melee)Director.tone(336,94,.22,.11,contact/1000-.18,'triangle');
        }
        return contact;
    },
    impact(amount,blocked,card) {
        const heavy=amount>=14 || card?.cost>=2;
        const sprite=document.getElementById('enemy-fight-sprite');
        const critical=amount>=16;
        if(amount<=0){if(blocked)SFX.play('block',.46);return;}
        SFX.play('hit',heavy?.7:.44);
        if(!window.Soundscape?.installed)this.tone(heavy?128:212,heavy?38:77,heavy?.33:.19,.19,0,'triangle');
        G.playSpriteAnim('enemy','hit');
        if(this.reduced()) return;
        const distance=heavy?34:14;
        this.recoil?.cancel();
        this.recoil=sprite.animate([
            {translate:'0 0',filter:'brightness(1.95)'},
            {offset:.14,translate:distance+'px '+(heavy?'-6px':'0'),filter:'brightness(1.35)'},
            {offset:.27,translate:distance+'px '+(heavy?'-6px':'0'),filter:'none'},
            {translate:'0 0',filter:'none'}
        ],{duration:heavy?436:246,easing:'ease-out'});
        if(critical) document.querySelector('.f-arena').animate([{translate:'3px 1px'},{translate:'-3px -2px'},{translate:'1px 1px'},{translate:'0 0'}],{duration:147});
        const r=sprite.getBoundingClientRect();
        this.sparks(r.left+r.width*.28,r.top+r.height*.54,heavy,card?.em==='TOX'?'#adff72':'#ffe99a');
    },
    sparks(x,y,big,color){
        if(this.reduced())return;
        const count=big?15:7;
        for(let i=0;i<count;i++){
            const angle=i*2.4, dx=Math.cos(angle)*(big?129:68),dy=Math.sin(angle)*(big?91:53);
            const e=document.createElement('i');
            e.className='dc-spark';
            e.style.cssText=`top:${y}px;left:${x}px;color:${color};rotate:${angle}rad;`;
            document.body.append(e);
            e.animate([{translate:'0 0',scale:'1 .85'},{translate:dx+'px '+dy+'px',opacity:0,scale:'.1 .5'}],{duration:218+32*(i%5),easing:'ease-out'}).onfinish=()=>e.remove();
        }
    },
    parry(){
        const el=document.getElementById('hero-fight-sprite'),r=el.getBoundingClientRect();
        this.sparks(r.right-12,r.top+r.height*.5,true,'#80ffe5');
        [784,1175,1568].forEach((f,i)=>this.tone(f,f,.54,.11,.025*i));
        if(typeof CombatAnim!=='undefined')CombatAnim.parry();
        if(typeof TacticsHUD!=='undefined')TacticsHUD.onParry();
        if(!this.reduced()) el.animate([{filter:'brightness(1.7) drop-shadow(0 0 15px #8affed)'},{filter:'none'}],{duration:330});
    }
});


// The same preview follows pointer hover, arrow navigation and restored focus.
Object.assign(Director, {
    routes: {
        n0:['First descent', 'Cat Ninja & guests', 'Win on turn 1 or parry to learn a move', 'Dinner decides who else shows up.'],
        n1:['Safe stop', 'Lost & Found', '+2 HP   ·   −2 Stress   ·   +25 ATP', 'Someone has been leaving tips in the cistern.'],
        n2:['Wild card', 'The Rift', 'Choose one of three rewards. Some deals make enemies stronger.', 'The warranty on this portal expired yesterday.'],
        n3:['Battle', 'The Drowned Belfry', 'Choose the Warden, Oracle or Leviathan', 'The bell tolls for whoever forgot to jiggle the handle.'],
        n4:['Shop', 'Gut Shop', 'Heal from 20 ATP   ·   Polish a card for 35   ·   Fuse two for 45', 'The clerk accepts exact change and no excuses.'],
        n5:['Safe stop', 'Rest Nook', 'Restore up to 8 HP or clear 5 Stress', 'Hot towels. No questions.'],
        n6:['Elite', 'Gurgleworks', 'Guardian with +24 HP and +2 ATK   ·   Earn an extra Seal and a Rift Boon', 'The pipes are under pressure. So is everyone else.'],
        n7:['Shop', 'Gut Shop', 'Heal from 20 ATP   ·   Polish a card for 35   ·   Fuse two for 45', 'Last stop before the royal inspection.'],
        n8:['Safe stop', 'The Cache', '+2 HP   ·   −2 Stress   ·   +25 ATP', 'The king keeps an emergency roll behind the loose tile.'],
        n9:['Final battle', 'Mega Cat', 'At Feline Fury, open one valve with H or C', 'His Majesty has been sitting there for six hundred years.'],
        n12:['One train per run','Midnight Local','Beat Inspector Rinse to go straight to the last Gut Shop.','Tickets, please. Yes, even for the little one.'],
        n13:['One train per run','Royal Express','Beat Duchess Downpour for a direct line to the Ninth Stall.','Eight arms. Eight faucets. Eight hundred miles of wet upholstery.'],
        n11:['Optional duel', 'The Steam Court', 'Choose one of three rivals. Win a keepsake for this run.', 'Hot water. Cold revenge. No refunds.'],
        n14:['Optional boss', 'Koi Palace', 'Challenge Goldie the Unflushable. Win the Royal Fishbowl (+1 starting Limit).', 'You told the kids I went to a farm. I bought the farm.'],
        n10:['Optional elite', 'The Hush', 'Interrupt Final Eclipse with a fusion. Win a second life for the throne.', 'The ninth stall is occupied. No one remembers building it.']
    },
    preview(id) {
        const node=document.getElementById('mnode-'+id);
        if (!node || node.disabled || !this.routes[id]) return;
        document.querySelector('#map-nodes .dc-destination')?.classList.remove('dc-destination');
        node.classList.add('dc-destination');
        for(const path of document.querySelectorAll('#map-svg .active-route')){
            path.classList.toggle('dc-bearing',path.dataset.to===id);
        }
        const brief=document.getElementById('map-route-brief');
        const [type,title,outcome,line]=id==='n3' && Dojo.pipRoute()
            ? ['Rival','Pip the Piper','Silence his solo or challenge the Oracle or Leviathan','Your Moonpaw woke the royal brass section.']
            : this.routes[id];
        brief.dataset.route=id;
        const words = [type,title,outcome].map((t,i)=>{
            const el=document.createElement(['small','strong','span'][i]);
            el.textContent=t;
            return el;
        });
        if (['n6','n8','n9','n10','n11','n12','n13','n14'].includes(id)) {
            const p2 = document.createElement('b');
            p2.className = 'th-map-p2';
            p2.textContent = id === 'n9' ? '⚡ 2-PHASE FINAL BOSS' : '⚡ 2-PHASE BOSS · 📦 CRATE';
            words.push(p2);
        }
        brief.replaceChildren(...words);
        document.getElementById('map-footer-hint').textContent=line;
    }
});


// The guardian uses twelve separate drawings. Its entrance never locks the hand.
Object.assign(Director, {
    rescue(hp) {
        const arena=document.querySelector('#s-fight .f-arena');
        const hero=document.getElementById('hero-fight-sprite');
        const box=arena.getBoundingClientRect(), r=hero.getBoundingClientRect();
        const scene=document.createElement('div');
        document.getElementById('dc-rescue')?.remove();
        scene.id='dc-rescue';
        scene.dataset.hp=hp;
        scene.setAttribute('role','status');
        scene.style.setProperty('--origin', (r.x+r.width*.5-box.left)+'px');
        scene.innerHTML='<i class="dc-ply" aria-hidden="true"></i><div><small>The Ninth Stall repays its debt</small><strong>Last Ply</strong><span>Revived with '+hp+' HP</span></div>';
        arena.append(scene);
        const guardian=scene.querySelector('i');
        const quiet=this.reduced(), lifetime=quiet?1200:1630;
        this.tone(261,523,.28,.13);
        [392,523,659,784,1046].forEach((note,i)=>this.tone(note,note,1.08,.12,.17+i*.055));
        if(!quiet){
            const seq=[0,1,2,3,4,5,6,7,8,7,6,9,10,9,11,11];
            guardian.animate(seq.map(n=>({
                backgroundPosition:(n%4*100/3)+'% '+(Math.floor(n/4)*50)+'%',easing:'steps(1,end)'
            })),{duration:1260,fill:'forwards'});
            guardian.animate([
                {translate:'calc(var(--origin) - 42vw) 14%',opacity:0},
                {offset:.15,translate:'-3vw 6%',opacity:1},
                {offset:.43,translate:'0 -3%'},
                {offset:.62,translate:'0 4%'},
                {offset:.8,translate:'0 -6%'},
                {translate:'0 0'}
            ],{duration:1170});
            hero.animate([{filter:'brightness(.5)'},{offset:.4,filter:'brightness(1.7) drop-shadow(0 0 16px #94ffd5)'},{filter:'none'}],{duration:800});
            scene.animate([{opacity:0},{offset:.09,opacity:1},{offset:.79,opacity:1},{opacity:0}],{duration:lifetime,fill:'forwards'});
            setTimeout(()=>{if(scene.isConnected)this.sparks(box.x+box.width*.42,box.y+box.height*.47,true,'#ffec9f')},460);
        }
        setTimeout(()=>scene.remove(),lifetime);
    }
});


Object.assign(Director, {
    limitDetails(ally) {
        if(ally.ultimateMode==='duo') {
            return [ally.hits+' hits',ally.heal&&'Heal up to '+ally.heal,ally.block&&'Gain '+ally.block+' Block',ally.weaken&&'Weaken enemy'].filter(Boolean).join(' · ');
        }
        return ({
            claws:'Five strikes powered by Strength',
            meteor:'Three comets powered by Intelligence',
            storm:'Five bolts and Weaken',
            bloom:'Heal up to 10 · Gain 8 Block · Remove an affliction',
            purify:'Heal up to 12 · Gain 10 Block · Cleanse the party'
        })[ally.ultimateMode]||ally.ultimateSub;
    },
    limit(key) {
        const button=document.querySelector('#party-ultimate-dock [data-shortcut="'+key+'"]');
        if(!button || S.screen!=='fight'||S._finished||S._turnEnding||S._ultimateAnimating) return false;
        if(this.queue('ally',key))return true;
        if(!button.disabled) button.click();
        else {
            const req=key==='R'||S.bristolStance!=='log'?4:3;
            const missing=Math.max(0,req-(S.pounceCharge||0));
            this.cue(S.pounceUsedThisTurn?'Limit spent   ·   Recharges next turn':missing+' more card'+(missing===1?'':'s')+' this turn for '+button.querySelector('strong').textContent);
            if(!this.reduced()) button.animate([{filter:'brightness(1.7)'},{filter:'none'}],{duration:270});
            clearTimeout(this.hintTimer);
            const foe=S.enemy;
            this.hintTimer=setTimeout(()=>{
                if(S.screen==='fight'&&S.enemy===foe&&!this.busy()&&!S._finished&&!S._ultimateAnimating&&S.hero.hp>0&&S.enemy.hp>0)this.advise();
            },1150);
        }
        return true;
    }
});


// Reuse the space vacated by discarded cards. The combat clock owns the lifetime
// of this panel. The next hand replaces it, without a delay or an input lock.
Object.assign(Director,{
    enemyCut(phase,strike,support) {
        const panel=document.getElementById('hand-area');
        const foe=S.enemy, r=foe.rival, reflect=phase.type==='reflect';
        const actor=ENEMIES.find(entry=>entry.name===foe.name);
        if(!panel||!actor||!foe.hp)return;
        const throne=foe.isBoss && foe.phaseTwo;
        const sheet=throne?'assets/sprites/regent.webp':foe.isBoss?'assets/sprites/dc-king.webp':actor.sheet;
        const cols=actor.sheetFrames||(foe.isBoss?4:6);
        const pose=actor.tidal&&actor.name==='Sump Leviathan'?'40% 66.66667%':phase.type==='silence'?'66.66667% 100%':throne?(phase.type==='jam'?'66.66667% 66.66667%':phase.projectile==='regal-rocket'?'100% 33.33333%':'33.33333% 100%'):reflect?'100% 100%':foe.isBoss?'66.66667% 33.33333%':cols===4?'66.66667% 66.66667%':'60% 66.66667%';
        const strip=document.createElement('div');
        strip.className='dc-cast-strip';
        strip.setAttribute('aria-hidden','true');
        strip.style.setProperty('--cast-sheet',`url('${new URL(sheet,document.baseURI).href}')`);
        strip.style.setProperty('--cast-cols',cols*100+'%');
        strip.style.setProperty('--cast-at',pose);
        const protectedHit=reflect || phase.type==='pardon' || phase.type==='silence' || phase.type==='jam' || strike?.damage===0;
        strip.style.setProperty('--cast-color',protectedHit?'#79f8d7':r?.tint||'#ffb274');
        const skill=phase.type==='pardon'?'Royal Pardon':phase.type==='silence'?'Out of puff':phase.rebound?'Thronefall':phase.type==='jam'?'Waterlogged':reflect ? r.phases[0].lbl : phase.lbl.split(' — ')[0];
        const line=support?support.line:phase.type==='pardon'?'Crown Fusion answered   ·   Heal up to '+phase.val+' HP':phase.type==='silence'?'Three notes silenced   ·   No damage':phase.rebound?'Cold + Block   ·   Rebound ready':phase.type==='jam'?phase.stopped.lbl.split(' — ')[0]+' cancelled':
            phase.type==='pump'?'+'+phase.val+' Block   ·   Thronefall next':
            reflect?'Return to sender   ·   '+r.counter+' damage':!strike?Tide.statusLine(phase):[
            strike.hits>1?strike.hits+' hits':'',
            strike.stripped?strike.stripped+' Block stripped':'',
            strike.blocked && strike.damage?strike.blocked+' blocked':'',
            strike.damage?strike.damage+' damage':'All hits blocked',
            phase.dizzy && strike.damage?'Dizzy':'',
            phase.weak?'Weak':''
        ].filter(Boolean).join('   ·   ');
        strip.innerHTML=`<i></i><div><small>${foe.name}</small><strong>${skill}</strong><span>${line}</span></div>`;
        panel.append(strip);
    }
});

// Show the card's trained base values on its face. Temporary battle modifiers
// and enemy Block still resolve on impact. The detail panel explains each source.
Object.assign(Director,{
    cardBrief(inst,c) {
        const v=c.val, bond=c.bondMastered, ink=c.inkDraws||0;
        const short={
            punch_pass:`(${v} + 2/STR) ×${Math.min(3,S.cardsPlayedThisTurn+1)} · One hit per card, max 3`,
            rain_check:`${v} + 2/AGI Block · Anchor · Parry banks 1 Energy`,
            moon_paw:S.playedGuard?`(${v+3} + 2/STR) ×2 · Guard bonus active`:`(${v} + 2/STR) ×2 · Block first for +3 per hit`,
            pocket_toot:`${v} + 2/INT · Spend up to 3 Stress for +3 each`,
            mirror_mitt:`${v} + 2/AGI Block · Deal 3 per incoming hit`,
            surf_duck:`Steal up to 8 Block, then hit for ${v} + 2/STR`,
            random:`${2+v}–${13+v} damage`,
            twice:`${v} damage ×2`,
            soap_barrage:`${v} damage ×3`,
            draw1:`${v} dmg · Draw ${1+ink}`,
            block_slam:`${v} dmg + Block · Bristol −0.5`,
            scoville_hit:`${v} dmg · Bristol +1.2 · +1 Stress`,
            echo_cut:`${v} dmg · +${c.bonus} vs afflicted`,
            poison_weak:`${v} + 2/INT · 2 Poison · 1 Weak`,
            counterstep:`${v} Block · Draw 1 vs attack`,
            anchor:`${v} Block · Resists Undertow`,
            companion_relay:`${v} + 2/ally · Full team draws 1`,
            plunger_comet:`${v} dmg · 4 Block`,
            resonance_foam:`${v} ×3 · 5 Block · 1 Weak`,
            resonance_counter:`${v} dmg · 6 Block · Draw 1 vs attack`,
            resonance_circuit:`${v} dmg · Draw ${1+ink} · +1 Energy`,
            resonance_miasma:`${v} dmg · 2 Poison · 1 Weak`,
            resonance_aegis:c.fusionStress?'Heal 4 · 8 Block · Cure Poison · −2 Stress':'Heal 5 · 10 Block · Cure Poison',
            signature_moonblade:`${v} + 2/STR · ${bond?5:3} Block`,
            signature_starfall:`(${v} + 2/INT) ×2 · Draw ${bond?1+ink:1}${bond?'':' vs afflicted'}`,
            signature_rootwall:`${v} + 2/AGI Block · Heal ${bond?4:2}`,
            signature_arc:`${v} + 2/INT · ${bond?2:1} Weak · +1 Energy vs attack`,
            signature_spin:`Heal ${bond?6:4} · Cure ailments · −${bond?3:2} Stress`,
            shift_bristol:'Bristol +1.4 · Draw 2'
        };
        const base=CARDS[inst.cid];
        const text=short[c.sp] || (c.val===base.val ? base.desc : base.desc.replace(String(base.val),String(v)));
        const extra=ink && !['draw1','resonance_circuit'].includes(c.sp) && !(bond && c.sp==='signature_starfall');
        return text + (extra?` <b>· Draw ${ink}</b>`:'');
    },
    hideCard(el) {
        if(el && this.inspectOwner!==el)return;
        this.inspectOwner=null;
        Folio.clear();
        clearTimeout(this.inspectTimer);
        document.getElementById('card-inspect')?.remove();
    },
    inspectCard(el,inst,c,{cost,riposteHint,counters,targetText,revived,tagged,projected},delay) {
        this.hideCard();
        this.inspectOwner=el;
        Folio.preview(projected);
        this.inspectTimer=setTimeout(()=>{
            if(!el.isConnected||!el.getClientRects().length||S.screen!=='fight'||S._turnEnding||S._ultimateAnimating||
               this.busy()||!S.enemy?.hp||!S.hero.hp||document.querySelector('#victory-overlay.active,#game-popover:popover-open'))return;
            const base=CARDS[inst.cid], panel=document.createElement('aside'), m=c.masteryProgress;
            panel.id='card-inspect';
            panel.setAttribute('aria-hidden','true'); // the card itself already carries its accessible description
            panel.style.setProperty('--ink',getComputedStyle(el).getPropertyValue('--card-tint'));
            const bonuses=c.desc.slice(base.desc.length).split(' · ').filter(Boolean).map(text=>text.replace(' (Porcelain Etching)',' from etching').replace(' when played',''));
            const status=[revived?'Revived':tagged?'Tag In':cost>c.cost?'Taunt +'+(cost-c.cost):'',
                counters?'Advances reflection':'',cost>S.energy?'Need '+(cost-S.energy)+' more Energy':'',
                m?`Mastery ${m.uses}/${m.next}`:'',riposteHint.trim()].filter(Boolean);
            panel.innerHTML=`<section class="folio-inset">${Folio.art(inst.cid)}</section><section class="folio-copy"><header><div><small>${c.type} · ${targetText} · ${cost} Energy</small><strong>${base.name}</strong></div></header>
                <p>${['attack','block'].includes(c.type)?'Base · ':''}${base.desc}</p>${bonuses.length?'<div>'+bonuses.join(' · ')+'</div>':''}
                ${projected?'<b>'+Folio.verdict(projected)+'</b>':''}
                ${Folio.explain(projected)?'<div>'+Folio.explain(projected)+'</div>':''}
                ${status.length?'<footer>'+status.join(' · ')+'</footer>':''}</section>`;
            document.body.append(panel);
            // Keep the entire lower console and both life bars visible, even
            // with a full hand and an etched, bonded, inked signature.
            const rect=s=>document.querySelector(s).getBoundingClientRect();
            const arena=rect('#s-fight .f-arena');
            const top=Math.max(rect('#hero-status-tag').bottom,rect('#en-intent').bottom)+12;
            const bottom=Math.min(rect('#hero-hp-bar').top,rect('#hp-bar').top)-12;
            const left=el.getBoundingClientRect().left+el.offsetWidth/2<innerWidth/2;
            if(innerWidth>=960 && bottom-top>90){
                const room=bottom-top;
                panel.style.width=Math.min(panel.offsetWidth,arena.width*.46)+'px';
                if(panel.offsetHeight>room)panel.classList.add('folio-compact');
                if(panel.offsetHeight>room)panel.style.width=Math.min(arena.width-20,Math.max(panel.offsetWidth,arena.width*.59))+'px';
                const scale=Math.min(1,room/panel.offsetHeight);
                panel.style.transformOrigin='top left';
                panel.style.transform='scale('+scale+')';
                panel.style.left=Math.round(left?arena.left+12:arena.right-panel.offsetWidth*scale-12)+'px';
                panel.style.top=Math.round(top+(room-panel.offsetHeight*scale)*.38)+'px';
            }else{
                panel.style.left=Math.round((innerWidth-panel.offsetWidth)/2)+'px';
                panel.style.top=Math.max(6,el.getBoundingClientRect().top-panel.offsetHeight-10)+'px';
            }
        },delay);
    }
});
window.addEventListener('keydown',e=>{ if(Director.inspectOwner && !['Shift','Control','Alt'].includes(e.key)) Director.hideCard(); },true);
for(const event of ['resize','blur','pointerdown'])window.addEventListener(event,()=>Director.hideCard(),true);