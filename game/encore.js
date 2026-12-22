// A ten-act matinee, sharing campaign combat and the no-save practice lifecycle
// with Laundry Night. Each scenario banks a specific amount of Limit charge.
const Encore={
    stamps:new Set(),
    acts:[
        {title:'The electric toothbrush',pair:['paper_mouse','storm_owl'],foe:'Gut Goblin',
            hp:12,enemy:51,guard:9,energy:1,gear:0,charge:4,
            hand:['basic_punch','visual_analysis','guard_up'],
            line:'The goblin has been brushing for six hours. He’s down to the original tile.',
            brief:'Punch through 9 Block and 51 HP',
            clue:'Your duo strikes seven times. Make that one Energy help every single hit.',
            order:'Visual Analysis → Static Scrub (R).',done:'The tiles are spotless. Your toothbrush has unionized.'},
        {title:'The velvet rope',pair:['cat_basic','moss_rabbit'],foe:'Cat Ninja',
            hp:4,enemy:38,energy:2,gear:0,charge:2,needBlock:19,
            hand:['basic_punch','guard_up','visual_analysis'],
            line:'The bouncer needs proof you’re on the guest list. A bathrobe does not count.',
            brief:'Win with at least 19 Block',
            clue:'Briar Claws rewards an attack after a guard. Moonlit Genesis adds another five Block.',
            order:'Guard Up → Basic Punch → Moonlit Genesis (R).',done:'You made the list. The plunger has a plus-one.'},
        {title:'Nine lives in a hurry',pair:['cat_basic','star_fox'],foe:'Bloat Spirit',
            hp:10,enemy:49,energy:2,gear:1,charge:1,stress:3,calm:true,
            hand:['basic_punch','cleanse','grease_slick','guard_up'],
            line:'Someone scared the air freshener. It’s haunting the small hours.',
            brief:'Win at zero Stress',
            clue:'Shooting Stars refunds one Energy after two attacks. Save that Energy for your nerves.',
            order:'Basic Punch → Grease Slick → Cleanse → Cataclysmic Constellation (R).',done:'The spirit has moved on. The scent of artificial peach remains.'},
        {title:'The porcelain bunker',pair:['cat_basic','storm_owl'],foe:'Cistern Warden',
            hp:10,enemy:90,guard:8,energy:2,gear:2,charge:2,node:'n3',
            hand:['grease_bomb','vuln_strike','visual_analysis'],
            line:'A municipal beetle has declared your bathroom a fortified historic site.',
            brief:'Get through 98 points of armor and HP',
            clue:'Exposure and a scan stack. Amplify every strike before the claws come down.',
            order:'Visual Analysis → Expose Flaw → Thunderclaw Parade (R).',done:'The fort is open to visitors. Tours are strictly single file.'},
        {title:'The emergency roll',pair:['cat_basic','paper_mouse'],foe:'Tummy Troll',
            hp:2,enemy:18,energy:2,gear:0,charge:3,needHP:14,
            hand:['precision','visual_analysis','basic_punch','flex'],
            line:'The troll took the last roll and left a handwritten IOU. You are in no condition to negotiate.',
            brief:'Recover to 14 HP before the knockout',
            clue:'Only Pip can heal you enough. Power up a single expensive card to do the damage.',
            order:'Gut Flex → Pip’s Sanctified Spin Cycle (W) → Precision Cut.',done:'The debt is settled, with two sheets of interest.'},
        {title:'Midnight in bloom',pair:['moss_rabbit','star_fox'],foe:'Sludge Slug',
            hp:8,enemy:44,energy:2,gear:1,charge:1,stress:4,calm:true,
            hand:['flex','cleanse','visual_analysis','precision'],
            line:'The slug offers a lavender bath. It will need the room for the next nine years.',
            brief:'Win at zero Stress',
            clue:'Night Garden clears one extra Stress on your third play. Make room for a scan.',
            order:'Cleanse → Gut Flex → Visual Analysis → Eclipse Garden (R).',done:'The slug is asleep. You have the place until spring.'},
        {title:'The two-ply clinic',pair:['moss_rabbit','paper_mouse'],foe:'Cramp Demon',
            hp:1,enemy:30,energy:2,gear:0,charge:2,needHP:14,
            hand:['fiber_shield','visual_analysis','grease_bomb'],
            line:'The cramp demon has a clipboard, a bill and absolutely no medical training.',
            brief:'Recover from 1 to 14 HP and win',
            clue:'Two Ply and Bramble’s shield both heal on your first guard. A scan multiplies all three blooms.',
            order:'Fiber Shield → Visual Analysis → Sanitation Bloom (R).',done:'The clinic has prescribed an afternoon off.'},
        {title:'Foam at the mouth',pair:['paper_mouse','star_fox'],foe:'Mireglass Oracle',
            hp:7,enemy:61,energy:2,gear:2,charge:3,node:'n3',
            hand:['precision','vuln_strike','basic_punch','guard_up'],
            line:'The Oracle sees a dangerous future. Specifically, a wet floor sign falling over.',
            brief:'Break the mirror before it answers',
            clue:'Expose first, then strike while the defense is down. Check U after each card.',
            order:'Expose Flaw → Basic Punch → Soap Orbit (R).',done:'The Oracle predicts a clean getaway. For once she’s right.'},
        {title:'The rain check',pair:['moss_rabbit','storm_owl'],foe:'Sump Leviathan',
            hp:5,enemy:61,guard:3,energy:2,gear:1,charge:1,node:'n3',needBlock:13,
            hand:['guard_up','visual_analysis','basic_punch','precision'],
            line:'The drain is making whale noises again. This time it wants an encore.',
            brief:'Win with at least 13 Block',
            clue:'Rain Barrel pays for a third card if you play a skill before your guard. Volt can weaken the serpent.',
            order:'Visual Analysis → Guard Up → Basic Punch → Verdant Tempest Requiem (R).',done:'The serpent bows. Sixteen neighboring drains applaud.'},
        {title:'The last flush of dawn',pair:['star_fox','storm_owl'],foe:'Cat Ninja',
            hp:3,enemy:135,guard:9,energy:1,gear:0,charge:0,
            hand:['vuln_strike','visual_analysis','overclock','weakening_blow','precision'],
            line:'The ninja has stolen the sun. He thought it was the little light above the mirror.',
            brief:'Build all four charges from scratch',
            clue:'Overclock funds three one-Energy cards. Stack a scan, exposure and weakness before you spend the charge.',
            order:'Overclock → Visual Analysis → Expose Flaw → Lethargic Slap → Supernova Stormbreak (R).',done:'The sun is back. So is your reflection. Both need a moment.'}
    ],
    mount(){
        // The small icons are frames of the same four battle atlases.
        // Begin decoding on the title so the chooser is complete on entry.
        this.artwork=['a','b','c','d'].map(key=>{
            const img=new Image();
            img.fetchPriority='low';
            img.src='assets/sprites/finale-'+key+'-spells.webp';
            img.decode().catch(()=>{});
            return img;
        });
        const ticket=document.createElement('button');
        ticket.type='button';
        ticket.id='encore-ticket';
        ticket.setAttribute('aria-haspopup','dialog');
        ticket.innerHTML='<i aria-hidden="true"></i><span><b>Grand Finale</b><small>10 party trials  ›</small></span>';
        document.getElementById('s-title').append(ticket);
        ticket.onclick=()=>{if(S.screen==='title'&&!G._enteringHouse)this.open(this.next(-1)??0)};
        const params=new URLSearchParams(location.search);
        const id=Number(params.get('finale'));
        if(!params.has('spin')&&S.screen==='title'&&Number.isInteger(id)&&id>=1&&id<=this.acts.length)this.open(id-1);
    },
    keys(e){
        const d=({ArrowLeft:-1,ArrowRight:1})[e.key];
        if(!d&&!/^\d$/.test(e.key))return;
        e.preventDefault();
        const n=this.acts.length;
        this.open(d?(Spin.index-3+d+n)%n:(Number(e.key)||10)-1);
    },
    next(i){
        const n=this.acts.length;
        for(let j=1;j<=n;j++){
            const k=(i+j)%n;
            if(!this.stamps.has(k))return k;
        }
    },
    sheets(job){
        const rows=['hero',...job.pair,job.pair.join('|')].map(k=>Finale.score[k]);
        const urls=new Set(['assets/sprites/applause-spells.webp']);
        for(const id of ['hero',...job.pair])urls.add('assets/vow-'+Cinema.portraits[id][0]+'.webp');
        for(const [row,world] of rows){
            urls.add('assets/'+world+'.webp');
            urls.add('assets/sprites/'+Revue.art['finale'+row][0]+'.webp');
        }
        for(const sprite of Spin.panel.querySelectorAll('.en-pair i')){
            const src=getComputedStyle(sprite).backgroundImage.match(/^url\("(.+)"\)$/);
            if(src)urls.add(src[1]);
        }
        return [...urls];
    },
    open(i,mode='preview',result=null){
        const job=this.acts[i],panel=Spin.panel;
        if(!job)return;
        Spin.index=i+3;
        Spin.mode=mode;
        const paused=mode==='pause',done=mode==='result',won=!!result?.win;
        const key=job.pair.join('|'),pair=job.pair.map(id=>COMPANIONS[id]),duo=DUO_ULTIMATES[key];
        const people=pair.map(c=>c.name).join(' & ');
        const next=this.next(i),all=next===undefined;
        const prompt=paused?'Resume':done?(won?(all?'Back to title':'Next act'):'Try again'):'Start trial';
        const story=won?Finale.score[key][3]:paused?job.clue:done?result.feedback:job.line;
        const tip=won?(all?'Ten acts cleared. Take a bow, Your Royal Flush.':job.done):
            paused||done?job.clue:'Use <kbd>U</kbd> to compare Limits. <kbd>Q</kbd> and <kbd>W</kbd> call each partner. <kbd>R</kbd> casts their duo at 4 charge.';
        const hand=done?BattleBook.rounds.at(-1)?.plays.map(c=>c.id)||[]:job.hand;
        const moves=done&&BattleBook.rounds.some(r=>r.moves?.length);
        const badge=String(i+1).padStart(2,'0');
        const status=won?'Cleared':done?'Try again':paused?'Hint':'One turn';
        panel.innerHTML=`<section class="wash-stage encore-stage">
            <div class="wash-sky">
            <strong>Grand Finale</strong>
            <div class="en-pair" aria-hidden="true">${pair.map(c=>'<i class="companion-frame-'+c.id+'"></i>').join('')}</div>
            <div class="en-duo"><b>${people}</b><span>${duo.name}</span></div>
            <em>${story}</em></div>
            <div class="wash-body">
            <header><span>Act ${badge}   ·   ${status}</span><b>${this.stamps.size} / 10 clear</b></header>
            <h2 id="wash-name">${job.title}</h2>
            <div class="wash-facts">${done?result.facts:job.hp+' HP   ·   '+job.energy+' Energy   ·   '+job.charge+' / 4 charged'+(job.stress?'   ·   '+job.stress+' Stress':'')}</div>
            <p class="wash-goal">${won?result.name+'   ·   '+result.strikes:'Use a Limit and defeat '+job.foe+' this turn. '+job.brief+'.'}</p>
            <div class="wash-hand" aria-label="${done?'Cards played':'Opening hand'}">${hand.map(cid=>`<span>${Folio.art(cid)}<b>${CARDS[cid].name}</b></span>`).join('')}</div>
            <p class="wash-how">${tip}</p>
            ${mode==='preview'?`<nav aria-label="Choose a party">${this.acts.map((j,n)=>`<button type="button" aria-pressed="${i===n}" data-act="${n}" title="${j.pair.map(k=>COMPANIONS[k].name).join(' & ')} · ${j.title}" aria-label="Act ${n+1}, ${j.title}${this.stamps.has(n)?', cleared':''}"><i aria-hidden="true"></i><small>${this.stamps.has(n)?'✓ ':''}${n+1}</small></button>`).join('')}</nav>`:
                won?'':'<details><summary>Show a solution</summary><p>'+job.order+'</p></details>'}
            <footer>
            <button type="button" data-start>${prompt}  ›</button>
            ${mode==='preview'?'<button type="button" data-overture title="Start with a full Limit and three Duel echoes">Double Feature</button>':''}
            ${moves?'<button type="button" data-encore>Watch turn</button>':''}
            ${paused||won?'<button type="button" data-again>Retry</button>':''}
            ${paused||done?'<button type="button" data-list>All acts</button>':''}
            ${won&&all?'':'<button type="button" data-leave>Title</button>'}
            </footer>
            <small class="wash-no-save">${mode==='preview'?'← → or 1–0 to choose   ·   ':''}Practice only   ·   Campaign saves untouched</small>
            </div></section>`;
        panel.querySelector('.wash-sky').style.setProperty('--sky',"url('"+new URL('assets/'+Finale.score[key][1]+'.webp',document.baseURI).href+"')");
        for(const button of panel.querySelectorAll('[data-act]')){
            const n=Number(button.dataset.act),row=Finale.score[this.acts[n].pair.join('|')][0];
            Revue.glyph(button.querySelector('i'),'finale'+row);
            button.onclick=()=>this.open(n);
        }
        const bind=(sel,fn)=>{const b=panel.querySelector(sel);if(b)b.onclick=fn};
        bind('[data-start]',()=>paused?Spin.back():won?(all?Spin.leave():this.open(next)):Spin.start(i+3));
        bind('[data-again]',()=>Spin.start(i+3));
        bind('[data-list]',()=>this.open(i));
        bind('[data-leave]',()=>Spin.leave());
        bind('[data-overture]',()=>Overture.open(i));
        bind('[data-encore]',()=>{
            panel.close();
            const restore=()=>this.open(i,mode,result);
            if(!BattleBook.open(true,restore))restore();
        });
        if(!panel.open)panel.showModal();
        if(mode==='preview')Spin.prepare(i+3);
        panel.querySelector('[data-start]').focus({preventScroll:true});
    },
    deal(job){
        S.enemy.hp=S.enemy.maxHp=job.enemy;
        S.enemy.block=job.guard||0;
        S.hero.maxHp=24;S.hero.hp=job.hp;
        S.stress=job.stress||0;
        S.pounceCharge=job.charge;
        G.addLog('Use a Limit and defeat '+job.foe+' this turn. '+job.brief+'.','sys');
        G.syncEnemyIntent();
    },
    cue(job){
        const remaining=4-S.pounceCharge;
        const hint=S.pounceUsedThisTurn?'Finish this turn':!remaining?'U  Compare Limits':remaining+' to Duo';
        return job.brief+'   ·   '+hint;
    },
    finish(job,i,reason){
        const cast=BattleBook.current()?.moves?.find(m=>m.limit);
        const feedback=S.hero.hp<=0?'You ran out of HP.':reason!=='win'?'The curtain fell with '+S.enemy.hp+' enemy HP left.':
            !cast?'You won without casting a Limit.':job.calm&&S.stress>0?'Still carrying '+S.stress+' Stress.':
            job.needHP>S.hero.hp?'You needed '+job.needHP+' HP.':job.needBlock>S.block?'You needed '+job.needBlock+' Block.':'';
        const win=!feedback;
        if(win){
            this.stamps.add(i);
            document.querySelector('#encore-ticket small').textContent=this.stamps.size+' / 10 clear this visit  ›';
            if(typeof Progression!=='undefined'&&Progression._savedRun){
                setTimeout(()=>Progression.restoreMapAfterPuzzle(true),Director.reduced()?0:460);
                return;
            }
        }
        const facts=[S.cardsPlayedThisTurn+(S.cardsPlayedThisTurn===1?' card':' cards'),Math.max(0,S.hero.hp)+' HP',S.block+' Block',S.stress+' Stress'].join('   ·   ');
        const attempt=S;
        setTimeout(()=>{
            if(attempt!==S||S.screen!=='fight')return;
            Dojo.stopActor();
            const count=cast?.hits.length;
            this.open(i,'result',{win,feedback,facts,name:cast?.name,strikes:count?count+(count===1?' hit':' hits'):'Party support'});
            (win?[330,494,660,784,988]:[294,220]).forEach((n,j)=>Director.tone(n,n,.56,.067,.105*j));
        },Director.reduced()?0:540);
    }
};
