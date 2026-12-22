// Three one-turn battles in the same engine as the campaign. Attempts and
// stamps live in this tab only. Never open a Journey slot for a puzzle.
const Spin={
    jobs:[
        {title:'The sock heist',foe:'Cat Ninja',hp:12,enemy:24,energy:3,gear:0,card:'basic_punch',
         hand:['basic_punch','guard_up','visual_analysis'],
         brief:'One turn   ·   Bring back Basic Punch',
         line:'One sock missing. Six tiny footprints. Two very smug eyes.',
         goal:'Defeat Cat Ninja in one turn. Play the Basic Punch that Cinderwing returns.',
         clue:'Scan before you punch. All three blows benefit, including the firebird. Guard Up completes the recipe.',
         order:'Visual Analysis → Basic Punch → Guard Up. Press D, then 3. Return Basic Punch and play it again.',
         done:'Case closed. He was wearing it as a balaclava.'},
        {title:'Do not tumble dry',foe:'Sump Leviathan',hp:3,energy:1,gear:1,card:'guard_up',
         hand:['basic_punch','guard_up','flex'],echo:'precision',
         brief:'One Energy   ·   Bring back Guard Up',
         line:'A sea serpent has taken the drain. The bath mat is already at half mast.',
         goal:'Parry Riptide without losing HP. Play the Guard Up that Cinderwing returns, then end the turn.',
         clue:'Precision Cut left an Attack echo last turn. Spend your only Energy on defense. Gut Flex costs nothing.',
         order:'Guard Up → Gut Flex. Press D, then 3. Return Guard Up, play it for free and end the turn.',
         done:'The bath mat holds. The serpent asks to speak to the manager.'},
        {title:'The last clean roll',foe:'The Hush',hp:1,energy:3,gear:2,card:'cleanse',stress:13,
         hand:['cleanse','guard_up','cleanse','basic_punch'],
         brief:'One HP   ·   Seal the eclipse and clear your Stress',
         line:'Someone has just slid a single square of paper under the door.',
         goal:'Seal Final Eclipse at 1 HP. Play Cinderwing’s free Cleanse and end the turn at zero Stress.',
         clue:'Save one Cleanse for after the summon. Static Charge gives you the last Energy you need. The fifth card earns Clean Sweep.',
         order:'Cleanse → Guard Up → Basic Punch. Press D, then 3. Return Cleanse. Play both copies and end the turn.',
         done:'The eclipse passes. From the next stall comes a very quiet “thanks”.'}
    ],
    cleared:new Set(),
    job(i){return i>=Overture.first?Overture.shows[i-Overture.first]:i>=3?Encore.acts[i-3]:this.jobs[i]},
    bill(i){return i>=Overture.first?'Double Feature   /   One turn':(i>=3?'Grand Finale':'Laundry Night')+'   /   '+this.job(i).title},
    mount(){
        const button=document.createElement('button');
        button.type='button';
        button.id='wash-ticket';
        button.setAttribute('aria-haspopup','dialog');
        button.innerHTML='<i aria-hidden="true"></i><span><b>Laundry Night</b><small>3 one-turn puzzles  ›</small></span>';
        document.getElementById('s-title').append(button);
        button.onclick=()=>{if(S.screen==='title'&&!G._enteringHouse)this.open(0)};
        const panel=document.createElement('dialog');
        panel.id='wash-board';
        panel.setAttribute('aria-labelledby','wash-name');
        document.body.append(panel);
        this.panel=panel;
        panel.addEventListener('cancel',e=>{e.preventDefault();this.back()});
        panel.addEventListener('keydown',e=>{
            e.stopPropagation();
            // Consume Escape while replacing a nested guide. Repeated native
            // dialog cancellation can otherwise dismiss the parent as well.
            if(e.key==='Escape'){
                e.preventDefault();
                if(!e.repeat)this.back();
                return;
            }
            if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
            if(this.mode==='preview'){
                if(this.index>=Overture.first)return Overture.keys(e);
                if(this.index>=3)return Encore.keys(e);
                const d=({ArrowLeft:-1,ArrowRight:1})[e.key];
                if(d||/^[123]$/.test(e.key)){
                    e.preventDefault();
                    this.open(d?(this.index+d+3)%3:Number(e.key)-1);
                }
            }
        });
        const direct=new URLSearchParams(location.search).get('spin');
        Encore.mount();
        Overture.mount();
        if(S.screen==='title'&&/^[123]$/.test(direct))this.open(Number(direct)-1);
    },
    back(){
        if(this.mode==='program'||this.mode==='gallery'){
            const mode=this.mode;
            Overture.open(this.index-Overture.first);
            this.panel.querySelector('[data-'+mode+']').focus({preventScroll:true});
            return;
        }
        if(this.mode==='pause'){this.panel.close();return}
        this.leave();
    },
    leave(){
        if(typeof Progression!=='undefined'&&Progression._savedRun){
            return Progression.restoreMapAfterPuzzle(false);
        }
        this.panel.close();
        if(S._spin){
            Dojo.stopActor();
            Director.hideCard();
            Director.queueList=[];
            const button=document.getElementById('btn-flush');
            button.textContent=this.flushLabel;
            button.title=this.flushTitle;
            document.getElementById('s-fight').classList.remove('wash-attempt');
            S=newState();
            window.S=S;
            S.screen='fight';
            G.show('title');
        }
        const trial=this.index>=3;
        if(['spin','finale','overture'].some(k=>new URLSearchParams(location.search).has(k))){
            const url=new URL(location.href);
            url.searchParams.delete('spin');
            url.searchParams.delete('finale');
            url.searchParams.delete('overture');
            history.replaceState(history.state,'',url);
        }
        const ticket=document.getElementById('wash-ticket');
        if(this.cleared.size)ticket.querySelector('small').textContent=this.cleared.size+' / 3 cleared this visit  ›';
        (trial?document.getElementById('encore-ticket'):ticket).focus({preventScroll:true});
    },
    open(i,mode='preview',result=null){
        if(i>=Overture.first)return Overture.open(i-Overture.first,mode,result);
        if(i>=3)return Encore.open(i-3,mode,result);
        if(!this.jobs[i])return;
        const el=this.panel, job=this.jobs[i];
        const paused=mode==='pause',done=mode==='result',won=!!result?.win;
        if(mode==='preview')this.prepare(i);
        const all=this.cleared.size===3;
        const next=[1,2,3].map(n=>(i+n)%3).find(n=>!this.cleared.has(n));
        this.index=i;
        this.mode=mode;
        const hero=won?'assets/sprites/cinderwing.webp':this.foe(job).sheet;
        const action=paused?'Resume':done?(won?all?'Back to title':'Next puzzle':'Try again'):'Start puzzle';
        const copy=done?(won?job.done:result.feedback):paused?job.clue:job.line;
        const stamp=done?(won?(all?'All three loads clean':'Stamp earned'):'One more spin'):paused?'Hint  /  One turn':'One-turn puzzle';
        const picks=this.jobs.map((j,n)=>`<button type="button" data-job="${n}" aria-pressed="${i===n}">
            <small>${this.cleared.has(n)?'✓ Clear':('0'+(n+1))}</small> ${j.foe}</button>`).join('');
        const eyebrow=done?result.facts:paused?'Your turn is paused':job.hp+' HP   ·   '+job.energy+' Energy'+(job.stress?'   ·   '+job.stress+' Stress':'')+(job.echo?'   ·   Attack echo':'');
        const plays=BattleBook.rounds?.at(-1)?.plays||[];
        const sequence=done?plays.map(p=>p.id):job.hand;
        const moves=done&&BattleBook.rounds.some(r=>r.moves?.length);
        const text=done?won?['Visual Analysis boosts every hit that follows, even the firebird.',
            'Down Comforter anchored your Block. Riptide stripped nothing and your guard caught the whole surge.',
            'Static Charge paid for a second Cleanse. The free copy brought Clean Sweep within reach.'][i]:job.clue:
            i===1?'Your Attack echo is ready. Add a Block and a Skill. Press <kbd>D</kbd> then <kbd>3</kbd> and choose a discard.':
            'Play an Attack, a Block and a Skill. Press <kbd>D</kbd> then <kbd>3</kbd> and choose a discard.';
        const hints=`<details><summary>Show a solution</summary><p>${job.order}</p></details>`;
        el.innerHTML=`<section class="wash-stage">
            <div class="wash-sky"><strong>Laundry Night</strong>
            <i aria-hidden="true" class="wash-actor ${won?'wash-phoenix':i===2?'wash-hush':''}" style="background-image:url('${hero}')"></i>
            <em>${copy}</em></div>
            <div class="wash-body">
            <header><span>${stamp}  ·  0${i+1}</span><b>${this.cleared.size} / 3 clear</b></header>
            <h2 id="wash-name">${job.title}</h2>
            <div class="wash-facts">${eyebrow}</div>
            <p class="wash-goal">${done&&won?(all?'Three loads clean. Cinderwing has found your other sock.':'Puzzle cleared. Your next load is ready.'):job.goal}</p>
            <div class="wash-hand" aria-label="${done?'Cards played in order':'Opening hand'}">${sequence.map((cid,n)=>`<span>${Folio.art(cid)}<b>${CARDS[cid].name}</b>${done?`<small>${n+1} · ${plays[n].cost?plays[n].cost+' Energy':'Free'}</small>`:''}</span>`).join('')}</div>
            <p class="wash-how">${text}</p>
            ${!done&&!paused?`<nav aria-label="Select a puzzle">${picks}</nav>`:won?'':hints}
            <footer>
            <button type="button" data-start>${action}  ›</button>
            ${mode==='preview'?'<button type="button" data-overture title="Start with a full Limit and three Duel echoes">Double Feature</button>':''}
            ${moves?'<button type="button" data-encore>Watch turn</button>':''}
            ${paused||won?'<button type="button" data-again>Retry</button>':''}
            ${paused||done?'<button type="button" data-list>Puzzles</button>':''}
            ${won&&all?'':'<button type="button" data-leave>Title</button>'}
            </footer>
            <small class="wash-no-save">${!done&&!paused?'← → to choose   ·   ':''}Practice only   ·   Your saved run stays put</small>
            </div></section>`;
        const bind=(sel,f)=>{const b=el.querySelector(sel);if(b)b.onclick=f};
        bind('[data-start]',()=>paused?this.back():won?(all?this.leave():this.open(next)):this.start(i));
        bind('[data-overture]',()=>Overture.open(0));
        bind('[data-encore]',()=>{
            el.close();
            const restore=()=>this.open(i,mode,result);
            if(!BattleBook.open(true,restore))restore();
        });
        bind('[data-again]',()=>this.start(i));
        bind('[data-list]',()=>this.open(i));
        bind('[data-leave]',()=>this.leave());
        for(const b of el.querySelectorAll('[data-job]'))b.onclick=()=>this.open(Number(b.dataset.job));
        if(!el.open)el.showModal();
        el.querySelector('[data-start]').focus({preventScroll:true});
    },
    foe(job){return job.foe===Duel.guardian.name?Duel.guardian:ENEMIES.find(e=>e.name===job.foe)},
    // A cold disk can otherwise paint only the foe for the first second.
    // Keep the briefing up until both actors and the matching hall decode.
    prepare(i){
        if(this.ready?.i===i)return this.ready.pending;
        const job=this.job(i),foe=this.foe(job);
        const hall=foe===Duel.guardian?'bg_ninth_stall':foe.tidal?'belfry':foe.name==='Cat Ninja'?'moon-dojo':'dc-arena';
        const src=[Journey.weapons()[job.gear].visualSheet,foe.sheet,'assets/'+hall+'.webp'];
        if(job.pair)src.push(...Encore.sheets(job));
        if(!job.pair||job.festival)src.push('assets/vow-ancients.webp','assets/sprites/overture-spells.webp',
            'assets/sprites/refill.webp','assets/sprites/deluge.webp','assets/sprites/cinderwing.webp',
            'assets/sprites/phoenix-spells.webp','assets/sea-of-porcelain.webp','assets/three-ply-archive.webp','assets/last-laundry.webp');
        if(!job.pair)src.push('assets/sprites/applause-spells.webp');
        const images=[...new Set(src)].map(url=>{
            const img=new Image();
            img.fetchPriority='high';
            img.src=url;
            return img;
        });
        const pending=Promise.all(images.map(img=>img.decode())).then(()=>true,()=>false);
        this.ready={i,images,pending};
        return pending;
    },
    async start(i){
        const job=this.job(i),el=this.panel.querySelector('[data-start]');
        if(!job || !this.panel.open||!el||el.hasAttribute('aria-busy'))return;
        SFX.init();
        el.setAttribute('aria-busy','true');
        el.textContent='Entering…';
        const loaded=await this.prepare(i);
        // Escape and choosing another puzzle both cancel this attempt.
        if(!this.panel.open||!el.isConnected||this.index!==i)return;
        if(!loaded){
            this.ready=null;
            el.removeAttribute('aria-busy');
            el.textContent='Retry loading';
            this.panel.querySelector('.wash-facts').textContent='Couldn’t load the arena. Check the game drive and try again.';
            return;
        }
        this.panel.close();
        Director.hideCard();
        if(S._spin)Dojo.stopActor();
        else{
            const button=document.getElementById('btn-flush');
            this.flushLabel=button.textContent;
            this.flushTitle=button.title;
        }
        // No cottage, corridor or checkpoint. Use the normal draw, pricing,
        // targeting, input queues and animation callbacks for every play.
        S=newState();
        window.S=S;
        S._spin={i};
        S._throneApplied=true;
        Legacy.begin({wins:0});
        S.difficulty='chill';
        S.mapCurrent=job.node||['n0','n3','n10'][i];
        if(job.pair)S.companions=job.pair.map(id=>COMPANIONS[id]);
        S._corridorEnemy=this.foe(job);
        S._weaponChoices=Journey.weapons();
        S.weapon=S._weaponChoices[job.gear].id;
        S.maxEnergy=job.energy;
        S.hero.hp=S.hero.maxHp=job.hp;
        S.deck=job.hand.map(mkInst).reverse();
        document.getElementById('s-fight').classList.add('wash-attempt');
        G.startFight(false,'e1');
    },
    deal(){
        // Deal the puzzle after opening triggers and before the first render.
        // The banked Attack in puzzle two is a real discarded instance.
        const {i}=S._spin,job=this.job(i);
        if(job.festival)return Overture.deal(job);
        if(job.pair)return Encore.deal(job);
        if(job.echo){
            const echo=mkInst(job.echo);
            S.discard.push(echo);
            Duel.record(echo);
            G.addLog(CARDS[job.echo].name+' carried over from last turn.','sys');
        }
        if(job.enemy)S.enemy.hp=S.enemy.maxHp=job.enemy;
        S.stress=job.stress||0;
        if(i===2)S.enemy.phaseIdx=1;
        G.addLog(job.goal,'sys');
    },
    cue(){
        const {i,replayed}=S._spin,job=this.job(i);
        if(job.festival)return Overture.cue();
        if(job.pair)return Encore.cue(job);
        const name=CARDS[job.card].name;
        if(S.duel.used&&S.duel.used!=='phoenix')return 'Duel spent   ·   F to retry with Cinderwing';
        if(S._revivedCard)return S.hand.find(c=>c.id===S._revivedCard)?.cid===job.card?
            'Play the free '+name+'   ·   0 Energy':'Needed '+name+'   ·   F to retry';
        if(replayed!==undefined&&replayed!==job.card)return 'Needed '+name+'   ·   F to retry';
        if(replayed)return i===0?'Finish Cat Ninja this turn':i===1?'Anchor set   ·   End turn to parry':
            S.stress>0?'Eclipse sealed   ·   Clear '+S.stress+' Stress':'Eclipse sealed   ·   End turn';
        if(Duel.trinity())return 'D then 3    ·    Bring back '+name;
        if(!S.hand.some(c=>G.handCost(c,cardDataForInstance(c))<=S.energy))
            return 'Out of plays   ·   F for a hint or retry';
        return ['Beat Cat Ninja   ·   Revive Basic Punch','Parry Riptide   ·   Attack echo banked','Seal the Eclipse   ·   Finish at zero Stress'][i];
    },
    pause(){
        if(!S._spin||S._finished||S._turnEnding||S._ultimateAnimating||Director.busy()||
            document.querySelector('dialog[open],#game-popover:popover-open'))return;
        Director.hideCard();
        this.open(S._spin.i,'pause');
    },
    finish(reason,phase){
        if(!S._spin||S._finished)return;
        const {i,replayed}=S._spin,job=this.job(i),alive=S.hero.hp>0;
        S._finished=true;
        S._turnEnding=true;
        Director.queueList=[];
        Director.hideCard();
        if(job.festival)return Overture.finish(job,i-Overture.first);
        if(job.pair)return Encore.finish(job,i-3,reason);
        const win=alive&&replayed===job.card&&(
            i===0?reason==='win':i===1?S.riposteTurn===S.turn+1:phase?.interrupted&&S.stress===0);
        const facts=[S.cardsPlayedThisTurn+' cards',i===0?S.enemy.hp+' enemy HP':i===1?Math.max(0,S.hero.hp)+' HP left':S.stress+' Stress',
            S.duel.used==='phoenix'?'Cinderwing':S.duel.used?'Duel spent':'Duel unused'].join('   ·   ');
        const feedback=!S.duel.used?'The dryer is cold. Play all three card types, then summon Cinderwing.':
            S.duel.used!=='phoenix'?'One Duel per fight. Save it for Cinderwing, the third summon.':
            replayed!==job.card?'Choose '+CARDS[job.card].name+' in the dryer and play the returned card for free.':
            i===0?'The ninja escaped. Scan first so both punches get the damage bonus.':
            i===1?'Riptide slipped through. End your turn with an anchored guard.':
            'Still stressed. Spend the bonus Energy on the second Cleanse before ending the turn.';
        if(win)this.cleared.add(i);
        if(win&&typeof Progression!=='undefined'&&Progression._savedRun){
            setTimeout(()=>Progression.restoreMapAfterPuzzle(true),Director.reduced()?0:460);
            return;
        }
        const attempt=S;
        setTimeout(()=>{
            if(attempt!==S||S.screen!=='fight')return;
            Dojo.stopActor();
            this.open(i,'result',{win,feedback,facts});
            (win?[392,494,587,784,988]:[294,220]).forEach((n,j)=>Director.tone(n,n,.56,.067,.105*j));
        },Director.reduced()?0:540);
    }
};
window.addEventListener('DOMContentLoaded',()=>Spin.mount());
