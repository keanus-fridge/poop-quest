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
        const label = used ? 'Duel spent' : ready ? 'Fuse / Revive' : `Duel · ${n}/2`;
        document.getElementById('duel-label').textContent = label;
        btn.title = used ? 'One duel per battle' : 'Play two different cards. Then fuse their echoes or revive a spent card. [D]';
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
        if (guide ? S.screen!=='map' : !this.available()) return;
        const echoes = guide ? [] : S.duel.echoes;
        const reversal = !guide && S.enemy.name===this.guardian.name && S.enemy.phaseIdx%3===1;
        const ready = echoes.length >= 2;
        const pair = echoes.slice(0,1);
        if (ready) {
            const isAttack = c => CARDS[c.cid].type === 'attack';
            pair.push(echoes.find(c=>isAttack(c)!==isAttack(pair[0])) || echoes[1]);
        }
        const pop = document.getElementById('game-popover');
        G.popShow(guide ? 'The Cistern Duel' : reversal ? 'Interrupt Final Eclipse' : 'Time to d-d-d-drain!', `
            <section id="duel-table">
            <p class="duel-intro">Play two different cards. Once per fight, fuse their echoes or bring back a discarded card. Both choices cost <b>0 Energy</b>.</p>
            ${guide ? '' : `<div class="echo-tray" role="group" aria-label="Select two echoes">${echoes.map(c=>
                `<button type="button" class="echo" data-echo="${c.id}" aria-pressed="${pair.includes(c)}">
                ${Folio.art(c.cid)}<span>${CARDS[c.cid].name}<small>${CARDS[c.cid].type} · ${CARDS[c.cid].cost} Energy</small></span></button>`).join('')}
                ${ready ? '' : `<span>Play ${2-echoes.length} more ${echoes.length?'card':'cards'} to unlock your duel</span>`}</div>`}
            <p id="duel-notice" aria-live="polite"></p>
            <div class="legend-pair">
                <button class="legend-choice hex" type="button" data-fuse="hex">
                    <span class="legend-art"></span><strong>Sir Hex</strong><small>Warlock of the Last Roll</small>
                    <span class="rite">One non-attack + any</span><span class="rite-stats"></span>
                </button>
                <button class="legend-choice dragon" type="button" data-fuse="dragon">
                    <span class="legend-art"></span><strong>Cerulean</strong><small>Wyrm of the Water Main</small>
                    <span class="rite">One attack + any</span><span class="rite-stats"></span>
                </button>
            </div>
            <section class="revive-pile"><strong>Back from the Drain</strong>
            <span>Return a card you played from discard to hand. It costs 0 for this turn.</span><div></div></section>
            </section>`, null, guide ? 'Return to route' : 'Back to battle');
        const table = document.getElementById('duel-table');
        const options = table.querySelectorAll('[data-fuse]');
        const update = () => {
            const recipe = this.recipe(pair);
            const notice = document.getElementById('duel-notice');
            notice.textContent = guide ? 'More base Energy means a stronger summon. Your cards stay in the deck.' :
                ready ? `Selected energy · ${recipe.power} / 4   ·   ${S.enemy.name===this.guardian.name ? 'Either summon seals the next eclipse!' : 'Tap an echo to swap it in. Your cards stay yours.'}` :
                'Your echoes last until this fight ends.';
            for (const option of options) {
                const spell = option.dataset.fuse;
                option.disabled = guide || !recipe[spell];
                const effect = option.querySelector('.rite-stats');
                effect.textContent = spell==='hex' ? `+${ready?6+recipe.power:'6–10'} Block · heal 4 HP · −2 Stress` :
                    `Break guard · 3 × ${ready?3+recipe.power:'3–7'} damage`;
                option.onclick = () => this.invoke(spell,pair);
            }
            table.querySelectorAll('[data-echo]').forEach(button=>{
                button.setAttribute('aria-pressed',String(pair.some(c=>c.id===button.dataset.echo)));
            });
        };
        table.querySelectorAll('[data-echo]').forEach(button=>{
            button.onclick = () => {
                const chosen = echoes.find(c=>c.id===button.dataset.echo);
                if (pair.includes(chosen)) return;
                pair.pop();
                pair.unshift(chosen);
                update();
            };
        });
        if (!guide) {
            const bin = table.querySelector('.revive-pile div');
            const discard = S.discard.filter(c => echoes.some(e=>e.id===c.id)).reverse();
            if (S.hand.length>=10) bin.textContent = 'Play a card to make room in your hand.';
            else if (!discard.length) bin.textContent = 'No played cards in discard yet.';
            else for (const card of discard) {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'echo';
                button.dataset.revive = card.id;
                button.disabled = !ready;
                const current = cardDataForInstance(card);
                button.innerHTML = Folio.art(card.cid) + `<span>${current.name}<small>Revive · free</small></span>`;
                button.title = current.desc;
                button.onclick = () => this.invoke('revive',[card]);
                bin.append(button);
            }
        }
        update();
        if(ready) requestAnimationFrame(()=>table.querySelector('[data-fuse=dragon]:enabled,[data-fuse=hex]:enabled')?.focus({preventScroll:true}));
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
    async invoke(kind, pair) {
        if (!this.available() || S.duel.echoes.length<2 || !['revive','hex','dragon'].includes(kind)) return false;
        if (!pair.every(c=>S.duel.echoes.some(e=>e.id===c.id && e.cid===c.cid))) return false;
        const recipe = this.recipe(pair);
        const revive = kind==='revive';
        if (revive ? pair.length!==1 || S.hand.length>=10 || !S.discard.includes(pair[0]) : !recipe[kind]) return false;
        S.duel.used = kind;
        S._ultimateAnimating = true;
        this.refresh();
        if (document.getElementById('game-popover').matches(':popover-open')) G.popOk();
        const layout = document.querySelector('#s-fight .f-layout');
        const scene = document.createElement('div');
        const motion = !(G.settings?.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches);
        const name = revive ? CARDS[pair[0].cid].name : kind==='hex' ? 'Sir Hex' : 'Cerulean';
        const title = revive ? 'Back from the Drain' : kind==='hex' ? 'The Forbidden Refill' : 'Porcelain Deluge';
        const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms));
        scene.className = 'duel-cast ' + kind + (motion ? ' animated' : '');
        scene.setAttribute('role','status');
        const figure='<span class="legend-art"></span>';
        const art=revive?Folio.art(pair[0].cid):kind==='dragon'?'<span class="tide-cast">'+figure+'</span>':figure;
        scene.innerHTML = `<div class="summon-art">${art}</div>
            <div class="fuse-offerings">${pair.map(c=>cardArtwork(c.cid)).join('')}</div>
            <div class="summon-text"><small>${revive ? 'Card revival' : 'Fusion summon'} · ${name}</small>
            <strong>${title}</strong><span>${kind==='hex' ? 'By decree of the three-ply council!' : kind==='dragon' ? 'Your water bill has achieved sentience.' : 'The warranty covers one resurrection.'}</span></div>`;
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
        try {
            if(!revive)Revue.summon(scene,kind);
            if(reversal){
                Director.music(0);
                Director.tone(80,53,.54,.24);
                Director.tone(330,1320,.58,.13,.23);
            } else SFX.play('ultimateCharge', .72);
            if (motion) await wait(revive ? 915 : 1995);
            scene.classList.add('landed');
            SFX.play('ultimateImpact', .8);
            if(reversal){
                document.getElementById('s-fight').classList.remove('dc-dark');
                Director.sparks(innerWidth*.52,innerHeight*.28,true,'#daffff');
                [294,440,587,880,1174].forEach((n,i)=>Director.tone(n,n,1.35,.14,i*.052));
            }
            let result;
            if (revive) {
                const [inst] = S.discard.splice(S.discard.indexOf(pair[0]),1);
                S._revivedCard = inst.id;
                S.hand.push(inst);
                result = 'Returned to hand · free this turn';
            } else {
                if (kind==='hex') {
                    Revue.hit();
                    const gain = Math.min(4,S.hero.maxHp-S.hero.hp);
                    S.hero.hp += gain;
                    S.block += 6+recipe.power;
                    const relief = Math.min(2,S.stress);
                    S.stress -= relief;
                    result = `+${6+recipe.power} Block · +${gain} HP · −${+relief.toFixed(2)} Stress`;
                } else {
                    const guard = enemy.block;
                    enemy.block = 0;
                    const start = enemy.hp;
                    for (let i=0;i<3 && enemy.hp>0;i++) {
                        if (i && motion) await wait(220);
                        G.dealDmg(3+recipe.power);
                        Revue.hit();
                        scene.querySelector('.summon-text span').textContent = `${i+1} / 3 · ${start-enemy.hp} damage`;
                    }
                    result = (guard ? `${guard} guard shattered · ` : '') + (start-enemy.hp) + ' damage';
                }
                if (enemy.name === this.guardian.name && enemy.hp>0) {
                    enemy.interrupted = true;
                    result += ' · Eclipse sealed';
                }
            }
            scene.querySelector('.summon-text span').textContent = result;
            G.addLog(title + ' · ' + result, revive || kind==='hex' ? 'heal':'dmg');
            if (motion) await wait(revive?990:kind==='hex'?1420:1170);
        } finally {
            Revue.clear(scene);
            scene.remove();
            layout.inert = false;
            S._ultimateAnimating = false;
            G.updateFightUI();
        }
        if (enemy.hp<=0) G.enemyDefeated();
        else {
            const target = (revive ? document.querySelector('#hand-area .revived') : document.querySelector('#hand-area .card:not(.unafford)')) || document.querySelector('#btn-end-turn');
            target?.focus({preventScroll:true});
            if (revive) target?.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
        }
        return true;
    }
};
