// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXCIII)
// 🎨 COHESIVE ART, GROUNDED SHADOWS, COLOR GRADING & ORNATE CARD ENGINE
// Unifies sprites, backgrounds, painted cards & SVG cards into one look!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const GRADES = Object.freeze([
        { id: 'default',        label: 'Dark Fantasy Default' },
        { id: 'ff9_gold',       label: 'FF9 Cathedral Gold' },
        { id: 'abyssal_indigo', label: 'Abyssal Moonlit Indigo' },
        { id: 'arcade_crisp',   label: 'Crisp Arcade Contrast' }
    ]);

    const state = {
        lighting: true,
        cards: true,
        grade: 'default',
        appliedCount: 0
    };

    const CohesiveArtPolish = {
        GRADES,
        state,

        ensureShadows() {
            const targets = ['#s-fight #hero-box', '#s-fight #enemy-box'];
            targets.forEach(sel => {
                const el = document.querySelector(sel);
                if (!el) return;
                if (!el.querySelector('.cap-ground-shadow')) {
                    const disc = document.createElement('i');
                    disc.className = 'cap-ground-shadow';
                    disc.setAttribute('aria-hidden', 'true');
                    el.insertBefore(disc, el.firstChild);
                }
            });
            document.querySelectorAll('#battle-party .battle-ally').forEach(el => {
                if (!el.querySelector('.cap-ground-shadow')) {
                    const disc = document.createElement('i');
                    disc.className = 'cap-ground-shadow';
                    disc.setAttribute('aria-hidden', 'true');
                    el.insertBefore(disc, el.firstChild);
                }
            });
        },

        apply() {
            state.appliedCount++;
            const root = document.documentElement;
            if (!root) return false;
            root.dataset.artGrade = state.grade;
            root.classList.toggle('cap-lighting-off', !state.lighting);
            root.classList.toggle('cap-cards-off', !state.cards);
            this.ensureShadows();
            return true;
        },

        setGrade(gradeId) {
            if (!GRADES.some(g => g.id === gradeId)) return false;
            state.grade = gradeId;
            return this.apply();
        },

        toggle(key) {
            if (key !== 'lighting' && key !== 'cards') return false;
            state[key] = !state[key];
            return this.apply();
        },

        init() {
            this.apply();
            if (typeof G !== 'undefined' && typeof G.showScreen === 'function' && !G._capHooked) {
                G._capHooked = true;
                const orig = G.showScreen.bind(G);
                G.showScreen = (...args) => {
                    const res = orig(...args);
                    setTimeout(() => this.apply(), 80);
                    return res;
                };
            }
        }
    };

    window.CohesiveArtPolish = CohesiveArtPolish;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => CohesiveArtPolish.init(), { once: true });
    } else {
        setTimeout(() => CohesiveArtPolish.init(), 0);
    }
})();
