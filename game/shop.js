// The Gut Shop. Quotes and purchases come from the same live list. Only
// existing card instances are spent, including when a deck has duplicates.
const Shop = {
    prices:{heal:25,potion:25,phoenix:45,aegis:35,espresso:40,triage:40,stress:30,maxhp:50,charm:40,fuse:45,purge:35,reroll:15},
    all(){return [...S.deck,...S.hand,...S.discard]},
    availableCharms(exclude=''){
        const locked=typeof Progression!=='undefined'?Progression.lockedCharms():new Set();
        return Object.keys(RUN_CHARMS).filter(id=>!S.charms.includes(id)&&!locked.has(id)&&id!==exclude);
    },
    stock(){
        const mul=typeof AscensionLadder!=='undefined'?AscensionLadder.shopPriceMultiplier(S):1;
        const coin=Object.fromEntries(Object.entries(this.prices).map(([k,v])=>[k,Math.round(v*mul)]));
        const charm=RUN_CHARMS[this.charm], count=this.fusions().filter(f=>!f.missing.length).length;
        const canReroll=this.availableCharms(this.charm).length>0;
        const needsTriage=typeof PartySurvival!=='undefined'&&(S.companions||[]).some(c=>{const v=PartySurvival.vital(c.id);return v&&(v.ko||v.hp<v.maxHp)});
        return [
            ['heal','Gut Restore','probiotic_flask',coin.heal,'Heal Hero up to 5 HP',S.hero.hp>=S.hero.maxHp?'Full health':''],
            ['potion','🧪 Gut Potion','probiotic_flask',coin.potion,'Add +1 Potion (+7 HP to Hero or Ally, usable in fight)',''],
            ['phoenix','🔥 Phoenix Plunger','celestial_flush',coin.phoenix,'Add +1 Phoenix Plunger (Revive KO’d Ally at 50% HP)',''],
            ['aegis','🛡 Aegis Flask','three_ply_bastion',coin.aegis,'Add +1 Aegis Flask (+10 Emergency Block in combat, 0 Energy)',''],
            ['espresso','⚡ Espresso Shot','coins',coin.espresso,'Add +1 Espresso Shot (+2 Energy & Draw 1 in combat, 0 Energy)',''],
            ...(needsTriage?[['triage','🩹 Squad Triage','moonwash_bloom',coin.triage,'Revive KO’d Allies (50% HP) & heal living Allies +6 HP','']]:[]),
            ['stress','Meditation','moonwash_bloom',coin.stress,'Wash away 2 Stress',S.stress<=0?'At peace':''],
            ['maxhp','Iron Stomach','three_ply_bastion',coin.maxhp,'Gain 5 max HP and heal 5',''],
            ['purge','Colon Cleanse','clean_sweep',coin.purge,'Remove one card',''],
            ['polish','Porcelain Etching','sacred_ink',CARD_POLISH_COST,'Add 2 damage or Block',''],
            ...(typeof CardForge!=='undefined'&&CardForge.eligibleCards(S).length?[['rune','🔮 Elemental Rune Forge','sacred_ink',35,'Socket 1 of 6 Elemental Runes onto any un-runed card','']]:[]),
            ['fuse','Resonance Forge','celestial_flush',coin.fuse,count?count+' ready to fuse':'Browse recipes',''],
            ...(charm?[['charm',charm.name,this.charm,coin.charm,charm.desc,S.charms.includes(this.charm)?'Equipped':'']]:[]),
            ...(canReroll?[['reroll','Reroll Charm','coins',coin.reroll,'Rotate Monty’s trinket stock to a fresh unlocked Charm','']]:[])
        ];
    },
    fusions(){
        // Spend plain copies before an etched, trained or infused copy.
        const value=c=>Number(!!c.boonInfused)*10000+Number(!!c.upgraded)*1000+(c.masteryUses||0);
        const deck=this.all().sort((a,b)=>value(a)-value(b));
        return CARD_FUSIONS.map(recipe=>{
            const used=[],missing=[];
            for(const cid of recipe.ingredients){
                const found=deck.find(c=>c.cid===cid&&!used.includes(c));
                if(found)used.push(found);else missing.push(cid);
            }
            return {...recipe,used,missing};
        }).sort((a,b)=>a.missing.length-b.missing.length);
    },
    open(node){
        if(S.screen!=='map'||!G.getAvailableNodes().includes(node)||!MAP_DEF.some(n=>n.id===node&&n.type==='shop'))return;
        this.node=node;
        const pool=this.availableCharms();
        this.charm=pool.length?pool[Math.floor(Math.random()*pool.length)]:null;
        S.mapCleared.push(node);
        this.tab='stock';this.selected=null;
        const html=`<section id="pq-shop">
            <section id="shop-keeper">
                <div id="shop-balance">${Loot.image('coins')}<b id="shop-atp-count"></b></div>
                <span class="shop-actor" aria-hidden="true"></span>
                <b>Monty Rinse</b>
                <small id="shop-stats"></small>
                <div id="shop-msg" role="status">“The plumbing is ancient. The markup is modern.”</div>
            </section>
            <section id="shop-counter"><div id="shop-items"></div></section>
        </section>`;
        G.popShow('The Gut Shop',html,()=>{
            this.node=null;
            G.buildMap();
        },'Leave shop',true);
        this.render();
        document.getElementById('shop-counter').onclick=ev=>{
            const btn=ev.target.closest('button');
            if(!btn||btn.disabled||!btn.isConnected||!btn.closest(':popover-open')||this.node!==S.mapCurrent)return;
            if(btn.dataset.tab){
                this.tab=btn.dataset.tab;this.selected=null;
                this.render(true);
            }else if(btn.dataset.select){
                this.selected=btn.dataset.select;
                this.render(false,true);
                document.getElementById('shop-commit')?.focus({preventScroll:true});
            }else if(btn.dataset.buy)this.buy(btn.dataset.buy);
        };
        Director.tone(620,880,.33,.06);
        Director.tone(990,1175,.47,.06,.12);
    },
    render(focus=false,keep=false){
        const list=document.getElementById('shop-items'), deck=this.all();
        document.getElementById('shop-atp-count').textContent=S.atp+' ATP';
        document.getElementById('shop-stats').textContent=`${S.hero.hp}/${S.hero.maxHp} HP   ·   ${Number(S.stress.toFixed(2))} Stress   ·   ${deck.length} cards`;
        let view='';
        const oldScroll=list.querySelector('.shop-shelf')?.scrollTop||0;
        if(this.tab==='stock'){
            view=this.stock().map(([id,name,art,cost,desc,reason])=>{
                const browse=['polish','fuse','purge'].includes(id);
                const blocked=!!reason||(!browse&&cost>S.atp);
                return `<button type="button" class="shop-good" ${id==='charm'?'id="shop-charm-btn"':''} data-${browse?'tab':'buy'}="${id}" ${blocked?'disabled':''}>
                    ${Loot.image(art)}<span><strong>${name}</strong><small>${desc}</small></span><b>${reason||cost+' ATP'}</b></button>`;
            }).join('');
        }else{
            const forge=this.tab==='fuse', polish=this.tab==='polish', cost=polish?CARD_POLISH_COST:this.prices[this.tab];
            const title=forge?'Resonance Forge':polish?'Porcelain Etching':'Colon Cleanse';
            const rows=forge?this.fusions().map(f=>{
                const result=CARDS[f.result];
                const ingredients=f.ingredients.map(id=>`<span class="${f.missing.includes(id)?'lacking':''}">${CARDS[id].name}</span>`).join(' + ');
                return `<button type="button" data-select="${f.id}" class="forge-row" aria-pressed="${this.selected===f.id}" ${f.missing.length?'disabled':''}>
                    ${cardArtwork(f.result)}<span><strong>${result.name} · ${result.cost} Energy</strong><small>${ingredients}</small></span>
                    <span>${f.missing.length?'Missing '+f.missing.map(id=>CARDS[id].name).join(' and '):result.desc}</span></button>`;
            }):deck.filter(c=>!polish||canPolishCard(c)).map(c=>{
                const data=cardDataForInstance(c), effect=polish?cardUpgradePreview(c).desc:data.desc;
                return `<button type="button" data-select="${c.id}" class="forge-row" aria-pressed="${this.selected===c.id}">${cardArtwork(c.cid)}<span>
                    <strong>${data.name}</strong><small>${data.cost} Energy · ${data.type}</small></span><span>${effect}</span></button>`;
            });
            const f=forge&&this.fusions().find(f=>f.id===this.selected&&!f.missing.length);
            const c=deck.find(c=>c.id===this.selected);
            const command=forge?'Fuse':polish?'Polish':'Remove';
            const disabled=cost>S.atp || !this.selected || (!polish&&!forge&&deck.length<2);
            let detail='Select a card to preview the change.';
            if(forge){
                detail=f?`Spend ${f.used.map(c=>cardDataForInstance(c).name).join(' + ')} for ${CARDS[f.result].name}.`:'Combine two cards into one. Both ingredients leave your deck.';
                if(f?.used.some(c=>c.boonInfused||c.upgraded||c.masteryUses))detail+=' Source upgrades and training will be lost.';
            }else if(c)detail=polish?cardUpgradePreview(c).desc:deck.length<2?'Your last card stays in the deck.':'Remove '+cardDataForInstance(c).name+' for the rest of the run.';
            view=`<div class="shop-hdr"><button data-tab="stock">‹ Shop</button><strong>${title}</strong></div>
                <div class="shop-shelf">${rows.join('')||'Every eligible card is already etched.'}</div>
                <div class="shop-hdr"><span role="status">${detail}</span><button id="shop-commit" data-buy="${this.tab}" ${disabled?'disabled':''}>${cost>S.atp?'Need '+(cost-S.atp)+' more':command+' · '+cost+' ATP'}</button></div>`;
        }
        list.dataset.tab=this.tab;
        list.innerHTML=view;
        if(typeof TacticsHUD!=='undefined')TacticsHUD.enhanceShop();
        const shelf=list.querySelector('.shop-shelf');
        if(shelf&&keep)shelf.scrollTop=oldScroll;
        if(focus)(list.querySelector('[data-select]:enabled,button[data-buy]:enabled:not(#shop-commit)')||list.querySelector('button:enabled'))?.focus({preventScroll:true});
    },
    buy(kind){
        const item=this.stock().find(row=>row[0]===kind);
        if(!item||S.atp<item[3]||item[5]||!this.node||this.node!==S.mapCurrent||S.screen!=='map')return;
        const all=this.all(),selected=all.find(c=>c.id===this.selected);
        let spent=[],created=null,receipt='',cut=null;
        if(kind==='fuse'){
            const pair=this.fusions().find(f=>f.id===this.selected&&!f.missing.length);
            if(!pair)return;
            spent=pair.used;
            created=mkInst(pair.result);
            receipt=CARDS[created.cid].name+' joined your deck.';
            cut=spent.map(c=>c.cid).concat(created.cid);
        }else if(kind==='purge'){
            if(!selected||all.length<2)return;
            spent=[selected];receipt=cardDataForInstance(selected).name+' removed.';
        }else if(kind==='polish'){
            if(!selected||!canPolishCard(selected))return;
            selected.upgraded=true;receipt=cardDataForInstance(selected).name+' etched.';
        }else if(kind==='rune'&&typeof CardForge!=='undefined'){
            CardForge.openModal({mode:'shop'});return;
        }else if(kind==='charm'){
            S.charms.push(this.charm);receipt=item[1]+' equipped.';
            if(this.charm==='victory_mint')S.hero.hp=Math.min(S.hero.maxHp,S.hero.hp+2);
        }else if(kind==='reroll'){
            const nextPool=this.availableCharms(this.charm);
            if(!nextPool.length)return;
            this.charm=nextPool[Math.floor(Math.random()*nextPool.length)];
            receipt=`Stock rotated → ${RUN_CHARMS[this.charm].name}!`;
        }else if(kind==='heal'){
            const gain=Math.min(5,S.hero.maxHp-S.hero.hp);
            S.hero.hp+=gain;receipt='Restored '+gain+' HP.';
        }else if(kind==='potion'){
            if(typeof PartySurvival!=='undefined')PartySurvival.ensure(S);
            S.supplies.potion=(S.supplies.potion||0)+1;
            receipt='+1 Gut Potion packed (now '+S.supplies.potion+').';
        }else if(kind==='phoenix'){
            if(typeof PartySurvival!=='undefined')PartySurvival.ensure(S);
            S.supplies.phoenix=(S.supplies.phoenix||0)+1;
            receipt='+1 Phoenix Plunger packed (now '+S.supplies.phoenix+').';
        }else if(kind==='aegis'){
            if(typeof PartySurvival!=='undefined')PartySurvival.ensure(S);
            S.supplies.aegis=(S.supplies.aegis||0)+1;
            receipt='+1 Porcelain Aegis Flask packed (now '+S.supplies.aegis+').';
        }else if(kind==='espresso'){
            if(typeof PartySurvival!=='undefined')PartySurvival.ensure(S);
            S.supplies.espresso=(S.supplies.espresso||0)+1;
            receipt='+1 Espresso Shot packed (now '+S.supplies.espresso+').';
        }else if(kind==='triage'&&typeof PartySurvival!=='undefined'){
            const res=PartySurvival.reviveAndPatchParty(6);
            receipt='Squad patched! '+(res.revived?res.revived+' revived · ':'')+(res.healed?'+'+res.healed+' Ally HP':'Done.');
        }else if(kind==='maxhp'){
            S.hero.maxHp+=5;S.hero.hp+=5;receipt='Max HP increased to '+S.hero.maxHp+'.';
        }else if(kind==='stress'){
            S.stress=Math.max(0,S.stress-2);receipt='A moment of peace.';
        }else return;
        for(const pile of ['deck','hand','discard'])S[pile]=S[pile].filter(c=>!spent.includes(c));
        if(created)S.deck.push(created);
        S.atp-=item[3];
        this.selected=null;
        G.buildMap();
        this.render(true,true);
        const keeper=document.getElementById('shop-keeper');
        keeper.querySelector('#shop-msg').textContent=receipt;
        keeper.querySelector('.forge-flare')?.remove();
        keeper.classList.remove('selling');
        void keeper.offsetWidth;
        keeper.classList.add('selling');
        SFX.shopCoin?.();
        SFX.loot();
        if(cut){
            keeper.insertAdjacentHTML('beforeend',`<aside class="forge-flare" aria-hidden="true">${cut.map(cardArtwork).join('')}</aside>`);
            const flare=keeper.querySelector('.forge-flare');
            [440,554,659,880].forEach((n,i)=>Director.tone(n,n,.56,.08,.105*i));
            setTimeout(()=>flare.remove(),Director.reduced()?430:1150);
        }
    },
    openFromForge(){
        if(!this.node)return;
        this.tab='stock';this.selected=null;
        const html=`<section id="pq-shop">
            <section id="shop-keeper">
                <div id="shop-balance">${Loot.image('coins')}<b id="shop-atp-count"></b></div>
                <span class="shop-actor" aria-hidden="true"></span>
                <b>Monty Rinse</b>
                <small id="shop-stats"></small>
                <div id="shop-msg" role="status">“Runes fused fresh! Anything else?”</div>
            </section>
            <section id="shop-counter"><div id="shop-items"></div></section>
        </section>`;
        G.popShow('The Gut Shop',html,()=>{G.buildMap();},'Leave Shop');
        this.render();
    }
};