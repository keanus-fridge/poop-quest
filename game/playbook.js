// Margot rehearses with the cards actually in your hand. Only a confirmed
// line enters Director's input queue. Neither the plan nor a preview is saved.
const Playbook = {
    bonuses:{
        3:['Triple Flush','+5 Block · −2 Stress'],
        4:['Flow State','+3 Block'],
        5:['Clean Sweep','+6 Block · Heal 3 · −3 Stress']
    },
    begin(){return {p:Folio.spread([Folio.report(S)]),steps:[]}},
    next(line,inst){
        const {steps,p}=line;
        if(!inst || steps.some(s=>s.inst.id===inst.id))return {error:'Already in your plan'};
        if(steps.length>=3)return {error:'Three cards selected'};
        const live=p.rolls.filter(r=>!r.down);
        if(!live.length)return {error:'Knockout'};
        const card=cardDataForInstance(inst);
        const estimate=r=>G.handCost(inst,card,r.after);
        const cost=Math.max(...live.map(estimate));
        const short=Math.max(...live.map(r=>estimate(r)-r.energy));
        if(short>0)return {error:`Need ${short} more Energy`,cost,short};
        // Every possible roll is an independent continuation. An early knockout
        // spends no further energy. No unseen draw is eligible for the plan.
        const outcomes=p.rolls.filter(r=>r.down),increments=[];
        for(const r of live){
            const one=Folio.predict(inst,card,estimate(r),r.after);
            for(const result of one.rolls){
                increments.push(result);
                outcomes.push(Folio.report(result.after));
            }
        }
        const change=Folio.spread(increments);
        const step={inst,cost,card,change,caption:Folio.caption(card,change)};
        return {steps:[...steps,step],p:Folio.spread(outcomes)};
    },
    build(ids){
        let line=this.begin();
        for(const id of ids){
            const inst=S.hand.find(i=>i.id===id);
            if(!inst)return {error:'That card has left your hand'};
            line=this.next(line,inst);
            if(line.error)break;
        }
        return line;
    },
    ready(){
        return S.screen==='fight' && !S._finished && !S._ultimateAnimating && !S._turnEnding &&
            S.enemy?.hp>0 && S.hero?.hp>0 && !Director.busy() &&
            !document.querySelector('#victory-overlay.active,#game-popover:popover-open,dialog[open]');
    },
    active(){return Director.queueList?.[0]?.kind==='playbook'},
    stop(){
        if(!this.active())return false;
        Director.queueList=[];
        this.sync();
        Director.cue('Plan stopped  ·  Finishing this card');
        return true;
    },
    sync(){
        const button=document.getElementById('plan-turn');
        const q=Director.queueList||[],on=this.active()&&S.enemy?.hp>0;
        button.classList.toggle('pb-stop',!!on);
        button.title=on?'Cancel remaining cards · Esc':'Try up to three cards in order · T or right-click a card';
        const label=on?`Stop · ${q[0].total-q.length}/${q[0].total}`:'Plan';
        if(button.firstElementChild.textContent!==label)button.firstElementChild.textContent=label;
        button.lastElementChild.textContent=on?'Esc':'T';
        for(const el of document.querySelectorAll('#hand-area .card')){
            const action=on&&q.find(a=>a.id===el.dataset.cardId);
            if(action){
                el.dataset.pending=action.step;
                el.style.setProperty('--step-label','"Play '+action.step+'"');
            }else{
                delete el.dataset.pending;
                el.style.removeProperty('--step-label');
            }
        }
    },
    // Never reselect by slot after a draw or shuffle. Re-check the actual
    // energy cost on each landing and stop the line if a play is no longer legal.
    play(action){
        const {id,enemy,turn}=action;
        const i=S.hand.findIndex(c=>c.id===id),inst=S.hand[i];
        if(enemy!==S.enemy || turn!==S.turn || !inst || S._ultimateAnimating ||
            G.handCost(inst,cardDataForInstance(inst))>S.energy){
            Director.queueList=[];this.sync();return;
        }
        this.sync();
        G.playHandSlot(i);
        if(!Director.busy()){Director.queueList=[];this.sync()}
    },
    open(first){
        if(!this.ready())return false;
        Director.hideCard();
        const dialog=document.createElement('dialog');
        dialog.id='playbook';
        dialog.setAttribute('aria-labelledby','pb-title');
        dialog.innerHTML=`
          <header><i class="margot-wings" aria-hidden="true"></i>
            <div><small>TURN ${S.turn}   /   <span id="pb-rival"></span></small><h2 id="pb-title">Margot’s Playbook</h2></div>
            <div class="pb-stamp" hidden><strong></strong><span></span></div>
            <div class="pb-fuel"><small>Energy left</small><strong></strong></div>
            <button type="button" class="pb-close" data-action="close">Close <kbd>Esc</kbd></button>
          </header>
          <div class="pb-board">
            <section class="pb-order" aria-label="Planned cards"></section>
            <section class="pb-result" aria-label="Forecast if you end turn after these cards"></section>
          </div>
          <div class="pb-label"><b>Your hand</b><span>Pick up to three cards in order. Click a pick again to remove it.</span><strong class="pb-compare"></strong></div>
          <div class="pb-hand" aria-label="Cards in hand"></div>
          <footer>
            <div role="status" id="pb-help"></div>
            <button type="button" class="pb-fire" data-action="fusion" aria-keyshortcuts="F">
                <i aria-hidden="true"></i><span>Find fusion</span><kbd>F</kbd></button>
            <button type="button" data-action="undo">Undo <kbd>⌫</kbd></button>
            <button type="button" class="pb-play" data-action="play"></button>
          </footer>`;
        document.body.append(dialog);
        this.dialog=dialog;this.enemy=S.enemy;this.turn=S.turn;
        this.ids=[];this.choices=new Map();this.keyboardNav=false;
        dialog.addEventListener('pointerdown',()=>{this.keyboardNav=false});
        dialog.querySelector('#pb-rival').textContent=S.enemy.name;
        dialog.querySelectorAll('button').forEach(b=>b.onclick=()=>this.act(b.dataset.action));
        dialog.addEventListener('keydown',e=>this.key(e));
        dialog.addEventListener('cancel',e=>{ e.preventDefault();this.close() });
        dialog.addEventListener('click',e=>{
            if(e.target!==dialog)return;
            const r=dialog.getBoundingClientRect();
            if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)this.close();
        });
        this.refresh();
        dialog.showModal();
        dialog.focus({preventScroll:true});
        if(first)this.pick(first);
        if(!Director.reduced())Director.tone(294,440,.24,.055);
        return true;
    },
    close(){
        if(!this.dialog)return;
        this.dialog.close();
        this.dialog.remove();
        this.dialog=this.enemy=this.line=this.choices=this.comparisons=null;
        this.ids=[];
        Director.hideCard();
    },
    commit(){
        if(!this.ids?.length||!this.dialog?.open)return;
        const {enemy,turn}=this,total=this.ids.length;
        if(S.enemy!==enemy||turn!==S.turn){this.close();return}
        const check=this.build(this.ids);
        if(check.error){this.ids=[];this.refresh(check.error);return}
        const actions=this.ids.map((id,i)=>({kind:'playbook',step:i+1,total,id,enemy,turn}));
        this.close();
        if(!this.ready())return;
        Director.queueList=actions;
        Director.drain();
    },
    act(key){
        if(key==='close')this.close();
        else if(key==='play')this.commit();
        else if(key==='fusion')this.findFusion();
        else if(key==='undo'&&this.ids.length)this.remove(this.ids.length-1);
    },
    key(e){
        e.stopPropagation();
        if(e.code==='Tab')this.keyboardNav=true;
        if(e.metaKey||e.ctrlKey||e.altKey||e.code==='Tab')return;
        const code=e.code, digit=/^(?:Digit|Numpad)([0-9])$/.exec(code);
        if(e.repeat){e.preventDefault();return}
        if(digit){e.preventDefault();this.pick(S.hand[(Number(digit[1])+9)%10]);return}
        if(code==='Escape'||code==='KeyT'){e.preventDefault();this.close();return}
        if(code==='KeyF'){e.preventDefault();this.act('fusion');return}
        if(code==='Backspace'){e.preventDefault();this.act('undo');return}
        if(code==='Enter'||code==='NumpadEnter'){
            if(this.keyboardNav&&e.target.matches('button'))return;
            e.preventDefault();this.commit();return;
        }
        if(['ArrowRight','ArrowLeft'].includes(code)){
            e.preventDefault();
            this.keyboardNav=true;
            const btns=[...this.dialog.querySelectorAll('.pb-hand button:enabled')];
            const index=btns.indexOf(document.activeElement);
            btns[index<0?0:(index+(code==='ArrowRight'?1:-1)+btns.length)%btns.length]?.focus();
        }
    },
    remove(index){
        const ids=this.ids.filter((id,i)=>i!==index);
        const line=this.build(ids);
        // If removing an energy source invalidates the rest, keep the prefix.
        this.ids=line.error?this.ids.slice(0,index):ids;
        this.refresh(line.error?'Later plays removed. '+line.error+'.':'');
    },
    exchange(i){
        const ids=this.ids.slice();
        [ids[i],ids[i+1]]=[ids[i+1],ids[i]];
        return {ids,line:this.build(ids)};
    },
    // The main forecast stays with the chosen cards until the player accepts the swap.
    compare(i){
        const {line}=this.exchange(i);
        const title='Swap '+(i+1)+' ⇄ '+(i+2);
        if(line.error)return {title,text:line.error,detail:'Can’t swap. '+line.error+'.'};
        const changes=[];
        const range=(p,fn)=>{
            const a=p.rolls.map(fn),lo=Math.min(...a),hi=Math.max(...a);
            return lo===hi?String(lo):lo+'–'+hi;
        };
        for(const [name,get] of [
            ['Party HP',r=>Math.max(0,r.after.hero.hp-r.incoming)],
            ['Damage',r=>r.damage],['Energy',r=>r.energy],
            ['Block',r=>r.after.block],['Stress',r=>+r.after.stress.toFixed(1)],
            ['Cards left',r=>r.after.hand.length],['Enemy Block',r=>r.after.enemy.block],
            ['Enemy poison',r=>r.after.enemy.buffs.poison||0]
        ]){
            const before=range(this.line.p,get),after=range(line.p,get);
            if(before!==after)changes.push(name+' '+before+' → '+after);
        }
        const move=p=>[...new Set(p.rolls.map(r=>r.phase?.lbl?.split(' — ')[0]||'No attack'))].join(' / ');
        const from=move(this.line.p),to=move(line.p);
        if(from!==to)changes.push('Move changes to '+to);
        const text=changes.slice(0,2).join('   ·   ')||'Same totals';
        const detail=changes.length>2?'Also changes   ·   '+changes.slice(2).join('   ·   '):this.marginNote(i);
        return {title,text,detail,changed:!!changes.length};
    },
    marginNote(i){
        const pair=this.line.steps.slice(i,i+2);
        const has=id=>pair.some(s=>s.inst.cid===id);
        const guard=pair.some(s=>s.card.type==='block');
        if(guard&&has('moon_paw'))return 'Margot · Block first for +3 on each claw. I checked the fine paw print.';
        if(guard&&has('colonic_slam'))return 'Margot · The slam adds your current Block to its damage. That lid was an antique.';
        if(has('pocket_toot'))return 'Margot · Pocket Toot spends up to 3 Stress. This is the quiet section, dear.';
        if(has('punch_pass'))return 'Margot · One hit per card played this turn, including Punch Pass. Three stamps max.';
        if(has('status_echo'))return 'Margot · Status Echo hits harder if the target already has Poison, Weak or Vulnerable.';
        if(has('visual_analysis')&&pair.some(s=>s.card.type==='attack'))return 'Margot · Inspect the plumbing first. Visual Analysis boosts damage by 50%.';
        if(has('overclock'))return 'Margot · Overclock pays for the next card. We have a strict no-overdraft policy.';
        if(has('soap_barrage'))return 'Margot · Three bubbles, three hits. A damage boost can help all three.';
        if(has('mirror_mitt'))return 'Margot · Mirror Mitt counts incoming hits. Keep an eye on the next enemy move.';
        return 'After the swap, '+CARDS[pair[1].inst.cid].name+' plays before '+CARDS[pair[0].inst.cid].name+'.';
    },
    compareLabel(i){
        const box=this.dialog.querySelector('.pb-compare'),c=this.comparisons[i];
        box.textContent=c?c.title+'   ·   '+c.text:'';
        this.dialog.querySelectorAll('.pb-place').forEach((el,j)=>{
            el.classList.toggle('pb-comparing',!!c&&(j===i||j===i+1));
        });
        if(c)this.help(c.detail);
    },
    swap(i){
        const {ids,line}=this.exchange(i);
        if(line.error){this.help('Can’t swap. '+line.error+'.');return}
        this.ids=ids;this.refresh();
        if(Director.reduced())return;
        const slots=this.dialog.querySelectorAll('.pb-pick');
        const distance=slots[i+1].offsetLeft-slots[i].offsetLeft;
        for(const [j,dir] of [[i,1],[i+1,-1]]){
            slots[j].animate([
                {translate:distance*dir+'px 0'},
                {translate:distance*dir*.5+'px '+(-dir*14)+'px',rotate:dir*5+'deg',offset:.46},
                {translate:'0px 0px',rotate:'0deg'}
            ],{duration:280,easing:'ease-in-out'});
        }
        Director.tone(415,523,.15,.035);
    },
    pick(inst){
        if(!inst)return;
        const i=this.ids.indexOf(inst.id);
        if(i>=0){this.remove(i);return}
        const option=this.choices.get(inst.id);
        if(!option||option.error){this.help(option?.error||'No play');return}
        this.ids.push(inst.id);
        this.refresh();
        Director.tone([294,370,440][this.ids.length-1],587,.20,.045);
        const slot=this.dialog.querySelectorAll('.pb-pick')[this.ids.length-1];
        if(!Director.reduced())slot.animate([
            {opacity:.4,translate:'0 13%',scale:'.86',rotate:'-3deg'},
            {opacity:1,translate:'0 -2%',scale:'1.025',rotate:'1deg',offset:.72},
            {opacity:1,translate:'0 0',scale:'1',rotate:'0deg'}
        ],{duration:290,easing:'ease-out'});
    },
    // Extend only the player's chosen prefix. The search uses real instances
    // left in this hand and requires a viable discard in every possible roll.
    fusion(line){
        const echoes=S.duel.echoes.concat(line.steps.map(s=>s.inst));
        const needed=['attack','block','skill'].filter(t=>!echoes.some(c=>Duel.school(c)===t));
        const ids=new Set(echoes.map(c=>c.id));
        const ready=!needed.length && line.p.rolls.every(r=>!r.down && r.after.hand.length<10 &&
            r.after.discard.some(c=>ids.has(c.id)));
        return {ready,needed};
    },
    findFusion(){
        if(!this.dialog?.open||!S.duel||S.duel.used)return;
        const start=this.line,missing=this.fusion(start);
        if(missing.ready){
            this.help(start.steps.length?'Play your plan, then press D and choose Cinderwing.':'Close the book and press D. Cinderwing is ready.');
            return;
        }
        const cards=S.hand.filter(c=>!this.ids.includes(c.id));
        const absent=missing.needed.filter(t=>!cards.some(c=>Duel.school(c)===t));
        if(absent.length){
            this.help('Still need '+absent.join(' and ')+'. Echoes carry over to the next turn. Power counts as Skill.');
            return;
        }
        // Compare guaranteed outcomes only. Prefer preserving the party, a
        // clean guard, then conserving cards and Energy. Do not spend a draw.
        let best=null,rank=null;
        const visit=(line,rest)=>{
            const slots=3-line.steps.length;
            const rolls=line.p.rolls;
            if(rolls.some(r=>r.down))return;
            const {ready,needed}=this.fusion(line);
            if(ready){
                const low=f=>Math.min(...rolls.map(f));
                const score=[low(r=>r.accident?0:1),low(r=>r.after.hero.hp-r.incoming),
                    low(r=>Number(r.parry||!!r.phase?.rebound||r.phase?.type==='reflect')),
                    slots,low(r=>r.energy),low(r=>r.damage),low(r=>-r.after.stress)];
                const first=rank?score.findIndex((v,i)=>v!==rank[i]):-1;
                if(!rank||(first>=0&&score[first]>rank[first])){best=line;rank=score}
                return;
            }
            if(!slots||slots<needed.length)return;
            for(const card of rest){
                const extra=!needed.includes(Duel.school(card));
                if(extra&&(slots===needed.length||needed.length&&card.cid!=='overclock'))continue;
                const next=this.next(line,card);
                if(next.error)continue;
                visit(next,rest.filter(c=>c!==card));
            }
        };
        visit(start,cards);
        if(!best){
            this.help('No guaranteed fusion from these picks. Try undoing a card or carrying echoes into the next turn.');
            return;
        }
        this.ids=best.steps.map(s=>s.inst.id);
        this.refresh('Check the forecast. Enter plays the cards. Then press D and choose Cinderwing.');
    },
    help(msg){
        this.dialog.querySelector('#pb-help').textContent=msg||'';
    },
    refresh(notice){
        const root=this.dialog,n=this.ids.length;
        this.line=this.build(this.ids);
        this.choices.clear();
        this.comparisons=this.ids.slice(1).map((_,i)=>this.compare(i));
        root.querySelector('.pb-label span').textContent=n>1?
            'Hover ⇄ to compare. Click to swap.':
            'Pick up to three cards in order. Hover for the rules.';
        const stamp=root.querySelector('.pb-stamp');
        const bonus=this.bonuses[S.cardsPlayedThisTurn+n];
        const stampReady=n>0&&!!bonus;
        stamp.hidden=!stampReady;
        root.classList.toggle('pb-stamped',stampReady);
        if(stampReady){
            stamp.firstElementChild.textContent=bonus[0];
            stamp.lastElementChild.textContent=bonus[1];
            if(!Director.reduced())stamp.animate([
                {opacity:0,scale:'1.52',rotate:'-11deg'},
                {opacity:1,scale:'.91',rotate:'-2deg',offset:.67},
                {opacity:1,scale:'1',rotate:'-3deg'}
            ],{duration:320,easing:'ease-out'});
        }
        const finder=root.querySelector('.pb-fire');
        finder.hidden=!!S.duel?.used;
        if(!finder.hidden){
            const state=this.fusion(this.line);
            finder.classList.toggle('pb-lit',state.ready);
            finder.querySelector('span').textContent=state.ready?'Cinderwing ready':'Find fusion';
            finder.title=state.ready?'After playing your plan, press D to summon Cinderwing.':
                'Fill open slots for Cinderwing. Collect Attack, Block and Skill in any order. Power counts as Skill.';
        }
        root.querySelector('[data-action="undo"]').disabled=n===0;
        const cast=root.querySelector('.pb-play');
        cast.disabled=!n;
        cast.innerHTML=`Play ${n?n+' card'+(n>1?'s':''):'plan'} <kbd>Enter</kbd>`;
        const hand=root.querySelector('.pb-hand');
        hand.replaceChildren();
        const restore=()=>this.draw(this.line);
        for(const [i,inst] of S.hand.entries()){
            const nkey=(i+1)%10,order=this.ids.indexOf(inst.id);
            const c=cardDataForInstance(inst);
            const option=this.next(this.line,inst);
            this.choices.set(inst.id,option);
            const chosen=order>=0?this.line.steps[order]:option.steps?.at(-1);
            const cost=chosen?.cost??option.cost??G.handCost(inst,c);
            const button=document.createElement('button');
            button.type='button';
            button.className='pb-option';
            button.dataset.kind=c.type;
            button.setAttribute('aria-keyshortcuts',nkey);
            button.setAttribute('aria-pressed',String(order>=0));
            button.disabled=order<0&&!!option.error;
            const label=order>=0?'Pick '+(order+1):option.short?'Short '+option.short:chosen?.caption||'–';
            button.innerHTML=`<span class="pb-art">${Folio.art(inst.cid)}<kbd>${nkey}</kbd><em>${cost}</em></span>
                <strong>${CARDS[inst.cid].name}</strong><span class="pb-delta">${label}</span>`;
            button.setAttribute('aria-label',`${nkey}. ${c.name}. ${cost} Energy. ${c.desc}. ${label}`);
            button.onclick=()=>this.pick(inst);
            button.onmouseenter=button.onfocus=()=>{
                if(!option.error)this.draw(option,true);
                this.help((option.short?option.error+' · ':!option.error?'Preview · ':'')+CARDS[inst.cid].desc);
            };
            button.onmouseleave=button.onblur=()=>{if(this.dialog && button.isConnected)restore()};
            hand.append(button);
        }
        restore();
        this.keyboardNav=false;
        if(root.open)root.focus({preventScroll:true});
        if(notice)this.help(notice);
    },
    draw(line,peek=false){
        const {steps,p}=line,root=this.dialog;
        root.classList.toggle('pb-preview',peek);
        const order=root.querySelector('.pb-order');
        order.replaceChildren();
        for(let i=0;i<3;i++){
            const picked=steps[i],ghost=peek&&i===steps.length-1;
            const el=document.createElement('div');
            el.className='pb-place';
            const turn=S.cardsPlayedThisTurn+i+1;
            const [bonus,prize]=this.bonuses[turn]||[];
            if(picked){
                const {card,inst,cost,caption}=picked;
                el.dataset.kind=card.type;
                el.classList.add('pb-pick');
                if(ghost)el.classList.add('pb-ghost');
                el.innerHTML=`<span class="pb-index">${ghost?'Preview':(i+1)+' · '+card.type}<em>${cost}</em></span>
                    ${Folio.art(inst.cid)}
                    <strong>${CARDS[inst.cid].name}</strong>
                    <span class="pb-delta">${caption}</span>`;
                if(!ghost){
                    const remove=document.createElement('button');
                    remove.type='button';remove.className='pb-remove';remove.textContent='×';
                    remove.setAttribute('aria-label','Remove '+card.name);
                    remove.onclick=()=>this.remove(i);
                    el.append(remove);
                }
            }else{
                el.classList.add('pb-blank');
                el.innerHTML=`<span>${['I','II','III'][i]}</span><strong>${bonus||['First play','Second play','Third play'][i]}</strong>
                    <small>${prize||(!i?'Choose a card':'Optional')}</small>`;
            }
            if(i+1<this.ids.length){
                const swap=document.createElement('button');
                swap.type='button';swap.className='pb-swap';swap.textContent='⇄';
                const comparison=this.comparisons[i];
                swap.setAttribute('aria-label',comparison.title+'. '+comparison.detail);
                swap.classList.toggle('pb-different',!!comparison.changed);
                swap.onmouseenter=swap.onfocus=()=>this.compareLabel(i);
                swap.onmouseleave=swap.onblur=()=>{
                    if(!this.dialog||!swap.isConnected)return;
                    this.compareLabel();
                    this.forecast(this.line,false);
                };
                swap.onclick=()=>this.swap(i);
                el.append(swap);
            }
            order.append(el);
        }
        this.compareLabel();
        this.forecast(line,peek);
    },
    forecast(line,peek){
        const {p,steps}=line,{rolls}=p,root=this.dialog;
        const range=fn=>{
            const values=rolls.map(fn),lo=Math.min(...values),hi=Math.max(...values);
            return lo===hi?String(lo):lo+'–'+hi;
        };
        const down=rolls.every(r=>r.down);
        const kill=down||rolls.every(r=>!r.phase);
        const fatal=rolls.some(r=>!r.down&&r.incoming>=r.after.hero.hp);
        const risk=rolls.some(r=>!r.down&&r.accident);
        const different=rolls.some(r=>r.phase?.lbl!==p.phase?.lbl);
        const parry=rolls.every(r=>r.parry),reflect=rolls.every(r=>r.phase?.type==='reflect'||r.phase?.rebound);
        const next=kill?(down?'Knockout':'Poison wins'):different?'Move depends on roll':p.phase?.lbl?.split(' — ')[0]||'No attack';
        const hp=r=>Math.max(0,r.after.hero.hp-r.incoming);
        const enemy=r=>r.after.enemy.hp;
        const verdict=risk?'Accident risk':fatal?(S._lastPly?'Last Ply at risk':'Lethal hit possible'):kill?'No retaliation':
            reflect?'Return attack':parry?'Parry ready':rolls.every(r=>r.guarded)?'Fully blocked':
            p.range('incoming')==='0'?'No direct damage':'Take '+p.range('incoming')+' damage';
        const meter=(title,fn,max,original)=>{
            const min=Math.min(...rolls.map(fn)),high=Math.max(original,...rolls.map(fn));
            return `<div class="pb-meter"><div>${title}<b>${original} → ${range(fn)} HP</b></div>
                <span style="--min:${min/max*100}%;--high:${high/max*100}%"></span></div>`;
        };
        const report=root.querySelector('.pb-result');
        report.dataset.risk=risk||fatal?'fatal':p.range('incoming')!=='0'?'hit':'safe';
        report.innerHTML=`<small>${peek?'Preview':'Forecast'} · If you end here</small>
            ${meter('Enemy',enemy,S.enemy.maxHp,S.enemy.hp)}
            ${meter('Party',hp,S.hero.maxHp,S.hero.hp)}
            <div class="pb-defense">${range(r=>r.after.block)} Block &nbsp;·&nbsp; ${range(r=>+r.after.stress.toFixed(1))} Stress</div>
            <div class="pb-incoming"><strong>${next}</strong><b>${verdict}</b></div>`;
        root.querySelector('.pb-fuel strong').textContent=p.range('energy');
        const n=steps.length;
        const hints=[];
        if(peek)hints.push('Preview only');
        if(!n)this.help('Use 1–9 or 0 to pick. Your turn continues after the last card.');
        else{
            if(rolls.some(r=>r.down)&&!down)hints.push('A knockout skips later cards');
            if(rolls.some(r=>r.pressure)&&!kill)hints.push('Pressure adds 3 per hit');
            if(!kill&&!S.pounceUsedThisTurn){
                const charge=(S.pounceCharge||0)+n;
                if(charge>=4&&S.companions.length===2)hints.push('Duo Limit ready · R');
                else if(rolls.every(r=>charge>=(r.stance==='log'?3:4)))hints.push('Limit ready · P');
            }
            if(rolls.every(r=>r.bond&&r.bond!=='Already calm'))hints.push(Legacy.bond()[0]+' · '+p.bond);
            if(!kill&&rolls.some(r=>r.after.hero.buffs.poison))hints.push('Your poison ticks later');
            if(!hints.length)hints.push('You keep control after these cards. Press Esc during a cast to stop the rest.');
            this.help(hints.slice(0,3).join('   ·   '));
        }
    }
};
