// The waterfalls share the vault's painted coordinates and camera pan.
const Stagecraft = {
    streams:[
        // Lip, width and pool in a 630-unit view of the vault.
        [143,138,26,275],[181,165,25,232],[208,225,12,263],
        [232,259,30,280],[464,192,15,267],[487,174,11,245]
    ],
    last:0,
    waterfalls(canvas){
        const now=performance.now();
        if(now-this.last<33)return;
        this.last=now;
        const ctx=canvas.getContext('2d');
        if(!ctx)return;
        const t=now/1000;
        ctx.setTransform(canvas.width/630,0,0,canvas.height/354,0,0);
        ctx.clearRect(0,0,630,354);
        ctx.globalCompositeOperation='lighter';
        ctx.lineCap='round';
        for(const [x,y,width,pool] of this.streams){
            const height=pool-y;
            for(let i=0;i<36;i++){
                const k=i*17.27+x, p=(k+t*(.57+18/height+.08*Math.sin(k)))%1;
                const start=x+Math.sin(k*3.1)*width*.5+Math.sin(7*p+k)*.7;
                const a=y+height*p*p, b=Math.min(pool,a+1+height*p*.12);
                ctx.beginPath();ctx.moveTo(start,a);ctx.lineTo(start+.43,b);
                ctx.strokeStyle=i%4?'#88c7ff':'#ddffff';
                ctx.lineWidth=.28+i%5*.19;
                ctx.globalAlpha=Math.sin(p*Math.PI)*(.06+(i%6)*.034);
                ctx.stroke();
            }
            // The fan of mist rises from the base of each falling sheet.
            for(let i=1;i<=21;i++){
                const p=(t*1.14+i*.637+x)%1;
                ctx.globalAlpha=(1-p)*.51;
                ctx.fillStyle='#ccffff';
                ctx.fillRect(x+Math.sin(i*17)*(width*.36+p*9),pool-4*p*(1-p)*(i%8+1),.84,.85);
            }
        }
        // A moving caustic at the mouth of the breach. Draw its reflections
        // down the tiled floor without disturbing the geometry of the tiles.
        for(let i=0;i<46;i++){
            const angle=t*(.46+i%5*.07)+i*4.3,r=55+(i*17)%90;
            ctx.globalAlpha=.12+.1*Math.sin(t*2+i);
            ctx.strokeStyle=i%3?'#8ceefa':'#ffe19a';ctx.lineWidth=.5+(i%3)*.4;
            ctx.beginPath();ctx.ellipse(315,38,r,r*.36,0,angle,angle+.04+i%4*.026);ctx.stroke();
        }
        for(let i=1;i<=116;i++){
            const z=(t*.21+i*.618)%1, dx=Math.sin(i*731.3);
            const x=313+dx*(48+z*79)+Math.sin(i+t*2.35)*5;
            ctx.globalAlpha=Math.sin(z*Math.PI)*(.17+.16*Math.sin(i+3*t));
            ctx.fillStyle=i%3?'#70deff':'#fdfcca';
            ctx.fillRect(x,281+z*z*72,.75+z*(i%13+3),.38+z*.8);
        }
        ctx.globalAlpha=1;
    },
    // The amber bubble on the following row rises into the fourth cell.
    // Read the painted band only, and fade its outer glow inside the gutters.
    waterTiles(atlas){
        const tiles=[];
        for(let i=0;i<6;i++){
            const tile=document.createElement('canvas');
            tile.width=192;tile.height=156;
            const ctx=tile.getContext('2d');
            if(!ctx)return [];
            ctx.drawImage(atlas,i*192,576,192,156,0,0,192,156);
            ctx.globalCompositeOperation='destination-in';
            for(const vertical of [false,true]){
                const fade=ctx.createLinearGradient(0,0,vertical?0:192,vertical?156:0);
                fade.addColorStop(0,'transparent');fade.addColorStop(.07,'black');
                fade.addColorStop(.92,'black');fade.addColorStop(1,'transparent');
                ctx.fillStyle=fade;ctx.fillRect(0,0,192,156);
            }
            tiles.push(tile);
        }
        return tiles;
    },
    // Art comes from the party spell atlas. Launch three water crests in
    // Cerulean's local 616 x 472 pose space. Impact uses real damage callbacks.
    deluge(scene){
        const root=scene.querySelector('.tide-cast');
        const canvas=document.createElement('canvas');
        canvas.width=1536;canvas.height=828;
        canvas.setAttribute('aria-hidden','true');
        root.append(canvas);
        const ctx=canvas.getContext('2d');
        if(!ctx)return;
        const atlas=new Image();
        atlas.onload=()=>{this.crests=this.waterTiles(atlas)};
        if(!this.crests?.length)atlas.src='assets/sprites/party_spells.webp';
        const start=performance.now(), contacts=[];
        const frame=()=>{
            if(!scene.isConnected)return;
            requestAnimationFrame(frame);
            const t=performance.now()-start;
            if(t<735)return;
            ctx.setTransform(1.5,0,0,1.5,0,60);
            ctx.clearRect(0,-40,1024,552);
            const ramp=Math.min(1,(t-735)/144);
            const flow=Math.min(1,(t-735)/80)*Math.max(0,Math.min(1,(1490-t)/240));
            ctx.globalCompositeOperation='lighter';
            ctx.lineCap='round';
            // The core and the outer ribbons have different speeds and spreads.
            for(let i=0;i<38;i++){
                const spread=Math.sin(6.7*i)*(.035+(i%6)*.039);
                ctx.beginPath();
                for(let j=0;j<=23;j++){
                    const d=j/23, dx=(310+Math.sin(34*i)*68)*d*ramp;
                    const x=352+dx, y=216+spread*dx+dx*.032*Math.sin(13*d+i-.021*t)+d*d*9;
                    if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
                }
                ctx.lineWidth=i%4===0?4.7:1.55;
                ctx.globalAlpha=flow*(.12+.12*Math.sin(i*12+t*.012));
                ctx.strokeStyle=i%4?'#2aa8ff':'#8af9ff';ctx.stroke();
            }
            // Burst frames stay on the point of contact while the spray travels.
            for(let i=0;i<3;i++){
                const u=(t-740-i*105)/180;
                if(u<0)continue;
                const since=contacts[i]==null?-1:t-contacts[i];
                const k=Math.min(u,1), side=i===0?0:i===1?-1:1;
                const x=397+299*k, y=217+side*46*k-15*Math.sin(k*Math.PI);
                if(since<272 && this.crests?.length){
                    const col=since<0?Math.min(3,Math.floor(k*4)):since<113?4:5;
                    const size=since<0?104+k*118:234+since*.3;
                    ctx.globalCompositeOperation='source-over';
                    ctx.globalAlpha=since<0?Math.min(1,k*3.1):Math.min(1,(272-since)/125);
                    const height=size*156/192;
                    ctx.drawImage(this.crests[col],x-size/2,y-height/2,size,height);
                }
                if(since<0||since>379)continue;
                const p=since/379;
                ctx.globalCompositeOperation='lighter';
                const burst=ctx.createRadialGradient(x,y,0,x,y,97+p*75);
                burst.addColorStop(0,'#eaffff');burst.addColorStop(.38,'#318fff');burst.addColorStop(1,'#0c5eff00');
                ctx.globalAlpha=(1-p)**3*.82;ctx.fillStyle=burst;ctx.fillRect(x-178,y-178,356,356);
                for(let j=0;j<68;j++){
                    const a=j*2.399+i*7, speed=36+(j*41)%114;
                    const vx=Math.cos(a)*speed+25, vy=Math.sin(a)*speed-34;
                    const px=x+p*vx, py=y+p*vy+107*p*p;
                    const tail=.049*(1-p);
                    ctx.globalAlpha=(1-p)**1.25;
                    ctx.strokeStyle=j%3?'#97e9ff':'#f9ffff';ctx.lineWidth=1+(j%4)*.64;
                    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-vx*tail,py-(vy+214*p)*tail);ctx.stroke();
                }
            }
        };
        requestAnimationFrame(frame);
        return ()=>contacts.push(performance.now()-start);
    },
};

