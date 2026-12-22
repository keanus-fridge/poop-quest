// Double Feature. Play a real Limit and Duel together on the existing
// practice stage. All high scores and cast records last only for this tab.
const Overture={
    first:Spin.jobs.length+Encore.acts.length,
    shows:Encore.acts.map(({pair})=>({
        pair,festival:true,title:'Double Feature',foe:Duel.guardian.name,
        node:'n10',charge:4,gear:0,energy:2,hp:19,stress:2,enemy:444,
        hand:['visual_analysis','vuln_strike','fiber_shield'],
        brief:'Use a Limit and a Duel, then end the turn.'
    })),
    best:new Map(),
    played:new Set(),
    crowns:new Set(),
    mount(){
        const args=new URLSearchParams(location.search);
        if(S.screen!=='title'||args.has('spin')||args.has('finale'))return;
        const n=Number(args.get('overture'));
        if(Number.isInteger(n)&&n>=1&&n<=this.shows.length)this.open(n-1);
    },
    keys(e){
        const dir=({ArrowLeft:-1,ArrowRight:1})[e.key];
        if(!dir&&!/^\d$/.test(e.key))return;
        e.preventDefault();
        const n=this.shows.length;
        this.open(dir?(Spin.index-this.first+dir+n)%n:(Number(e.key)||10)-1);
    },
    // Each program entry points to a real, playable setup. A requested
    // solo keeps the current partner whenever they can already perform it.
    program(i){
        const panel=Spin.panel;
        Spin.mode='program';
        const team=this.shows[i].pair;
        const names=ids=>ids.map(id=>COMPANIONS[id].name).join(' & ');
        const limits=Object.entries(Finale.score).map(([id,[row]])=>{
            const ids=id.split('|'),solo=ids.length===1;
            const n=id==='hero'||solo&&team.includes(id)?i:
                this.shows.findIndex(show=>ids.every(member=>show.pair.includes(member)));
            const party=this.shows[n].pair;
            const key=!solo?'R':id==='hero'?'P':party[0]===id?'Q':'W';
            const name=!solo?DUO_ULTIMATES[id].name:id==='hero'?'PAW-SLAM':COMPANIONS[id].ultimateName;
            return {n,name,spell:'finale'+row,art:'finale'+row,guide:key+'  ·  '+(id==='hero'?'Hero':names(ids)),hint:'Press '+key+' for '+name+'. Then D to summon or revive.'};
        });
        const rituals=[
            ['wave','tidejaw','Porcelain Deluge','D → 2','Cerulean'],
            ['ward','decree','The Forbidden Refill','D → 1','Sir Hex'],
            ['firebird','firefall','Hot off the Press','D → 3','Basic Punch'],
            ['aegis','aegis','Down Comforter','D → 3','Guard Up'],
            ['quill','quill','Static Charge','D → 3','Cleanse'],
            ['wingroll','seraph','Back from the Drain','D','Revive a card']
        ].map(([spell,art,name,keys,target])=>({n:i,spell,art,name,guide:keys+'  ·  '+target,
            hint:keys+'  →  '+target+' for '+name+'. Then U to pick a Limit.'}));
        const moves=[...limits,...rituals];
        const section=(title,a,b)=>`<div><h3>${title}</h3>${moves.slice(a,b).map((move,j)=>`
            <button type="button" data-piece="${j+a}" class="${this.played.has(move.spell)?'ov-seen':''}">
                <i aria-hidden="true"></i><span><b>${move.name.toLowerCase()}</b><small>${move.guide}</small></span>
                ${this.played.has(move.spell)?'<em aria-label="Performed">✓</em>':''}
            </button>`).join('')}</div>`;
        panel.innerHTML=`<section class="ov-index">
            <header><span>Double Feature  ·  ${this.played.size} / 22 performed</span>
                <button type="button" data-back>Back to duos</button></header>
            <h2 id="wash-name">Pick a move</h2>
            <p>Choose a move to set up its party and controls. Finish the show to mark both moves here.</p>
            <div class="ov-pieces">
                ${section('Solo Limits',0,6)}${section('Duo Limits  I',6,11)}${section('Duo Limits  II',11,16)}${section('Duel',16,22)}
            </div>
        </section>`;
        panel.querySelector('[data-back]').onclick=()=>Spin.back();
        for(const button of panel.querySelectorAll('[data-piece]')){
            const piece=moves[Number(button.dataset.piece)];
            Revue.glyph(button.querySelector('i'),piece.art);
            button.onclick=()=>this.open(piece.n,'preview',null,piece.hint);
        }
        panel.querySelector('[data-back]').focus({preventScroll:true});
    },
    open(i,mode='preview',result,suggestion){
        const job=this.shows[i],panel=Spin.panel;
        if(!job)return;
        const index=i+this.first;
        Spin.index=index;
        Spin.mode=mode;
        const paused=mode==='pause',done=mode==='result',pick=mode==='preview';
        const team=job.pair.map(id=>COMPANIONS[id]),key=job.pair.join('|');
        const people=team.map(c=>c.name).join(' & ');
        const won=result?.win;
        const best=this.best.get(i);
        const title=pick?'Choose your duo':paused?'Take five':won?result.score+' applause':'One more take';
        const status=pick?'One turn':paused?'Paused':won?result.record?'New pair record':'Show complete':'Try again';
        const line=done?result.line:paused?'A summon seals the eclipse. Revival leaves it open. Tag in with Z or X for a free signature.':
            'The Hush booked the whole opera house. He only needed one stall.';
        const facts=done?result.facts:paused?this.cue():'4 / 4 Limit   ·   3 echoes   ·   2 Energy';
        const hint=done?result.moves:paused?'F returns here between moves. Resume to finish your turn, or start again.':
            suggestion||'Use <kbd>U</kbd> for Limits or <kbd>R</kbd> for the duo. Press <kbd>D</kbd> for Duel. After both, press <kbd>D</kbd> again for a free Crown Fusion.';
        const prompt=paused?'Resume':done?'Play again':'Start show';
        const art=[['refill','Sir Hex'],['deluge','Cerulean'],['cinderwing','Cinderwing']];
        const legend=art.map(([file,name],j)=>`<span><i style="background-image:url('assets/sprites/${file}.webp')" aria-hidden="true"></i><b>${j+1} · ${name}</b></span>`).join('');
        const choices=this.shows.map((show,n)=>{
            const names=show.pair.map(k=>COMPANIONS[k].name).join(' & ');
            const score=this.best.get(n);
            return `<button type="button" aria-pressed="${n===i}" data-pair="${n}" title="${names} · ${DUO_ULTIMATES[show.pair.join('|')].name}" aria-label="${names}${score!==undefined?', best '+score:''}"><i aria-hidden="true"></i><small>${score!==undefined?'✓ ':''}${n+1}</small></button>`;
        }).join('');
        panel.innerHTML=`<section class="wash-stage encore-stage ov-show">
            <div class="wash-sky">
                <strong>Double Feature</strong>
                <div class="en-pair" aria-hidden="true">${team.map(c=>'<i class="companion-frame-'+c.id+'"></i>').join('')}</div>
                <div class="en-duo"><b>${people}</b><span>${DUO_ULTIMATES[key].name}</span></div>
                <em>${line}</em>
            </div>
            <div class="wash-body">
                <header><span>${status} · ${this.best.size} / 10 pairs</span>
                    ${pick?' <button type="button" data-program>Move list · '+this.played.size+' / 22  ›</button>':'<b>'+this.played.size+' / 22 moves</b>'}</header>
                <h2 id="wash-name">${title}</h2>
                <div class="wash-facts">${facts}</div>
                <p class="wash-goal">${done?result.feedback:'Cast one Limit, use one Duel and end your turn alive.'}</p>
                <div class="ov-company">${legend}</div>
                <p class="wash-how">${hint}</p>
                ${pick?'<nav aria-label="Choose a duo">'+choices+'</nav>':''}
                <p class="ov-rule">Damage + 2 × Block left + 3 × HP gained${best!==undefined?' · Best '+best:''}</p>
                <footer>
                    <button type="button" data-start>${prompt}  ›</button>
                    ${done&&result.watch?'<button type="button" data-encore>Watch turn</button>':''}
                    ${paused?'<button type="button" data-again>Retry</button>':''}
                    ${pick?'<button type="button" data-gallery>Fusion guide</button>':''}
                    <button type="button" data-list>${pick?'Trials':'Duos'}</button>
                    <button type="button" data-leave>Title</button>
                </footer>
                <small class="wash-no-save">${pick?'← → or 1–0 to choose   ·   ':''}Scores last this visit   ·   Campaign saves untouched</small>
            </div></section>`;
        panel.querySelector('.wash-sky').style.setProperty('--sky',"url('"+new URL('assets/'+Finale.score[key][1]+'.webp',document.baseURI).href+"')");
        for(const button of panel.querySelectorAll('[data-pair]')){
            const n=Number(button.dataset.pair);
            Revue.glyph(button.querySelector('i'),'finale'+Finale.score[this.shows[n].pair.join('|')][0]);
            button.onclick=()=>this.open(n);
        }
        const on=(sel,fn)=>{const b=panel.querySelector(sel);if(b)b.onclick=fn};
        on('[data-start]',()=>paused?Spin.back():Spin.start(index));
        on('[data-program]',()=>this.program(i));
        on('[data-gallery]',()=>this.gallery(i));
        on('[data-again]',()=>Spin.start(index));
        on('[data-list]',()=>pick?Encore.open(i):this.open(i));
        on('[data-leave]',()=>Spin.leave());
        on('[data-encore]',()=>{
            panel.close();
            const restore=()=>this.open(i,mode,result);
            if(!BattleBook.open(true,restore))restore();
        });
        if(!panel.open)panel.showModal();
        if(pick)Spin.prepare(index);
        panel.querySelector('[data-start]').focus({preventScroll:true});
    },
    gallery(i){
        const panel=Spin.panel;
        Spin.mode='gallery';
        const subjects=Object.values(Crown.cast);
        const recipes=['D → 2','D → 1','D → 3 → a card','D → Revive a card'];
        const card=g=>{
            const n=g.index;
            const spell=(action,suffix)=>{
                const key='crown'+n+suffix;
                const played=this.crowns.has(key);
                return `<span class="cr-stamp ${played?'cr-seen':''}"><i data-fx="${key}"></i>
                    <span><small>${suffix==='Edge'?'1 · Strike':'2 · Ward'}${played?'   ✓':''}</small><b>${action[0]}</b></span></span>`;
            };
            return `<button type="button" data-guardian="${n}" style="--cr-ink:${g.color}">
                <strong>${g.name}</strong>
                <i class="cr-actor" style="background-image:url('assets/sprites/coronet-${g.id}.webp')"></i>
                <span class="cr-path">${g.source}<br>${recipes[n]}</span>
                ${spell(g.strike,'Edge')}${spell(g.ward,'Ward')}
            </button>`;
        };
        panel.innerHTML=`<section class="cr-gallery">
            <header><span>Double Feature · ${this.crowns.size} / 8 Crown spells</span>
                <button type="button" data-back>Back to duos</button></header>
            <h2 id="wash-name">Crown Fusion</h2>
            <p>Use a Limit and a Duel in one turn, then press <kbd>D</kbd> again. Choose a guardian to see the keys.</p>
            <div class="cr-roster">${subjects.map(card).join('')}</div>
            <p>Limit first gives +1 power per hit. Duel first gives +3 Block on Ward. Finish the show to mark the spell here.</p>
        </section>`;
        panel.querySelector('[data-back]').onclick=()=>Spin.back();
        for(const glyph of panel.querySelectorAll('[data-fx]'))Revue.glyph(glyph,glyph.dataset.fx);
        for(const button of panel.querySelectorAll('[data-guardian]')){
            const n=Number(button.dataset.guardian);
            button.onclick=()=>{
                const g=subjects[n];
                Crown.prepare(g);
                this.open(i,'preview',null,g.name+' · R for the duo, then '+recipes[n]+'. Press D again for Strike (1) or Ward (2).');
            };
        }
        panel.querySelector('[data-back]').focus({preventScroll:true});
    },
    deal(job){
        S.enemy.hp=S.enemy.maxHp=job.enemy;
        S.enemy.phaseIdx=1;
        S.hero.maxHp=32;
        S.hero.hp=job.hp;
        S.stress=job.stress;
        S.pounceCharge=job.charge;
        // The three scripted cards have already been dealt. Leave both
        // signature cards in the deck for the player's one free Tag In.
        for(const member of S.companions)S.deck.push(mkInst(member.starterCard));
        for(const cid of ['cleanse','guard_up','basic_punch']){
            const card=mkInst(cid);
            S.discard.push(card);
            Duel.record(card);
        }
        G.addLog('The Hush demands a double bill. '+job.brief,'sys');
        G.syncEnemyIntent();
    },
    cue(){
        if(!S.pounceUsedThisTurn&&!S.duel.used)return 'U  Limits   ·   R  Duo   ·   D  Summon or revive';
        if(!S.pounceUsedThisTurn)return 'Duel complete   ·   R  Duo or U  Limits';
        if(!S.duel.used)return 'Limit complete   ·   D  Summon or revive';
        return (S.duel.crowned?'Crown fused':'Both cast')+'   ·   End turn to score   ·   F  Retry';
    },
    finish(job,i){
        const moves=BattleBook.current()?.moves||[];
        const limit=moves.find(m=>m.limit),duel=moves.find(m=>m.legend);
        const win=!!(limit&&duel&&S.hero.hp>0);
        const damage=Math.max(0,job.enemy-S.enemy.hp),healing=Math.max(0,S.hero.hp-job.hp);
        const score=damage+2*S.block+3*healing;
        const record=win&&score>(this.best.get(i)??-1);
        if(record)this.best.set(i,score);
        if(win){
            this.played.add(limit.spell);
            this.played.add(duel.spell);
            const crown=moves.find(m=>m.crown);
            if(crown)this.crowns.add(crown.spell);
            if(typeof Progression!=='undefined'&&Progression._savedRun){
                setTimeout(()=>Progression.restoreMapAfterPuzzle(true),Director.reduced()?0:460);
                return;
            }
        }
        const program=moves.filter(m=>m.limit||m.legend||m.crown).map(m=>m.name);
        const feedback=!S.hero.hp?'Guard against the eclipse or seal it with a summon.':
            !limit?'Use U to pick a Limit before ending the turn.':!duel?'Open Duel with D and call a summon or revive a card.':
            this.crowns.size===8?'All eight Crown spells performed. The pipes demand an encore.':
            S.duel.crowned?'Crown Fusion performed · '+this.crowns.size+' / 8 Crown spells this visit.':
            this.played.size===22?'All 22 moves performed. The Hush has requested earplugs.':
            duel.legend==='revive'?'Revival leaves the eclipse open. Only Block and HP gains left after the hit count.':'Both moves landed. Try another pairing or beat your score.';
        const result={win,record,score,feedback,watch:!!moves.length,
            facts:damage+' damage   ·   '+S.block+' Block left   ·   '+healing+' HP gained',
            line:win?'A standing ovation. Every seat in the house is up.':'The Hush checks his watch. It’s a tiny sundial.',
            moves:program.join('   →   ')||'The Limit gauge and Duel echoes refill on retry.'};
        const attempt=S;
        setTimeout(()=>{
            if(attempt!==S||S.screen!=='fight')return;
            Dojo.stopActor();
            this.open(i,'result',result);
            (win?[294,440,588,880]:[330,247]).forEach((n,j)=>Director.tone(n,n,.56,.06,.12*j));
        },Director.reduced()?0:540);
    }
};
