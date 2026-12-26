// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CI — ACT XIII)
// INTERACTIVE GASTRO-ALCHEMY DIET & BRISTOL STANCE PLANNER
// Mix Meals → Preview Starting Pressure, Archetype, Stance & Bonus Cards!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FOODS = [
        { id: 'Burger',            em: '🍔', tag: 'GREASE', delta: +1.5, cards: 'Grease Slam · Heavy Hit' },
        { id: 'Pizza',             em: '🍕', tag: 'GREASE', delta: +1.5, cards: 'Cheesy Armor · Slow Burn' },
        { id: 'Taco',              em: '🌮', tag: 'SPICE',  delta: +1.6, cards: 'Spicy Surprise on top of deck!' },
        { id: 'Alcohol',           em: '🍺', tag: 'VOLATILE', delta: +1.4, cards: 'Liquid Courage · High Burst' },
        { id: 'Salad',             em: '🥗', tag: 'FIBER',  delta: -0.9, cards: 'Fiber Shield · Cleanse' },
        { id: 'Sushi',             em: '🍣', tag: 'FIBER',  delta: -0.8, cards: 'Precision Cut · Calm Tempo' },
        { id: 'Ghost Jerky',       em: '🥩', tag: 'BASEMENT', delta: +1.7, cards: 'Spicy Surprise · Rust-Pipe Flurry · Capsaicin' },
        { id: 'Bone Broth',        em: '🍖', tag: 'BASEMENT', delta: -0.7, cards: 'Skullcracker Guard · Fiber Shield · Warmth' },
        { id: 'Sludge Espresso',   em: '☣️', tag: 'ROOFTOP', delta: +1.5, cards: 'Overclock · Molotov Laxative · Jitter Strike' },
        { id: 'Midnight Moonshine',em: '🥃', tag: 'ROOFTOP', delta: +1.8, cards: 'Veteran’s Grit · Rage Strike · Liquid Courage' }
    ];

    const DietLab = {
        FOODS,
        selected: ['Taco', 'Salad', 'Bone Broth'],
        stats: { opens: 0, applied: 0 },

        toggle(id) {
            if (!FOODS.some(f => f.id === id)) return false;
            const i = this.selected.indexOf(id);
            if (i >= 0) {
                if (this.selected.length > 1) this.selected.splice(i, 1);
            } else if (this.selected.length < 4) {
                this.selected.push(id);
            }
            if (document.querySelector('#game-popover .dl-modal')) this.openModal();
            return true;
        },

        simulate(list = this.selected) {
            const picked = list.map(id => FOODS.find(f => f.id === id)).filter(Boolean);
            let pressure = 6.0;
            let grease = 0, fiber = 0;
            picked.forEach(f => {
                pressure += f.delta;
                if (f.delta > 0) grease++;
                else fiber++;
            });
            pressure = Math.max(3, Math.min(14, Number(pressure.toFixed(1))));
            const bristol = Math.max(1, Math.min(7, Number((1.4 + (pressure - 3) * 0.52).toFixed(1))));
            const stance = bristol <= 2.4 ? { name: '🪨 Pebble Fortress (Dense)', ink: '#68dcff', tip: 'High Block stability — ideal for Boss burst turns.' }
                : bristol <= 4.4 ? { name: '🏆 Sacred Log (ZEN FORM)', ink: '#ffe066', tip: 'Pro sweet-spot: +1 Extra Draw & free Paw-Slam on Card 3!' }
                    : bristol <= 6.1 ? { name: '🔥 Spastic Motility (SURGE)', ink: '#ff8a48', tip: '1-cost Attacks become FREE at the risk of +1 Stress!' }
                        : { name: '⚡ Critical Deluge (PANIC)', ink: '#d29cff', tip: 'Extreme volatility — pack Cleanse or close out fast!' };
            const archetype = grease > fiber ? 'Volatile & Explosive' : fiber > grease ? 'Dense & Armored' : 'Balanced & Potent';
            return { picked, pressure, bristol, stance, archetype };
        },

        applyToRun(state = (typeof S !== 'undefined' ? S : null)) {
            if (!state) return false;
            const sim = this.simulate();
            state.foods = [...this.selected];
            state.startPressure = sim.pressure;
            this.stats.applied++;
            if (typeof GROK !== 'undefined') GROK.updatePoopPreview?.();
            if (typeof MilestoneToast !== 'undefined') {
                MilestoneToast.push('MEAL PLAN APPLIED!', `${sim.archetype} · Pressure ${sim.pressure} · ${sim.stance.name}`, '🍽️', sim.stance.ink);
            }
            SFX.play?.('loot');
            if (document.querySelector('#game-popover .dl-modal')) this.openModal('✅ Applied meal plan to active run!');
            return true;
        },

        openModal(notice = '') {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const sim = this.simulate();
            const cards = FOODS.map(f => {
                const on = this.selected.includes(f.id);
                return `<button type="button" class="dl-fcard${on ? ' is-on' : ''}" onclick="DietLab.toggle('${f.id}')">` +
                    `<div class="dl-fhead"><strong>${f.em} ${f.id}</strong><span>${f.delta > 0 ? `+${f.delta}` : f.delta}</span></div>` +
                    `<small>${f.cards}</small></button>`;
            }).join('');

            G.popShow('🍽️ Gastro-Alchemy Diet & Bristol Stance Planner',
                `<section class="dl-modal">` +
                `<div class="dl-kpis">` +
                `<span><b>${sim.pressure}</b>Start Pressure</span>` +
                `<span><b>Bristol ${sim.bristol}</b>Opening Zone</span>` +
                `<span><b>${sim.archetype}</b>Archetype</span>` +
                `<span><b>${this.selected.length}/4</b>Meals Picked</span>` +
                `</div>` +
                `<div class="dl-stance" style="border-color:${sim.stance.ink}"><strong style="color:${sim.stance.ink}">${sim.stance.name}</strong> — ${sim.stance.tip}</div>` +
                `<div class="dl-grid">${cards}</div>` +
                `<div class="dl-foot"><span>${notice || 'Pick 1–4 Starting House / Basement / Rooftop meals to tune your opening Bristol Stance!'}</span>` +
                `<button type="button" class="dl-go" onclick="DietLab.applyToRun()">🍽️ Apply Meal Plan to Run</button></div>` +
                `</section>`, null, 'Close Planner');
            SFX.play?.('click');
            return true;
        }
    };

    window.DietLab = DietLab;
})();
