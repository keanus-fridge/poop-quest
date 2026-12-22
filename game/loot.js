// Run rewards share the same illustrated items in the shop, atlas and battle HUD.
const Loot = {
    image(id) { return `<img class="run-charm-icon" src="assets/sprites/loot/${id}.webp" alt="">` },
    mastery(option){
        if(option.cardId)return cardArtwork(option.cardId);
        return option.id==='might' ? cardArtwork('moonblade_crescent') :
            this.image({vitality:'emergency_roll',focus:'xp',agility:'bidet_nozzle'}[option.id]);
    },
    exitText(){
        if(S._pendingLevelUps>0)return 'Choose a mastery';
        if(S.enemy.isBoss)return 'Return home';
        const bank=!S._rewardPicked && (S._victoryRewardChoices?.cards?.length || S._victoryRewardChoices?.charmId);
        const skip=S._boonRewardChoices?.length && !S._boonRewardPicked;
        return bank?(skip?'Bank 12 ATP and skip boon':'Bank 12 ATP and leave'):(skip?'Leave without boon':'Continue');
    },
    sync(focus=false){
        const overlay=document.getElementById('victory-overlay');
        const end=document.getElementById('victory-continue');
        end.textContent=this.exitText();
        const mastery=S._pendingLevelUps>0;
        end.disabled=mastery;
        for(const row of overlay.querySelectorAll('.reward-wrap,.boon-reward-wrap'))row.hidden=mastery;
        if(!focus)return;
        const next=overlay.querySelector('.level-up-choice,.reward-wrap .reward-card:not(.locked),.reward-boon:enabled') || end;
        next.focus({preventScroll:true});
        next.scrollIntoView({block:'nearest'});
    },
    open(overlay) {
        const foe=S.enemy;
        const caption=overlay.querySelector('.victory-title');
        caption.innerHTML=`<small>${foe.name} defeated</small>${foe.isBoss?'Royal Flush':'Victory'}`;
        let encore=overlay.querySelector('#victory-encore');
        if(!encore){
            encore=document.createElement('button');
            encore.type='button';
            encore.id='victory-encore';
            encore.setAttribute('aria-keyshortcuts','L');
            encore.innerHTML='Watch turn  <kbd>L</kbd>';
            encore.onclick=()=>BattleBook.open(true);
            caption.after(encore);
        }
        encore.hidden=!BattleBook.rounds?.some(r=>r.moves?.length);
        const loom=overlay.querySelector('#victory-loot');
        const summary=document.createElement('div');
        summary.className='prize-strip';
        for(const item of loom.querySelectorAll('.bath-prize,.last-ply-prize,.loot-item'))summary.append(item);
        loom.prepend(summary);
        const choices=overlay.querySelectorAll('.reward-wrap .reward-card,.reward-boon');
        choices.forEach(btn=>{
            const key=btn.dataset.boon ? 4+S._boonRewardChoices.indexOf(btn.dataset.boon) : 1+[...btn.parentNode.children].indexOf(btn);
            btn.setAttribute('aria-keyshortcuts', ''+key);
            btn.dataset.key=key;
        });
        this.sync();
        if(typeof TacticsHUD!=='undefined')TacticsHUD.tagRewards(overlay);
        overlay.querySelector('.victory-scroll').scrollTop=0;
    },
    active(){
        return [...document.querySelectorAll('#victory-overlay button:enabled:not([aria-disabled="true"])')].filter(n=>n.getClientRects().length);
    },
    key(e){
        const overlay=document.getElementById('victory-overlay');
        if(!overlay?.classList.contains('active')||e.ctrlKey||e.altKey||e.metaKey)return;
        if(document.querySelector('#game-popover:popover-open'))return;
        if(e.code==='KeyL'){
            e.stopImmediatePropagation();
            e.preventDefault();
            if(!e.repeat&&!document.getElementById('victory-encore')?.hidden)BattleBook.open(true);
            return;
        }
        const options=this.active();
        if(!options.length)return;
        const idx=options.indexOf(document.activeElement);
        const move=e.key==='Tab'?(e.shiftKey?-1:1):['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;
        const choice=options.find(n=>n.dataset.key===e.key || (n.id==='reward-pass'&&e.key.toLowerCase()==='p'));
        e.stopImmediatePropagation();
        if(e.repeat && !move){e.preventDefault();return}
        if(move){
            e.preventDefault();
            options[idx<0 ? 0 : (idx+move+options.length)%options.length].focus();
        } else if(choice){
            e.preventDefault();
            choice.click();
        } else if(idx<0 && (e.key==='Enter'||e.key===' ')){
            e.preventDefault();options[0].focus();
        }
    }
};
document.addEventListener('keydown',e=>Loot.key(e),true);
document.addEventListener('click',e=>{
    if(e.target.closest?.('#victory-overlay.active :is(.reward-card,.reward-pass,.level-up-choice)'))Loot.sync(true);
});