// In both paintings the water is part of the background. Draw only the
// moving highlights in its coordinate system. The canvas travels with the art.
Object.assign(Stagecraft,{
    aqueductStreams:[
        // outlet x, outlet y, arc in x, width at base, surface y
        [192,440,48,52,674],[1481,440,-48,52,674],
        [572,309,-24,36,380],[1084,340,-8,32,418],[1251,403,4,22,503],
        [1302,509,5,27,617],[1330,410,-4,33,469],
        [577,554,-7,34,619],[689,551,-3,43,619],[975,561,-4,22,621],[1088,565,-2,18,623]
    ],
    chimes:[[758,325,8,66,516],[1411,325,-5,65,517],[1086,445,0,96,531]],
    fountains(canvas,inside){
        const now=performance.now();
        if(now-(canvas.lastPaint||0)<34)return;
        canvas.lastPaint=now;
        const c=canvas.getContext('2d');
        if(!c)return;
        c.setTransform(canvas.width/(inside?2172:1672),0,0,canvas.height/(inside?724:941),0,0);
        const t=now*.001;
        c.clearRect(0,0,inside?2172:1672,inside?724:941);
        c.globalCompositeOperation='lighter';
        c.lineCap='round';
        for(const [x,y,drift,width,surface] of inside?this.chimes:this.aqueductStreams){
            const h=surface-y;
            const big=h>=180;
            for(let j=0;j<(big?82:23);j++){
                const k=11.38*j+x, u=(t*(big?1.18:.85)+k*.783)%1;
                const z=u*u, xa=x+drift*(1-(1-u)**3)+Math.sin(k*7.2)*width*(.28+u*.16);
                c.globalAlpha=(big?.45:.31)*Math.sin(u*Math.PI)*(.5+.5*Math.cos(k));
                c.lineWidth=.9+j%4*.53;
                c.strokeStyle=j%3?'#8af9ff':'#fff9c9';
                c.beginPath();c.moveTo(xa,y+z*h);
                c.lineTo(xa+drift*.12*(1-u)**2,Math.min(surface,y+z*h+2+u*(big?19:8)));c.stroke();
            }
            if(!big)continue;
            for(let i=1;i<=53;i++){
                const u=(t*1.52+i*.3818)%1;
                c.globalAlpha=(1-u)*.74;
                c.fillStyle='#ddfffa';
                c.fillRect(x+drift+Math.sin(i*9.68)*width*(.37+u*.84),surface-4*u*(1-u)*(i%23+1),2,2);
            }
            for(let j=0;j<4;j++){
                const p=(t*.74+.25*j)%1;
                c.globalAlpha=.6*(1-p);c.strokeStyle='#c2fbff';c.lineWidth=1.6;
                c.beginPath();c.ellipse(x+drift,surface, width*(.36+1.12*p),2+7*p,0,0,Math.PI*2);c.stroke();
            }
        }
        // Keep the glowing reflections behind the walkable edge.
        for(let i=1;i<139;i++){
            const phase=i*29.57+t, y=inside?521+i%31:628+i%69;
            const x=(inside?1086:836)+Math.sin(i*1.45)*(inside?900:625);
            if(!inside&&Math.abs(x-836)<92)continue;
            c.globalAlpha=.22*(1+Math.sin(phase*1.63));
            c.fillStyle=i%4?'#5ef6fd':'#ffe981';
            c.fillRect(x+Math.sin(phase)*5,y,3+i%15,1.3);
        }
        c.globalAlpha=1;
    },
    belfry(arena){
        cancelAnimationFrame(this.bellFrame);
        arena.querySelector('.bell-spray')?.remove();
        if(!S._corridorEnemy?.tidal)return;
        const canvas=document.createElement('canvas');
        canvas.className='bell-spray';
        canvas.width=1086;canvas.height=362;
        arena.querySelector('.hall-frame').append(canvas);
        const enemy=S.enemy;
        const draw=()=>{
            if(S.screen!=='fight'||enemy!==S.enemy||!enemy.hp||!canvas.isConnected)return;
            if(!Director.reduced()&&!document.hidden)this.fountains(canvas,true);
            this.bellFrame=requestAnimationFrame(draw);
        };
        this.bellFrame=requestAnimationFrame(draw);
    }
});

