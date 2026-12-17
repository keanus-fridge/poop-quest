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
    card(inst,cost){
        const r=this.current();
        if(!r)return ()=>{};
        const hp=S.enemy.hp,player=S.hero.hp,block=S.block;
        const item={id:inst.cid,cost};
        r.plays.push(item);
        return ()=>{
            item.damage=hp-S.enemy.hp;
            item.absorbed=S._cardImpact?.blocked || 0;
            item.heal=S.hero.hp-player;
            item.block=S.block-block;
            r.left=S.enemy.hp;
        };
    },
    open(){
        if(S.screen!=='fight'||!S.hero.hp||!S.enemy?.hp||S._finished||S._turnEnding||S._ultimateAnimating||
           Director.busy()||document.querySelector('#victory-overlay.active,#game-popover:popover-open'))return false;
        const now=this.current();
        if(!now)return false;
        Director.hideCard();
        now.left=S.enemy.hp;
        const foe=S.enemy;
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
        book.querySelector('strong').textContent=next;
        book.querySelector('header div span').textContent=status;
        for(const row of this.rounds.slice().reverse()){
            const panel=document.createElement('details');
            panel.open=row===now;
            const loss=Math.max(0,row.start-(row.left??row.start));
            panel.innerHTML=`<summary><b>Turn ${row.turn}</b><span>${row.plays.length} ${row.plays.length===1?'card':'cards'} · ${row.plays.reduce((s,p)=>s+p.cost,0)} Energy spent</span><em>${loss} HP removed</em></summary>`;
            if(row.plays.length){
                const played=document.createElement('div');
                played.className='bb-hand';
                for(const card of row.plays){
                    const details=[card.damage>0?card.damage+' damage':'',card.absorbed?card.absorbed+' absorbed':'',card.block>0?'+'+card.block+' Block':'',card.heal>0?'+'+card.heal+' HP':''].filter(Boolean);
                    const node=document.createElement('div');
                    node.innerHTML=`${cardArtwork(card.id)}<div><b>${CARDS[card.id].name}</b><small>${card.cost} Energy${details.length?' · '+details.join(' · '):''}</small></div>`;
                    played.append(node);
                }
                panel.append(played);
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
        G.popShow(foe.name+' · Battle log',book.outerHTML,null,'Return to battle');
        return true;
    }
};
