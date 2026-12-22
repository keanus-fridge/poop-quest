// A per-fight record. It never joins S or the saved route. Summaries use
// measured deltas, including gear, a companion's support and absorbed hits.
const BattleBook = {
    begin(){
        this.foe=S.enemy;
        this.rounds=[];
        this.current();
    },
    current(){
        if(this.foe!==S.enemy||S.screen!=='fight'||!this.rounds)return;
        if(this.rounds.at(-1)?.turn!==S.turn){
            this.rounds.push({turn:S.turn,events:[],plays:[],start:S.enemy.hp});
            if(this.rounds.length>30)this.rounds.shift();
        }
        return this.rounds.at(-1);
    },
    event(text,style){
        const r=this.current();
        if(!r)return;
        r.events.push({text,style});
        if(r.events.length>120)r.events.shift();
        r.left=S.enemy.hp;
    },
    card(inst,cost,plan){
        const r=this.current();
        if(!r)return ()=>{};
        const hp=S.enemy.hp,player=S.hero.hp,block=S.block;
        const item={id:inst.cid,cost};
        const card=CARDS[inst.cid];
        const record=HitReview.begin({name:card.name,id:inst.cid,cost,side:'party',note:card.desc,
            ally:plan?.caster?.id,spell:plan?.spell,support:card.type!=='attack'&&inst.cid!=='visual_analysis'});
        r.plays.push(item);
        return ()=>{
            item.damage=hp-S.enemy.hp;
            item.absorbed=S._cardImpact?.blocked || 0;
            item.heal=S.hero.hp-player;
            item.block=S.block-block;
            item.move=record(S._cardImpact?.strikes,!!S._cardImpact?.missed);
            r.left=S.enemy.hp;
        };
    },
    open(encore=false,back=null){
        const victory=!!document.querySelector('#victory-overlay.active');
        const puzzle=!!(S._spin&&S._finished);
        if(S.screen!=='fight'||document.querySelector('#game-popover:popover-open,dialog[open]'))return false;
        if(encore?!(puzzle||victory):victory||!S.hero.hp||!S.enemy?.hp||S._finished||S._turnEnding||
            S._ultimateAnimating||Director.busy())return false;
        if(this.foe!==S.enemy||!this.rounds)return false;
        Director.hideCard();
        const foe=S.enemy;
        // A quiet start to a turn can precede its first event. Show that turn
        // without inserting an empty row or changing the recorded HP.
        const rows=this.rounds.slice();
        if(rows.at(-1)?.turn!==S.turn)rows.push({turn:S.turn,events:[],plays:[],start:foe.hp});
        const now=rows.at(-1);
        const actor=ENEMIES.find(a=>a.name===foe.name);
        const pic=foe.isBoss?'assets/sprites/'+(foe.phaseTwo?'regent':'dc-king')+'.webp':actor?.sheet;
        const next=document.getElementById('en-intent').textContent;
        const status=document.getElementById('hero-status-tag').textContent;
        const types={dmg:'dmg',blk:'blk',heal:'heal'};
        const book=document.createElement('section');
        book.id='battle-book';
        book.innerHTML=`<header><i aria-hidden="true"></i><div><small>Current intent</small><strong></strong><span></span></div>
          <div class="bb-health"><small>Party HP</small><b>${S.hero.hp} / ${S.hero.maxHp}</b><span>${S.block} Block</span></div></header>
          <div class="bb-rows" tabindex="0" aria-label="Recent turns, latest first"></div>`;
        const portrait=book.querySelector('i');
        if(pic)portrait.style.backgroundImage=`url('${new URL(pic,document.baseURI).href}')`;
        portrait.style.backgroundSize=(foe.isBoss?4:(actor?.sheetFrames||6))*100+'% 400%';
        if(encore)book.querySelector('header small').textContent=puzzle?'Laundry Night':'Victory';
        book.querySelector('strong').textContent=encore?foe.name:next;
        book.querySelector('header div span').textContent=encore?'Turn '+S.turn+' · '+now.plays.length+' cards':status;
        const moves=this.rounds.flatMap(r=>r.moves||[]);
        if(moves.length)book.querySelector('header').insertAdjacentHTML('beforeend',
            '<button type="button" data-move="-1">Review hits</button>');
        for(const row of rows.reverse()){
            const panel=document.createElement('details');
            panel.open=row===now;
            const loss=Math.max(0,row.start-(row===now?foe.hp:row.left??row.start));
            panel.innerHTML=`<summary><b>Turn ${row.turn}</b><span>${row.plays.length} ${row.plays.length===1?'card':'cards'} · ${row.plays.reduce((s,p)=>s+p.cost,0)} Energy spent</span><em>${loss} HP removed</em></summary>`;
            if(row.plays.length){
                const played=document.createElement('div');
                played.className='bb-hand';
                for(const card of row.plays){
                    const details=[card.damage>0?card.damage+' damage':'',card.absorbed?card.absorbed+' absorbed':'',card.block>0?'+'+card.block+' Block':'',card.heal>0?'+'+card.heal+' HP':''].filter(Boolean);
                    const node=document.createElement(card.move?'button':'div');
                    if(card.move){
                        node.type='button';
                        node.dataset.move=moves.indexOf(card.move);
                        node.title='Review '+card.move.name;
                    }
                    node.innerHTML=`${Folio.art(card.id)}<div><b>${CARDS[card.id].name}</b><small>${card.cost} Energy${details.length?' · '+details.join(' · '):''}</small></div>`;
                    played.append(node);
                }
                panel.append(played);
            }
            const extras=(row.moves||[]).filter(m=>!m.id);
            if(extras.length){
                const actions=document.createElement('div');
                actions.className='bb-extra';
                for(const m of extras){
                    const btn=document.createElement('button');
                    btn.type='button';btn.dataset.move=moves.indexOf(m);
                    btn.textContent=(m.side==='enemy'?m.foe:m.caption||COMPANIONS[m.ally].name)+' · '+m.name+'   ›';
                    actions.append(btn);
                }
                panel.append(actions);
            }
            const list=document.createElement('ol');
            for(const line of row.events){
                const event=document.createElement('li');
                event.className=types[line.style]||'sys';
                event.textContent=line.text;
                list.append(event);
            }
            panel.append(list);
            book.querySelector('.bb-rows').append(panel);
        }
        G.popShow(foe.name+' · Battle log',book.outerHTML,back,
            puzzle?(Spin.job(S._spin.i)?.festival?'Back to show':'Back to puzzle'):victory?'Back to rewards':'Return to battle',!!back);
        const active=document.getElementById('battle-book');
        const watch=HitReview.bind(active);
        if(encore&&watch)requestAnimationFrame(()=>{
            if(active.isConnected&&active.closest(':popover-open'))watch();
        });
        return true;
    }
};