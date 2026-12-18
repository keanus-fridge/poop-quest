/* Read-only result recap. Uses the same route IDs and atlas as the map. */
const RunChronicle = {
    labels: new Map([
        ['n0','Small Intestine'], ['n1','Loot'], ['n2','Porcelain Rift'],
        ['n3','Large Intestine'], ['n4','Gut Shop'], ['n5','Rest Nook'],
        ['n6','Gurgleworks'], ['n7','Gut Shop'], ['n8','Supply Cache'],
        ['n9','Mega Cat'], ['n10','The Hush'], ['n11','Steam Court'], ['n12','Midnight Local'], ['n13','Royal Express']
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
        for(const id of ['n0','n3','n6','n9','n10','n11','n12','n13']){
            const row=entries?.[id];
            if(!row||!ENEMIES.some(e=>e.name===row.name)||!Number.isSafeInteger(row.turn)||row.turn<1)continue;
            const reward=typeof row.reward==='string' && Object.hasOwn(CARDS,row.reward)?row.reward:null;
            visits[id]={name:row.name,turn:row.turn,bell:row.bell===true,reward};
        }
        return visits;
    },
    rematch(state,foe) {
        if(state.result.mode==='accident')
            return 'Try Bramble and Solara together. Their Night Garden perk removes 1 Stress on the third card each turn.';
        if(foe && state.difficulty==='panic' && state.cardsPlayedThisTurn>=3 && !state.playedGuard)
            return 'Three cards without a Block card added 3 damage per hit. Play a guard first or stop at two cards.';
        if(foe && state.enemy?.rival?.rule)return state.enemy.rival.rule+' to reflect the signature.';
        const counters={
            'The Hush':'Play two different cards. Fuse their echoes during Final Eclipse to interrupt it.',
            'Pip the Piper':'Land three hits on Pip’s HP to silence his opening solo. Watch the notes above him.',
            'Duchess Downpour':'Royal Rinse washes away 5 Block before it hits. Leave room for the splash when you guard.',
            'Inspector Rinse':'Ticket Punch hits three times. Cover the whole fare with a Block card to earn a shot at Punch Pass.',
            'The Mega Cat':'Watch for Refill in the second phase. Save your guard for the throne drop on the next turn.'
        };
        if(foe && counters[foe.name])return counters[foe.name];
        const move=foe && Dojo.teachers[foe.name];
        if(move)return 'Watch for '+move[1]+' at half HP. Win on turn one or fully parry a hit with a Block card to earn '+CARDS[move[0]].name+'.';
        return readThroneMeta().wins>=3 ?
            'Try a guard before you swing. The Golden Plunger adds 3 Block on your first Attack each turn.' :
            'Try a guard before you swing. Pair Bramble with Solara to lose 1 Stress on your third card each turn.';
    },
    fill(list,done,visits,unresolved=null,foe=null) {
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
            status.textContent = !complete ? 'Run ended here' : id === 'n9' || id === 'n10' || id === 'n11' || Legacy.line(id) ? 'Defeated' : 'Completed';
            const receipt=visits?.[id];
            const actor=complete ? receipt && ENEMIES.find(e=>e.name===receipt.name) : foe;
            if(actor){
                if(['n0','n3','n6','n11','n12','n13'].includes(id))name.textContent=actor.name;
                art.innerHTML='<i aria-hidden="true" style="'+FieldGuide.sheet(actor)+'"></i>';
                art.style.setProperty('--poses',actor.sheetFrames||(actor.sheet?6:4));
                row.classList.add('chronicle-fight');
                if(!complete){
                    name.textContent=actor.name;
                    row.title=this.labels.get(id)+' · '+actor.name;
                }else{
                    const facts=[receipt.turn+(receipt.turn===1?' turn':' turns')];
                    if(receipt.bell)facts.push('Bell rung');
                    if(receipt.reward){
                        facts.push((receipt.reward===Dojo.lesson(actor)?'Learned ':'Took ')+CARDS[receipt.reward].name);
                }
                status.textContent=facts.join(' · ');
                row.title=this.labels.get(id)+' · '+name.textContent+' · '+status.textContent;
                }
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
        const loss=mode==='constipation'||mode==='accident';
        const foe=loss && state.enemy?.hp>0 && ENEMIES.find(e=>e.name===state.enemy.name);
        this.fill(list,done,state.visits,unresolved ? state.mapCurrent : null,foe);
        document.getElementById('chronicle-title').textContent=loss && !list.childElementCount?'Next descent':'Your route';
        document.getElementById('chronicle-count').textContent =
            done.length + (done.length === 1 ? ' stop cleared' : ' stops cleared');
        hint.textContent = loss ? this.rematch(state,foe) : won && !done.includes('n10') ?
            'Try the Ninth Stall before Mega Cat. The Hush guards a second life.' :
            unresolved && state.mapCurrent === 'n10' ?
            'Against The Hush, play two different cards and fuse their echoes to interrupt the eclipse.' : '';
        hint.hidden = !hint.textContent;
        panel.hidden = !list.childElementCount && hint.hidden;
        panel.classList.toggle('retry',loss);
    }
};
