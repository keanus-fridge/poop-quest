// An optional alternative to the existing attack bonus. One charge, one use.
// Each effect reads the current turn. No extra deck instances or save fields.
const Countercall = {
    specials:{
        cat_basic:{
            name:'Lid Splitter',back:'moon-dojo',quote:'I found the weak spot. It says LIFT HERE.',
            inspect(){
                const strip=Math.min(S.enemy.block,6);
                const fill=!S.pounceUsedThisTurn&&S.pounceCharge<4;
                return {strip,fill,off:!fill&&!strip,
                    text:[strip&&'Break '+strip+' enemy Block.',fill&&'Gain 1 Limit charge.'].filter(Boolean).join(' ')||'No armor or empty charge slot.'};
            },
            apply({strip,fill}){
                S.enemy.block-=strip;
                if(fill)S.pounceCharge++;
                if(strip)G.spawnFloatingText('enemy-box','−'+strip+' BLOCK','ft-damage');
                if(fill)G.spawnFloatingText('hero-box','+1 LIMIT','ft-heal');
            }
        },
        star_fox:{
            name:'Royal Refill',back:'bg_astral_cistern',quote:'The stars say two‑ply. Who am I to argue?',
            inspect(){
                const n=Math.max(0,Math.min(2,10-S.hand.length,S.deck.length+S.discard.length));
                return {n,off:!n,text:n?'Draw '+n+' card'+(n>1?'s':'')+'. '+(S.hand.length+n)+'/10 in hand.':
                    S.hand.length===10?'Hand full. Play a card first.':'Both piles are empty.'};
            },
            apply({n}){
                G.drawCards(n);
                SFX.cardDraw();
                G.spawnFloatingText('hero-box','+'+n+(n===1?' CARD':' CARDS'),'ft-heal');
            }
        },
        moss_rabbit:{
            name:'Root Stopper',back:'dc-veranda',quote:'That drain goes all the way to my garden.',
            inspect(){
                const old=G.enemyStrike(G.nextEnemyMove());
                const next=G.enemyStrike(G.nextEnemyMove(),{...S,block:S.block+5,_blockAnchored:true});
                return {text:'Gain 5 Block. Resist Undertow.'+(old?' Incoming '+old.damage+' → '+next.damage+'.':'')};
            },
            apply(){
                S.block+=5;
                S._blockAnchored=true;
                G.spawnFloatingText('hero-box','+5 BLOCK · ANCHORED','ft-block');
            }
        },
        storm_owl:{
            name:'Live Bidet',back:'belfry',quote:'The switch clearly says DO NOT.',
            inspect(){
                const stress=Math.min(15,S.stress+2);
                return {stress,warn:stress>=15,text:'+1 Energy. Stress '+(+S.stress.toFixed(1))+' → '+(+stress.toFixed(1))+'.'+(stress===15?' Accident risk!':'')};
            },
            apply({stress}){
                S.energy++;
                S.stress=stress;
                G.spawnFloatingText('hero-box','+1 ENERGY','ft-heal');
            }
        },
        paper_mouse:{
            name:'Courtesy Flush',back:'sea-of-porcelain',quote:'Whatever happened here stays here.',
            inspect(){
                const cure=Object.keys(S.hero.buffs).filter(k=>['weak','dizzy','poison','stomachAche','vuln'].includes(k)&&S.hero.buffs[k]>0);
                const relief=Math.min(3,S.stress),n=cure.length;
                return {cure,relief,off:!n&&!relief,text:[relief>0?'−'+(+relief.toFixed(1))+' Stress.':'',
                    n?'Clear '+n+' affliction'+(n>1?'s':'')+'.':''].filter(Boolean).join(' ')||'Already sparkling clean.'};
            },
            apply({cure,relief}){
                S.stress=Math.max(0,S.stress-relief);
                for(const key of cure)S.hero.buffs[key]=0;
                G.spawnFloatingText('hero-box','SQUEAKY CLEAN','ft-heal');
            }
        },
        iron_boar:{
            name:'Manhole Counter',back:'moon-dojo',quote:'Hit my shield again. I dare ya.',
            inspect(){
                const strip=Math.min(S.enemy.block,8);
                return {strip,text:'Gain 6 Block, +1 Strength'+(strip?' & shatter '+strip+' enemy Block.':' & +1 Vulnerable.')};
            },
            apply({strip}){
                S.block+=6;
                S.hero.buffs.strength=(S.hero.buffs.strength||0)+1;
                if(strip){S.enemy.block-=strip;G.spawnFloatingText('enemy-box','−'+strip+' ARMOR','ft-damage');}
                else if(S.enemy.hp>0){S.enemy.buffs.vuln=(S.enemy.buffs.vuln||0)+1;G.spawnFloatingText('enemy-box','+1 VULN','ft-damage');}
                G.spawnFloatingText('hero-box','+6 BLK · +1 STR','ft-block');
            }
        },
        plague_crow:{
            name:'Venom Dose',back:'bg_astral_cistern',quote:'Breathe deep. No charge for the consultation.',
            inspect(){
                return {text:'Inflict 4 Poison & 1 Weak on the enemy.'};
            },
            apply(){
                if(S.enemy.hp>0){
                    S.enemy.buffs.poison=Math.min(12,(S.enemy.buffs.poison||0)+4);
                    S.enemy.buffs.weak=(S.enemy.buffs.weak||0)+1;
                    G.spawnFloatingText('enemy-box','+4 POISON · +1 WEAK','ft-damage');
                }
            }
        }
    },
    backdrop(name){
        return "url('"+new URL('assets/'+name+'.webp',document.baseURI).href+"')";
    },
    available(){
        return S.screen==='fight'&&S.riposteTurn===S.turn&&S.turn>0&&S.companions?.length>0&&
            S.enemy?.hp>0&&S.hero?.hp>0&&!S._turnEnding&&!S._finished&&!S._ultimateAnimating;
    },
    chip(show){
        const el=document.getElementById('riposte-chip');
        el.hidden=!show;
        const hasParty=S.companions.length>0;
        el.disabled=!hasParty||!!S._ultimateAnimating;
        el.innerHTML='Riposte +'+RIPOSTE_DAMAGE+(hasParty?' <kbd>V</kbd> Assist':'');
        el.title='Your next Attack card hit this turn deals +'+RIPOSTE_DAMAGE+' damage.'+
            (hasParty?' Press V to spend it on an ally assist instead.':'');
    },
    close(){
        if(!this.dialog)return;
        this.dialog.close();
        this.dialog.remove();
        this.dialog=this.offer=null;
        document.getElementById('riposte-chip').blur();
    },
    reset(){
        this.close();
        const c=this.cast;
        if(!c)return;
        c.timers.forEach(clearTimeout);
        c.elements.forEach(n=>n.remove());
        c.actor?.classList.remove('cp-away');
        document.getElementById('s-fight').classList.remove('cc-busy');
        this.cast=null;
        if(c.enemy===S.enemy)S._ultimateAnimating=false;
    },
    open(){
        if(!this.available()||!Playbook.ready()||this.cast)return false;
        Director.hideCard();
        const d=document.createElement('dialog');
        this.dialog=d;
        this.offer={turn:S.turn,enemy:S.enemy,party:S.companions.slice(0,2)};
        const gear=Tide.gear(S.weapon)||Journey.weapons()[0];
        const heroSheet = typeof Progression !== 'undefined' ? Progression.heroSheet(gear) : gear.visualSheet;
        const keep=`<button type="button" class="cc-keep" style="--tint:#ffd791;--stage:${this.backdrop('moon-dojo')}">
            <span class="cc-art"><i class="companion-frame-layer" style="background-image:url('${heroSheet}')"></i></span>
            <small>Hero  /  Default</small><strong>Keep Riposte</strong>
            <b>+${RIPOSTE_DAMAGE} damage on your next Attack card hit this turn.</b>
            <em>“I brought a plunger to a sword fight.”</em><kbd>Esc</kbd></button>`;
        const cards=this.offer.party.map((ally,i)=>{
            const ko=typeof PartySurvival!=='undefined'&&PartySurvival.isKo(ally);
            const move=this.specials[ally.id],v=move.inspect();
            const off=ko||v.off;
            return `<button type="button" data-ally="${ally.id}" style="--tint:${ally.accent};--stage:${this.backdrop(move.back)}" ${off?'disabled':''}>
              <span class="cc-art"><i class="companion-frame-layer companion-frame-${ally.id}"></i></span>
              <small>${ally.name}  /  Assist</small><strong>${move.name}</strong>
              <b class="${ko||v.warn?'cc-danger':''}">${ko?'☠️ Knocked Out — Revive to assist':v.text}</b>
              <em>“${move.quote}”</em><kbd>${i+1}</kbd></button>`;
        });
        d.id='counter-call';
        d.setAttribute('aria-labelledby','cc-title');
        d.innerHTML=`<header><small>Clean parry &nbsp; / &nbsp; Turn ${S.turn}</small>
            <h2 id="cc-title">Riposte or assist?</h2>
            <p>Save the bonus for your next attack or call an ally now.</p></header>
            <section>${keep}${cards.join('')}</section>
            <footer>No Energy cost &nbsp; · &nbsp; Tag In and Limits stay available</footer>`;
        const buttons=[...d.querySelectorAll('button')];
        buttons.forEach((b,i)=>b.onclick=()=>i?this.spend(i-1):this.close());
        d.addEventListener('keydown',e=>{
            e.stopPropagation();
            if(e.ctrlKey||e.altKey||e.metaKey||e.code==='Tab')return;
            if(e.repeat){e.preventDefault();return}
            const digit=/^(?:Digit|Numpad)(1|2)$/.exec(e.code);
            if(digit){e.preventDefault();buttons[+digit[1]]?.click()}
            if(['KeyV','Escape'].includes(e.code)){e.preventDefault();this.close()}
            if(['ArrowRight','ArrowLeft'].includes(e.code)){
                e.preventDefault();
                const live=buttons.filter(b=>!b.disabled);
                const index=live.indexOf(document.activeElement);
                live[(Math.max(0,index)+(e.code==='ArrowRight'?1:-1)+live.length)%live.length].focus();
            }
        });
        d.addEventListener('cancel',e=>{e.preventDefault();this.close()});
        d.addEventListener('click',e=>{
            const b=d.getBoundingClientRect();
            if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))this.close();
        });
        document.body.append(d);
        d.showModal();
        d.focus({preventScroll:true});
        Director.tone(554,830,.24,.055);
        return true;
    },
    spend(slot){
        const o=this.offer;
        if(!o||!this.dialog?.open)return;
        const ally=o.party[slot];
        if(!this.available()||Director.busy()||S.turn!==o.turn||S.enemy!==o.enemy||!ally||ally!==S.companions[slot]||(typeof PartySurvival!=='undefined'&&PartySurvival.isKo(ally))){
            this.close();return;
        }
        const move=this.specials[ally.id],v=move.inspect();
        if(v.off)return;
        this.close();
        const record=HitReview.begin({side:'party',name:move.name,ally:ally.id,spell:Revue.schools[ally.id],
            support:ally.id!=='cat_basic',note:v.text});
        S._ultimateAnimating=true;
        const c=this.cast={ally,turn:S.turn,enemy:S.enemy,actor:document.getElementById('battle-'+ally.id),
            elements:[],timers:[],reduced:Director.reduced()};
        const later=(ms,fn)=>c.timers.push(setTimeout(()=>{
            if(this.cast!==c)return;
            if(c.turn!==S.turn||S.enemy!==c.enemy||S.screen!=='fight'||S._finished||S.hero.hp<=0||S.enemy.hp<=0)return this.reset();
            fn();
        },ms));
        Director.cue(ally.name+'   ·   '+move.name);
        this.chip(false);
        document.getElementById('s-fight').classList.add('cc-busy');
        document.getElementById('btn-end-turn').disabled=true;
        if(!c.reduced)this.animate(c,move,v);
        later(c.reduced?25:775,()=>{
            S.riposteTurn=0;
            move.apply(v);
            record();
            G.addLog(ally.name+' · '+move.name+' spent Riposte. '+v.text,'heal');
            G.refreshVitals();
            if(!c.reduced)Director.tone(523,987,.36,.078);
        });
        later(c.reduced?55:1270,()=>{
            this.reset();
            G.updateFightUI();
        });
    }
};

