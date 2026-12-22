// The pact belongs to the two people in the party. Reordering the same
// pair changes their Q/W keys, never their shared passive.
const Legacy = {
    bonds:{
        'cat_basic|moss_rabbit':['Briar Claws','Attack after Block gives 4 Block','guard'],
        'cat_basic|paper_mouse':['Clean Getaway','Block after Attack draws 1','draw'],
        'cat_basic|star_fox':['Shooting Stars','Two attacks give 1 Energy','energy'],
        'cat_basic|storm_owl':['Live Wire','Second attack inflicts 1 Weak','weak'],
        'moss_rabbit|paper_mouse':['Two Ply','First Block heals 2 HP','heal'],
        'moss_rabbit|star_fox':['Night Garden','Third card removes 1 Stress','calm'],
        'moss_rabbit|storm_owl':['Rain Barrel','Skill then Block gives 1 Energy','rain'],
        'paper_mouse|star_fox':['Lucky Roll','First Skill earns 3 ATP','cash'],
        'paper_mouse|storm_owl':['Deep Clean','First Skill gives 3 Block','ward'],
        'star_fox|storm_owl':['Acid Rain','Attack after Skill adds 3 Poison','poison'],
        'cat_basic|iron_boar':['Alley Brawlers','Attack after Block gives 4 Block','guard'],
        'iron_boar|moss_rabbit':['Iron Thicket','First Block heals 2 HP','heal'],
        'iron_boar|paper_mouse':['Riot Shield','Block after Attack draws 1','draw'],
        'iron_boar|star_fox':['Star Crusher','Two attacks give 1 Energy','energy'],
        'iron_boar|storm_owl':['Shock Knuckle','Second attack inflicts 1 Weak','weak'],
        'iron_boar|plague_crow':['Gutter Syndicate','Attack after Skill adds 3 Poison','poison'],
        'cat_basic|plague_crow':['Venom Claws','Attack after Skill adds 3 Poison','poison'],
        'moss_rabbit|plague_crow':['Toxic Bloom','Third card removes 1 Stress','calm'],
        'paper_mouse|plague_crow':['Biohazard Wash','First Skill gives 3 Block','ward'],
        'plague_crow|star_fox':['Eclipse Blight','First Skill earns 3 ATP','cash'],
        'plague_crow|storm_owl':['Plague Storm','Skill then Block gives 1 Energy','rain']
    },
    bond(group=S.companions){
        return group?.length===2 ? this.bonds[group.map(m=>m.id).sort().join('|')] : null;
    },
    describe(group){
        const b=this.bond(group);
        return b ? b[0]+' · '+b[1]+' once per turn.' : '';
    },
    // Afflictions always take priority over the reminder. The complete rule
    // stays available on the Duo button even when a status needs this space.
    reminder(el){
        const b=this.bond(), used=!!S._bondUsed;
        const show=!!b && !S.afflictions.length;
        el.classList.toggle('bond-hint',show);
        el.classList.toggle('bond-paid',show && used);
        el.title=b?this.describe():'';
        if(!show){
            el.textContent=S.afflictions.length?'⚠ '+S.afflictions.join(' | '):'No Afflictions';
            return;
        }
        let line=b[1];
        const h=S._bondPlays || {};
        if(used)line='Used  ·  '+S._bondReward;
        else if(b[2]==='calm')line='Card 3  →  −1 Stress   ('+Math.min(3,S.cardsPlayedThisTurn)+'/3)';
        else if((b[2]==='weak'||b[2]==='energy')&&h.attack===1)line='Next Attack  →  '+(b[2]==='weak'?'1 Weak':'1 Energy');
        else if(b[2]==='guard' && h.block)line='Next Attack  →  4 Block';
        else if(b[2]==='draw' && h.attack)line='Next Block  →  draw 1';
        else if(b[2]==='rain' && h.skill)line='Next Block  →  1 Energy';
        else if(b[2]==='poison' && h.skill)line='Next Attack  →  3 Poison';
        const tag=document.createElement('b');
        tag.textContent=b[0];
        el.replaceChildren(tag,document.createTextNode(line));
    },
    play(card,ctx=Folio.live()){
        const {S,G}=ctx;
        const bond=this.bond(S.companions);
        if(!bond || S._bondUsed || S.hero.hp<=0)return;
        const [name,,kind]=bond, type=card.type, h=S._bondPlays;
        h[type]=(h[type]||0)+1;
        let msg, target='hero-box';
        switch(kind){
            case 'guard': if(type!=='attack'||!h.block)return;
                S.block+=4;msg='+4 Block';break;
            case 'draw': if(type!=='block'||!h.attack||S.hand.length>=10||!(S.deck.length+S.discard.length))return;
                G.drawCards(1);msg='+1 draw';break;
            case 'energy': if(type!=='attack'||h.attack!==2)return;
                S.energy++;msg='+1 Energy';break;
            case 'weak': if(type!=='attack'||h.attack!==2||!S.enemy.hp)return;
                S.enemy.buffs.weak++;target='enemy-box';msg='+1 Weak';break;
            case 'heal': if(type!=='block')return;
                {const n=Math.min(2,S.hero.maxHp-S.hero.hp); S.hero.hp+=n;msg=n?'+'+n+' HP':'Full HP'}break;
            case 'calm': if(S.cardsPlayedThisTurn!==3)return;
                {const n=Math.min(S.stress,1);S.stress-=n;msg=n?'−'+Number(n.toFixed(2))+' Stress':'Already calm'}break;
            case 'rain': if(type!=='block'||!h.skill)return;
                S.energy++;msg='+1 Energy';break;
            case 'cash': if(type!=='skill')return;
                S.atp+=3;msg='+3 ATP';break;
            case 'ward': if(type!=='skill')return;
                S.block+=3;msg='+3 Block';break;
            case 'poison': if(type!=='attack'||!h.skill||!S.enemy.hp)return;
                {const n=Math.max(0,Math.min(3,6-S.enemy.buffs.poison));S.enemy.buffs.poison+=n;msg='+'+n+' Poison';target='enemy-box'}break;
            default:return;
        }
        S._bondUsed=true;
        S._bondReward=msg;
        if(ctx.preview)return;
        G.addLog(name+' · '+msg,'heal');
        G.spawnFloatingText(target,name+' · '+msg,'ft-heal');
        Director.tone(620,930,.18,.04,.05,'triangle');
        S.companions.forEach(c=>G.pulsePartyCompanion(c.id));
    },
    // The title still has two modes. A winning player can opt into extra rules
    // for either one, without changing a run already in progress.
    trials:[
        ['Standard',0,0,0],
        ['Overtime',25,1,30],
        ['Double Shift',45,2,60],
        ['Royal Audit',70,3,90],
        ['Sacred Nightmare',100,5,150]
    ],
    items:[
        ['Leave empty','No heirloom'],
        ['Porcelain Buckler','Start every fight with +4 Block'],
        ['Second Wind','Gain 1 Energy on turn two'],
        ['Basilisk Soap','Start every fight with 4 Poison on the enemy']
    ],
    rewards:[
        'Porcelain Buckler   ·   Overtime Trial   ·   Midnight Local',
        'Second Wind   ·   Double Shift Trial   ·   Royal Express',
        'Basilisk Soap   ·   Royal Audit Trial   ·   The Golden Plunger',
        'Sacred Nightmare Trial (+100% HP, +5 ATK, +150% Score)'
    ],
    begin(meta){
        S.victories=meta.wins;S.trial=0;S.heirloom=Math.min(3,meta.wins);
    },
    win(){
        const meta=readThroneMeta(), reward=this.rewards[meta.wins];
        meta.wins=Math.min(999999,meta.wins+1);
        S._unlocks=writeThroneMeta(meta) ? (reward?'Unlocked   /   '+reward:'Crown '+meta.wins+'   ·   All heirlooms, routes and trials unlocked') :
            'Storage unavailable. This victory could not be saved.';
    },
    trial(s=S){return this.trials[s.trial]||this.trials[0]},
    // Keep the keyboard and option list native. Give the closed control enough
    // space for the whole effect, including on a 1024-wide desktop.
    kitChoice(key,label,options){
        const item=key==='heirloom', box=document.createElement('label');
        const art=document.createElement('i'), category=document.createElement('span');
        const name=document.createElement('strong'), detail=document.createElement('small');
        const select=document.createElement('select');
        select.setAttribute('aria-label',label);
        select.id='legacy-'+key;
        box.className='kit-choice';
        category.textContent=label;
        for(const node of [art,category,name,detail])node.setAttribute('aria-hidden','true');
        for(const [i,t] of options.entries()){
            if(i>S.victories)break;
            const text=item?t.join('   ·   '):i?t[0]+'   ·   +'+t[1]+'% enemy HP, +'+t[2]+' ATK   /   +'+t[3]+'% score':'Standard   ·   '+Tide.modes[S.difficulty];
            select.add(new Option(text,i));
        }
        const paint=animate=>{
            const i=S[key], t=options[i];
            const icon=item?['loot/seal','loot/three_ply_bastion','loot/geyser_dynamo','loot/probiotic_flask'][i]:
                ['loot/xp','inspector-rest','duchess-rest','warden-rest','dc-royal'][i]||'loot/xp';
            art.style.backgroundImage="url('assets/sprites/"+icon+".webp')";
            name.textContent=t[0];
            detail.textContent=item?t[1]:i?'+'+t[1]+'% enemy HP   ·   +'+t[2]+' ATK   ·   +'+t[3]+'% score':Tide.modes[S.difficulty]+'   ·   No extra modifiers';
            box.dataset.rank=i;
            if(animate && !Director.reduced()){
                art.getAnimations().forEach(a=>a.cancel());
                art.animate([{transform:'scale(.72) rotate(-12deg)'},{transform:'scale(1.13) rotate(5deg)'},{transform:'none'}],{duration:420,easing:'ease-out'});
            }
        };
        select.value=String(S[key]);
        select.onchange=()=>{
            if(S.screen!=='breach'||S._weaponPicked)return;
            const i=Number(select.value);
            if(!options[i] || i>S.victories)return;
            S[key]=i;paint(true);
            Director.tone(item?530:294,item?792:440,.17,.03,0,'triangle');
        };
        box.append(art,category,name,detail,select);
        paint(false);
        return box;
    },
    offer(){
        const row=document.getElementById('legacy-kit');
        row.replaceChildren();
        row.hidden=!S.victories && !S._bonusUnlocked;
        if(row.hidden)return;
        if(S.victories){
            row.append(this.kitChoice('heirloom','Heirloom',this.items),this.kitChoice('trial','Trial',this.trials));
        }
        if(S.victories>=3 || S._bonusUnlocked){
            const swap=document.createElement('button');
            swap.type='button';
            swap.id='gold-swap';
            const on=S._weaponChoices[2].id==='w_secret';
            swap.setAttribute('aria-pressed',String(on));
            swap.innerHTML='<i aria-hidden="true"></i><span>'+ (on?'Restore '+S._regularWeapon.name:'Show Golden Plunger') +'</span>';
            swap.title='Swap the third weapon on the rack. Click a weapon to start the run.';
            swap.onclick=()=>this.gold(!on);
            row.append(swap);
        }
    },
    gold(on=true){
        if(S.screen!=='breach' || S._weaponPicked || !S._weaponChoices)return;
        if(S._weaponChoices[2].id!=='w_secret')S._regularWeapon=S._weaponChoices[2];
        S._weaponChoices[2]=on ? Journey.golden(S.dietaryArchetype) : S._regularWeapon;
        G.renderBreachWeapons();
        document.querySelector('#b-weapons button:nth-child(3)')?.focus({preventScroll:true});
    },
    turn(){
        const i=S.heirloom;
        if(!i || S.turn!==(i===2?2:1))return;
        if(i===1)S.block+=4;
        if(i===2)S.energy++;
        if(i===3)S.enemy.buffs.poison=Math.min(6,S.enemy.buffs.poison+4);
        G.addLog(this.items[i].join(' · '),'heal');
        G.spawnFloatingText(i===3?'enemy-box':'hero-box',['','+4 Block','+1 Energy','+4 Poison'][i],i===3?'ft-damage':'ft-heal');
    },
    acts:[
        ['The Holy Number Two','The choir hit a note only bidets can hear.'],
        ['Archmage Achoo','He sneezed and turned the moon into a urinal.'],
        ['The All-Seeing Stool','It blinked. Somewhere, a planet unclogged.'],
        ['His Royal Highness','Crowned before the seat stopped spinning.'],
        ['Professor P. H. Dung','His thesis on regularity is due any minute.'],
        ['Captain Floaties','Lost at sea. Found in a guest bathroom.'],
        ['The Two-Ply Kid','One roll. Two fists. Zero adult supervision.'],
        ['The Incident','The plunger is asking for a lawyer.']
    ],
    mascot(tier){
        const i=FLUSH_TIERS.findIndex(t=>t.name===tier);
        if(i<0)return '';
        return `<i class="roll-star" role="img" aria-label="${this.acts[i][0]}" style="--row:${i%4};background-image:url('assets/sprites/${i<4?'royal':'rookie'}-rolls.webp')"></i>`;
    },
    result(r){
        const i=FLUSH_TIERS.indexOf(r.tier);
        const [name,line]=this.acts[i];
        const marker=S._newSpecimen?'<small>New in the Stool Museum</small>':'';
        const notice=S._museumFailed?'<small>Collection save unavailable</small>':marker;
        document.getElementById('roll-winner').innerHTML=this.mascot(r.tier.name)+'<b>'+name+'</b>'+notice;
        document.getElementById('res-flavor').textContent=line;
        const rewards=document.getElementById('res-unlocks');
        rewards.hidden=!S._unlocks;rewards.textContent=S._unlocks||'';
    },

    foes:[
        {
            name:'Inspector Rinse',line:'n12',train:'Midnight Local',stop:'Gut Shop',route:'n7',wins:1,hp:56,
            em:'',atkBonus:0,sheet:'assets/sprites/inspector.webp',sheetFrames:6,painted:true,sprite:'assets/sprites/inspector-rest.webp',
            intro:'Three punches per ticket. Brace before the fare goes up.',
            phases:[
                {type:'multi',val:3,hits:3,lbl:'Ticket Punch — 3 × 3',cls:'int-atk'},
                {type:'tnt',val:0,lbl:'Fare Hike · Cards cost +1',cls:'int-tnt'},
                {type:'atk',val:9,lbl:'Last Call — 9 damage',cls:'int-atk'},
                {type:'weakHit',val:7,weak:1,lbl:'Seat Check — 7 + Weak',cls:'int-atk'}
            ]
        },
        {
            name:'Duchess Downpour',line:'n13',train:'Royal Express',stop:'Ninth Stall',route:'n10',wins:2,hp:72,
            em:'',atkBonus:0,sheet:'assets/sprites/duchess.webp',sheetFrames:6,painted:true,sprite:'assets/sprites/duchess-rest.webp',
            intro:'Mind the spray. Undertow washes away 5 Block before the hit.',
            phases:[
                {type:'undertowHit',val:7,strip:5,lbl:'Royal Rinse — Strip 5 Block then hit for 7',cls:'int-atk'},
                {type:'weakHit',val:8,weak:1,lbl:'Cold Shoulder — 8 + Weak',cls:'int-atk'},
                {type:'multi',val:3,hits:4,lbl:'Four Faucets — 3 × 4',cls:'int-atk'},
                {type:'def',val:9,lbl:'Pearl Bath · 9 Block',cls:'int-def'}
            ]
        }
    ],
    line(id){return this.foes.find(e=>e.line===id)},
    detours(){
        if(!S.victories || S.mapCleared.some(id=>this.line(id)))return [];
        return this.foes.filter(e=>S.victories>=e.wins && !S.mapCleared.includes(e.route)).map(e=>e.line);
    },
    gates(container){
        if(!S.victories)return;
        const open=this.detours();
        const lines=document.createElement('section');
        lines.className='night-station';
        lines.setAttribute('aria-label','Midnight Line · One train per run');
        for(const e of this.foes){
            const done=S.mapCleared.includes(e.line);
            if(!done && !open.includes(e.line))continue;
            const button=document.createElement('button');
            button.id='mnode-'+e.line;
            button.type='button';
            button.className='map-node '+(done?'cleared':'available');
            button.disabled=done;
            button.innerHTML=`<span>${done?'Ticket punched':e.train}</span><img src="${e.sprite}" alt=""><b>${e.name}</b><small>${done?'Opened':'Shortcut to'} ${e.stop}</small>`;
            button.onfocus=button.onpointerenter=()=>Director.preview(e.line);
            button.onclick=()=>G.clickMapNode(e.line,'fight');
            lines.append(button);
        }
        if(lines.childElementCount)container.append(lines);
    },
    spawn(foe){
        S._corridorEnemy=foe;
        S.corrEnts=[{id:'e1',type:'enemy',x:103,em:'',name:foe.name,active:true},
            {id:'door',type:'door',x:149,em:'🚪',name:'Exit',active:true}];
    }
};

