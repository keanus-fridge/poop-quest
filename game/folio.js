// The combat model owns the math. A read-only preview runs it with private actors,
// no presentation or deck effects and a chosen roll. Never swap the live run.
const Folio={
    live(){return {S,G,random:Math.random}},
    quiet(){},
    simulate(inst,card,cost,roll,from=S){
        const state={...from,hero:{...from.hero,buffs:{...from.hero.buffs}},enemy:{...from.enemy,buffs:{...from.enemy.buffs}},
            hand:from.hand.filter(x=>x.id!==inst.id),discard:[...from.discard,inst],energy:from.energy-cost,
            deck:Array(from.deck.length), cardsPlayedThisTurn:from.cardsPlayedThisTurn+1};
        if(state._revivedCard===inst.id)state._revivedCard=null;
        if(state._tagCardId===inst.id)state._tagCardId=null;
        if(from.enemy.pattern)state.enemy.pattern={...from.enemy.pattern,seen:new Set(from.enemy.pattern.seen)};
        for(const k of ['_weaponPerksTriggered','_partyGearTriggered','_boonTurnState','_bondPlays'])state[k]={...from[k]};
        const ctx={S:state,preview:true,random(){ctx.rolled=true;return roll}};
        // Track the capacity of the hand, never the identity or order of future draws.
        const silent=this.quiet;
        const fx=ctx.G={
            addLog:silent,spawnFloatingText:silent,spawnFloatText:silent,playSpriteAnim:silent,
            pulseRunBoon:silent,pulseRunBoonResonance:silent,pulseRunCharm:silent,spawnProjectile:silent,
            createParticleExplosion:silent,playRiposteArt:silent,enemyDefeated:silent,
            checkBossPhaseTransition:silent,activeBoonResonances:()=>G.activeBoonResonances(),
            drawCards(n){
                while(n-->0 && state.hand.length<10){
                    if(!state.deck.length){state.deck=Array(state.discard.length);state.discard=[]}
                    if(!state.deck.length)break;
                    state.deck.pop();state.hand.push({});
                }
            },
            triggerLiquidPurge:()=>G.triggerLiquidPurge(ctx),
            triggerPartyGear:(id,msg,action)=>G.triggerPartyGear(id,msg,action,ctx),
            dealDmg:(d,c)=>G.dealDmg(d,c,ctx),nextEnemyMove:()=>G.nextEnemyMove(undefined,state.enemy),
            enemyStrike:phase=>G.enemyStrike(phase,state)
        };
        for(const fn of ['applyBoonBeforeCard','applyCard','applyWeaponPerk','resolveBoonAfterCard','updateBristol']){
            fx[fn]=value=>G[fn](value,ctx);
        }
        G.resolvePlay(inst,{...card},ctx);
        const buffs=state.hero.buffs;
        if(buffs.stomachAche){state.stress=Math.min(15,state.stress+2);buffs.stomachAche=0}
        if(card.type==='attack'&&buffs.dizzy)buffs.dizzy=0;
        if(state.bristolStance==='deluge'&&state.bristol<6.8)fx.updateBristol(0);
        if(state.enemy.isBoss&&!state.enemy.phaseTwo&&state.enemy.hp<=state.enemy.maxHp*Regent.threshold()){
            state.enemy.phaseTwo=true;state.enemy.phaseIdx=0;
        }
        return {...this.report(state,from),rolled:ctx.rolled};
    },
    report(state,from=S){
        const phase=G.nextEnemyMove(undefined,state.enemy),strike=G.enemyStrike(phase,state);
        return {
            after:state,damage:from.enemy.hp-state.enemy.hp,shield:from.enemy.block-state.enemy.block,block:state.block-from.block,
            heal:state.hero.hp-from.hero.hp,stress:state.stress-from.stress,energy:state.energy,
            incoming:strike?.damage||0,phase,guarded:!!strike&&!strike.damage,pressure:Tide.extra(state),
            parry:!!strike?.blocked && !strike.damage && state.playedGuard,
            accident:!!strike?.damage && state.stress>=15,
            hits:state._cardImpact?.hits||0,down:state.enemy.hp<=0,
            bond:!from._bondUsed&&state._bondUsed?state._bondReward:null,
            stance:state.bristolStance, anchored:state._blockAnchored
        };
    },
    predict(inst,card=cardDataForInstance(inst),cost=G.handCost(inst,card),from=S){
        const first=this.simulate(inst,card,cost,0,from);
        const dice=!first.rolled?1:card.sp==='random'?12:2;
        const rolls=[first];
        for(let i=1;i<dice;i++)rolls.push(this.simulate(inst,card,cost,i/dice,from));
        return this.spread(rolls);
    },
    spread(rolls){
        const range=key=>{
            const values=rolls.map(v=>v[key]);
            const min=Math.min(...values),max=Math.max(...values);
            return min===max?String(min):min+'–'+max;
        };
        return {...rolls[0],rolls,range};
    }
};

