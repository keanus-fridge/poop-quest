// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LI)
// ULTRA-WIDE / STEAM DECK POLISH, DRAG-TO-PLAY CARD PHYSICS & GAMEPAD RUMBLE
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const RUMBLE_PROFILES = Object.freeze({
        hit:      { duration: 90,  strongMagnitude: 0.25, weakMagnitude: 0.35 },
        heavy:    { duration: 170, strongMagnitude: 0.65, weakMagnitude: 0.55 },
        parry:    { duration: 140, strongMagnitude: 0.45, weakMagnitude: 0.85 },
        stagger:  { duration: 220, strongMagnitude: 0.80, weakMagnitude: 0.70 },
        ultimate: { duration: 320, strongMagnitude: 0.95, weakMagnitude: 0.90 }
    });

    const UXPolish = {
        _bound: false,
        stats: { dragPlays: 0, rumbles: 0 },

        // Safe Dual-Rumble Gamepad Haptics (no-op if no gamepad or unsupported!)
        rumble(kind = 'hit') {
            this.stats.rumbles++;
            try {
                const prof = RUMBLE_PROFILES[kind] || RUMBLE_PROFILES.hit;
                const pads = navigator.getGamepads ? navigator.getGamepads() : [];
                for (const pad of pads) {
                    const act = pad?.vibrationActuator;
                    if (act && typeof act.playEffect === 'function') {
                        act.playEffect('dual-rumble', {
                            startDelay: 0,
                            duration: prof.duration,
                            strongMagnitude: prof.strongMagnitude,
                            weakMagnitude: prof.weakMagnitude
                        }).catch?.(() => {});
                    }
                }
            } catch (_) {}
            return true;
        },

        // Smooth Drag-Up-to-Play Card Physics on #hand-area (never breaks standard clicks!)
        bindDragToPlay() {
            if (this._bound) return false;
            this._bound = true;

            let drag = null;
            const cleanup = () => {
                if (!drag) return;
                drag.card.classList.remove('ux-dragging', 'ux-drag-ready');
                drag.card.style.removeProperty('--ux-dx');
                drag.card.style.removeProperty('--ux-dy');
                drag.card.style.removeProperty('--ux-rot');
                document.getElementById('ux-drag-hint')?.remove();
                drag = null;
            };

            document.addEventListener('pointerdown', (e) => {
                if (e.button && e.button !== 0) return;
                const card = e.target?.closest?.('#hand-area .card:not(.unafford)');
                if (!card || !card.dataset?.cardId) return;
                drag = {
                    card,
                    id: card.dataset.cardId,
                    sx: e.clientX,
                    sy: e.clientY,
                    active: false,
                    ready: false
                };
            }, { passive: true });

            document.addEventListener('pointermove', (e) => {
                if (!drag) return;
                const dx = e.clientX - drag.sx;
                const dy = e.clientY - drag.sy;
                if (!drag.active && Math.hypot(dx, dy) > 14) {
                    drag.active = true;
                    drag.card.classList.add('ux-dragging');
                }
                if (!drag.active) return;
                drag.card.style.setProperty('--ux-dx', `${Math.round(dx * 0.45)}px`);
                drag.card.style.setProperty('--ux-dy', `${Math.round(Math.min(18, dy))}px`);
                drag.card.style.setProperty('--ux-rot', `${Math.max(-12, Math.min(12, Math.round(dx * 0.08)))}deg`);
                const ready = dy < -72;
                if (ready !== drag.ready) {
                    drag.ready = ready;
                    drag.card.classList.toggle('ux-drag-ready', ready);
                    let hint = document.getElementById('ux-drag-hint');
                    if (ready && !hint) {
                        hint = document.createElement('div');
                        hint.id = 'ux-drag-hint';
                        hint.className = 'ux-drag-hint';
                        hint.textContent = '✦ RELEASE TO CAST! ✦';
                        document.querySelector('#s-fight .f-arena')?.append(hint);
                    } else if (!ready && hint) {
                        hint.remove();
                    }
                }
            }, { passive: true });

            document.addEventListener('pointerup', () => {
                if (!drag) return;
                const castId = drag.ready ? drag.id : null;
                cleanup();
                if (castId && typeof G !== 'undefined' && typeof G.playCard === 'function') {
                    this.stats.dragPlays++;
                    G.playCard(castId);
                }
            }, { passive: true });

            document.addEventListener('pointercancel', cleanup, { passive: true });
            return true;
        }
    };

    window.UXPolish = UXPolish;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => UXPolish.bindDragToPlay(), { once: true });
    } else {
        UXPolish.bindDragToPlay();
    }
})();
