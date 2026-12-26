// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXVIII — ACT XVII)
// 12-PAD ORGANIC FOLEY & BATTLE SFX SOUNDBOARD ("PORCELAIN FOLEY LAB")
// Audition Studio Foley + Live Master Volume Control Synced with Settings
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const PADS = [
        { id: 'parry',    icon: '🛡', name: 'Perfect Parry Ring',    fire: () => Soundscape?.parryRing?.() },
        { id: 'phase2',   icon: '👑', name: 'Boss Phase II Awaken',  fire: () => Soundscape?.bossPhase2Awaken?.() || Soundscape?.phaseShift?.() },
        { id: 'heavy',    icon: '⚔️', name: 'Heavy Impact Smash',    fire: () => Soundscape?.combatHit?.('heavy') },
        { id: 'ko',       icon: '💥', name: 'Royal Knockout Boom',   fire: () => Soundscape?.koBoom?.() },
        { id: 'stance',   icon: '🌊', name: 'Bristol Stance Shift',  fire: () => Soundscape?.stanceShift?.('log') },
        { id: 'deal',     icon: '🃏', name: 'Card Deal Paper Slide', fire: () => Soundscape?.cardDeal?.() },
        { id: 'coin',     icon: '💰', name: 'Monty Shop Coin Clink', fire: () => Soundscape?.shopCoin?.() },
        { id: 'swell',    icon: '🎻', name: 'FF9 Overdrive Swell',   fire: () => Soundscape?.overdriveSwell?.() },
        { id: 'victory',  icon: '🏆', name: 'Sacred Flush Fanfare',  fire: () => Soundscape?.victoryFanfare?.() },
        { id: 'ally',     icon: '🎯', name: 'Ally Targeted Alert',   fire: () => Soundscape?.allyTargeted?.() },
        { id: 'loot',     icon: '✨', name: 'Relic Loot Chime',      fire: () => SFX?.play?.('loot') },
        { id: 'click',    icon: '🔘', name: 'Porcelain UI Click',    fire: () => SFX?.play?.('click') }
    ];

    const FoleyBoard = {
        PADS,
        lastId: null,
        stats: { opens: 0, triggers: 0 },

        trigger(id) {
            const pad = PADS.find(p => p.id === id);
            if (!pad) return false;
            this.lastId = id;
            this.stats.triggers++;
            try { pad.fire(); } catch (_) {}
            const el = document.getElementById('fb-now');
            if (el) el.textContent = `🔊 Played: ${pad.icon} ${pad.name}`;
            document.querySelectorAll('#game-popover .fb-pad').forEach(b => b.classList.toggle('is-last', b.dataset.id === id));
            return true;
        },

        setVolume(val) {
            const v = Math.max(0, Math.min(1, Number(val)));
            if (typeof G !== 'undefined' && G.updateSetting) G.updateSetting('volume', v);
            else if (typeof SFX !== 'undefined') SFX.setVolume?.(v);
            const out = document.getElementById('fb-vol-out');
            if (out) out.textContent = `${Math.round(v * 100)}%`;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const vol = typeof G.settings?.volume === 'number' ? G.settings.volume : 0.7;
            const padsHtml = PADS.map(p =>
                `<button type="button" class="fb-pad${this.lastId === p.id ? ' is-last' : ''}" data-id="${p.id}" onclick="FoleyBoard.trigger('${p.id}')">` +
                `<span>${p.icon}</span><strong>${p.name}</strong></button>`
            ).join('');

            G.popShow('🥁 Porcelain Foley & Organic Battle SFX Soundboard (12 Pads)',
                `<section class="fb-modal">` +
                `<div class="fb-top"><span id="fb-now">Tap any studio Foley pad below to audition organic SFX!</span>` +
                `<label class="fb-vol">🔊 Master <input type="range" min="0" max="1" step="0.05" value="${vol}" oninput="FoleyBoard.setVolume(this.value)"/> <b id="fb-vol-out">${Math.round(vol * 100)}%</b></label></div>` +
                `<div class="fb-grid">${padsHtml}</div>` +
                `</section>`, null, 'Close Soundboard');
            SFX.play?.('click');
            return true;
        }
    };

    window.FoleyBoard = FoleyBoard;
})();
