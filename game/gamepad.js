// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE XX)
// PLUG-AND-PLAY NATIVE GAMEPAD CONTROLLER ENGINE (XBOX / PS / STEAM DECK)
// Zero CPU when disconnected; activates automatically on gamepadconnected
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const AXIS_DEADZONE = 0.45;
    const REPEAT_MS = 180;

    const GamepadNav = {
        _raf: 0,
        _prevBtns: [],
        _lastNavAt: 0,
        _handIdx: 0,
        _focusIdx: 0,
        _connected: false,
        _toastTimer: 0,

        isConnected() {
            return this._connected;
        },

        clearFocus() {
            document.querySelectorAll('.gp-focus').forEach(el => el.classList.remove('gp-focus'));
        },

        toast(msg) {
            let el = document.getElementById('gp-toast');
            if (!el) {
                el = document.createElement('div');
                el.id = 'gp-toast';
                el.setAttribute('role', 'status');
                el.setAttribute('aria-live', 'polite');
                document.body.append(el);
            }
            el.textContent = msg;
            el.classList.add('show');
            clearTimeout(this._toastTimer);
            this._toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
        },

        _focusables() {
            const pop = document.getElementById('game-popover');
            if (pop?.matches(':popover-open')) {
                return [...pop.querySelectorAll('button:not(:disabled):not([hidden])')].filter(b => b.offsetParent !== null);
            }
            const sc = typeof S !== 'undefined' ? S?.screen : '';
            if (sc === 'fight') {
                const vic = document.getElementById('victory-overlay');
                if (vic?.classList.contains('active')) {
                    return [...vic.querySelectorAll('button:not(:disabled):not([hidden])')].filter(b => b.offsetParent !== null);
                }
                return [...document.querySelectorAll('#hand-area .card')];
            }
            if (sc === 'map') {
                return [...document.querySelectorAll('#map-nodes .map-node:not(:disabled), #s-map .route-tools button:not(:disabled)')]
                    .filter(b => b.offsetParent !== null);
            }
            const active = document.querySelector('.screen.active');
            if (!active) return [];
            return [...active.querySelectorAll('button:not(:disabled):not([hidden])')].filter(b => b.offsetParent !== null);
        },

        moveFocus(delta) {
            const list = this._focusables();
            if (!list.length) return null;
            this.clearFocus();
            const isHand = list[0]?.classList?.contains('card');
            if (isHand) {
                this._handIdx = ((this._handIdx + delta) % list.length + list.length) % list.length;
                const card = list[this._handIdx];
                card.classList.add('gp-focus');
                card.focus?.({ preventScroll: true });
                if (typeof TacticsHUD !== 'undefined') TacticsHUD.previewCard?.(card);
                if (typeof SFX !== 'undefined') SFX.cardHover?.();
                return card;
            }
            this._focusIdx = ((this._focusIdx + delta) % list.length + list.length) % list.length;
            const target = list[this._focusIdx];
            target.classList.add('gp-focus');
            target.focus?.({ preventScroll: true });
            if (typeof SFX !== 'undefined') SFX.cardHover?.();
            return target;
        },

        activateFocused() {
            const cur = document.querySelector('.gp-focus') || this._focusables()[0];
            if (!cur) return false;
            cur.click();
            return true;
        },

        // Process a single standard Gamepad snapshot (works with real navigator.getGamepads() & deterministic QA mocks)
        step(pad, now = performance.now()) {
            if (!pad || !Array.isArray(pad.buttons)) return false;
            const pressed = i => !!(pad.buttons[i]?.pressed || (pad.buttons[i]?.value > 0.5));
            const justPressed = i => pressed(i) && !this._prevBtns[i];

            const axX = Number(pad.axes?.[0]) || 0;
            const axY = Number(pad.axes?.[1]) || 0;
            const dirLeft = pressed(14) || axX < -AXIS_DEADZONE;
            const dirRight = pressed(15) || axX > AXIS_DEADZONE;
            const dirUp = pressed(12) || axY < -AXIS_DEADZONE;
            const dirDown = pressed(13) || axY > AXIS_DEADZONE;

            const pop = document.getElementById('game-popover');
            const popOpen = !!pop?.matches(':popover-open');
            const sc = typeof S !== 'undefined' ? S?.screen : '';

            // B (1): Close any open popover cleanly
            if (justPressed(1) && popOpen) {
                pop.hidePopover?.();
                this.clearFocus();
                this._syncPrev(pad);
                return 'close_popover';
            }

            // Corridor movement & Quick-Dash
            if (sc === 'corridor' && !popOpen) {
                if (typeof KEYS !== 'undefined') {
                    KEYS.ArrowLeft = dirLeft;
                    KEYS.ArrowRight = dirRight;
                }
                if (justPressed(0) || justPressed(5)) {
                    if (typeof G !== 'undefined') G.corridorDash?.();
                    this._syncPrev(pad);
                    return 'corridor_dash';
                }
                this._syncPrev(pad);
                return 'corridor_move';
            }

            // Directional focus cycling (throttled cleanly)
            if ((dirLeft || dirRight || dirUp || dirDown) && (now - this._lastNavAt >= REPEAT_MS)) {
                this._lastNavAt = now;
                const delta = (dirRight || dirDown) ? 1 : -1;
                this.moveFocus(delta);
                this._syncPrev(pad);
                return 'nav';
            }

            // A (0): Activate focused card / button
            if (justPressed(0)) {
                this.activateFocused();
                this._syncPrev(pad);
                return 'activate';
            }

            // Combat-specific tactical shortcuts
            if (sc === 'fight' && !popOpen && !S?._ultimateAnimating && !document.getElementById('victory-overlay')?.classList.contains('active')) {
                if (justPressed(2)) { // X -> Field Kit Supplies
                    if (typeof PartySurvival !== 'undefined') PartySurvival.openSupplies?.();
                    this._syncPrev(pad);
                    return 'supplies';
                }
                if (justPressed(3)) { // Y -> Enemy Dossier
                    if (typeof TacticsHUD !== 'undefined') TacticsHUD.openEnemyDossier?.();
                    this._syncPrev(pad);
                    return 'dossier';
                }
                if (justPressed(4)) { // LB -> Duel / Crown Fusion
                    document.getElementById('btn-duel')?.click();
                    this._syncPrev(pad);
                    return 'duel';
                }
                if (justPressed(5)) { // RB -> Limit Breaks
                    document.getElementById('btn-limits')?.click();
                    this._syncPrev(pad);
                    return 'limits';
                }
                if (justPressed(8)) { // Back/Select -> Hero Arsenal
                    if (typeof TacticsHUD !== 'undefined') TacticsHUD.openHeroArsenal?.();
                    this._syncPrev(pad);
                    return 'arsenal';
                }
                if (justPressed(9)) { // Start -> End Turn
                    document.getElementById('btn-end-turn')?.click();
                    this._syncPrev(pad);
                    return 'end_turn';
                }
            }

            this._syncPrev(pad);
            return false;
        },

        _syncPrev(pad) {
            this._prevBtns = (pad.buttons || []).map(b => !!(b?.pressed || b?.value > 0.5));
        },

        _loop() {
            const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
            if (!pads.length) {
                this._connected = false;
                this._raf = 0;
                return;
            }
            this.step(pads[0]);
            this._raf = requestAnimationFrame(() => this._loop());
        },

        init() {
            if (typeof window === 'undefined') return;
            window.addEventListener('gamepadconnected', (e) => {
                this._connected = true;
                const name = (e.gamepad?.id || 'Controller').split('(')[0].trim();
                this.toast(`🎮 ${name} Connected — D-Pad · A Play · X Kit · Y Dossier · Start End Turn`);
                if (!this._raf) this._loop();
            });
            window.addEventListener('gamepaddisconnected', () => {
                const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
                if (!pads.length) {
                    this._connected = false;
                    if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
                    this.clearFocus();
                    this.toast('🎮 Controller Disconnected');
                }
            });
        }
    };

    window.GamepadNav = GamepadNav;
    GamepadNav.init();
})();
