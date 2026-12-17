/* Read-only result recap. Uses the same route IDs and atlas as the map. */
const RunChronicle = {
    labels: new Map([
        ['n0','Small Intestine'], ['n1','Loot'], ['n2','Porcelain Rift'],
        ['n3','Large Intestine'], ['n4','Gut Shop'], ['n5','Rest Nook'],
        ['n6','Gurgleworks'], ['n7','Gut Shop'], ['n8','Supply Cache'],
        ['n9','Mega Cat'], ['n10','The Hush'], ['n11','Steam Court']
    ]),
    // Keep an encounter receipt, never a copy of a live actor or deck.
    remember(){
        if(!this.labels.has(S.mapCurrent)||!S.enemy||S.enemy.hp>0)return;
        S.visits ||= {};
        S.visits[S.mapCurrent]={
            name:S.enemy.name,turn:S.turn,bell:!!S.enemy.rangBell,
            reward:Object.hasOwn(CARDS,S._rewardPicked)?S._rewardPicked:null
        };
    },
    restore(entries){
        const visits={};
        for(const id of ['n0','n3','n6','n9','n10','n11']){
            const row=entries?.[id];
            if(!row||!ENEMIES.some(e=>e.name===row.name)||!Number.isSafeInteger(row.turn)||row.turn<1)continue;
            const reward=typeof row.reward==='string' && Object.hasOwn(CARDS,row.reward)?row.reward:null;
            visits[id]={name:row.name,turn:row.turn,bell:row.bell===true,reward};
        }
        return visits;
    },
    fill(list,done,visits,unresolved=null) {
        list.replaceChildren();
        const add = (id, complete) => {
            const row = document.createElement('li');
            if (!complete) row.classList.add('chronicle-stop-unresolved');
            // id is allowlisted above. Same decorative art as the route map.
            const art = document.createElement('span');
            art.className = 'chronicle-art';
            art.innerHTML = Journey.tile(id);
            const copy = document.createElement('span');
            copy.className = 'chronicle-copy';
            const name = document.createElement('b');
            name.textContent = this.labels.get(id);
            const status = document.createElement('small');
            status.textContent = !complete ? 'Run ended here' : id === 'n9' || id === 'n10' || id === 'n11' ? 'Defeated' : 'Completed';
            const receipt=visits?.[id];
            const actor=receipt && ENEMIES.find(e=>e.name===receipt.name);
            if(complete && actor){
                if(['n0','n3','n6','n11'].includes(id))name.textContent=actor.name;
                art.innerHTML='<i aria-hidden="true" style="'+FieldGuide.sheet(actor)+'"></i>';
                art.style.setProperty('--poses',actor.sheetFrames||(actor.sheet?6:4));
                row.classList.add('chronicle-fight');
                const facts=[receipt.turn+(receipt.turn===1?' turn':' turns')];
                if(receipt.bell)facts.push('Bell rung');
                if(receipt.reward){
                    facts.push((receipt.reward===Dojo.lesson(actor)?'Learned ':'Took ')+CARDS[receipt.reward].name);
                }
                status.textContent=facts.join(' · ');
                row.title=this.labels.get(id)+' · '+name.textContent+' · '+status.textContent;
            }
            copy.append(name, status);
            row.append(art, copy);
            list.append(row);
        };
        done.forEach(id => add(id, true));
        if (unresolved) add(unresolved, false);
    },
    render(state) {
        const panel = document.getElementById('run-chronicle');
        const list = document.getElementById('chronicle-stops');
        const hint = document.getElementById('chronicle-hint');
        const outcome = document.querySelector('#s-result .res-eye');
        const mode = state.result.mode;
        const won = mode === 'boss_win';
        outcome.textContent = won ? 'THE SACRED FLUSH · MEGA CAT DEFEATED' :
            mode === 'constipation' ? 'RUN ENDED · PARTY DEFEATED' :
            mode === 'accident' ? 'RUN ENDED · STRESS OVERFLOW' : 'DESCENT COMPLETE';
        const done = [...new Set(state.mapCleared || [])].filter(id => this.labels.has(id));
        const unresolved = !won && this.labels.has(state.mapCurrent) && !done.includes(state.mapCurrent);
        this.fill(list,done,state.visits,unresolved ? state.mapCurrent : null);
        document.getElementById('chronicle-count').textContent =
            done.length + (done.length === 1 ? ' stop cleared' : ' stops cleared');
        hint.textContent = won && !done.includes('n10') ?
            'Try the Ninth Stall before Mega Cat. The Hush guards a second life.' :
            unresolved && state.mapCurrent === 'n10' ?
            'Against The Hush, play two different cards and fuse their echoes to interrupt the eclipse.' : '';
        hint.hidden = !hint.textContent;
        panel.hidden = !list.childElementCount;
    }
};
