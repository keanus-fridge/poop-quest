// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXXVI — ACT IX)
// CINEMATIC PHOTO MODE & ARENA LIGHTING STUDIO ([ALT+P])
// 6 Live Color-Grading Presets, HUD-Free Cinema Mode & Pose Triggers
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const FILTERS = [
        { id: 'none',     icon: '🌑', name: 'Default Obsidian',  desc: 'Pure Veteran’s Cut palette with zero filter.' },
        { id: 'chapel',   icon: '🕯️', name: 'FF9 Chapel Gold',   desc: 'Warm candlelit medieval amber & gilded highlights.' },
        { id: 'fury',     icon: '🔥', name: 'Crimson Phase II',  desc: 'High-contrast blood-moon boss enrage grading.' },
        { id: 'catacomb', icon: '🟣', name: 'Abyssal Catacomb',  desc: 'Electric violet-cyan deep sewer neon atmosphere.' },
        { id: 'noir',     icon: '🖤', name: 'Noir Manga Ink',    desc: 'Crisp high-contrast graphic-novel monochrome.' },
        { id: 'sakura',   icon: '🌸', name: 'Sakura Moonlight',  desc: 'Dreamy Koi Palace indigo-rose evening bloom.' }
    ];

    const PhotoMode = {
        FILTERS,
        activeFilter: 'none',
        hudHidden: false,
        _escBound: false,
        stats: { opens: 0, filtersApplied: 0, poses: 0 },

        applyFilter(id = 'none') {
            if (!FILTERS.some(f => f.id === id)) return false;
            FILTERS.forEach(f => document.documentElement.classList.remove(`pm-flt-${f.id}`));
            this.activeFilter = id;
            if (id !== 'none') document.documentElement.classList.add(`pm-flt-${id}`);
            this.stats.filtersApplied++;
            if (document.querySelector('#game-popover .pm-modal')) this.openModal();
            return true;
        },

        toggleCinema(force) {
            this.hudHidden = typeof force === 'boolean' ? force : !this.hudHidden;
            document.documentElement.classList.toggle('pm-cinema', this.hudHidden);
            if (this.hudHidden) {
                document.getElementById('game-popover')?.hidePopover?.();
                this._mountExitPill();
                if (!this._escBound) {
                    this._escBound = true;
                    window.addEventListener('keydown', (e) => {
                        if (e.code === 'Escape' && this.hudHidden) this.toggleCinema(false);
                    });
                }
            } else {
                document.getElementById('pm-exit-pill')?.remove();
            }
            SFX.play?.('click');
            return this.hudHidden;
        },

        _mountExitPill() {
            let pill = document.getElementById('pm-exit-pill');
            if (!pill) {
                pill = document.createElement('button');
                pill.type = 'button';
                pill.id = 'pm-exit-pill';
                pill.className = 'pm-exit-pill';
                pill.onclick = () => this.toggleCinema(false);
                document.body.append(pill);
            }
            pill.textContent = '📸 Exit Photo Mode [Esc]';
        },

        triggerPose(kind = 'hero') {
            this.stats.poses++;
            const target = document.getElementById(kind === 'enemy' ? 'enemy-box' : 'hero-box');
            if (target) {
                const cls = kind === 'enemy' ? 'enemy-attack' : 'hero-attack';
                target.classList.remove(cls);
                void target.offsetWidth;
                target.classList.add(cls);
            }
            SFX.play?.('click');
            return true;
        },

        resetAll() {
            this.applyFilter('none');
            if (this.hudHidden) this.toggleCinema(false);
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const cards = FILTERS.map(f =>
                `<button type="button" class="pm-fcard${this.activeFilter === f.id ? ' is-on' : ''}" onclick="PhotoMode.applyFilter('${f.id}')">` +
                `<strong>${f.icon} ${f.name}</strong><small>${f.desc}</small></button>`
            ).join('');

            G.popShow('📸 Cinematic Photo Mode & Arena Lighting Studio [Alt+P]',
                `<section class="pm-modal">` +
                `<div class="pm-top"><span>Active Grading: <b>${FILTERS.find(f => f.id === this.activeFilter)?.name}</b></span>` +
                `<div class="pm-acts">` +
                `<button type="button" class="pm-btn is-gold" onclick="PhotoMode.toggleCinema(true)">🎬 Enter HUD-Free Cinema</button>` +
                `<button type="button" class="pm-btn" onclick="PhotoMode.triggerPose('hero')">⚔️ Hero Pose</button>` +
                `<button type="button" class="pm-btn" onclick="PhotoMode.triggerPose('enemy')">👑 Boss Pose</button>` +
                `<button type="button" class="pm-btn" onclick="PhotoMode.applyFilter('none')">↺ Reset Filter</button>` +
                `</div></div>` +
                `<div class="pm-grid">${cards}</div>` +
                `</section>`, null, 'Close Studio');
            SFX.play?.('click');
            return true;
        }
    };

    window.PhotoMode = PhotoMode;
})();
