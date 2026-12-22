// Cinderwing flies through the dryer door. Three plays in any order
// light the furnace. Each branch has a single contact as its painted spell lands.
const Laundry={
    cast(root,plan,motion){
        if(plan.revive)return this.revive(root,motion);
        const figure=root.querySelector('.summon-art');
        const art=document.createElement('i');
        art.className='rv-legend';
        art.style.backgroundImage="url('assets/sprites/cinderwing.webp')";
        figure.append(art);
        root.classList.add('rv-summon','cw-show');
        root.dataset.rite=plan.type;
        const sky=document.createElement('div');
        sky.className='cw-kiln';
        root.prepend(sky);
        if(!motion){art.style.backgroundPosition='0 0';return}
        // Anchor the body during the downstroke. The wings move through twelve
        // actual drawings, including a crouch, rise, cast and return to flight.
        const frames=[
            [0,0],[410,0],[558,1],[705,2],[842,1],[990,0],[1174,3],
            [1320,4],[1476,5],[1620,6],[1810,7],[2025,8],[2208,9],
            [2378,10],[2520,11],[2695,0],[2880,1],[3035,2],[3190,1],
            [3345,0],[3530,1],[3710,2],[3880,1],[4070,0]
        ];
        art.animate(frames.map(([t,i])=>({offset:t/4070,backgroundPosition:
            i%4*100/3+'% '+Math.floor(i/4)*50+'%',easing:'steps(1,end)'})),{duration:4070,delay:800,fill:'both'});
        const path=[
            [0,0,0,.2,0],[.1,0,0,.22,0],[.18,-.9,-1.7,.76,1],[.25,-2,-4,.97,1],
            [.335,-1.1,3.8,.89,1],[.404,-2,-3.3,1,1],[.46,4,0,1,1],
            [.51,3.1,-.8,1,1],[.59,.2,-3.2,.96,1],[.66,0,-1,.91,1],
            [.745,0,-3.1,.94,1],[.82,0,-1,.92,1],[.915,-1,-3,.96,1],[1,.1,1,.93,1]
        ];
        art.animate(path.map(([offset,x,y,s,opacity])=>({offset,translate:x+'vw '+y+'vh',scale:s,opacity})),
            {duration:4070,delay:800,fill:'both'});
        const scene=Revue.stage(root,[],'phoenix',!plan.shots);
        if(!plan.shots)scene.img.style.scale='-1 1';
        scene.burst=plan.type==='attack'?'firebird':plan.type==='block'?'aegis':'quill';
        scene.actor.getAnimations().forEach(a=>a.effect.updateTiming({delay:1880}));
        // Spell actor is still at the porthole on narrow PCs. Keep both
        // feather trails on independent arcs, and its payload ahead of them.
        for(const [j,lane] of [-1,1].entries()){
            const item=Revue.glyph(document.createElement('i'),'quill');
            item.className='cw-spark';
            scene.stage.append(item);
            const delay=1760+140*j,duration=1290;
            Revue.poses(item,duration,delay,.9);
            item.animate([
                {opacity:0,translate:'-50% -50%',rotate:'-16deg',scale:.3},
                {offset:.3,opacity:1,translate:'calc(-50% + 10vw) calc(-50% + '+lane*13+'vh)',rotate:'8deg',scale:1},
                {offset:.78,opacity:.91,translate:'calc(-50% + 25vw) calc(-50% + '+lane*15+'vh)',rotate:'51deg',scale:.87},
                {opacity:0,translate:'calc(-50% + 39vw) -50%',rotate:'82deg',scale:.35}
            ],{duration,delay,fill:'both'});
        }
        const notes=plan.shots?[165,247,330,494,660,988]:plan.anchor?[196,247,294,392,494,588]:[247,330,440,494,660,880];
        notes.forEach((f,i)=>Director.tone(f,f*1.005,.68,.069,.47+i*.37,'sine'));
        Director.tone(138,587,.53,.069,2.38,'triangle');
        return scene;
    },
    deliver(root,plan){
        const gift=document.createElement('div');
        gift.className='cw-delivery';
        gift.innerHTML=Folio.art(plan.returnCard.cid)+'<b>'+(S.enemy.hp<=0?'Final blow':'0 Energy')+'</b>';
        root.append(gift);
        gift.animate([
            {opacity:0,translate:'-50% 27%',rotate:'-9deg',scale:.41},
            {offset:.24,opacity:1,translate:'-50% -20%',rotate:'2deg',scale:1.04},
            {offset:.38,translate:'-50% -14%',rotate:'0deg',scale:1},
            {offset:.83,opacity:1,translate:'-50% -14%',rotate:'0deg',scale:1},
            {opacity:0,translate:'-50% 27%',rotate:'0deg',scale:.81}
        ],{delay:190,duration:1500,fill:'both'});
        [660,831,988].forEach((n,j)=>Director.tone(n,n,.56,.056,.21+j*.088));
    },
    revive(root,motion){
        if(!motion)return;
        for(const v of [-1,1]){
            const roll=Revue.glyph(document.createElement('i'),'wingroll');
            roll.className='cw-angel';
            root.append(roll);
            Revue.poses(roll,2040,210,.76);
            roll.animate([
                {opacity:0,translate:'-50% 110%',rotate:v*17+'deg',scale:.56},
                {offset:.42,opacity:1,translate:'-50% -27%',rotate:v*4+'deg',scale:1},
                {offset:.64,opacity:1,translate:'-50% -45%',rotate:v*-9+'deg',scale:1},
                {opacity:0,translate:'-50% -70%',rotate:v*-4+'deg',scale:.76}
            ],{duration:2080,delay:170,fill:'both'});
            roll.style.left=(50+v*31)+'%';
        }
        [392,494,587,784].forEach((n,j)=>Director.tone(n,n*1.001,.49,.067,.36+j*.27));
        return {root,stage:root,kind:'revive',support:true};
    }
};
