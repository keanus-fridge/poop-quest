// A duel has one charge per battle. Browsing the altar only changes its
// local selection. Duel.invoke validates the live card, guard and hand again.
const Cistern={
    legends:[
        ['hex','Sir Hex','Warlock of the Last Roll','Block or Skill + any'],
        ['dragon','Cerulean','Wyrm of the Water Main','Attack + any'],
        ['phoenix','Cinderwing','Keeper of the Lint Trap','Attack + Block + Skill']
    ],
    sheet(kind){
        return ({hex:'refill',dragon:'deluge',phoenix:'cinderwing',kraken:'summon-kraken',golem:'summon-golem',valkyrie:'summon-valkyrie',seraph:'summon-seraph',behemoth:'summon-behemoth'})[kind];
    },
    portrait(kind){
        return `<i class="cw-portrait" aria-hidden="true" style="background-image:url('assets/sprites/${this.sheet(kind)}.webp')"></i>`;
    },
    reaction(r){
        if(r.down)return 'Knockout';
        if(r.phase?.interrupted)return 'Eclipse sealed';
        if(!r.phase)return 'Poison will finish it';
        if(r.accident)return 'Accident risk';
        if(r.parry)return 'Parry ready';
        if(r.guarded)return 'Fully blocked';
        if(r.incoming)return r.incoming+' incoming';
        return r.phase.lbl.split(' — ')[0];
    },
    // The total includes armor, Scan, water jets, opening gear and overkill.
    preview(plan,r){
        if(plan.dragon)return [r.damage+' damage',r.shield?'Break '+r.shield+' Block':r.strikes.length+(r.strikes.length===1?' hit':' hits')].join(' · ');
        if(plan.hex)return ['+'+plan.block+' Block',plan.heal&&'+'+plan.heal+' HP',
            plan.relief&&'−'+(+plan.relief.toFixed(2))+' Stress'].filter(Boolean).join(' · ');
        return plan.type==='block'?'+7 Block · Anchor':plan.type==='skill'?
            '+1 Energy'+(plan.relief?' · −'+(+plan.relief.toFixed(2))+' Stress':''):
            [r.damage+' damage',r.shield&&r.shield+' blocked'].filter(Boolean).join(' · ');
    },
    open(guide){
        const echoes=guide?[]:S.duel.echoes;
        const pair=Duel.suggest(echoes),ready=pair.length===2;
        const discard=guide?[]:Duel.discards();
        const room=!guide&&S.hand.length<10;
        const reversal=!guide&&S.enemy.name===Duel.guardian.name;
        const types=['Attack','Block','Skill'];
        const missing=types.filter(t=>!echoes.some(c=>Duel.school(c)===t.toLowerCase()));
        const active=!missing.length&&room&&discard.length;
        const need=!room?'Hand full · play a card first':!discard.length?'No played card in discard':'';
        const hasSummon = (id) => !S._spin && typeof Progression !== 'undefined' && Progression.isUnlocked('summon', id);
        const activeLegends = [...this.legends];
        const hintMap = {
            hex: 'Gain 6–10 Block, up to 4 HP and lose up to 2 Stress.',
            dragon: 'Shatter Block and strike up to three times.',
            phoenix: 'Revive for free with a bonus spell. Power counts as Skill.',
            kraken: 'Shatter ALL Block, deal 18–22 dmg & +2 Vulnerable!',
            golem: '+16 Anchored Block & heal Hero + ALL Allies +3 HP!',
            valkyrie: '4-hit lightning plunge (24–40 dmg), strip 8 Blk & revive KO Ally!',
            seraph: 'Cleanse ALL debuffs & −4 Stress, +12 Blk, +1⚡ & +2 STR!',
            behemoth: '2-hit molten cleave (30–46 dmg), +3 Poison, +2 Weak & 🔥 Combo!'
        };
        if (hasSummon('kraken')) activeLegends.push(['kraken', 'Drain Kraken', 'Unlocked Abyssal Summon', 'Any 2 echoes']);
        if (hasSummon('golem')) activeLegends.push(['golem', 'Iron Porcelain Golem', 'Unlocked Bastion Summon', 'Any 2 echoes']);
        if (hasSummon('valkyrie')) activeLegends.push(['valkyrie', 'Plunger Valkyrie', 'Unlocked Celestial Summon', 'Any 2 echoes']);
        if (hasSummon('seraph')) activeLegends.push(['seraph', 'Bidet Seraph', 'Unlocked Sanctuary Summon', 'Any 2 echoes']);
        if (hasSummon('behemoth')) activeLegends.push(['behemoth', 'Sewer Behemoth', 'Unlocked Volcanic Summon', 'Any 2 echoes']);
        const echo=(c,revive)=>{
            const a=CARDS[c.cid];
            return `<button type="button" class="echo" data-${revive?'revive':'echo'}="${c.id}" ${revive&&!ready?'disabled':''}>
                ${Folio.art(c.cid)}<span>${a.name}<small>${revive?'Revive · free':(a.type==='power'?'Power / Skill':a.type)+' · '+a.cost+' Energy'}</small></span></button>`;
        };
        const legend=([kind,name,role,rule],n)=>`<button type="button" class="legend-choice ${kind}" data-fuse="${kind}" disabled>
            <span class="cw-stage">${this.portrait(kind)}${guide?'':'<kbd>'+(n+1)+'</kbd>'}</span>
            <strong>${name}</strong><small>${role}</small>
            <span class="rite">${rule}</span><span class="rite-stats">${hintMap[kind] || ''}</span>
            <span class="cw-outcome"></span></button>`;
        const title=guide?'The Cistern Duel':reversal&&S.enemy.phaseIdx%3===1?'Interrupt Final Eclipse':'Time to d-d-d-drain!';
        const sub=guide?'Play two cards to start a Duel. Your echoes last for this fight.':
            reversal?'Any summon seals Final Eclipse. A plain revival leaves it armed.':
            'One free Duel per fight. Use a Limit this turn too, then press D for Crown Fusion.';
        G.popShow(title,`<section id="duel-table" class="${guide?'cw-guide':''}">
            <div class="cw-main">
            <p class="duel-intro">${sub}</p>
            ${guide?'':`<div class="echo-tray" role="group" aria-label="Choose a pair for Sir Hex or Cerulean">
                ${echoes.map(c=>echo(c,false)).join('')}${ready?'':'<b>Play '+(2-echoes.length)+' more '+(echoes.length?'card':'cards')+'</b>'}
            </div>`}
            <p id="duel-notice" aria-live="polite">Higher base Energy powers up Sir Hex and Cerulean. All three summons cost 0 Energy.</p>
            <div class="cw-choices">${activeLegends.map(legend).join('')}</div>
            ${!guide && typeof PantheonResonance !== 'undefined' ? PantheonResonance.renderBar(ready) : ''}
            <section class="revive-pile"><strong>Back from the Drain</strong>
            <span>${guide?'You can also spend your Duel to return one played card from discard. It costs 0 for this turn.':'Pick a discard to return for 0 Energy this turn. This spends your Duel.'}</span>
            ${guide?'':`<div>${need||discard.map(c=>echo(c,true)).join('')}</div>`}</section></div>
            <section class="cw-nest" aria-label="Cinderwing resurrection" hidden></section>
        </section>`,null,guide?'Return to route':'Back to battle');
        if(guide)return;
        const root=document.getElementById('duel-table'),main=root.querySelector('.cw-main'),nest=root.querySelector('.cw-nest');
        const choices=[...main.querySelectorAll('[data-fuse]')];
        const move=(kind,items)=>Duel.invoke(kind,items.slice());
        const update=()=>{
            const rec=Duel.recipe(pair);
            const el=main.querySelector('#duel-notice');
            el.textContent=ready?'Pair power  '+rec.power+' / 4    ·    '+(echoes.length>2?'Select another echo to swap it in.':'Both cards stay in your deck.'):'Echoes carry over between turns.';
            for(const b of main.querySelectorAll('[data-echo]'))b.setAttribute('aria-pressed',String(pair.some(c=>c.id===b.dataset.echo)));
            for(const b of choices){
                const k=b.dataset.fuse;
                const line=b.querySelector('.rite-stats'),hint=b.querySelector('.cw-outcome');
                if(k==='phoenix'){
                    b.disabled=!active;
                    line.textContent=active?'Revive + bonus spell':'Revive with a bonus';
                    hint.textContent=active?'Choose a discard  ›':missing.length?'Need '+missing.join(' + '):need;
                }else if(['kraken','golem','valkyrie','seraph','behemoth'].includes(k)){
                    if(!ready){
                        b.disabled=true;hint.textContent='Need two echoes';line.textContent=hintMap[k];
                    }else{
                        const plan=Duel.plan(k,pair),r=Duel.predict(plan);
                        b.disabled=false;
                        line.textContent=k==='golem'?'+16 Anchored Blk · Squad +3♥':k==='seraph'?'Cleanse · +12 Blk · +1⚡ · +2 STR':k==='behemoth'?`${r.damage} dmg (2 hits) · +3 Psn · 🔥`:k==='valkyrie'?`${r.damage} dmg (4 hits) · Strip 8 Blk`:`${r.damage} dmg · Shatter Block · +2 Vuln`;
                        hint.textContent=this.reaction(r);
                    }
                }else if(!rec[k]){
                    b.disabled=true;
                    hint.textContent=ready?(k==='hex'?'Add a Block or Skill':'Add an Attack'):'Need two echoes';
                    line.textContent=k==='hex'?'Block, heal and relax':'Shatter Block and strike';
                }else{
                    const plan=Duel.plan(k,pair),r=Duel.predict(plan);
                    b.disabled=false;
                    line.textContent=this.preview(plan,r);
                    hint.textContent=this.reaction(r);
                    b.title=k==='dragon'?'HP lost per hit · '+r.strikes.map(h=>h.damage).join(' + '):'HP after the spell · '+r.after.hero.hp;
                }
            }
        };
        for(const [i,b] of [...main.querySelectorAll('[data-echo]')].entries()){
            b.onclick=()=>{
                const c=echoes[i];
                if(pair.includes(c))return;
                pair.pop();pair.unshift(c);update();
            };
        }
        main.querySelectorAll('[data-revive]').forEach((b,i)=>{
            b.onclick=()=>move('revive',[discard[i]]);
            b.title=cardDataForInstance(discard[i]).desc;
        });
        choices.forEach((btn) => {
            const k = btn.dataset.fuse;
            if (k && k !== 'phoenix') btn.onclick = () => move(k, pair);
        });
        const focus=b=>{if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})}};
        const heading=document.getElementById('pop-title');
        const back=()=>{
            main.hidden=false;nest.hidden=true;
            heading.textContent=title;
            focus(choices[2]);
        };
        choices[2].onclick=()=>{
            if(!active)return;
            heading.textContent='Rise from the Lint';
            main.hidden=true;nest.hidden=false;
            nest.innerHTML=`<div class="cw-roost">${this.portrait('phoenix')}<div><small>Three-card fusion</small>
                <strong>Cinderwing</strong><em>“I found your other sock.”</em></div></div>
                <div class="cw-return"><header><b>Bring one card back</b>
                <span>Its spell fires now. Play the card for free this turn.</span></header>
                <div class="cw-list"></div><button type="button" class="cw-back">‹ Change summon &nbsp; Esc</button></div>`;
            const list=nest.querySelector('.cw-list');
            discard.forEach((card,i)=>{
                const plan=Duel.plan('phoenix',[card]),r=Duel.predict(plan);
                const b=document.createElement('button');
                b.type='button';
                b.dataset.kindle=card.id;
                b.dataset.school=plan.type;
                b.title=cardDataForInstance(card).desc;
                b.innerHTML=`${Folio.art(card.cid)}<span><small>${plan.type} · ${plan.title}</small><strong>${CARDS[card.cid].name}</strong>
                    <b>${this.preview(plan,r)}</b><em>${this.reaction(r)}</em></span>${i<9?'<kbd>'+(i+1)+'</kbd>':''}`;
                b.onclick=()=>move('phoenix',[card]);
                list.append(b);
            });
            nest.querySelector('.cw-back').onclick=back;
            focus(list.firstElementChild);
        };
        update();
        requestAnimationFrame(()=>{if(root.isConnected&&root.closest(':popover-open')&&nest.hidden)focus(choices.find(b=>!b.disabled))});
        const pop=root.closest('#game-popover');
        // A popover is reused across screens. Detach when it closes, even
        // when the user clicks the backdrop or invokes with a keyboard.
        const abort=new AbortController();
        pop.addEventListener('beforetoggle',e=>{if(e.newState==='closed')abort.abort()},{signal:abort.signal});
        pop.addEventListener('keydown',e=>{
            if(e.ctrlKey||e.altKey||e.metaKey||!root.isConnected)return;
            const picking=!nest.hidden;
            const key=e.code,dir=['ArrowLeft','ArrowUp'].includes(key)?-1:['ArrowRight','ArrowDown'].includes(key)?1:0;
            const number=/^(?:Digit|Numpad)([1-9])$/.exec(key);
            if(!dir&&!number&&key!=='Escape'&&key!=='KeyD')return;
            e.preventDefault();e.stopPropagation();
            if(e.repeat&&!dir)return;
            if(key==='Escape'||key==='KeyD'){if(picking)back();else G.popOk();return}
            const buttons=picking?[...nest.querySelectorAll('[data-kindle]')]:choices;
            if(number){buttons[+number[1]-1]?.click();return}
            const rows=picking?[buttons,[nest.querySelector('.cw-back')]]:[
                [...main.querySelectorAll('[data-echo]')],choices,[...main.querySelectorAll('[data-revive]')]];
            const live=rows.map(row=>row.filter(b=>!b.disabled)).filter(row=>row.length);
            if(!live.length)return;
            const here=document.activeElement,r=live.findIndex(row=>row.includes(here));
            if(r<0)return focus(live[0][0]);
            const row=live[r],j=row.indexOf(here);
            if(key==='ArrowLeft'||key==='ArrowRight'||picking&&r===0)return focus(row[(j+dir+row.length)%row.length]);
            const next=live[(r+dir+live.length)%live.length];
            focus(next[Math.min(j,next.length-1)]);
        },{signal:abort.signal});
        for(const row of main.querySelectorAll('.echo-tray,.revive-pile div')){
            row.addEventListener('wheel',e=>{
                if(!e.deltaY||e.ctrlKey||row.scrollWidth<=row.clientWidth)return;
                e.preventDefault();row.scrollLeft+=e.deltaY;
            },{passive:false});
        }
    }
};
