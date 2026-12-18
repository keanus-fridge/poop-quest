// A corridor visitor. Lending moves an existing copy, never creates a fourth
// action, consumes random numbers, or displaces the protected first draw.
const Margot = {
    stops:['n0','n3','n6'],
    eligible(state){
        return this.stops.includes(state.mapCurrent) && state.corrEnts?.some(o=>o.type==='enemy' && o.active);
    },
    offers(deck){
        // Use saved instance fields only. Journey can validate before installing S.
        const first=deck.at(-1)?.cid;
        const score=i=>(i.upgraded?6:0)+(i.boonInfused?4:0)+Math.min(i.masteryUses||0,6)+
            (['basic_punch','guard_up'].includes(i.cid)?0:2);
        const pool=deck.slice(0,-1).reverse().filter(i=>i.cid!==first).sort((a,b)=>score(b)-score(a));
        const result=[];
        for(const kind of ['attack','block','other','any','any']){
            const pick=pool.find(i=>{
                const type=CARDS[i.cid].type;
                return !result.some(c=>c.cid===i.cid) && (kind==='any'||type===kind||
                    (kind==='other' && !['attack','block'].includes(type)));
            });
            if(pick)result.push(pick);
            if(result.length===3)break;
        }
        return result;
    },
    place(stamp=false){
        document.getElementById('roll-scout')?.remove();
        if(!this.eligible(S) || !this.offers(S.deck).length)return;
        const pick=S.deck.find(i=>i.id===S._bookmark);
        const button=document.createElement('button');
        button.type='button';
        button.id='roll-scout';
        button.classList.toggle('marked',!!pick);
        if(stamp)button.classList.add('stamping');
        button.innerHTML=`<span class="margot-wings" aria-hidden="true"></span>
            <span class="roll-sign"><kbd>M</kbd> ${pick?CARDS[pick.cid].name:'Bookmark'}</span>`;
        button.setAttribute('aria-label','Margot, roll librarian. M to '+(pick?'change the bookmark on '+CARDS[pick.cid].name:'bookmark an opening card'));
        button.onclick=()=>this.open();
        document.getElementById('corr-viewport').appendChild(button);
        if(stamp) setTimeout(()=>button.classList.remove('stamping'),1480);
    },
    open(){
        if(S.screen!=='corridor'||S._leavingRoom||!this.eligible(S)||document.querySelector('#game-popover:popover-open'))return;
        const picks=this.offers(S.deck);
        if(!picks.length)return;
        clearMovementInput();
        mouseTargetX=null;
        corridorAction=null;
        G.corrMove(0);
        const quote={
            n0:'“Dog-ear my two-ply and I’ll dog-ear you.”',
            n3:'“The last borrower was a silverfish. We no longer lend mysteries.”',
            n6:'“This is the restricted section. Wash your paws.”'
        }[S.mapCurrent];
        const rows=picks.map((inst,i)=>{
            const c=cardDataForInstance(inst);
            const forged=[inst.upgraded?'Polished':'',c.masteryLevel===2?'Mastered':c.masteryLevel?'Seasoned':'',inst.boonInfused?'Sacred Ink':''].filter(Boolean).join(' · ');
            return `<button type="button" class="roll-option" aria-pressed="${inst.id===S._bookmark}">
                <span class="roll-paint">${Folio.art(inst.cid)}<kbd>${i+1}</kbd></span>
                <span class="roll-kind">${c.type} · ${c.cost} Energy</span>
                <strong>${CARDS[inst.cid].name}</strong>
                <span class="roll-rule">${Director.cardBrief(inst,c)}</span>
                ${forged?'<small>'+forged+'</small>':''}
                <span class="roll-pick">${inst.id===S._bookmark?'Remove bookmark':'Bookmark'}</span></button>`;
        }).join('');
        G.popShow('The Roll Library',`<section id="roll-library">
           <header><span class="margot-wings" aria-hidden="true"></span>
           <div><small>Margot · Keeper of the rolls</small><q>${quote.slice(1,-1)}</q>
           <p>Pick your <b>second card</b> against <b>${S._corridorEnemy.name}</b>. Your first draw stays <b>${CARDS[S.deck.at(-1).cid].name}</b>.</p></div></header>
           <div class="roll-shelf">${rows}</div>
           <footer>This fight only · Normal energy cost · Change it any time before combat</footer>
           </section>`,null,S._bookmark?'Keep bookmark':'Keep my draw');
        const panel=document.getElementById('roll-library');
        panel.querySelectorAll('.roll-option').forEach((el,i)=>el.onclick=()=>{
            if(!panel.closest(':popover-open') || !this.eligible(S))return;
            S._bookmark=S._bookmark===picks[i].id?null:picks[i].id;
            Journey.save();
            G.popOk();
            this.place(!!S._bookmark);
            document.getElementById('roll-scout')?.focus({preventScroll:true});
            SFX.play?.('block',.44);
        });
    },
    key(e,panel){
        if(!panel||e.altKey||e.ctrlKey||e.metaKey)return;
        const choices=[...panel.querySelectorAll('.roll-option')];
        if(e.code==='KeyM'||e.code==='Escape'){
            e.preventDefault();
            if(!e.repeat)G.popOk();
        }else if(/^[1-3]$/.test(e.key)){
            e.preventDefault();
            if(!e.repeat)choices[Number(e.key)-1]?.click();
        }else if(['ArrowLeft','ArrowRight'].includes(e.code)){
            e.preventDefault();
            const ix=choices.indexOf(document.activeElement);
            const next=ix<0?0:(ix+(e.code==='ArrowRight'?1:-1)+choices.length)%choices.length;
            choices[next].focus({preventScroll:true});
        }
    },
    deal(){
        S._bookDrawn=null;
        const id=S._bookmark;
        S._bookmark=null;
        if(!id||S.turn!==1||!this.eligible(S))return;
        const index=S.deck.findIndex(c=>c.id===id);
        if(index<0||index>=S.deck.length-1)return;
        const [card]=S.deck.splice(index,1);
        S.deck.splice(-1,0,card);
        S._bookDrawn=id;
        G.addLog('Margot slides '+CARDS[card.cid].name+' into slot 2.','sys');
    }
};
