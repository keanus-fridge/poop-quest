// An illustrated breakdown of resolved actions. Nothing here casts a spell,
// rolls dice or dispatches gameplay input. Keep only the active fight's notes.
const HitReview={
    snapshot(){
        const b=S.hero.buffs||{};
        return {party:{hp:S.hero.hp,block:S.block},enemy:{hp:S.enemy.hp,block:S.enemy.block},
            energy:S.energy,stress:S.stress,hand:S.hand.length,poison:b.poison||0,weak:b.weak||0,
            dizzy:b.dizzy||0,exposed:b.vuln||0,knot:b.stomachAche||0,drain:S.energyPenalty||0};
    },
    begin(meta){
        const row=BattleBook.current();
        if(!row)return ()=>{};
        const then=this.snapshot(),foe=S.enemy,turn=S.turn;
        // The card leaves the hand and pays its cost before its contact hook.
        if(meta.id){then.energy+=meta.cost;then.hand++}
        const actor=ENEMIES.find(e=>e.name===foe.name);
        const sheet=foe.isBoss?'assets/sprites/'+(foe.phaseTwo?'regent':'dc-king')+'.webp':actor?.sheet;
        const cols=foe.isBoss?4:(actor?.sheetFrames||6);
        const gear=(Tide.gear(S.weapon)||Journey.weapons()[0]);
        const weapon=typeof Progression!=='undefined'?Progression.heroSheet(gear):gear.visualSheet;
        return (hits=[],miss=false)=>{
            if(foe!==S.enemy||S.turn!==turn||S.screen!=='fight'||!sheet)return;
            const now=this.snapshot();
            const entry={...meta,turn,sheet,cols,weapon,then,now,foe:foe.name,miss};
            entry.hits=hits.map(h=>({
                hp:h.hp,block:h.block,loss:h.taken??h.damage,guard:h.held??h.blocked,
                stripped:h.strip||0,bonus:!!h.bonus
            }));
            (row.moves??=[]).push(entry);
            return entry;
        };
    },
    // These enemy moves use their own timelines. Capture their outcome just
    // before end-of-turn ticks, automatic cleansing or the next draw.
    special(phase,status,advance){
        const {type}=phase;
        const rebound=type==='reflect'||phase.rebound;
        const name=type==='reflect'?S.enemy.rival.phases[0].lbl:phase.lbl.split(/ — | · /)[0];
        let note=status,spell;
        if(status)spell=this.spell(G.enemyProjectileFor(phase));
        else if(rebound){
            note=type==='reflect'?'Returned to sender':'Cold water and a guard reversed the slam';
            spell=type==='reflect'?this.spell(S.enemy.rival.shot):'splash';
        }else if(type==='jam'){
            note='Cold water cancelled '+phase.stopped.lbl.split(' — ')[0];
            spell='splash';
        }else if(type==='pardon'){
            note='Crown Fusion answered. Goldie heals instead of striking.';
            spell='koigift';
        }else if(type==='pump'){
            note='Tank full. Thronefall is next.';
            spell='ward';
        }else{
            note='Three notes silenced. A tiny moth escapes the spit valve.';
            spell='fume';
        }
        const record=this.begin({side:'enemy',name,note,spell,rebound,support:!status&&!rebound,
            row:S.enemy.isBoss?1:type==='silence'?3:2});
        return ()=>{record();advance()};
    },
    // The enemy's splash, school and attack paints face opposite directions.
    spell(form){
        return ({'moon-dive':'claw','regal-rocket':'brass',thronefall:'splash',paper:'paper',
            'bath-admiral':'wave','bath-lint':'siphon','bath-mousse':'wash',slash:'claw',
            wisp:'ghost',bubble:'wash',soap:'wash',miasma:'prism',toot:'fume',fist:'punch',
            plunger:'cup',stone:'brass'})[form]||form;
    },
    bind(book){
        const moves=BattleBook.rounds.flatMap(r=>r.moves||[]);
        if(!moves.length)return;
        const stage=document.createElement('section');
        stage.className='hr-review';
        stage.hidden=true;
        stage.setAttribute('aria-label','Hit breakdown');
        stage.innerHTML=`<div class="hr-title"><button data-op="back">‹ Log</button>
            <div><small></small><strong></strong></div><button data-op="again">Replay</button></div>
          <div class="hr-floor" aria-hidden="true"></div>
          <div class="hr-stats" aria-live="polite"></div>
          <div class="hr-select" aria-label="Select a hit"></div>
          <div class="hr-nav"><button data-op="prev">‹ Earlier</button><span></span><button data-op="auto">Watch turn</button><button data-op="next">Later ›</button></div>`;
        book.append(stage);
        const floor=stage.querySelector('.hr-floor');
        // The moving halls paint a separate depth layer. Steam Court and
        // the Ninth Stall paint directly onto the stage instead.
        const arena=document.querySelector('#s-fight .f-arena');
        const hall=arena.querySelector('.hall-frame');
        const stageArt=hall&&getComputedStyle(hall).display!=='none'
            ?getComputedStyle(hall,'::before'):getComputedStyle(arena);
        if(stageArt.backgroundImage.includes('url(')){
            floor.style.backgroundImage=stageArt.backgroundImage;
            floor.style.backgroundPosition=stageArt.backgroundPosition;
        }
        const ground=floor.style.backgroundImage,anchor=floor.style.backgroundPosition;
        let index=0,hit=0,trigger=null,timer=0,paused=false;
        const buttons=op=>stage.querySelector('[data-op="'+op+'"]');
        // A replay advances only the illustrated record. Each hit gets a full
        // animation, including the last contact of a shortened volley.
        const auto=buttons('auto');
        function stop(hold=false){
            clearTimeout(timer);
            timer=0;
            paused=hold;
            auto.textContent=paused?'Resume':'Watch turn';
        }
        function advance(){
            if(!stage.isConnected||stage.hidden||!book.closest(':popover-open'))return stop();
            if(document.hidden)return stop(true);
            if(hit+1<moves[index].hits.length)hit++;
            else if(moves[index+1]?.turn===moves[index].turn){index++;hit=0}
            else return stop();
            draw();
            schedule();
        }
        function schedule(){
            auto.textContent='Pause';
            timer=setTimeout(advance,moves[index].legend||moves[index].crown?2160:1650);
        }
        function watch(){
            if(timer)return stop(true);
            if(!paused){
                while(index&&moves[index-1].turn===moves[index].turn)index--;
                hit=0;
                draw();
            }
            paused=false;
            schedule();
        }
        auto.onclick=watch;
        const pop=book.closest('#game-popover');
        function closing(e){
            if(e.newState!=='closed')return;
            stop();
            floor.replaceChildren();
            pop.removeEventListener('beforetoggle',closing);
        }
        pop.addEventListener('beforetoggle',closing);
        const draw=()=>{
            const entry=moves[index];
            const incoming=entry.side==='enemy',n=entry.hits.length;
            stage.querySelector('small').textContent='Turn '+entry.turn+'   /   '+(incoming?entry.foe:entry.caption||(entry.ally?COMPANIONS[entry.ally].name:'Hero'));
            stage.querySelector('strong').textContent=entry.name;
            floor.replaceChildren();
            const backdrop=entry.world||({hex:'three-ply-archive',dragon:'sea-of-porcelain',phoenix:'last-laundry',revive:'bg_astral_cistern'})[entry.legend];
            floor.style.backgroundImage=backdrop?"url('assets/"+backdrop+".webp')":ground;
            floor.style.backgroundPosition=backdrop?'center 46%':anchor;
            const parts=stage.querySelector('.hr-select');
            parts.replaceChildren();
            const target=incoming?'party':'enemy';
            const current=entry.hits[hit];
            const prev=entry.hits[hit-1]||entry.then[target];
            const stats=stage.querySelector('.hr-stats');
            const change=(title,a,b)=>`<span>${title} <b>${a===b?a:a+' → '+b}</b></span>`;
            const single=!current;
            if(!single){
                stats.innerHTML=change(incoming?'Party HP':'Foe HP',prev.hp,current.hp)+change('Block',prev.block,current.block);
                entry.hits.forEach((s,i)=>{
                    const btn=document.createElement('button');
                    const label=[s.stripped?s.stripped+' stripped':'',s.guard?s.guard+' blocked':'',s.loss?'−'+s.loss+' HP':''].filter(Boolean).join(' · ');
                    btn.setAttribute('aria-pressed',String(i===hit));
                    btn.innerHTML=`<b>${s.bonus?'Bonus':'Hit '+(i+1)}</b><span>${label||'No damage'}</span>`;
                    btn.onclick=()=>jump(index,i,true);
                    parts.append(btn);
                });
            }else{
                const a=entry.then,b=entry.now;
                stats.innerHTML=[['Party HP',a.party.hp,b.party.hp],['Party Block',a.party.block,b.party.block],
                    ['Enemy HP',a.enemy.hp,b.enemy.hp],['Enemy Block',a.enemy.block,b.enemy.block],
                    ['Energy',a.energy,b.energy],['Hand',a.hand,b.hand],['Stress',+a.stress.toFixed(1),+b.stress.toFixed(1)],
                    ['Poison',a.poison,b.poison],['Weak',a.weak,b.weak],['Dizzy',a.dizzy,b.dizzy],
                    ['Exposed',a.exposed,b.exposed],['Knot',a.knot,b.knot],['Energy drain',a.drain,b.drain]]
                    .filter(([,x,y])=>x!==y).map(v=>change(...v)).join('')||
                    (entry.support===incoming?change('Foe HP',a.enemy.hp,b.enemy.hp):change('Party HP',a.party.hp,b.party.hp));
                parts.textContent=entry.miss?'Missed · No hit':entry.note||entry.name;
            }
            if(entry.limit&&current&&hit===n-1){
                const gift=Finale.gifts(entry.extra).join(' · ');
                if(gift)stats.insertAdjacentHTML('beforeend','<b>'+gift+'</b>');
            }
            if(entry.crown&&current&&hit===n-1&&entry.now.party.hp!==entry.then.party.hp){
                stats.insertAdjacentHTML('beforeend',change('Party HP',entry.then.party.hp,entry.now.party.hp));
            }
            if(entry.legend&&current&&entry.portrait){
                stats.insertAdjacentHTML('beforeend',change('Returned',CARDS[entry.portrait].name,CARDS[entry.portrait].name));
            }
            buttons('prev').disabled=index===0;
            buttons('next').disabled=index===moves.length-1;
            const status=stage.querySelector('.hr-nav span');
            status.textContent=moves.length===1&&n<2?'Esc to return to the log':
                (index+1)+' / '+moves.length+'    ·    ← →  '+(n>1?'Step through hits':'Change move');
            this.paint(floor,entry,current);
        };
        function jump(where,beat=0,focus=false){
            stop();index=where;hit=beat;draw();
            if(focus)(stage.querySelector('[aria-pressed="true"]')||buttons('again')).focus({preventScroll:true});
        }
        const leave=()=>{
            stop();stage.hidden=true;floor.replaceChildren();
            book.classList.remove('hr-active');
            trigger?.focus({preventScroll:true});
        };
        book.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
            trigger=btn;
            const id=Number(btn.dataset.move);
            stage.hidden=false;book.classList.add('hr-active');
            jump(id<0?moves.length-1:id,0,true);
        });
        buttons('back').onclick=leave;
        buttons('again').onclick=()=>jump(index,hit);
        buttons('prev').onclick=()=>jump(index-1,0,true);
        buttons('next').onclick=()=>jump(index+1,0,true);
        book.addEventListener('keydown',e=>{
            if(stage.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
            if(e.code==='Escape'){
                e.preventDefault();e.stopPropagation();leave();return;
            }
            const dir=e.code==='ArrowRight'?1:e.code==='ArrowLeft'?-1:0;
            if(!dir)return;
            e.preventDefault();e.stopPropagation();
            const j=hit+dir;
            if(j>=0&&j<moves[index].hits.length)jump(index,j,true);
            else if(moves[index+dir]){
                const dest=index+dir;
                jump(dest,dir<0?Math.max(0,moves[dest].hits.length-1):0,true);
            }
        });
        return ()=>{
            trigger=book.querySelector('[data-move="-1"]');
            stage.hidden=false;book.classList.add('hr-active');
            index=moves.length-1;
            if(Director.reduced())jump(index);
            else watch();
            auto.focus({preventScroll:true});
        };
    },
    paint(floor,entry,hit){
        const incoming=entry.side==='enemy', reduced=Director.reduced();
        const unit=(side,src,cols,ally)=>{
            const n=document.createElement('i');
            n.className='hr-unit hr-'+side+(ally?' companion-frame-'+ally:'');
            if(!ally)n.style.backgroundImage="url('"+new URL(src,document.baseURI).href+"')";
            n.style.backgroundSize=cols*100+'% 400%';
            floor.append(n);
            return n;
        };
        const legend=entry.crown||entry.legend&&entry.legend!=='revive';
        const actor=legend?unit('party','assets/sprites/'+(entry.crown?'coronet-'+entry.crown:Cistern.sheet(entry.legend))+'.webp',4):
            unit('party',entry.weapon,6,entry.ally);
        const partner=entry.actors?.[1]?unit('party',entry.weapon,6,entry.actors[1]):null;
        if(partner){
            Object.assign(actor.style,{left:'13%',height:'72%',bottom:'22%'});
            Object.assign(partner.style,{left:'28%',height:'74%'});
        }
        const partyTarget=(legend||entry.limit)&&entry.support;
        const foe=partyTarget?unit('foe',entry.weapon,6):unit('foe',entry.sheet,entry.cols);
        if(legend)actor.style.backgroundSize='400% 300%';
        if(partyTarget)foe.style.transform='translateX(-50%) scaleX(-1)';
        const source=incoming?foe:actor,defender=incoming?actor:foe;
        const count=legend?12:incoming?entry.cols:6;
        const row=entry.row??(entry.support?3:2);
        const cols=Array.from({length:count},(_,i)=>({backgroundPosition:legend?(i%4*100/3)+'% '+Math.floor(i/4)*50+'%':(i*100/(count-1))+'% '+row*100/3+'%',easing:'steps(1,end)'}));
        const effect=document.createElement('i');
        effect.className='hr-spell';
        floor.append(effect);
        const cast=entry.crown?entry.spell:entry.legend&&({dragon:'tidejaw',hex:'decree',revive:'seraph',
            phoenix:entry.spell==='firebird'?'firefall':entry.spell})[entry.legend];
        const spell=hit?.bonus?'prism':cast||entry.spell;
        const school=spell?.startsWith('school-');
        if(school){
            effect.style.backgroundImage="url('assets/sprites/dojo-arts.webp')";
            effect.style.backgroundSize='400% 400%';
            effect.style.backgroundPositionY=Number(spell.slice(7))*100/3+'%';
        }else{
            const paint=Revue.art[spell]?spell:'prism';
            Revue.glyph(effect,paint);
            if(incoming)effect.style.scale=Revue.art[paint][2]?'1 1':'-1 1';
        }
        if(entry.limit||cast)effect.style.height='66%';
        const self=entry.support&&!hit&&!legend&&!entry.limit,dir=incoming?-1:1;
        const start=incoming?78:22,end=self?start+dir*11:100-start;
        if(reduced){
            source.style.backgroundPosition=cols[legend?7:Math.max(0,count-2)].backgroundPosition;
            if(partner)partner.style.backgroundPosition=cols[3].backgroundPosition;
            effect.style.left=(self?end:50)+'%';
            effect.style.backgroundPositionX=school?'66.6667%':'80%';
            return;
        }
        if(partner){
            partner.animate(cols,{duration:925,delay:125,fill:'forwards'});
            partner.animate([{translate:'0 0'},{offset:.65,translate:'12% -12%'},{translate:'0 0'}],{duration:1070});
        }
        source.animate(cols,{duration:legend?1320:980,fill:'forwards'});
        source.animate([{translate:'0 0'},{offset:.24,translate:-dir*6+'% 0'},
            {offset:.56,translate:dir*14+'% -3%'},{translate:'0 0'}],{duration:1420});
        if(school)effect.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'100%'}],
            {duration:735,delay:260,easing:'steps(4,jump-none)',fill:'both'});
        else Revue.poses(effect,1030,260,.75);
        if(entry.rebound){
            effect.animate([
                {left:start+'%',opacity:0,transform:'scale(.46)'},
                {offset:.18,left:'61%',opacity:1,transform:'scale(.95)'},
                {offset:.42,left:'32%',opacity:1,transform:'scale(1.05)'},
                {offset:.47,left:'32%',opacity:1,transform:'scale(1.05)'},
                {offset:.47,left:'32%',opacity:1,transform:'scale(-1.05,1.05)'},
                {offset:.51,left:'32%',opacity:1,transform:'scale(-1.05,1.05)'},
                {offset:.75,left:start+'%',opacity:1,transform:'scale(-1,1)'},
                {left:start+'%',opacity:0,transform:'scale(-1.12,1.12)'}
            ],{duration:1260,delay:260,fill:'both'});
            defender.animate([{filter:'brightness(1.4) drop-shadow(0 0 11px #8ff5ef)'},{filter:'none'}],{delay:795,duration:320});
            source.animate([{translate:'0 0'},{offset:.2,translate:'9% -3%'},{translate:'0 0'}],{delay:1205,duration:388});
            return;
        }
        if(entry.miss){
            effect.animate([
                {left:start+'%',opacity:0,transform:'scale(.52)'},
                {offset:.28,left:'40%',top:'43%',opacity:1,transform:'scale(1)'},
                {offset:.65,left:'68%',top:'32%',opacity:.75,transform:'scale(.76)'},
                {left:'91%',top:'27%',opacity:0,transform:'scale(.3)'}
            ],{duration:1060,delay:260,fill:'both'});
            defender.animate([{translate:'0 0'},{offset:.43,translate:'8% 2%'},{translate:'0 0'}],{delay:690,duration:625});
            return;
        }
        effect.animate([
            {left:start+'%',opacity:0,translate:'-50% -50%',transform:'scale(.42)'},
            {offset:.19,left:(start*.86+end*.14)+'%',opacity:1,translate:'-50% -71%',transform:'scale(.84)'},
            {offset:.45,left:(start+end)*.5+'%',opacity:1,translate:entry.limit?'-50% -70%':'-50% -85%',transform:'scale(1)'},
            {offset:.75,left:end+'%',opacity:1,translate:'-50% -50%',transform:'scale(1)'},
            {left:end+'%',opacity:0,translate:'-50% -50%',transform:'scale(1.11)'}
        ],{duration:1030,delay:260,fill:'both'});
        if(entry.limit||cast){
            const glow=entry.crown?Object.values(Crown.cast).find(g=>g.id===entry.crown)?.burst:entry.limit?Cinema.colors[Number(spell.slice(6))]:
                ({tidejaw:'breaker',decree:'astral',seraph:'lotus',firefall:'nova',quill:'lotus',aegis:'astral'})[cast];
            if(glow){
                const flare=Revue.glyph(document.createElement('i'),glow);
                flare.className='hr-spell';
                Object.assign(flare.style,{left:end+'%',height:'82%',mixBlendMode:'screen'});
                floor.append(flare);
                Revue.poses(flare,580,1030,.89);
                flare.animate([{opacity:0,scale:.45},{offset:.4,opacity:1,scale:1},{opacity:0,scale:1.16}],
                    {duration:580,delay:1030,fill:'both'});
            }
        }
        if(entry.portrait){
            const gift=document.createElement('span');
            gift.className='hr-gift';
            gift.innerHTML=Folio.art(entry.portrait);
            floor.append(gift);
            gift.animate([{opacity:0,translate:'-50% 30%'},{opacity:1,translate:'-50% 0'}],{duration:280,delay:920,fill:'both'});
        }
        const target=self?source:defender;
        const light=entry.support||hit?.guard?'#8ff5ef':'#ffc066';
        target.animate([{filter:'brightness(1.36) drop-shadow(0 0 9px '+light+')'},
            {offset:.24,filter:'brightness(1.13) drop-shadow(0 0 5px '+light+')'},{filter:'none'}],
            {delay:1030,duration:412});
        if(hit?.loss)target.animate([{translate:'0 0'},{offset:.18,translate:dir*9+'% -2%'},{translate:'0 0'}],{delay:1025,duration:379});
    }
};
