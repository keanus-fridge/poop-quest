// Duel echoes belong to a real card instance. Changing piles never creates another copy.
const Duel = {
    guardian: {
        name: 'The Hush', em: '◉', hp: 76, atkBonus: 0,
        sprite: 'assets/sprites/the_hush.webp', sheet:'assets/sprites/atlas_hush.webp', sheetFrames:4,
        intro:'Two knocks. Then an eclipse. Fuse two cards before the eclipse to silence it. Win an extra life.',
        phases:[
            {type:'multi',val:2,hits:2,lbl:'Two knocks',cls:'int-atk'},
            {type:'atk',val:17,lbl:'Final Eclipse',cls:'int-atk'},
            {type:'weakHit',val:4,weak:1,lbl:'Vacancy',cls:'int-atk'}
        ]
    },
    hushIntent(hp,enemy=S.enemy) {
        const phase = this.guardian.phases[enemy.phaseIdx % 3];
        if (enemy.phaseIdx % 3 === 1 && enemy.interrupted) {
            return {type:'def',val:0,interrupted:true,lbl:'Eclipse sealed · no attack',cls:'int-def'};
        }
        if (hp > enemy.maxHp / 2) return phase;
        return {...phase, val:phase.val+1, lbl:'Blood Moon · '+phase.lbl};
    },
    startFight() {
        S.duel = { echoes:[], used:null };
        S.enemyWeaken = S.vibeScanned = S.playerTaunt = 0;
        const ninth = S.mapCurrent === 'n10';
        document.getElementById('s-fight').classList.toggle('ninth-stall', ninth);
        document.getElementById('battle-biome').textContent = ninth ? 'Ninth Stall' :
            S._corridorIsBoss ? 'Royal Throne' : 'Toilet Dimension';
    },
    lastPly() {
        if (!S._lastPly || S.hero.hp > 0) return false;
        S._lastPly = false;
        S.hero.hp = Math.min(6,S.hero.maxHp);
        S.hero.buffs.poison = 0;
        S.stress = Math.min(S.stress,9);
        G.playSpriteAnim('hero','heal');
        Director.rescue(S.hero.hp);
        G.addLog('Last Ply! The Hush sends you back with '+S.hero.hp+' HP.','heal');
        document.getElementById('dc-life').hidden = true;
        SFX.play('ultimateImpact',.65);
        return true;
    },
    record(inst) {
        if (!S.duel || S.duel.used) return;
        const distinct = S.duel.echoes.filter(c=>c.id!==inst.id);
        S.duel.echoes = [{id:inst.id,cid:inst.cid}, ...distinct];
    },
    refresh() {
        const btn = document.getElementById('duel-btn');
        const n = S.duel?.echoes.length || 0;
        const used = S.duel?.used;
        const ready = n >= 2 && !used;
        Director.advise();
        btn.classList.toggle('charged', ready);
        btn.disabled = !!(used || S._turnEnding || S._ultimateAnimating || S._finished || S.enemy.hp <= 0);
        const flame=ready && this.trinity() && this.canReturn();
        btn.classList.toggle('has-phoenix',!!flame);
        const label = used ? 'Duel spent' : flame ? 'Cinderwing' : ready ? 'Fuse / Revive' : `Duel · ${n}/2`;
        document.getElementById('duel-label').textContent = label;
        btn.title = used ? 'One duel per battle' : flame ? 'Cinderwing is ready. Revive a card with a bonus, or choose another summon. [D]' :
            'Play two cards to fuse or revive. Collect an Attack, Block and Skill for Cinderwing. [D]';
        Crown.decorate(btn,Crown.pair());
        if (S.enemy.name === this.guardian.name) {
            const sealed = S.enemy.interrupted;
            const eclipse = S.enemy.phaseIdx % 3 === 1;
            const badge = document.getElementById('battle-biome');
            badge.textContent = sealed ? 'Eclipse sealed' : eclipse ? 'Eclipse now' : S.enemy.phaseIdx % 3 === 0 ? 'Eclipse next turn' : 'Ninth Stall';
            badge.classList.toggle('danger',eclipse && !sealed);
        }
    },
    available() {
        return S.screen==='fight' && S.duel && !S.duel.used && !S._ultimateAnimating && !S._turnEnding &&
            !S._finished && S.enemy.hp>0 && S.hero.hp>0 && !Object.keys(S._cardPlayLocks || {}).length;
    },
    open(guide=false) {
        if(!guide && Director.queue('duel','duel')) return;
        if(!guide&&Crown.pair())return Crown.open();
        if (guide ? S.screen!=='map' : !this.available()) return;
        if(document.getElementById('game-popover').matches(':popover-open'))return;
        Director.hideCard();
        Cistern.open(guide);
    },
    // Echoes are unique by instance, even if a reshuffle deals the same card again.
    discards(){
        const played=new Set(S.duel.echoes.map(e=>e.id));
        return S.discard.filter(c=>played.has(c.id)).reverse();
    },
    canReturn(){
        return S.hand.length<10&&this.discards().length>0;
    },
    school(c){
        // Power is a special skill for this recipe. Overclock keeps its
        // original type everywhere that actually plays or prices the card.
        const type=CARDS[c.cid].type;
        return type==='power'?'skill':type;
    },
    trinity(echoes=S.duel.echoes){
        return ['attack','block','skill'].every(t=>echoes.some(c=>this.school(c)===t));
    },
    offerings(card){
        const others=['attack','block','skill'].filter(t=>t!==this.school(card));
        return [card,...others.map(t=>S.duel.echoes.find(c=>this.school(c)===t))];
    },
    suggest(echoes){
        const attack=echoes.filter(c=>CARDS[c.cid].type==='attack');
        const other=echoes.filter(c=>CARDS[c.cid].type!=='attack');
        const strongest=list=>list.slice().sort((a,b)=>CARDS[b.cid].cost-CARDS[a.cid].cost);
        if(attack.length&&other.length){
            const pair=[strongest(attack)[0],strongest(other)[0]];
            return echoes.filter(c=>pair.includes(c));
        }
        return strongest(echoes).slice(0,2);
    },
    recipe(pair) {
        const types = pair.map(e=>CARDS[e.cid].type);
        const full = pair.length === 2 && pair[0].id !== pair[1].id;
        return {
            power: Math.min(4,pair.reduce((sum,c)=>sum+CARDS[c.cid].cost,0)),
            hex: full && types.some(t=>t!=='attack'),
            dragon: full && types.includes('attack')
        };
    },
    // Both the preview and live summon use this specification. No effects
    // are committed by browsing a different echo or a different discard.
    plan(kind,pair){
        const fire=kind==='phoenix',revive=kind==='revive',kraken=kind==='kraken',golem=kind==='golem',valkyrie=kind==='valkyrie',seraph=kind==='seraph',behemoth=kind==='behemoth';
        const type=fire?this.school(pair[0]):null;
        const dragon=kind==='dragon',hex=kind==='hex';
        const power=dragon||hex||kraken||golem||valkyrie||seraph||behemoth?this.recipe(pair).power:0;
        const block=golem?16:seraph?12:hex?6+power:type==='block'?7:0;
        const heal=golem?Math.min(3,S.hero.maxHp-S.hero.hp):hex?Math.min(4,S.hero.maxHp-S.hero.hp):0;
        const relief=seraph?Math.min(4,S.stress):hex||type==='skill'?Math.min(2,S.stress):0;
        const hasKoAlly = valkyrie && typeof PartySurvival !== 'undefined' && (S.companions || []).some(c => PartySurvival.isKo(c.id));
        return {kind,type,fire,revive,dragon,hex,kraken,golem,valkyrie,seraph,behemoth,block,heal,relief,
            returnCard:fire||revive?pair[0]:null,
            anchor:type==='block'||golem,energy:type==='skill'||seraph||(valkyrie&&!hasKoAlly)?1:0,
            raw:behemoth?15+power*2:valkyrie?6+power:kraken?18+power:dragon?3+power:type==='attack'?7:0,
            shots:behemoth?2:valkyrie?4:kraken?1:dragon?3:type==='attack'?1:0,
            seal:!revive&&S.enemy.name===this.guardian.name,
            spell:behemoth?'firebird':seraph?'aegis':valkyrie?'firebird':golem?'aegis':kraken?'wave':dragon?'wave':hex?'ward':revive?'wingroll':({attack:'firebird',skill:'quill',block:'aegis'})[type],
            title:behemoth?'Volcanic Grate Cleave':seraph?'Sanctuary Bidet Hymn':valkyrie?'Valhalla Plunge':golem?'Porcelain Citadel':kraken?'Abyssal Drain Crush':dragon?'Porcelain Deluge':hex?'The Forbidden Refill':revive?'Back from the Drain':
                ({attack:'Hot off the Press',block:'Down Comforter',skill:'Static Charge'})[type],
            name:behemoth?'Obsidian Sewer Behemoth':seraph?'Sovereign Bidet Seraph':valkyrie?'Plunger Valkyrie':golem?'Iron Porcelain Golem':kraken?'Drain Kraken':dragon?'Cerulean':hex?'Sir Hex':fire?'Cinderwing':CARDS[pair[0].cid].name};
    },
    support(plan,state){
        state.hero.hp+=plan.heal;
        state.block+=plan.block;
        state.stress-=plan.relief;
        if(plan.anchor)state._blockAnchored=true;
        state.energy+=plan.energy;
        if(plan.seraph && state.hero?.buffs) {
            ['weak','dizzy','stomachAche','vuln','poison'].forEach(k => { if (state.hero.buffs[k] > 0) state.hero.buffs[k] = 0; });
            state.hero.buffs.strength = (state.hero.buffs.strength || 0) + 2;
        }
        if(plan.behemoth && state.enemy?.hp > 0) {
            state.enemy.buffs.poison = Math.min(12, (state.enemy.buffs.poison || 0) + 3);
            state.enemy.buffs.weak = (state.enemy.buffs.weak || 0) + 2;
            if (state === S && typeof ComboEngine !== 'undefined') ComboEngine.arm('oil');
        }
        if(plan.golem && typeof PartySurvival !== 'undefined' && state === S) {
            PartySurvival.livingAllies(state).forEach(c => {
                const v = PartySurvival.vital(c.id, state);
                if (v && v.hp < v.maxHp) PartySurvival.setAllyHp(c.id, Math.min(v.maxHp, v.hp + 3), state);
            });
        }
        if(plan.valkyrie && state === S) {
            const koAlly = typeof PartySurvival !== 'undefined' ? (state.companions || []).find(c => PartySurvival.isKo(c.id)) : null;
            if (koAlly) {
                const v = PartySurvival.vital(koAlly.id, state);
                if (v) PartySurvival.setAllyHp(koAlly.id, Math.max(1, Math.ceil(v.maxHp * 0.4)), state);
                G.addLog?.(`⚡ Plunger Valkyrie REVIVED ${koAlly.name}!`, 'heal');
                if (typeof TacticsHUD !== 'undefined') TacticsHUD.allyBanter?.(koAlly, 'revive');
            } else {
                G.drawCards?.(1);
            }
        }
        if(plan.kraken&&state.enemy.hp>0)state.enemy.buffs.vuln=(state.enemy.buffs.vuln||0)+2;
        if(plan.shots>0&&state===S&&!state._spin&&typeof BreakGauge!=='undefined')BreakGauge.onOverdriveHit(state);
        if(plan.seal&&state.enemy.hp>0)state.enemy.interrupted=true;
        if(plan.pardon&&state.enemy.hp>0)state.enemy.pardoned=true;
    },
    strike(plan,i,ctx=Folio.live()){
        const e=ctx.S.enemy,hp=e.hp;
        const strip=(plan.dragon||plan.kraken||plan.thronefall||plan.solar_supernova)&&!i?e.block:plan.void_requiem&&!i?Math.min(10,e.block):plan.valkyrie&&!i?Math.min(8,e.block):0;
        e.block-=strip;
        const guard=e.block;
        G.dealDmg(plan.raw,undefined,ctx);
        return {hp:e.hp,block:e.block,damage:hp-e.hp,blocked:guard-e.block,strip};
    },
    predict(plan){
        const state={...S,hero:{...S.hero},enemy:{...S.enemy},_cardImpact:{hits:0,damage:0,blocked:0},
            _partyGearTriggered:{...S._partyGearTriggered},_weaponPerksTriggered:{...S._weaponPerksTriggered}};
        const ctx={S:state,preview:true,G:{spawnFloatingText:Folio.quiet,addLog:Folio.quiet,
            triggerPartyGear:(...args)=>G.triggerPartyGear(...args,ctx)}};
        const hits=[];
        for(let i=0;i<plan.shots&&state.enemy.hp>0;i++)hits.push(this.strike(plan,i,ctx));
        this.support(plan,state);
        if(state.enemy.isBoss&&!state.enemy.phaseTwo&&state.enemy.hp<=state.enemy.maxHp*Regent.threshold()){
            state.enemy.phaseTwo=true;state.enemy.phaseIdx=0;
        }
        return {...Folio.report(state),strikes:hits};
    },
    result(plan,hits){
        const {heal,relief,block,energy,anchor,seal,returnCard}=plan;
        const loss=hits.reduce((s,h)=>s+h.damage,0);
        const guard=hits.reduce((s,h)=>s+h.blocked+h.strip,0);
        return [loss&&loss+' damage',guard&&guard+' enemy Block removed',block&&'+'+block+' Block',
            anchor&&'Anchored',heal&&'+'+heal+' HP',energy&&'+1 Energy',relief&&'−'+(+relief.toFixed(2))+' Stress',
            returnCard&&(S.enemy.hp<=0?'Knockout':CARDS[returnCard.cid].name+' free this turn'),seal&&S.enemy.hp>0&&'Eclipse sealed'].filter(Boolean).join(' · ');
    },
    async invoke(kind, pair) {
        if (!this.available() || S.duel.echoes.length<2 || !['revive','hex','dragon','phoenix','kraken','golem','valkyrie','seraph','behemoth'].includes(kind)) return false;
        if (!Array.isArray(pair)||!pair.length||!pair.every(c=>c&&S.duel.echoes.some(e=>e.id===c.id && e.cid===c.cid))) return false;
        if(kind==='revive'||kind==='phoenix'){
            if(pair.length!==1||S.hand.length>=10||!S.discard.includes(pair[0]))return false;
            if(kind==='phoenix'&&!this.trinity())return false;
        }else if(['kraken','golem','valkyrie','seraph','behemoth'].includes(kind)){
            if(pair.length!==2||!(typeof Progression!=='undefined'&&Progression.isUnlocked('summon',kind)))return false;
        }else if(!this.recipe(pair)[kind])return false;
        const plan=this.plan(kind,pair);
        const {revive,fire,title,name}=plan;
        const offerings=fire?this.offerings(pair[0]):pair;
        const note={side:'party',name:title,legend:kind,caption:revive?'Revival':name,
            portrait:plan.returnCard?.cid,spell:plan.spell,support:!plan.shots};
        const record=HitReview.begin(note);
        const hits=[];
        S.duel.used = kind;
        S._ultimateAnimating = true;
        this.refresh();
        if (document.getElementById('game-popover').matches(':popover-open')) G.popOk();
        const layout = document.querySelector('#s-fight .f-layout');
        const scene = document.createElement('div');
        const motion = !Director.reduced();
        const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms));
        scene.className = 'duel-cast ' + kind + (motion ? ' animated' : '');
        scene.setAttribute('role','status');
        scene.innerHTML = `<div class="summon-art">${revive?Folio.art(pair[0].cid):''}</div>
            <div class="fuse-offerings">${offerings.map(c=>Folio.art(c.cid)).join('')}</div>
            <div class="summon-text"><small>${revive ? 'Card revival' : fire?'Three-card fusion':'Fusion summon'} · ${name}</small>
            <strong>${title}</strong><span>${plan.hex ? 'By decree of the three-ply council!' : plan.dragon ? 'Your water bill has achieved sentience.' :
                plan.golem ? 'Porcelain fortress online — twin toilet-seat shields raised!' :
                plan.valkyrie ? 'Celestial lightning plunger descends from the heavens!' :
                plan.seraph ? 'Six wings unfurl — the sanctuary bidet washes every curse clean!' :
                plan.behemoth ? 'Molten sewer iron slams down — 🔥 Oil & Spark armed!' :
                plan.kraken ? 'The ancient drain opens wide — armor shattered!' :
                fire ? 'One sock in. One legend out.' : 'The warranty covers one resurrection.'}</span></div>`;
        layout.inert = true;
        document.body.append(scene);
        const enemy = S.enemy;
        const reversal = enemy.name===this.guardian.name && !revive && enemy.phaseIdx%3===1;
        if(reversal){
            scene.classList.add('dc-reversal');
            scene.querySelector('.summon-text small').textContent = 'Counter summon   /   '+name;
            scene.querySelector('.summon-text span').textContent = 'Break the silence';
            scene.insertAdjacentHTML('beforeend','<div class="dc-rift"></div>');
        }
        const ocColor = kind==='kraken'?'#8aff66':kind==='golem'?'#6ce8ff':kind==='valkyrie'?'#ffe066':kind==='seraph'?'#7ce2ff':kind==='behemoth'?'#ff6238':kind==='dragon'?'#58e8ff':kind==='phoenix'?'#ff9642':kind==='hex'?'#ff6470':'#ffe284';
        try {
            const stage=fire||revive?Laundry.cast(scene,plan,motion):Revue.summon(scene,kind);
            if(motion){
                OverdriveCinema?.mount(scene,{
                    label:fire?'TRINITY SUMMON':revive?'CARD REVIVAL':reversal?'COUNTER SUMMON':'ANCIENT SUMMON',
                    sub:title.toUpperCase(),
                    color:ocColor,
                    color2:kind==='dragon'?'#ffffff':'#ffe89a',
                    kind
                });
            }
            if(reversal){
                Director.music(0);
                Director.tone(80,53,.54,.24);
                Director.tone(330,1320,.58,.13,.23);
            } else SFX.play('ultimateCharge', .72);
            if(typeof Soundscape!=='undefined') Soundscape.playSummonMotif?.(kind);
            if (stage) await Cinema.summon(stage,plan,0);
            if(S.enemy!==enemy||S.screen!=='fight'||S._finished)return false;
            scene.classList.add('landed');
            SFX.play('ultimateImpact', .8);
            if(motion) OverdriveCinema?.burst(scene,ocColor,true,0.55,0.46);
            if(reversal){
                document.getElementById('s-fight').classList.remove('dc-dark');
                Director.sparks(innerWidth*.52,innerHeight*.28,true,'#daffff');
                [294,440,587,880,1174].forEach((n,i)=>Director.tone(n,n,1.35,.14,i*.052));
            }
            if(plan.returnCard){
                // One move between piles. No copy, redraw, new instance ID or mastery reset.
                const index=S.discard.indexOf(plan.returnCard);
                if(index<0||S.hand.length>=10)return false;
                S.discard.splice(index,1);
                S._revivedCard=plan.returnCard.id;
                S.hand.push(plan.returnCard);
            }
            if(stage&&!plan.shots){
                if(!revive)Revue.hit();
                Cinema.land(stage,plan,true);
                OverdriveCinema?.burst(scene,ocColor,true,0.5,0.45);
            }
            for(let i=0;i<plan.shots&&enemy.hp>0;i++){
                if(i&&stage)await Cinema.summon(stage,plan,i);
                if(S.enemy!==enemy||S.screen!=='fight'||S._finished)return false;
                hits.push(this.strike(plan,i));
                const isLast=i===plan.shots-1||!enemy.hp;
                if(stage){
                    Revue.hit();
                    Cinema.land(stage,plan,isLast);
                }
                if(motion) OverdriveCinema?.burst(scene,ocColor,isLast,0.72,0.48);
                scene.querySelector('.summon-text span').textContent=`${i+1} / ${plan.shots} · ${hits.reduce((v,h)=>v+h.damage,0)} damage`;
            }
            this.support(plan,S);
            const result=this.result(plan,hits);
            note.note=result;
            record(hits);
            scene.querySelector('.summon-text span').textContent=result;
            if(fire&&motion)Laundry.deliver(scene,plan);
            G.addLog(title+' · '+result,plan.shots?'dmg':'heal');
            if(motion)await wait(fire?2240:revive?1780:plan.hex?2120:1740);
        } finally {
            OverdriveCinema?.clear(scene);
            Revue.clear(scene);
            scene.remove();
            layout.inert = false;
            if(S.enemy===enemy){
                S._ultimateAnimating=false;
                if(S.screen==='fight')G.updateFightUI();
            }
        }
        if(S.enemy!==enemy||S.screen!=='fight'||S._finished)return false;
        if (enemy.hp<=0) G.enemyDefeated();
        else {
            const target = (plan.returnCard ? document.querySelector('#hand-area .revived') : document.querySelector('#hand-area .card:not(.unafford)')) || document.querySelector('#btn-end-turn');
            target?.focus({preventScroll:true});
            if (plan.returnCard) target?.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
        }
        return true;
    }
};