Object.assign(Folio,{
    plates:{
        pantry:'basic_punch guard_up visual_analysis grease_bomb double_flush fiber_shield cleanse jitter_strike overclock cheese_spread grease_slick spicy hot_sauce precision cold_cut warmth',
        spices:'noodle_whip comfort sugar_rush rage_strike liquid_courage poison_dart weakening_blow vuln_strike flex primal_scream colonic_slam peristalsis probiotic_bloom capsaicin_burst sacred_equilibrium cistern_counter',
        arcana:'status_echo glass_dart tidal_anchor companion_relay plunger_comet soap_barrage fusion_foam_comet fusion_counterpounce fusion_verdant_aegis fusion_thunderbrew fusion_razor_current fusion_purifying_tide',
        court:'fusion_miasma_lash moonblade_crescent astral_starfall verdant_rootwall bidet_arc_cannon sanctified_spin moon_paw pocket_toot mirror_mitt surf_duck punch_pass rain_check'
    },
    preload(){
        this.images ||= new Map();
        for(const name in this.plates){
            if(this.images.has(name))continue;
            const pic=new Image();
            pic.src='assets/folio-'+name+'.webp';
            this.images.set(name,pic);
            pic.decode().catch(()=>this.images.delete(name));
        }
    },
    veteranArt:{
        shiv_barrage:'assets/card_vet_shiv_barrage.webp',
        iron_headbutt:'assets/card_vet_iron_headbutt.webp',
        volatile_brew:'assets/card_vet_volatile_brew.webp',
        blood_oath:'assets/card_vet_blood_oath.webp',
        gutter_knuckle:'assets/card_vet_gutter_knuckle.webp',
        plague_flask:'assets/card_vet_plague_flask.webp',
        aegis_bulwark:'assets/card_vet_aegis_bulwark.webp',
        plunger_vendetta:'assets/card_vet_plunger_vendetta.webp',
        royal_triage:'assets/card_vet_royal_triage.webp',
        shatter_guard:'assets/card_vet_shatter_guard.webp',
        tag_team_barrage:'assets/card_vet_tag_barrage.webp',
        porcelain_bastion:'assets/card_vet_porcelain_bastion.webp',
        throne_breaker:'assets/card_vet_throne_breaker.webp'
    },
    art(id){
        if(this.veteranArt[id]){
            return `<span class="folio-panel" aria-hidden="true"><i style="background-image:url('${this.veteranArt[id]}');background-position:50% 50%;background-size:cover"></i></span>`;
        }
        const classic = typeof Progression !== 'undefined' && Progression.useClassicCards?.();
        const key = classic ? 'classic' : 'veteran';
        if(!this.index || this._indexMode !== key){
            this._indexMode = key;
            this.index={};
            const prefix = classic ? 'folio-classic-' : 'folio-';
            for(const [name,list] of Object.entries(this.plates)){
                const ids=list.split(' '), n=ids.length/4;
                ids.forEach((cid,i)=>{
                    const x=(i%n)*100/(n-1),y=Math.floor(i/n)*100/3;
                    this.index[cid]=`<span class="folio-panel" aria-hidden="true"><i style="background-image:url('assets/${prefix}${name}.webp');background-position:${x}% ${y}%;background-size:${n*100}% 400%"></i></span>`;
                });
            }
        }
        return this.index[id]||cardArtwork(id);
    },
    // The print leaves its sleeve and feeds the actual caster. The attack's
    // own sprite and projectile take over well before their contact frame.
    cast(card,inst,plan){
        if(Director.reduced())return;
        const actor=document.getElementById(plan.caster?'battle-'+plan.caster.id:'hero-fight-sprite');
        const panel=card.querySelector('.folio-panel');
        if(!panel||!actor)return;
        const from=panel.getBoundingClientRect(),to=actor.getBoundingClientRect();
        const x=to.x+to.width*.5-from.x-from.width*.5,y=to.y+to.height*.65-from.y-from.height*.5;
        const echo=document.createElement('span');
        echo.className='folio-flight';
        echo.setAttribute('aria-hidden','true');
        echo.style.cssText=`left:${from.left}px;top:${from.top}px;width:${from.width}px`;
        echo.innerHTML=this.art(inst.cid);
        document.body.append(echo);
        const tilt=Math.sign(x)*8;
        const a=echo.animate([
            {opacity:1,transform:'translate(0,0) scale(1)'},
            {offset:.29,opacity:1,transform:`translate(${x*.12}px,${y*.22}px) rotate(${tilt}deg) scale(1.09)`},
            {offset:.76,opacity:.8,transform:`translate(${x*.82}px,${y*.86}px) rotate(${-tilt}deg) scale(.54)`},
            {opacity:0,transform:`translate(${x}px,${y}px) scale(.15)`}
        ],{duration:Math.round(plan.contact*.59),easing:'ease-in',fill:'both'});
        a.onfinish=a.oncancel=()=>echo.remove();
    },
    note(inst,c,p){
        if(!p)return Director.cardBrief(inst,c);
        const cid=inst.cid, pull=c.inkDraws||0;
        const vulnerable=S.enemy.buffs||{};
        const afflicted=!!(vulnerable.poison||vulnerable.weak||vulnerable.vuln);
        const nextAttack=!!G.enemyStrike(G.nextEnemyMove());
        const facts={
            punch_pass:'Stamp ×'+Math.min(3,S.cardsPlayedThisTurn+1)+' · Max 3',
            rain_check:'Anchor · Parry banks 1 Energy',
            moon_paw:S.playedGuard?'2 hits · Guard bonus':'2 hits · Guard first for more',
            pocket_toot:'Spend up to 3 Stress',
            mirror_mitt:'3 per incoming hit',
            surf_duck:'Steal up to 8 Block',
            basic_punch:'Single strike',guard_up:'Brace · Bristol −0.3',
            visual_analysis:'Enemy takes +50% · 2 turns',
            grease_bomb:'Explosive strike',double_flush:'Two hits',fiber_shield:'Brace · Bristol −0.3',
            cleanse:'−3 Stress',jitter_strike:'Draw '+(1+pull),overclock:'Refuel this turn',
            cheese_spread:'Molten strike',grease_slick:'Slowdown',spicy:'Random hit',
            hot_sauce:'+2 Stress',precision:'Scales with INT',cold_cut:'Slowdown',
            warmth:'Heal up to '+c.val,noodle_whip:'Single strike',comfort:'Heal up to 3',
            sugar_rush:'Refill your hand',rage_strike:'30% miss chance',liquid_courage:'Heal up to 4',
            poison_dart:'3 Poison',weakening_blow:'2 Weak',vuln_strike:'2 Vulnerable',
            flex:'Lasts this fight',primal_scream:'+3 Stress',
            colonic_slam:'Scales with Block · Bristol −0.5',
            peristalsis:'Bristol +1.4',probiotic_bloom:'+2 Strength · Bristol −0.4',
            capsaicin_burst:'Bristol +1.2 · +1 Stress',sacred_equilibrium:S.bristolStance==='log'?'+1 Energy in Zen':'Set Bristol to 4',
            cistern_counter:nextAttack?'Draw 1 vs attack':'Draw 1 if attacked',
            status_echo:afflicted?'Affliction bonus':'Stronger vs afflicted',
            glass_dart:'2 Poison · 1 Weak',tidal_anchor:'Hold vs Undertow',
            companion_relay:'Team strike'+(S.companions.length===2?' · Draw 1':''),
            plunger_comet:'Gain Block',soap_barrage:'Three hits',
            fusion_foam_comet:'3 hits · Guard · 1 Weak',fusion_counterpounce:'Guard · Draw vs attack',
            fusion_verdant_aegis:'Heal 5 · Cure Poison',fusion_thunderbrew:'Draw '+(1+pull)+' · +1 Energy',
            fusion_razor_current:'Draw '+(1+pull)+' · +1 Energy',fusion_purifying_tide:'Heal 4 · Cure · −2 Stress',
            fusion_miasma_lash:'2 Poison · 1 Weak',moonblade_crescent:'Strike + guard',
            astral_starfall:'2 hits · '+(c.bondMastered||afflicted?'Draw '+(1+pull):'Draw vs afflicted'),
            verdant_rootwall:'Heal '+(c.bondMastered?4:2)+' · Bristol −0.3',
            bidet_arc_cannon:'Weak · Energy vs attack',sanctified_spin:'Cure · −'+(c.bondMastered?3:2)+' Stress',
            shiv_barrage:'3 hits · +1 Vulnerable',
            iron_headbutt:'Strike + 9 Block',
            volatile_brew:'4 Poison · +1.5 Stress',
            blood_oath:'−2 HP · +2 Energy · Draw 2',
            gutter_knuckle:'Strike + 7 Block',
            plague_flask:'4 Poison · 2 Weak · Draw 1',
            aegis_bulwark:typeof PartySurvival!=='undefined'&&PartySurvival.currentTarget(S)?'Ally +3 HP · +1⚡ next turn':'Guard · Ally bonus if targeted',
            plunger_vendetta:(()=>{let m=Math.max(0,(S.hero.maxHp||20)-(S.hero.hp||0));if(typeof PartySurvival!=='undefined')(S.companions||[]).forEach(ally=>{const v=PartySurvival.vital(ally.id,S);if(v)m+=Math.max(0,v.maxHp-v.hp);});return 'Vendetta +'+Math.floor(m/5)*3+' dmg';})(),
            royal_triage:'Squad Heal +'+(c.val||4)+' HP each',
            shatter_guard:(S.enemy?.block||0)>0?'Shatters '+S.enemy.block+' Block · +2 Vuln':'Breaks all Block · +2 Vuln',
            tag_team_barrage:(S._tagUsedBy||S._interceptUsedThisTurn)?'★ Squad Sync: +6 dmg · Draw 1':'+6 dmg & Draw 1 after Tag-In/Intercept',
            porcelain_bastion:typeof PartySurvival!=='undefined'&&PartySurvival.currentTarget(S)?'★ Intercept: +5 Blk · Ally +3♥':'+5 Blk & Ally +3♥ if targeted',
            throne_breaker:(S.enemy?.phaseTwo||(S.enemy?.block||0)>0)?'★ Breaker: Strip 6 Blk · +10 dmg':'Strip 6 Blk · +10 vs Phase II/Armor',
            seal_crown:`👑 Seal I/V (${S._duelSeals?.length||0}/5) · +3 Blk · Draw 1`,
            seal_left_plunger:`👑 Seal II/V (${S._duelSeals?.length||0}/5) · 5 dmg`,
            seal_right_brush:`👑 Seal III/V (${S._duelSeals?.length||0}/5) · 5 dmg · +1 Vuln`,
            seal_left_bidet:`👑 Seal IV/V (${S._duelSeals?.length||0}/5) · +6 Blk`,
            seal_right_pipe:`👑 Seal V/V (${S._duelSeals?.length||0}/5) · +1⚡ · Draw 1`,
            equip_metal_claws:'🔩 Allies +4 Max HP · +4 End-Turn · +3 Thorn',
            equip_porcelain_plate:'🛡 Allies −35% DMG · +6 Hero Blk',
            spell_sewer_reborn:'✨ Revive KO Ally 75% (+2 STR) or +8 HP',
            spell_poly_flush:'🌀 Fuse Allies → Chimera / Seraph-Wolf',
            trap_mirror_flush:'🃏 Trap: +12 Blk · 12 DMG · Wipe Minions',
            trap_clog_hole:'🕳️ Trap: −10 Blk · +2 Vuln · +3 Poison',
            spell_seal_tutor:'🔺 Pull 1 missing Thronexis Seal to hand',
            field_royal_bathhouse:'♨️ Field: +2 HP/+3 Blk turn · Traps +4 DMG',
            field_abyssal_sewer:'🌑 Field: +4 DMG/+2 PSN turn · Seals Draw +1',
            equip_golden_plunger:'👑 Allies +5 Smash, +1 Limit & 2× Thorn',
            trap_royal_flush_negate:'⚖️ Counter-Trap: Negate buff, 10 DMG & +4 HP',
            spell_pot_of_two_ply:'🏺 Draw 2 · −1 Stress · +1⚡ w/ Fusion or Trap',
            spell_change_of_drain:S._enemyMinion&&S._enemyMinion.hp>0?'🧠 Hijack Minion → '+(S._enemyMinion.hp*2)+' Pierce DMG!':'🧠 Steal 8 Block · +2 Weak',
            spell_fusion_overdrive:'💯 Card #100 · +'+(typeof DuelLegends!=='undefined'?DuelLegends.calcCentennialFlushBonus(S):0)+' Bonus DMG'
        };
        let text=facts[cid]||Director.cardBrief(inst,c);
        if(pull&&!text.includes('Draw '+(1+pull)))text+=' · Draw '+pull;
        return text;
    },
    caption(c,p){
        const hit=p.range('damage'), guard=p.range('block'), heal=p.range('heal');
        if(c.type==='attack'||c.sp==='lcourage')return hit==='0' ? (p.shield?'−'+p.range('shield')+' guard':'Blocked') : hit+' damage';
        if((c.type==='block'||c.sp==='combo'||c.sp==='resonance_aegis') && guard!=='0')return '+'+guard+' Block';
        if(c.sp==='energy')return '+'+c.val+' Energy';
        if(c.sp==='vibe_scan')return 'Expose';
        if(c.sp==='pressure')return 'Cleanse';
        if(c.sp==='shift_bristol'||c.sp==='draw')return 'Draw '+(c.val&&c.sp==='draw'?c.val:2);
        if(c.sp==='str2'||c.sp==='str2press3')return '+2 Strength';
        if(['morale','flora_heal','signature_spin','royal_triage'].includes(c.sp))return c.sp==='royal_triage'?'+'+(c.val||4)+' Squad HP':heal==='0'?'Full HP':'+'+heal+' HP';
        if(c.sp==='blood_oath')return '+2⚡ · Draw 2';
        if(c.sp==='plague_flask')return '4 Poison · 2 Weak';
        if(c.sp==='zen_align')return 'Zen form';
        return c.type.charAt(0).toUpperCase()+c.type.slice(1);
    },
    // The enemy's projected HP accounts for armor but leaves the poison tick
    // separate. Return damage is the next direct blow, not future DoT ticks.
    verdict(p){
        const hit=p.range('damage'),guard=p.range('block'),ret=p.range('incoming');
        const parts=[];
        if(hit!=='0')parts.push('Deal '+hit);
        if(guard!=='0')parts.push('+'+guard+' Block');
        if(p.rolls.every(r=>r.down))parts.push('Knockout');
        else if(p.rolls.every(r=>!r.phase))parts.push('Poison wins');
        else if(p.phase?.type==='reflect')parts.push('Reflect ready');
        else if(p.rolls.every(r=>r.parry))parts.push('Parry ready');
        else if(p.rolls.every(r=>r.guarded))parts.push('Fully blocked');
        else if(ret!=='0'){
            const now=G.enemyStrike(G.nextEnemyMove())?.damage||0;
            parts.push('Take '+(String(now)!==ret?now+' → ':'')+ret);
        }else parts.push('No incoming hit');
        if(hit==='0'&&guard==='0')parts.unshift(p.energy+' Energy left');
        return parts.join('   ·   ');
    },
    preview(p){
        if(!p||S._turnEnding||S._ultimateAnimating||Director.busy()||S.screen!=='fight'||S._finished)return;
        const cue=document.getElementById('dc-cue');
        cue.dataset.forecast=this.verdict(p);
        const crisis=p.rolls.some(r=>r.accident);
        const fatal=p.rolls.some(r=>r.incoming>=S.hero.hp+r.heal&&!r.down);
        const hazard=crisis?'Accident risk':fatal?(S._lastPly?'Last Ply at risk':'Lethal risk'):'';
        const risk=cue.dataset.risk=hazard?'lethal':p.rolls.some(r=>r.incoming&&!r.down)?'hit':'safe';
        const tag=document.getElementById('hero-status-tag'),health=document.getElementById('hero-hp-bar');
        // Compare the current life bar against the worst net loss to the next
        // direct attack. A hit absorbed entirely by new healing costs no old HP.
        const lost=Math.max(0,...p.rolls.map(r=>r.incoming-r.heal));
        health.style.setProperty('--fd-loss',Math.min(100,lost/Math.max(1,S.hero.hp)*100)+'%');
        health.classList.add('fd-risk');
        tag.dataset.result=hazard||('After · '+(p.rolls.every(r=>r.parry)?'Parry':p.range('incoming')+' dmg'));
        tag.dataset.outcome=risk;
        const bar=document.getElementById('hp-bar');
        if(S.enemy.hp>0 && p.range('damage')!=='0'){
            const a=p.rolls.map(r=>r.damage/S.enemy.hp*100);
            bar.style.setProperty('--fd-min',100*Math.min(...a)/Math.max(...a)+'%');
            bar.style.setProperty('--fd-max',Math.max(...a)+'%');
            bar.classList.add('fd-predict');
        }
    },
    clear(){
        const cue=document.getElementById('dc-cue');
        if(cue){delete cue.dataset.forecast;delete cue.dataset.risk}
        document.getElementById('hp-bar')?.classList.remove('fd-predict');
        document.getElementById('hero-hp-bar')?.classList.remove('fd-risk');
        const tag=document.getElementById('hero-status-tag');
        if(tag){delete tag.dataset.result;delete tag.dataset.outcome}
    },
    explain(p){
        if(!p)return '';
        let phase=p.phase;
        const list=[];
        if(p.rolls.some(r=>r.phase?.type!==phase?.type || r.phase?.lbl!==phase?.lbl))list.push('Next move depends on the roll');
        else if(phase?.lbl && phase.lbl!==G.nextEnemyMove()?.lbl)list.push('Next move · '+phase.lbl.split(' — ')[0]);
        if(p.bond)list.push(Legacy.bond()[0]+' '+p.bond);
        if(p.pressure && !p.down && (p.incoming || p.guarded))list.push('Pressure +'+p.pressure+' per hit');
        if(p.rolls.some(r=>r.accident))list.push('Unblocked hit risks an accident');
        else if(p.rolls.some(r=>r.incoming>=S.hero.hp+r.heal&&!r.down))list.push(S._lastPly?'Last Ply at risk':'Lethal hit possible');
        if(p.anchored && !S._blockAnchored)list.push('Block anchored');
        if(p.stance!==S.bristolStance)list.push({pebble:'Pebble Fortress',log:'Sacred Log',spasm:'Spastic Motility',deluge:'Liquid Purge'}[p.stance]);
        if(p.range('shield')!=='0')list.push('Strip '+p.range('shield')+' Block');
        if(p.range('heal')!=='0')list.push('Heal '+p.range('heal'));
        return list.join('   ·   ');
    }
});