// The high score list only has ten spaces. Preserve discovered grades in the
// existing local profile even if the player skips the leaderboard or gets bumped.
Object.assign(Legacy,{
    discovered(entries,meta){
        const known=new Set(meta.specimens);
        for(const row of entries){
            if(FLUSH_TIERS.some(t=>t.name===row.tier))known.add(row.tier);
        }
        return known;
    },
    collect(tier){
        const meta=readThroneMeta(), known=this.discovered(G.readFameEntries(),meta);
        const first=!known.has(tier.name);
        known.add(tier.name);
        if(known.size===meta.specimens.length)return;
        meta.specimens=[...known];
        if(writeThroneMeta(meta))S._newSpecimen=first;
        else S._museumFailed=true;
    },
    prepareMuseum(entries){
        const hall=document.getElementById('s-fame');
        const el=id=>document.getElementById(id);
        const meta=readThroneMeta(), known=this.discovered(entries,meta);
        const toggle=el('museum-toggle'), grid=el('museum-grid'), gallery=el('fame-museum'), statue=el('fame-statue');
        const keys=el('fame-keys').textContent;
        const first=FLUSH_TIERS.findIndex(t=>known.has(t.name));
        let index=Math.max(0,first);
        const open=(on,focus=false)=>{
            hall.classList.toggle('show-museum',on);
            toggle.setAttribute('aria-pressed',String(on));
            toggle.textContent=on?'High scores   /   M':'Stool Museum   '+known.size+'/8   /   M';
            el('fame-keys').textContent=on?'Arrows   Browse     ·     Esc   Scores':keys;
            el('fame-count').textContent=on?known.size+' / 8':entries.length+' / 10';
            el('fame-title').textContent=on?'The Royal Stool Museum':'Hall of Magnificent Poops';
            gallery.hidden=statue.hidden=!on;
            if(on){
                if(!grid.children.length)fill();
                select(index);
                gallery.scrollTop=0;
                grid.children[index].focus({preventScroll:true});
            }else if(focus){
                (el('fame-list').querySelector('[aria-pressed=true]')||toggle).focus({preventScroll:true});
            }
        };
        const select=i=>{
            index=i;
            const tier=FLUSH_TIERS[i], found=known.has(tier.name);
            for(const b of grid.children)b.setAttribute('aria-pressed',String(b===grid.children[i]));
            statue.classList.toggle('sealed',!found);
            statue.innerHTML=this.mascot(tier.name)+
                '<div class="fame-plate"><b>'+(found?this.acts[i][0]:'Exhibit sealed')+'</b><span>'+tier.name+'</span></div>';
            if(!found)statue.querySelector('.roll-star').setAttribute('aria-hidden','true');
            el('museum-note').textContent=found?this.acts[i][1]:'Finish with '+this.scoreRange(i)+' points to uncover this exhibit. Every ending counts.';
        };
        const fill=()=>{
            FLUSH_TIERS.forEach((tier,i)=>{
                const b=document.createElement('button'),found=known.has(tier.name);
                b.type='button';
                b.className=found?'museum-piece':'museum-piece sealed';
                b.innerHTML=this.mascot(tier.name)+'<b>'+tier.name.replace(': THE RELIC','')+'</b><span>'+this.scoreRange(i)+'</span>';
                b.querySelector('i').setAttribute('aria-hidden','true');
                b.setAttribute('aria-label',(found?this.acts[i][0]:'Undiscovered')+' · '+tier.name+' · '+this.scoreRange(i)+' points');
                b.onclick=()=>{select(i);Director.tone(352+i*30,610+i*18,.18,.045,0,'triangle')};
                grid.append(b);
            });
            const n=meta.wins, key=['inspector','duchess','gold-hero'][Math.min(2,n)];
            const image=key==='gold-hero'?'gold-hero':key+'-rest';
            el('museum-bounty').innerHTML=`<i aria-hidden="true" class="${key}" style="background-image:url('assets/sprites/${image}.webp')"></i>
                <div><b>${n} ${n===1?'crown':'crowns'} · ${n<3?'Next Mega Cat victory':'Full royal treasury'}</b>
                <span>${n<3?this.rewards[n]: 'All heirlooms, trials, trains and the Golden Plunger are yours.'}</span></div>`;
        };
        grid.replaceChildren();
        toggle.onclick=()=>open(gallery.hidden,true);
        open(false);
    },
    scoreRange(i){
        const low=FLUSH_TIERS[i].min.toLocaleString('en-US');
        return i===7?'negative':i===0?low+'+':low+'–'+(FLUSH_TIERS[i-1].min-1).toLocaleString('en-US');
    },
    museumKey(ev){
        const toggle=document.getElementById('museum-toggle');
        if(ev.code==='KeyM'){
            ev.preventDefault();if(!ev.repeat)toggle.click();return true;
        }
        if(document.getElementById('fame-museum').hidden)return false;
        if(ev.code==='Escape'){
            ev.preventDefault();if(!ev.repeat)toggle.click();return true;
        }
        const items=[...document.querySelectorAll('#museum-grid button')];
        const i=items.findIndex(b=>b.getAttribute('aria-pressed')==='true');
        const next={Home:0,End:7,ArrowUp:i-4,ArrowDown:i+4,ArrowLeft:i-1,ArrowRight:i+1}[ev.code];
        if(Number.isInteger(next)){
            ev.preventDefault();
            if(items[next] && i!==next){
                items[next].focus({preventScroll:true});
                items[next].click();
                items[next].scrollIntoView({block:'nearest'});
            }
        }
        return true;
    }
});