// The ally moves out of formation, uses its own six walk and six cast poses,
// then retreats. All spell coordinates are relative to the clear arena.
Object.assign(Countercall,{
    animate(c,move,v){
        const {ally,actor}=c;
        const fight=document.getElementById('s-fight');
        const make=(className,parent=fight)=>{
            const node=document.createElement('span');
            node.setAttribute('aria-hidden','true');
            node.className=className;
            node.style.setProperty('--shine',ally.accent+'77');
            parent.append(node);c.elements.push(node);return node;
        };
        const banner=make('cc-banner',document.getElementById('hand-area'));
        banner.style.setProperty('--stage',this.backdrop(move.back));
        banner.style.setProperty('--tint',ally.accent);
        banner.innerHTML=Folio.art(ally.starterCard)+`<div><small>Clean parry &nbsp; / &nbsp; ${ally.name}</small>
            <strong>${move.name}</strong><b>${v.text}</b></div>`;
        banner.animate([{opacity:0,translate:'-3% 0'},{offset:.17,opacity:1,translate:'0 0'},
            {offset:.87,opacity:1,translate:'0 0'},{opacity:0,translate:'2% 0'}],{duration:1260,fill:'both'});
        if(!actor)return;
        const rect=n=>n.getBoundingClientRect();
        const lead=rect(document.getElementById('hero-fight-sprite'));
        const foe=rect(document.getElementById('enemy-fight-sprite'));
        const box=rect(actor.querySelector('i'));
        const top=Math.max(...[...fight.querySelectorAll('.f-arena .fbox-top')].map(e=>rect(e).bottom))+5;
        const bottom=Math.min(...[...fight.querySelectorAll('.f-arena .hp-bar-wrap')].map(e=>rect(e).top))-6;
        const room=bottom-top;
        if(!box.width||room<50)return;
        const side=Math.min(room*.78,innerWidth*.158),caster=make('cc-actor companion-frame-'+ally.id);
        const start=box.left+box.width*.5;
        const x=Math.min(innerWidth*.52,lead.left+lead.width*.92+side*.37);
        const dx=x-start, y=Math.min(box.bottom,bottom);
        const dy=bottom-y;
        const scale=Math.min(1,box.width/side),jump=Math.min(room*.125,side*.16);
        const flying=['storm_owl','star_fox'].includes(ally.id);
        actor.classList.add('cp-away');
        Object.assign(caster.style,{left:(start-side/2)+'px',top:(y-side)+'px',width:side+'px'});
        const stride=[
            [0,0,1],[52,1,1],[106,2,1],[155,3,1],[203,4,1],[252,5,1],
            [301,0,3],[390,1,3],[486,2,3],[588,3,3],[694,4,3],[775,5,3],[915,4,3],
            [986,5,1],[1027,4,1],[1076,3,1],[1126,2,1],[1178,1,1],[1221,0,1],[1260,0,0]
        ];
        const attack=ally.id==='cat_basic'||ally.id==='storm_owl';
        const clock={duration:1260,fill:'both'};
        caster.animate(stride.map(([time,col,row])=>({offset:time/1260,
            backgroundPosition:col*20+'% '+((row===3&&attack?2:row)*100/3)+'%',easing:'steps(1,end)'})),clock);
        caster.animate([
            [0,0,0,scale],[.05,.05,-.27,scale],[.152,.58,-1,.86],[.24,1,0,1],
            [.38,.985,flying?-.72:0,.99],[.53,1,flying?-.91:0,1],
            [.614,1.036,flying?-1:0,1],[.74,1,flying?-.59:0,1],
            [.79,.99,0,.98],[.88,.55,-.84,.85],[.97,.055,-.26,scale],[1,0,0,scale]
        ].map(([offset,t,h,z])=>({offset,translate:dx*t+'px '+(dy*t+jump*h)+'px',scale:z})),clock);
        const hx=lead.left+lead.width*.64,ex=foe.left+foe.width*.48;
        // Keep full painted tiles inside the HUD rails, including at the apex.
        const magic=(kind,launch,impact,from,to,bow,size,startY=.54,endY=.54)=>{
            const art=Revue.glyph(make('cc-magic'),kind);
            const w=Math.min(room*size,innerWidth*.139);
            const fit=level=>Math.max(w*.56,Math.min(room-w*.56,level*room));
            const y0=fit(startY),ym=fit((startY+endY)*.5+bow),y1=fit(endY);
            Object.assign(art.style,{left:from-w/2+'px',top:top+y0-w/2+'px',width:w+'px'});
            const span=impact-launch+237,at=(impact-launch)/span;
            Revue.poses(art,span,launch,at);
            const d=to-from;
            art.animate([
                [0,0,0,0,.34],[at*.23,.13,(ym-y0)*.62,1,.75],[at*.51,.51,ym-y0,1,.99],
                [at*.81,.86,(ym-y0)*.44+(y1-y0)*.56,1,1],[at,1,y1-y0,1,1.04],[1,1,y1-y0,0,.89]
            ].map(([offset,t,h,opacity,z])=>({offset,opacity,translate:d*t+'px '+h+'px',transform:'scale('+z+')'})),
            {duration:span,delay:launch,fill:'both'});
        };
        const notes=(a,b,d)=>[a,b,d].forEach((n,i)=>Director.tone(n,n*1.14,.28,.064,.24+i*.205,i%2?'triangle':'sine'));
        switch(ally.id){
            case 'star_fox':
                for(let j=0;j<v.n;j++)magic('star',336+j*127,736+j*104,x,hx+(j?-.19:.18)*side,-.41,.4,.45,.5);
                magic('prism',605,836,hx,hx,0,.55);
                notes(554,740,1109);break;
            case 'cat_basic':
                magic('claw',350,760,x,ex,-.07,.62);
                magic('brass',582,857,ex,ex,.16,.46);
                if(v.fill)magic('claw',618,966,x,hx,-.26,.39);
                notes(330,247,660);break;
            case 'moss_rabbit':
                magic('leaf',340,722,x,hx,-.16,.45,.53,.6);
                magic('leaf',431,808,x,hx,.25,.44,.52,.67);
                magic('ward',604,829,hx+side*.25,hx+side*.2,0,.63);
                notes(196,294,392);break;
            case 'storm_owl':
                magic('storm',301,598,x,x,-.15,.42,.49,.21);
                magic('storm',497,770,x,hx,-.24,.52,.21,.53);
                magic('brass',658,827,hx,hx,0,.57);
                notes(294,587,880);break;
            case 'paper_mouse':
                magic('wash',345,775,x,hx,.14,.67);
                for(const j of [-1,1])magic('splash',595,835,hx,hx+j*side*.4,-.17,.38,.72,.36);
                notes(392,523,784);break;
        }
    }
});