// The painted walk cycles are six poses with two contacts. Use the same
// distance clock as the footstep sound. Tapping Shift or turning mid-stride
// must not restart at pose one. This layer never writes movement or run state.
Object.assign(Stagecraft,{
    walk(trail){
        if(!trail||document.hidden)return;
        const reduced=Director.reduced();
        let path=this.footpath;
        if(path && (path.room!==S.corrEnts||reduced||path.w!==innerWidth||path.h!==innerHeight)){
            path.canvas.remove();
            for(const a of path.actors){
                a.node.style.removeProperty('--step-x');
                a.node.style.removeProperty('--step-height');
            }
            trail.classList.remove('in-step');
            this.footpath=path=null;
        }
        if(reduced)return;
        if(!path){
            const world=trail.querySelector('#corr-world');
            const actors=[...world.querySelectorAll('#hero-sprite,.corr-party-follower')].map((node,i)=>{
                // Foot line measured at the opaque soles in the 6 x 4 atlases.
                const sole=i?({storm_owl:96,moss_rabbit:95,star_fox:95,paper_mouse:94}[node.dataset.companion]||93)
                    :S.weapon==='w_secret'?95:S.weapon==='w_b3'?94:93;
                const resting=!i&&S.weapon==='w_secret'?95:98;
                node.style.setProperty('--rest-y',resting+'%');
                return {node,sole,resting,size:node.offsetWidth,previous:node._trailX??dispX,
                    distance:i===2?10:i===1?4:stride,phase:stride,step:-1,pose:-1};
            });
            const canvas=document.createElement('canvas');
            const width=trail.clientWidth,height=Math.ceil(trail.clientHeight*.22);
            const res=Math.min(devicePixelRatio,1.5,2048/width);
            canvas.width=Math.round(width*res);canvas.height=Math.round(height*res);
            canvas.className='foot-spray';
            canvas.setAttribute('aria-hidden','true');
            trail.append(canvas);
            const ctx=canvas.getContext('2d');
            if(ctx)ctx.setTransform(res,0,0,res,0,0);
            const hot=trail.parentElement.matches('.biome-gurgleworks,.night-line');
            const shade=trail.parentElement.matches('.ninth-stall');
            this.footpath=path={canvas,ctx,width,height,actors,hot,world,worldWidth:world.clientWidth,room:S.corrEnts,
                w:innerWidth,h:innerHeight,x:charX,spray:[],light:hot?'#ffcd81':shade?'#e6b7ff':'#8de6ff'};
            trail.classList.add('in-step');
        }
        const now=performance.now();
        const sprint=path.world.classList.contains('sprinting');
        const travel=Math.abs(charX-path.x);
        path.x=charX;
        path.actors.forEach((a,i)=>{
            const pos=i?a.node._trailX:dispX;
            const delta=Math.abs(pos-a.previous);
            a.previous=pos;
            if(!a.node.classList.contains('moving')){
                a.step=a.pose=-1;
                return;
            }
            // Followers ease into formation after the leader stops. Cap the
            // stride rate on a sudden about-face when they change lanes.
            if(i)a.distance+=Math.min(delta,Math.max(1.6,travel*1.3));
            else{
                // stride resets on each scene entry, including after a fight.
                if(stride+.001 < a.phase)a.second=!a.second;
                a.phase=stride;
                a.distance=(a.second?7:0)+stride;
            }
            const step=Math.floor(a.distance/7),f=(a.distance%7)/7;
            const pose=(step%2*3+Math.floor(f*3)+1)%6;
            if(pose!==a.pose){
                a.node.style.setProperty('--step-x',pose*20+'%');
                a.pose=pose;
            }
            // Two short suspension phases per stride. The heel itself lands
            // on the same row of tiles for the walk and the resting poses.
            const rise=Math.sin(f*Math.PI)**2*(sprint?3.4:2.1);
            a.node.style.setProperty('--step-height',(a.resting-a.sole-rise).toFixed(2)+'%');
            if(step===a.step)return;
            const dir=i?(a.node.classList.contains('facing-left')?-1:1):charFacing;
            const x=path.width*(S._corridorIsBoss ? .32 : .43)+(pos-dispX)*path.worldWidth/100;
            const y=path.height*(i ? .705 : .727)-a.size*(1-a.resting/100);
            const size=a.size*(i ? .68 : 1)*(sprint?1.22:1);
            path.spray.push({x:x+a.size*dir*(a.step<0?-.14:.13),y,size,dir,start:now,camera:dispX,hero:!i});
            a.step=step;
        });
        if(!path.spray.length)return;
        const {ctx:c,width,height}=path;
        if(!c){path.spray.length=0;return;}
        c.clearRect(0,0,width,height);
        path.spray=path.spray.filter(drop=>now-drop.start<530);
        for(const drop of path.spray)this.footfall(path,drop,now);
    },
    footfall(path,drop,now){
        const {ctx:c,hot,light}=path;
        const {size,dir,hero}=drop;
        const t=(now-drop.start)/530;
        const x=drop.x-(dispX-drop.camera)*path.actors[0].size*.065;
        c.save();c.translate(x,drop.y);c.scale(dir*size/160,size/160);
        c.globalCompositeOperation='lighter';
        c.lineCap='round';
        const power=(hero ? .94 : .67)*(1-t);
        if(!hot){
            // Short broken rings lit by the water overhead.
            for(let i=0;i<2;i++){
                const v=t-i*.13;
                if(v<0)continue;
                const r=9+Math.sqrt(v)*56;
                for(let j=0;j<4;j++){
                    const angle=j*Math.PI*.5+v*.5;
                    c.globalAlpha=power*(i ? .42 : .8)*(1-v);
                    c.strokeStyle=j%2?light:'#e5ffff';c.lineWidth=i?1:1.75;
                    c.beginPath();c.ellipse(0,0,r,r*.18,0,angle,angle+1.31);c.stroke();
                }
            }
        }
        // Thrown backwards, then falling back onto the tiles. The dry
        // boiler and train station send up soft amber embers instead.
        for(let i=0;i<(hero?22:12);i++){
            const p=.04+t*(1.02+(i%6)*.135);
            if(p>=1)continue;
            const vx=Math.sin(i*17.71+4)*49-18;
            const dy=8+i*47%33;
            const py=hot?-p*dy*1.5:-4*dy*p*(1-p);
            const px=11*Math.cos(i*1.9)+vx*p;
            c.strokeStyle=i%3?light:'#fff8e4';
            c.globalAlpha=power*Math.sqrt(1-p);
            c.lineWidth=1+(i%5)*.54;
            c.beginPath();c.moveTo(px,py);
            c.lineTo(px-vx*.042,py+(hot?dy*.06:dy*.14*(1-2*p)));c.stroke();
        }
        c.restore();
    }
});
